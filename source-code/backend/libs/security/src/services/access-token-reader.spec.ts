/**
 * @file    access-token-reader.spec.ts
 * @module  Security
 * @story   DEF-PLT-010
 *
 * In plain words: the access token is read from the Authorization header, or else from the access_token cookie.
 */
import { describe, expect, it } from 'vitest';
import { readAccessToken } from './access-token-reader.js';

describe('DEF-PLT-010 readAccessToken', () => {
  it('reads the header, and the cookie when there is no header', () => {
    expect(readAccessToken({ authorization: 'Bearer abc.def' })).toBe('abc.def');
    expect(readAccessToken({ cookie: 'a=1; access_token=abc.def; b=2' })).toBe('abc.def');
  });
  it('does not fall back to the cookie when a header is there but wrong', () => {
    expect(readAccessToken({ authorization: 'Basic x', cookie: 'access_token=abc' })).toBeUndefined();
    expect(readAccessToken({ authorization: ['Bearer a'], cookie: 'access_token=abc' })).toBeUndefined();
  });
  it('gives nothing for no cookie, a bad value, a cookie of another name, or two of the name', () => {
    for (const cookie of [undefined, '', 'xaccess_token=abc', 'access_token=', 'access_token=a b', 'access_token=a; access_token=b']) expect(readAccessToken({ cookie })).toBeUndefined();
  });
});
