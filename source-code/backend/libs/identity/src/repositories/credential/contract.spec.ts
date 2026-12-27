/**
 * @file    contract.spec.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-008
 * @subtask ST-PLT01-008-BE-07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: CredentialRepository keeps only hashes: save and find work on the in-memory fake the same way the database does.
 */
import { describe, expect, it } from 'vitest';
import { Credential } from '../../models/credential.model.js';
import { CredentialRepository } from './contract.js';
import { InMemoryCredentialRepository } from './in-memory.fakes.js';

const make = (over: Record<string, unknown> = {}) =>
  Credential.from({ id: 'c-1', tenant_id: 't-1', owner_id: 'u-1', kind: 'password', hash: '$argon2id$v=19$m=64,t=1,p=1$c2FsdA$aGFzaA', algorithm: 'argon2id', created_at: '2026-12-27T10:00:00.000Z', ...over } as never);

describe('CredentialRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemoryCredentialRepository()).toBeInstanceOf(CredentialRepository);
  });

  it('finds nothing before a save and the saved credential after', async () => {
    const repo = new InMemoryCredentialRepository();
    expect(await repo.findByOwner('t-1', 'u-1', 'password')).toBeUndefined();
    await repo.save(make());
    expect((await repo.findByOwner('t-1', 'u-1', 'password'))?.id).toBe('c-1');
  });

  it('returns the newest credential of the owner and kind (a changed password is a new row)', async () => {
    const repo = new InMemoryCredentialRepository();
    await repo.save(make());
    await repo.save(make({ id: 'c-2', created_at: '2026-12-28T10:00:00.000Z' }));
    await repo.save(make({ id: 'c-0', created_at: '2026-12-26T10:00:00.000Z' }));
    expect((await repo.findByOwner('t-1', 'u-1', 'password'))?.id).toBe('c-2');
  });

  it('keeps tenants, owners and kinds apart', async () => {
    const repo = new InMemoryCredentialRepository();
    await repo.save(make());
    expect(await repo.findByOwner('t-2', 'u-1', 'password')).toBeUndefined();
    expect(await repo.findByOwner('t-1', 'u-2', 'password')).toBeUndefined();
    expect(await repo.findByOwner('t-1', 'u-1', 'token')).toBeUndefined();
  });

  it('refuses to save a second credential with the same id', async () => {
    const repo = new InMemoryCredentialRepository();
    await repo.save(make());
    await expect(repo.save(make())).rejects.toThrow(/already/);
  });
});
