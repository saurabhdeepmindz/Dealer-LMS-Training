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
 * repositories, the credential migration and the Semgrep rule file. TC-PLT01-008-S01 reads the stored row back, so it runs on
 * a real PostgreSQL: tests/integration/plt01-008-secrets-and-tokens.security.int.ts (DEF-PLT-002, owner decision Q2).
 * Results go to docs/releases/R2/sprints/S03/test-results/security/.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SecureRandom, TokenFactory } from '@libs/common';

const KEY = Buffer.alloc(32, 8);
const keys = { async getKey() { return KEY; } };

describe('US-PLT01-008 security tests', () => {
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
