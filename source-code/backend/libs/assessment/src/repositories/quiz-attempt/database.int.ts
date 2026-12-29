/**
 * @file    database.int.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-07
 * @tc      TC-CUS06-007-S02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the database class of the quiz attempt table over a recording SQL runner: every query starts with the tenant condition, binds every value (a hostile text stays a binding), the lock of lockOwned is a row lock, the used count leaves out closed and in-progress attempts, and the results are written by one conditional update that holds the expected status, so two callers at the same moment cannot both win (AC-SEC-CUS-13-02, AC-SEC-CUS-06-X-05).
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */
import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { withParents } from '../../../../../tests/integration/parents.world.js';
import { DuplicateAttemptError, QuizAttemptRepository } from './contract.js';
import { DatabaseQuizAttemptRepository } from './database.js';

const world = useRepoWorld();
const repo = () => withParents(world, new DatabaseQuizAttemptRepository(world.tenants));
const STARTED = '2027-01-05T10:00:00.000Z';
const AT = '2027-01-05T10:20:00.000Z';
const make = (tenant: string, over: Record<string, unknown> = {}) => ({ id: id(), tenant_id: tenant, customer_id: id(), status: 'in_progress', question_count: 10, pass_mark_pct: 70, language: 'en', started_at: STARTED, submitted_at: null, correct_count: null, wrong_count: null, skipped_count: null, passed: null, ...over }) as never as any;
const given = async (over: Record<string, unknown> = {}) => {
  const tenant = id();
  const made = make(tenant, over);
  await world.as(tenant, () => repo().insert(tenant, made));
  world.seen.length = 0;
  return { tenant, made };
};
const HOSTILE = "u1'; drop table quiz_attempt;--";

