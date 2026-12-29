/**
 * @file    database.int.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-08
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the database class of the quiz answer table over a recording SQL runner: every query starts with the tenant condition and binds every value; the seen questions come from a join with the customer's own attempts; no query reads or writes a right option.
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */
import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { parents, withParents } from '../../../../../tests/integration/parents.world.js';
import { QuizAnswerRepository } from './contract.js';
import { DatabaseQuizAnswerRepository } from './database.js';

const world = useRepoWorld();
const repo = () => withParents(world, new DatabaseQuizAnswerRepository(world.tenants));
const AT = '2027-01-05T10:01:00.000Z';
const make = (tenant: string, over: Record<string, unknown> = {}) => ({ id: id(), tenant_id: tenant, attempt_id: id(), question_id: id(), question_version: 1, number: 1, option_chosen: null, skipped: false, answered_at: null, ...over }) as never as any;
const given = async (over: Record<string, unknown> = {}) => {
  const tenant = id();
  const made = make(tenant, over);
  await world.as(tenant, () => repo().insertDrawn(tenant, [made]));
  world.seen.length = 0;
  return { tenant, made };
};
const attempt = async (tenant: string, attemptId: string, customerId: string) => {
  await parents(world, tenant, { customer_id: customerId });
  await world.read(tenant, "insert into quiz_attempt (id, tenant_id, customer_id, status, question_count, pass_mark_pct, language, started_at) values (?, ?, ?, 'submitted', 10, 70, 'en', now()) returning 1", [attemptId, tenant, customerId]);
};

describe('DatabaseQuizAnswerRepository', () => {
  it('is a QuizAnswerRepository', () => {
    expect(repo()).toBeInstanceOf(QuizAnswerRepository);
  });

  it('insertDrawn is one insert for each row with nine bindings; a row for another tenant is refused before any query', async () => {
    const tenant = id();
    const attemptId = id();
    const rows = [make(tenant, { attempt_id: attemptId }), make(tenant, { attempt_id: attemptId, number: 2 })];
    const made = await world.as(tenant, () => repo().insertDrawn(tenant, rows));
    expect(made.map((a) => a.id)).toEqual(rows.map((a) => a.id));
    const inserts = world.seen.filter((s) => s.sql.startsWith('insert into quiz_answer'));
    expect(inserts).toHaveLength(2);
    for (const column of ['id', 'tenant_id', 'attempt_id', 'question_id', 'question_version', 'number', 'option_chosen', 'skipped', 'answered_at']) expect(inserts[0]!.sql).toContain(column);
    expect(inserts[0]!.sql).toContain('returning');
    expect(inserts[0]!.bindings).toHaveLength(9);
    world.seen.length = 0;
    await expect(world.as(tenant, () => repo().insertDrawn(id(), [rows[0]]))).rejects.toThrow(/another tenant/);
    expect(world.seen).toHaveLength(0);
  });

  it('listForAttempt, upsert and clearForAttempt filter by tenant first and bind every value', async () => {
    const { tenant, made } = await given();
    expect((await world.as(tenant, () => repo().listForAttempt(tenant, made.attempt_id))).length).toBe(1);
    expect(await world.as(tenant, () => repo().upsert(tenant, made.attempt_id, made.question_id, 2, AT))).toBe(1);
    expect(await world.read(tenant, 'select option_chosen, skipped from quiz_answer')).toEqual([{ option_chosen: 2, skipped: false }]);
    expect(await world.as(id(), () => repo().clearForAttempt(tenant, made.attempt_id))).toBe(0);
    expect(await world.as(tenant, () => repo().clearForAttempt(tenant, made.attempt_id))).toBe(1);
    expect(world.seen[0]!.sql).toMatch(/where tenant_id = \? and attempt_id = \? order by number( asc)?$/);
    expect(world.seen[1]!.sql).toMatch(/^update quiz_answer set .* where tenant_id = \? and attempt_id = \? and question_id = \?$/);
    expect(world.seen[1]!.bindings).toEqual(expect.arrayContaining([tenant, made.attempt_id, made.question_id, 2, false, AT]));
    expect(world.seen[3]!.sql).toMatch(/^delete from quiz_answer where tenant_id = \? and attempt_id = \?$/);
    await expect(world.as(tenant, () => repo().listForAttempt(tenant, "a1'; drop table quiz_answer;--"))).rejects.toThrow(/invalid input syntax/);
    expect(world.seen[4]!.sql).not.toContain('drop table');
  });

  it('a skip binds a null option and skipped true', async () => {
    const { tenant, made } = await given();
    await world.as(tenant, () => repo().upsert(tenant, made.attempt_id, made.question_id, null, AT));
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining([null, true]));
    expect(await world.read(tenant, 'select option_chosen, skipped from quiz_answer')).toEqual([{ option_chosen: null, skipped: true }]);
  });

  it('seenQuestionIds joins the customer own attempts inside the tenant and gives the ids as text', async () => {
    const tenant = id();
    const customer = id();
    const [mine, second, theirs] = [id(), id(), id()];
    await attempt(tenant, mine, customer);
    await attempt(tenant, second, customer);
    await attempt(tenant, theirs, id());
    const shared = id();
    const own = id();
    await world.as(tenant, () => repo().insertDrawn(tenant, [make(tenant, { attempt_id: mine, question_id: shared }), make(tenant, { attempt_id: second, question_id: shared }), make(tenant, { attempt_id: second, question_id: own, number: 2 }), make(tenant, { attempt_id: theirs })]));
    world.seen.length = 0;
    expect((await world.as(tenant, () => repo().seenQuestionIds(tenant, customer))).sort()).toEqual([shared, own].sort());
    expect(world.seen[0]!.sql).toMatch(/^select distinct w\.question_id from quiz_answer as w inner join quiz_attempt as t on t\.tenant_id = w\.tenant_id and t\.id = w\.attempt_id where t\.tenant_id = \? and t\.customer_id = \?$/);
    expect(world.seen[0]!.bindings).toEqual([tenant, customer]);
  });

  it('never reads a right option: no query names a key column', async () => {
    const { tenant, made } = await given();
    await world.as(tenant, async () => {
      await repo().listForAttempt(tenant, made.attempt_id);
      await repo().seenQuestionIds(tenant, id());
    });
    expect(world.seen).toHaveLength(2);
    expect(world.seen.map((c) => c.sql).join(' ')).not.toMatch(/correct|answer_key|is_right/i);
  });
});
