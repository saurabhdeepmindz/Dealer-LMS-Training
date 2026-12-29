/**
 * @file    password-hasher.service.spec.ts
 * @module  Common
 * @story   US-PLT01-008
 * @subtask ST-PLT01-008-BE-02
 * @tc      TC-PLT01-008-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a password or token is stored only as a salted argon2id hash, never as the original;
 * an unknown account costs the same time as a known one.
 */
import { describe, expect, it } from 'vitest';
import { HashingFailedException } from '../errors/hashing-failed.exception.js';
import { PasswordHasher } from './password-hasher.service.js';
import { SecureRandom } from './secure-random.service.js';

const cheap = { memoryKib: 64, passes: 1, parallelism: 1 };
const hasher = new PasswordHasher(new SecureRandom(), cheap);

describe('PasswordHasher.hash', () => {
  it('returns an encoded argon2id hash that does not contain the original', async () => {
    const out = await hasher.hash('Correct-Horse-9');
    expect(out.startsWith('$argon2id$v=19$m=64,t=1,p=1$')).toBe(true);
    expect(out).not.toContain('Correct-Horse-9');
  });

  it('salts every hash: the same secret gives different results', async () => {
    expect(await hasher.hash('same')).not.toBe(await hasher.hash('same'));
  });

  it('takes the salt from SecureRandom.bytes (16 bytes)', async () => {
    const asked: number[] = [];
    const rnd = new SecureRandom({ bytes: (n) => { asked.push(n); return Buffer.alloc(n, 1); }, int: () => 0 });
    await new PasswordHasher(rnd, cheap).hash('x');
    expect(asked).toEqual([16]);
  });

  it('refuses an empty or non-text secret with the fixed refusal', async () => {
    for (const bad of ['', 5 as unknown as string, undefined as unknown as string]) {
      await expect(hasher.hash(bad)).rejects.toThrow(HashingFailedException);
    }
  });

  it('wraps a failure of the hashing step in the fixed refusal', async () => {
    const broken = new PasswordHasher(new SecureRandom(), { memoryKib: 1, passes: 1, parallelism: 1 });
    await expect(broken.hash('x')).rejects.toThrow(HashingFailedException);
  });
});

describe('PasswordHasher.verify', () => {
  it('accepts the right secret and rejects a wrong one', async () => {
    const stored = await hasher.hash('Right-One');
    expect(await hasher.verify('Right-One', stored)).toBe(true);
    expect(await hasher.verify('Wrong-One', stored)).toBe(false);
  });

  it('rejects, without throwing, a stored value that is not a valid hash', async () => {
    for (const junk of ['', 'plain', '$argon2id$v=19$m=x$a$b', '$bcrypt$x', undefined as unknown as string]) {
      expect(await hasher.verify('x', junk)).toBe(false);
    }
  });
});

describe('PasswordHasher.needsRehash', () => {
  it('is false for a hash made with the current cost and true for a weaker one', async () => {
    const stored = await hasher.hash('x');
    expect(hasher.needsRehash(stored)).toBe(false);
    const stronger = new PasswordHasher(new SecureRandom(), { memoryKib: 128, passes: 1, parallelism: 1 });
    expect(stronger.needsRehash(stored)).toBe(true);
  });

  it('is true for a value that is not an argon2id hash', () => {
    expect(hasher.needsRehash('plain')).toBe(true);
  });
});

describe('PasswordHasher.verifyDummy', () => {
  it('always returns false, and does the same hashing work as a real check', async () => {
    expect(await hasher.verifyDummy('anything')).toBe(false);
    expect(await hasher.verifyDummy('')).toBe(false);
  });

  it('spends the cost parameters of the hasher (a stronger hasher takes longer)', async () => {
    const slow = new PasswordHasher(new SecureRandom(), { memoryKib: 16384, passes: 2, parallelism: 1 });
    const t0 = process.hrtime.bigint();
    await slow.verifyDummy('x');
    const slowMs = Number(process.hrtime.bigint() - t0) / 1e6;
    const t1 = process.hrtime.bigint();
    await hasher.verifyDummy('x');
    const fastMs = Number(process.hrtime.bigint() - t1) / 1e6;
    expect(slowMs).toBeGreaterThan(fastMs);
  });
});
