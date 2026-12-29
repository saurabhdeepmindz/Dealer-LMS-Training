/**
 * @file    credential.model.spec.ts
 * @module  Identity
 * @story   US-PLT01-008
 * @subtask ST-PLT01-008-BE-06
 * @tc      TC-PLT01-008-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a stored credential holds only a salted hash (or keyed token hash), never an original value.
 */
import { describe, expect, it } from 'vitest';
import { PasswordHasher, SecureRandom } from '@libs/common';
import { Credential } from './credential.model.js';

const base = { id: 'c-1', tenant_id: 't-1', owner_id: 'u-1', kind: 'password', hash: '$argon2id$v=19$m=64,t=1,p=1$c2FsdA$aGFzaA', algorithm: 'argon2id', created_at: '2026-12-27T10:00:00.000Z' } as const;

describe('Credential.from', () => {
  it('makes a credential from a password row', () => {
    const c = Credential.from(base);
    expect(c.owner_id).toBe('u-1');
    expect(c.kind).toBe('password');
    expect(Credential.tableName).toBe('credential');
  });

  it('accepts a real hash made by PasswordHasher', async () => {
    const hash = await new PasswordHasher(new SecureRandom(), { memoryKib: 64, passes: 1, parallelism: 1 }).hash('Secret-1');
    expect(() => Credential.from({ ...base, hash })).not.toThrow();
  });

  it('accepts a token row with a 64 hex keyed hash', () => {
    const c = Credential.from({ ...base, kind: 'token', algorithm: 'hmac-sha256', hash: 'a'.repeat(64) });
    expect(c.algorithm).toBe('hmac-sha256');
  });

  it('refuses a plain value in place of a hash (password and token)', () => {
    expect(() => Credential.from({ ...base, hash: 'Secret-1' })).toThrow(/hash/);
    expect(() => Credential.from({ ...base, kind: 'token', algorithm: 'hmac-sha256', hash: 'plain-token-value' })).toThrow(/hash/);
  });

  it('refuses a hash that does not fit the algorithm named', () => {
    expect(() => Credential.from({ ...base, algorithm: 'hmac-sha256' })).toThrow(/hash/);
    expect(() => Credential.from({ ...base, algorithm: 'md5' as never })).toThrow(/algorithm/);
  });

  it('refuses an unknown kind, a missing text field or a bad date', () => {
    expect(() => Credential.from({ ...base, kind: 'pin' as never })).toThrow(/kind/);
    for (const k of ['id', 'tenant_id', 'owner_id'] as const) expect(() => Credential.from({ ...base, [k]: '' })).toThrow();
    expect(() => Credential.from({ ...base, created_at: 'not a date' })).toThrow();
  });
});

describe('Credential.toSafeView', () => {
  it('leaves the hash out, so a response or log cannot carry it', () => {
    const view = Credential.from(base).toSafeView();
    expect(view).not.toHaveProperty('hash');
    expect(JSON.stringify(view)).not.toContain('argon2id$');
    expect(view.owner_id).toBe('u-1');
  });

  it('keeps the hash out of JSON of the credential itself', () => {
    expect(JSON.stringify(Credential.from(base))).not.toContain('$argon2id$');
  });
});
