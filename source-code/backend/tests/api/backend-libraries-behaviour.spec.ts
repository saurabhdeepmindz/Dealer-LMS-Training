/**
 * @file    backend-libraries-behaviour.spec.ts
 * @module  Tests
 * @story   DEF-PLT-003
 *
 * In plain words: what must not change when the libraries of the HLD come in. These tests pass before the change and
 * have to pass after it: stored password hashes and issued tokens still work, and what is refused today is refused with
 * the same answer. All values are made up for the test.
 */
import { argon2Sync, createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { PasswordHasher } from '@libs/common';
import { AccessTokenService, StrictValidationPipe, ValidationFailedException } from '@libs/core';

const b64 = (bytes: Buffer): string => bytes.toString('base64').replace(/=+$/, '');

describe('DEF-PLT-003 a password hash stored before the change still works', () => {
  const salt = Buffer.alloc(16, 7);
  const tag = argon2Sync('argon2id', { message: Buffer.from('Synthetic-Pass-9'), nonce: salt, parallelism: 1, tagLength: 32, memory: 19456, passes: 2 });
  const stored = `$argon2id$v=19$m=19456,t=2,p=1$${b64(salt)}$${b64(tag)}`;

  it('accepts the right password and refuses a wrong one and a broken hash', async () => {
    const hasher = new PasswordHasher();
    expect(await hasher.verify('Synthetic-Pass-9', stored)).toBe(true);
    expect(await hasher.verify('Synthetic-Pass-8', stored)).toBe(false);
    expect(await hasher.verify('Synthetic-Pass-9', 'junk')).toBe(false);
    expect(hasher.needsRehash(stored)).toBe(false);
  });
});

describe('DEF-PLT-003 access tokens: the same ones are accepted and refused', () => {
  const key = Buffer.alloc(32, 5);
  const at = 1_900_000_000;
  const tokens = new AccessTokenService({ getKey: async () => key }, () => at * 1000, { accessTokenSeconds: 900 });
  const claims = { sub: 'u', tid: 't', sid: 's', aud: 'customer', iat: at, exp: at + 900 };
  const sign = (header: object, payload: object, secret: Buffer = key): string => {
    const input = [header, payload].map((part) => Buffer.from(JSON.stringify(part)).toString('base64url')).join('.');
    return `${input}.${createHmac('sha256', secret).update(input).digest('base64url')}`;
  };
  const HEADER = { alg: 'HS256', typ: 'JWT' };

  it('accepts a token issued before the change and issues the same bytes', async () => {
    expect(await tokens.verify(sign(HEADER, claims), 'customer')).toMatchObject({ userId: 'u', tenantId: 't', sessionId: 's' });
    expect(await tokens.issue({ userId: 'u', tenantId: 't', sessionId: 's', audience: 'customer' })).toBe(sign(HEADER, claims));
  });

  it.each([
    ['another header', sign({ ...HEADER, kid: 'x' }, claims)],
    ['no signature algorithm', sign({ alg: 'none', typ: 'JWT' }, claims)],
    ['issued in the future', sign(HEADER, { ...claims, iat: at + 60 })],
    ['ended', sign(HEADER, { ...claims, exp: at })],
    ['no end time', sign(HEADER, { ...claims, exp: undefined })],
    ['another key', sign(HEADER, claims, Buffer.alloc(32, 6))],
    ['another audience', sign(HEADER, { ...claims, aud: 'admin' })],
  ])('refuses a token with %s', async (_name, token) => {
    await expect(tokens.verify(token, 'customer')).rejects.toMatchObject({ status: 401 });
  });
});

describe('DEF-PLT-003 refused requests stay refused, with the same answer', () => {
  const pipe = new StrictValidationPipe({ body: { name: { type: 'string', max: 4 }, count: { type: 'integer', min: 1, max: 9, optional: true } } });
  const issues = (json: string): unknown => {
    try {
      pipe.transform(JSON.parse(json), { type: 'body' });
      return 'accepted';
    } catch (error) {
      expect(error).toBeInstanceOf(ValidationFailedException);
      return (error as ValidationFailedException).toBody('r').fields;
    }
  };

  it.each([
    ['four emoji are eight characters long', '{"name":"😀😀😀😀"}', [{ field: 'name', message: 'Too long.' }]],
    ['a field named __proto__', '{"name":"ab","__proto__":{"a":1}}', [{ field: '__proto__', message: 'Unknown field.' }]],
    ['a field named constructor', '{"name":"ab","constructor":1}', [{ field: 'constructor', message: 'Unknown field.' }]],
    ['unknown first, then the fields in order', '{"count":0,"x":1}', [
      { field: 'x', message: 'Unknown field.' },
      { field: 'name', message: 'Required.' },
      { field: 'count', message: 'Too small.' },
    ]],
    ['a number sent as text in a body', '{"name":"ab","count":"2"}', [{ field: 'count', message: 'Must be a whole number.' }]],
    ['null for an optional field', '{"name":"ab","count":null}', [{ field: 'count', message: 'Must be a whole number.' }]],
  ])('%s', (_name, json, fields) => {
    expect(issues(json)).toEqual(fields);
  });
});
