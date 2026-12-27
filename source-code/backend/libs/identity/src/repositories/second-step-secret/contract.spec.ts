/**
 * @file    contract.spec.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-10
 * @tc      TC-PLT01-009-S05
 * @ac      AC-US-PLT01-009-05
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: SecondStepSecretRepository finds the enrolment of an account in its own tenant only, and what it holds is a
 * reference, not a secret; the in-memory fake behaves the way the database does.
 */
import { describe, expect, it } from 'vitest';
import { SecondStepSecretRepository } from './contract.js';
import { InMemorySecondStepSecretRepository } from './in-memory.fakes.js';

const row = { tenantId: 't1', accountId: 'a1', secretRef: 'key-ref-1', enrolledAt: '2026-12-27T10:00:00.000Z' };

describe('SecondStepSecretRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemorySecondStepSecretRepository()).toBeInstanceOf(SecondStepSecretRepository);
  });

  it('finds nothing for an account without a second step', async () => {
    expect(await new InMemorySecondStepSecretRepository().find('t1', 'a1')).toBeUndefined();
  });

  it('finds the enrolment of the account in its tenant only', async () => {
    const repo = new InMemorySecondStepSecretRepository();
    repo.seed(row);
    expect(await repo.find('t1', 'a1')).toEqual(row);
    expect(await repo.find('t2', 'a1')).toBeUndefined();
    expect(await repo.find('t1', 'a2')).toBeUndefined();
  });
});
