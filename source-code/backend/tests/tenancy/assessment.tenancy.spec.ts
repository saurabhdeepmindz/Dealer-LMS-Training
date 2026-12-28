/**
 * @file    assessment.tenancy.spec.ts
 * @module  Tests
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-20
 * @tc      TC-CUS06-007-S02 (supporting test, tenancy)
 * @ac      AC-SEC-CUS-06-X-02, AC-SEC-CUS-12-02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the three quiz tables (quiz_attempt, quiz_answer, quiz_attempt_lesson) are on the tenancy probe list: another tenant gets no row of the owner and changes none, a customer cannot read another customer's attempt inside the same tenant, the probe plants real rows, and it fails and names the table when the tenant filter of a repository is taken out.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryQuizAnswerRepository } from '../../libs/assessment/src/repositories/quiz-answer/index.js';
import { InMemoryQuizAttemptRepository } from '../../libs/assessment/src/repositories/quiz-attempt/index.js';
import { InMemoryQuizAttemptLessonRepository } from '../../libs/assessment/src/repositories/quiz-attempt-lesson/index.js';
import { AssessmentTenancyEntries } from './assessment.tenancy.js';
import { ASSESSMENT_PROBE_TABLES, TenancyProbe } from './tenancy-probe.js';

const A = { tenantId: 'tenant-aaaa', unitId: 'unit-a1' };
const B = { tenantId: 'tenant-bbbb', unitId: 'unit-b1' };
const make = (parts: { attempts?: InMemoryQuizAttemptRepository; answers?: InMemoryQuizAnswerRepository; lessons?: InMemoryQuizAttemptLessonRepository } = {}) => new AssessmentTenancyEntries().register(parts);

describe('the quiz tables of EPIC-CUS-06 in the tenancy probe', () => {
  it('lists the three tables and has a probe resource for each', () => {
    expect([...ASSESSMENT_PROBE_TABLES]).toEqual(['quiz_attempt', 'quiz_answer', 'quiz_attempt_lesson']);
    expect(Object.isFrozen(ASSESSMENT_PROBE_TABLES)).toBe(true);
    expect(make().resources.map((r) => r.name)).toEqual([...ASSESSMENT_PROBE_TABLES]);
  });

  it('crossTenantRead: tenant B gets no row of tenant A and no error text names tenant A, in both directions', async () => {
    const world = make();
    const probe = new TenancyProbe(world.runAs, { unitProbes: false });
    expect(await probe.crossTenantRead(world.resources, A, B)).toEqual([]);
    expect(await probe.crossTenantRead(world.resources, B, A)).toEqual([]);
    expect(world.errors.join(' ')).not.toMatch(/tenant-aaaa|tenant-bbbb/);
  });

  it('crossTenantWrite: tenant B changes no row of tenant A and the value held stays as it was', async () => {
    const world = make();
    const probe = new TenancyProbe(world.runAs, { unitProbes: false });
    expect(await probe.crossTenantWrite(world.resources, A, B)).toEqual([]);
    expect(await probe.crossTenantWrite(world.resources, B, A)).toEqual([]);
  });

  it('plants real rows: the owner reads its own rows (a probe that sees nothing proves nothing)', async () => {
    const world = make();
    const found = await new TenancyProbe(world.runAs, { unitProbes: false }).crossTenantRead(world.resources, A, B);
    expect(found.filter((f) => f.probe === 'owner-cannot-read')).toEqual([]);
    expect(await world.attempts.countUsed('tenant-aaaa', 'cu-qat-1')).toBe(0);
    expect((await world.attempts.latestByCustomer('tenant-aaaa', 'cu-qat-1'))?.tenant_id).toBe('tenant-aaaa');
  });

  it('a customer cannot read or lock another customer attempt inside the same tenant', async () => {
    const world = make();
    const id = await world.resources[0]!.plant(A);
    expect(await world.attempts.findOwned('tenant-aaaa', 'cu-someone-else', id)).toBeUndefined();
    expect(await world.attempts.lockOwned('tenant-aaaa', 'cu-someone-else', id)).toBeUndefined();
    expect(await world.attempts.close('tenant-aaaa', 'cu-someone-else', id)).toBe(0);
  });

  it('fails when the control is removed: an attempt repository that ignores the tenant is named', async () => {
    class Leaky extends InMemoryQuizAttemptRepository {
      override async findOwned(_t: string, c: string, id: string) { return (await super.findOwned('tenant-aaaa', c, id)) ?? super.findOwned('tenant-bbbb', c, id); }
      override async close(_t: string, c: string, id: string) { return (await super.close('tenant-aaaa', c, id)) + (await super.close('tenant-bbbb', c, id)); }
    }
    const world = make({ attempts: new Leaky() });
    const probe = new TenancyProbe(world.runAs, { unitProbes: false });
    expect((await probe.crossTenantRead(world.resources, A, B)).map((f) => f.resource)).toContain('quiz_attempt');
    expect((await probe.crossTenantWrite(world.resources, A, B)).map((f) => f.resource)).toContain('quiz_attempt');
  });

  it('fails when the control is removed: an answer repository that ignores the tenant is named', async () => {
    class Leaky extends InMemoryQuizAnswerRepository {
      override async listForAttempt(_t: string, id: string) { return [...(await super.listForAttempt('tenant-aaaa', id)), ...(await super.listForAttempt('tenant-bbbb', id))]; }
    }
    const world = make({ answers: new Leaky() });
    const probe = new TenancyProbe(world.runAs, { unitProbes: false });
    expect((await probe.crossTenantRead(world.resources, A, B)).map((f) => f.resource)).toContain('quiz_answer');
  });
});
