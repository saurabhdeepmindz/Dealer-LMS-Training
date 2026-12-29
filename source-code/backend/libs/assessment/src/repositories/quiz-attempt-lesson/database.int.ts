/**
 * @file    database.int.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-09
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the database class of the table of the lessons to look at again over a recording SQL runner: every query starts with the tenant condition and binds every value.
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */
import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { withParents } from '../../../../../tests/integration/parents.world.js';
import { QuizAttemptLessonRepository } from './contract.js';
import { DatabaseQuizAttemptLessonRepository } from './database.js';

const world = useRepoWorld();
const repo = () => withParents(world, new DatabaseQuizAttemptLessonRepository(world.tenants));
const make = (tenant: string, over: Record<string, unknown> = {}) => ({ id: id(), tenant_id: tenant, attempt_id: id(), lesson_id: id(), question_count: 2, ...over }) as never as any;

describe('DatabaseQuizAttemptLessonRepository', () => {
  it('is a QuizAttemptLessonRepository', () => {
    expect(repo()).toBeInstanceOf(QuizAttemptLessonRepository);
  });

  it('insertMany is one insert for each row with five bindings; a row for another tenant is refused before any query; an empty list runs no query', async () => {
    const tenant = id();
    const made = make(tenant);
    await world.as(tenant, () => repo().insertMany(tenant, [made]));
    expect(world.seen[0]!.sql).toMatch(/^insert into quiz_attempt_lesson .* returning/);
    expect(world.seen[0]!.bindings).toHaveLength(5);
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining([made.id, tenant, made.attempt_id, made.lesson_id, 2]));
    await expect(world.as(tenant, () => repo().insertMany(id(), [made]))).rejects.toThrow(/another tenant/);
    expect(await world.as(tenant, () => repo().insertMany(tenant, []))).toEqual([]);
    expect(world.seen).toHaveLength(1);
    expect(await world.read(tenant, 'select count(*)::int as n from quiz_attempt_lesson')).toEqual([{ n: 1 }]);
  });

  it('listForAttempt filters by tenant first, binds every value and orders by lesson', async () => {
    const tenant = id();
    const attemptId = id();
    const rows = [make(tenant, { attempt_id: attemptId }), make(tenant, { attempt_id: attemptId })];
    await world.as(tenant, () => repo().insertMany(tenant, rows));
    world.seen.length = 0;
    const out = await world.as(tenant, () => repo().listForAttempt(tenant, attemptId));
    expect(out.map((l) => l.lesson_id)).toEqual(rows.map((l) => l.lesson_id).sort());
    expect(world.seen[0]!.sql).toMatch(/where tenant_id = \? and attempt_id = \? order by lesson_id( asc)?$/);
    expect(world.seen[0]!.bindings).toEqual([tenant, attemptId]);
    await expect(world.as(tenant, () => repo().listForAttempt(tenant, "a1'; drop table quiz_attempt_lesson;--"))).rejects.toThrow(/invalid input syntax/);
    expect(world.seen[1]!.sql).not.toContain('drop table');
    expect(await world.as(id(), () => repo().listForAttempt(tenant, attemptId))).toEqual([]);
  });
});
