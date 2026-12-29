/**
 * @file    plt01-008-secrets-and-tokens.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-008
 * @subtask ST-PLT01-008-IN-01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the two security tests of the story "Platform stores secrets as salted hashes and makes every token from
 * secure random", run against the built classes: PasswordHasher, TokenFactory, SecureRandom, the credential model and
 * repositories (over a recording SQL runner), the credential migration and the Semgrep rule file.
 * Results go to docs/releases/R2/sprints/S03/test-results/security/.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { PasswordHasher, SecureRandom, TokenFactory } from '@libs/common';
import { Credential, DatabaseCredentialRepository, InMemoryCredentialRepository } from '@libs/identity';
import { CreateCredentialMigration } from '../../migrations/202612271132_create_credential.js';

const cheap = { memoryKib: 64, passes: 1, parallelism: 1 };
const KEY = Buffer.alloc(32, 8);
const keys = { async getKey() { return KEY; } };

describe('US-PLT01-008 security tests', () => {
  /**
   * @tc TC-PLT01-008-S01
   * @ac AC-US-PLT01-008-01
   * @owasp AC-SEC-PLT-08
   * Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original.
   */
  it('TC-PLT01-008-S01 a saved password and a saved token are held only as hashes, never the original', async () => {
    const password = 'Correct-Horse-Battery-9!';
    const hasher = new PasswordHasher(new SecureRandom(), cheap);
    const factory = new TokenFactory(new SecureRandom(), keys);
    const token = await factory.create();

    const calls: { sql: string; bindings: readonly unknown[] }[] = [];
    const runner = { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return { rows: [], rowCount: 1 } as never; } };
    const db = new DatabaseCredentialRepository(runner);
    const memory = new InMemoryCredentialRepository();
    const rows = [
      Credential.from({ id: 'c-1', tenant_id: 't-1', owner_id: 'u-1', kind: 'password', hash: hasher.hash(password), algorithm: 'argon2id', created_at: '2026-12-27T10:00:00.000Z' }),
      Credential.from({ id: 'c-2', tenant_id: 't-1', owner_id: 'u-1', kind: 'token', hash: token.stored, algorithm: 'hmac-sha256', created_at: '2026-12-27T10:00:01.000Z' }),
    ];
    for (const c of rows) {
      await db.save(c);
      await memory.save(c);
    }

    // What the database receives and what the repository holds never contains the original.
    const sent = JSON.stringify(calls);
    expect(sent).not.toContain(password);
    expect(sent).not.toContain(token.value);
    expect(JSON.stringify([...memory.rows.values()])).not.toContain(password);
    expect(calls[0]!.bindings[4]).toMatch(/^\$argon2id\$v=19\$/);
    expect(calls[1]!.bindings[4]).toMatch(/^[0-9a-f]{64}$/);

    // The password hash is salted (the same password gives another hash) and verifies only the right password.
    expect(hasher.hash(password)).not.toBe(rows[0]!.hash);
    expect(hasher.verify(password, rows[0]!.hash)).toBe(true);
    expect(hasher.verify('Another-1', rows[0]!.hash)).toBe(false);

    // An original value cannot be stored: the model refuses it, and a response view leaves the hash out.
    expect(() => Credential.from({ ...rows[0]!, hash: password } as never)).toThrow();
    expect(() => Credential.from({ ...rows[1]!, hash: token.value } as never)).toThrow();
    expect(JSON.stringify(rows[0])).not.toContain(rows[0]!.hash);

    // The table has a hash column and no column for an original value.
    const ran: string[] = [];
    await new CreateCredentialMigration().up({ async raw(sql: string) { ran.push(sql); } });
    const create = ran[0]!.replace(/CHECK \([^)]*\)/g, '');
    expect(create).toContain('hash varchar');
    expect(create).not.toMatch(/\b(password|secret|plain|original)\b/i);
  });

  /**
   * @tc TC-PLT01-008-S02
   * @ac AC-US-PLT01-008-02
   * @owasp AC-SEC-PLT-12
   * Given a token, session value, reset link or one-time value, when it is created, then it comes from the platform's cryptographically secure random source and is long enough to be guessed only by chance; a non-secure random call in security code is refused by the static rule.
   */
  it('TC-PLT01-008-S02 every token comes from the secure random source, is at least 32 bytes, and the static rule refuses a weak call', async () => {
    const asked: number[] = [];
    const spy = new SecureRandom({ bytes: (n) => { asked.push(n); return Buffer.alloc(n, 4); }, int: () => 0 });
    const factory = new TokenFactory(spy, keys);
    await factory.create();
    expect(asked).toEqual([32]);
    await expect(factory.create(31)).rejects.toThrow();
    expect(() => spy.token(16)).toThrow();

    const real = new TokenFactory(new SecureRandom(), keys);
    const seen = new Set<string>();
    for (let i = 0; i < 500; i += 1) {
      const t = await real.create();
      expect(Buffer.from(t.value, 'base64url').length).toBeGreaterThanOrEqual(32);
      seen.add(t.value);
    }
    expect(seen.size).toBe(500);

    const rules = readFileSync(join(import.meta.dirname, '..', '..', '..', 'infra', 'semgrep', 'random-rules.yml'), 'utf8');
    expect(rules).toMatch(/id:\s+weak-random-math-random/);
    expect(rules).toMatch(/pattern:\s+Math\.random\(\)/);
    expect(rules).toMatch(/severity:\s+ERROR/);
  });
});