describe('DatabaseQuizAttemptRepository', () => {
  it('is a QuizAttemptRepository', () => {
    expect(repo()).toBeInstanceOf(QuizAttemptRepository);
  });

  it('the reads filter by tenant first, bind every value and give the dates as text', async () => {
    const { tenant, made } = await given();
    await world.as(tenant, async () => {
      expect((await repo().latestByCustomer(tenant, made.customer_id))?.started_at).toBe(STARTED);
      expect(await repo().latestPassed(tenant, made.customer_id)).toBeUndefined();
      expect((await repo().findOwned(tenant, made.customer_id, made.id))?.id).toBe(made.id);
    });
    expect(world.seen[0]!.sql).toMatch(/where tenant_id = \? and customer_id = \? and not status = \? order by started_at desc limit \?$/);
    expect(world.seen[1]!.sql).toMatch(/where tenant_id = \? and customer_id = \? and status = \? order by started_at desc limit \?$/);
    expect(world.seen[2]!.sql).toMatch(/where tenant_id = \? and customer_id = \? and id = \?/);
    expect(world.seen[0]!.bindings).toEqual([tenant, made.customer_id, 'closed', 1]);
    expect(world.seen[1]!.bindings).toEqual([tenant, made.customer_id, 'passed', 1]);
    await expect(world.as(tenant, () => repo().latestByCustomer(tenant, HOSTILE))).rejects.toThrow(/invalid input syntax/);
    expect(world.seen[3]!.sql).not.toContain('drop table');
    expect(world.seen[3]!.bindings).toContain(HOSTILE);
  });

  it('a read that finds nothing gives nothing; a missing tenant is refused before any query', async () => {
    const tenant = id();
    expect(await world.as(tenant, () => repo().latestByCustomer(tenant, id()))).toBeUndefined();
    await expect(world.as(tenant, () => repo().findOwned('', id(), id()))).rejects.toThrow(/tenant is needed/);
    expect(world.seen).toHaveLength(1);
  });

  it('AC-SEC-CUS-13-02 lockOwned is the same read with a row lock (FOR UPDATE) and the same tenant and customer conditions', async () => {
    const { tenant, made } = await given();
    expect((await world.as(tenant, () => repo().lockOwned(tenant, made.customer_id, made.id)))?.id).toBe(made.id);
    expect(world.seen[0]!.sql).toMatch(/where tenant_id = \? and customer_id = \? and id = \? for update$/);
    expect(world.seen[0]!.bindings).toEqual([tenant, made.customer_id, made.id]);
    expect(await world.as(tenant, () => repo().lockOwned(tenant, id(), made.id))).toBeUndefined();
  });

  it('countUsed counts the submitted, passed and not passed attempts and gives a number', async () => {
    const { tenant, made } = await given({ status: 'submitted', submitted_at: AT });
    for (const status of ['passed', 'not_passed', 'closed', 'in_progress']) {
      await world.as(tenant, () => repo().insert(tenant, make(tenant, { customer_id: made.customer_id, status, submitted_at: status.endsWith('passed') ? AT : null })));
    }
    world.seen.length = 0;
    expect(await world.as(tenant, () => repo().countUsed(tenant, made.customer_id))).toBe(3);
    expect(world.seen[0]!.sql).toMatch(/^select count\(\*\) as total from quiz_attempt where tenant_id = \? and customer_id = \? and status in \(\?, \?, \?\)$/);
    expect(world.seen[0]!.bindings).toEqual([tenant, made.customer_id, 'submitted', 'passed', 'not_passed']);
  });

  it('insert is one insert with fourteen bindings; a row for another tenant is refused; a unique violation is a second attempt in progress', async () => {
    const tenant = id();
    const made = make(tenant);
    const out = await world.as(tenant, () => repo().insert(tenant, made));
    expect(out.started_at).toBe(STARTED);
    expect(world.seen[0]!.sql).toMatch(/^insert into quiz_attempt .* returning/);
    expect(world.seen[0]!.bindings).toHaveLength(14);
    await expect(world.as(tenant, () => repo().insert(id(), made))).rejects.toThrow(/another tenant/);
    const again = make(tenant, { customer_id: made.customer_id });
    await expect(world.as(tenant, () => repo().insert(tenant, again))).rejects.toBeInstanceOf(DuplicateAttemptError);
    // Inside an open transaction the refusal leaves the transaction usable.
    await world.as(tenant, () => world.tx.run(async () => {
      await expect(repo().insert(tenant, again)).rejects.toBeInstanceOf(DuplicateAttemptError);
      expect((await repo().findOwned(tenant, made.customer_id, made.id))?.id).toBe(made.id);
    }));
    const dead = new DatabaseQuizAttemptRepository(world.dead().tenants);
    await expect(world.as(tenant, () => dead.insert(tenant, made))).rejects.toThrow(/ECONNREFUSED/);
  });

  it('close, moveToSubmitted and markSubmitted are conditional updates: the where clause holds the tenant, the customer where it is known, and the expected status', async () => {
    const closing = await given();
    expect(await world.as(closing.tenant, () => repo().close(closing.tenant, closing.made.customer_id, closing.made.id))).toBe(1);
    expect(world.seen[0]!.sql).toMatch(/^update quiz_attempt set status = \? where tenant_id = \? and customer_id = \? and id = \? and status = \?$/);
    expect(world.seen[0]!.bindings).toEqual(['closed', closing.tenant, closing.made.customer_id, closing.made.id, 'in_progress']);
    const { tenant, made } = await given();
    const result = { correct: 8, wrong: 1, skipped: 1, passed: true };
    await world.as(tenant, async () => {
      expect(await repo().markSubmitted(tenant, made.id, result)).toBe(0);
      expect(await repo().moveToSubmitted(tenant, made.customer_id, made.id, AT)).toBe(1);
      expect(await repo().moveToSubmitted(tenant, made.customer_id, made.id, AT)).toBe(0);
      expect(await repo().markSubmitted(tenant, made.id, result)).toBe(1);
      expect(await repo().close(tenant, made.customer_id, made.id)).toBe(0);
    });
    expect(world.seen[1]!.sql).toMatch(/^update quiz_attempt set status = \?, submitted_at = \? where tenant_id = \? and customer_id = \? and id = \? and status = \?$/);
    expect(world.seen[3]!.sql).toMatch(/case when \? then 'passed' else 'not_passed' end.* where tenant_id = \? and id = \? and status = \?$/);
    expect(world.seen[3]!.bindings).toEqual(expect.arrayContaining([8, 1, 1, true, tenant, made.id, 'submitted']));
    expect(await world.read(tenant, 'select status, correct_count, wrong_count, skipped_count, passed from quiz_attempt')).toEqual([{ status: 'passed', correct_count: 8, wrong_count: 1, skipped_count: 1, passed: true }]);
  });

  it('says 0 when no row changed (null row count counts as 0), and never builds a query from a value', async () => {
    const tenant = id();
    expect(await world.as(tenant, () => repo().close(tenant, id(), id()))).toBe(0);
    await expect(world.as(tenant, () => repo().close(tenant, "u1' OR '1'='1", id()))).rejects.toThrow(/invalid input syntax/);
    expect(world.seen[1]!.sql).not.toContain("or '1'");
    expect(world.seen[1]!.bindings).toContain("u1' OR '1'='1");
  });
});
