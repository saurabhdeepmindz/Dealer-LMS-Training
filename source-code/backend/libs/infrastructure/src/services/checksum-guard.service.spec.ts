/**
 * @file    checksum-guard.service.spec.ts
 * @module  Infrastructure
 * @story   US-PLT01-004
 * @subtask ST-PLT01-004-BE-05
 * @tc      TC-PLT01-004-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the checksum of a file is a SHA-256 value; reading a stored file checks it against the value kept when the file was
 * stored, and a file that changed by a single byte, or a stored value that is odd, is refused (the file is not given out).
 */
import { describe, expect, it } from 'vitest';
import { FileRefusedException } from '../errors/file-refused.exception.js';
import { ChecksumGuard } from './checksum-guard.service.js';

const guard = new ChecksumGuard();
const bytes = new TextEncoder().encode('hello');
const HELLO = '2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824';

describe('ChecksumGuard.compute', () => {
  it('gives the SHA-256 value of the bytes as 64 lower-case hex characters', () => {
    expect(guard.compute(bytes)).toBe(HELLO);
    expect(guard.compute(new Uint8Array(0))).toBe('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
  });

  it('refuses something that is not a byte array', () => {
    expect(() => guard.compute('hello' as never)).toThrow();
    expect(() => guard.compute(null as never)).toThrow();
  });
});

describe('ChecksumGuard.verify', () => {
  it('lets the file through when it matches', () => {
    expect(() => guard.verify(bytes, HELLO)).not.toThrow();
  });

  it('refuses a file that changed by one byte, with status 409 and reason changed', () => {
    const changed = Uint8Array.from(bytes);
    changed[0] = (changed[0] ?? 0) ^ 1;
    try {
      guard.verify(changed, HELLO);
      expect.unreachable();
    } catch (e) {
      expect(e).toBeInstanceOf(FileRefusedException);
      expect((e as FileRefusedException).reason).toBe('changed');
      expect((e as FileRefusedException).status).toBe(409);
    }
  });

  it('refuses a file that is longer, shorter or empty', () => {
    for (const other of [new Uint8Array(0), cat(bytes, [0]), bytes.slice(0, 4)]) {
      expect(() => guard.verify(other, HELLO)).toThrow(FileRefusedException);
    }
  });

  it.each(['', 'abc', HELLO.toUpperCase(), `${HELLO} `, `${HELLO}00`, 'g'.repeat(64), undefined, null, 5])('refuses a stored value that is odd: %j (fails closed)', (stored) => {
    expect(() => guard.verify(bytes, stored as never)).toThrow(FileRefusedException);
  });

  it('refuses bytes that are not a byte array', () => {
    expect(() => guard.verify('hello' as never, HELLO)).toThrow(FileRefusedException);
  });

  it('does not repeat either value in the refusal', () => {
    try {
      guard.verify(new Uint8Array([1]), HELLO);
    } catch (e) {
      expect(JSON.stringify((e as FileRefusedException).toBody('r'))).not.toContain(HELLO);
    }
  });
});

function cat(a: Uint8Array, b: number[]): Uint8Array {
  return Uint8Array.from([...a, ...b]);
}
