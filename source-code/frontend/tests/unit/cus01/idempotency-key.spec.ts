/**
 * @file    idempotency-key.spec.ts
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-13
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: every user action gets one random key of 16 to 64 plain characters; a repeat of the same open action sends the same
 * key; a new action gets a new key.
 */
import { IdempotencyKey } from '@/lib/idempotency-key';

describe('IdempotencyKey', () => {
  it('makes a key of 16 to 64 plain characters', () => {
    const key = new IdempotencyKey().create('register');
    expect(key.length).toBeGreaterThanOrEqual(16);
    expect(key.length).toBeLessThanOrEqual(64);
    expect(key).toMatch(/^[A-Za-z0-9_-]+$/);
  });

  it('gives the same key to a repeat of the same open action (a double tap sends one key)', () => {
    const keys = new IdempotencyKey();
    expect(keys.create('register')).toBe(keys.create('register'));
  });

  it('gives different actions different keys', () => {
    const keys = new IdempotencyKey();
    expect(keys.create('register')).not.toBe(keys.create('verify'));
  });

  it('gives a new key once the action is released', () => {
    const keys = new IdempotencyKey();
    const first = keys.create('verify');
    keys.release('verify');
    expect(keys.create('verify')).not.toBe(first);
  });

  it('makes keys that do not repeat across instances or actions (random)', () => {
    const seen = new Set<string>();
    for (let i = 0; i < 200; i++) seen.add(new IdempotencyKey().create('a'));
    expect(seen.size).toBe(200);
  });

  it('uses the random source it is given and pads a short one to the minimum length', () => {
    expect(new IdempotencyKey(() => 'abc').create('x').length).toBeGreaterThanOrEqual(16);
    expect(new IdempotencyKey(() => 'a'.repeat(200)).create('x').length).toBeLessThanOrEqual(64);
  });

  it('keeps nothing in the key but characters of the random value (no action name, no personal data)', () => {
    const key = new IdempotencyKey().create('register 9876543210');
    expect(key).not.toContain('register');
    expect(key).not.toContain('9876543210');
  });
});
