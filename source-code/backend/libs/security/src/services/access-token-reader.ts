/**
 * @file    access-token-reader.ts
 * @module  Security
 * @fix     DEF-PLT-010
 *
 * In plain words: the access token of a request: the Authorization header, or else the `access_token` cookie the
 * contract names. A header that is there but wrong is not replaced by the cookie.
 */
const BEARER = /^Bearer ([A-Za-z0-9._~+/=-]{1,4096})$/;
const PLAIN = /^[A-Za-z0-9._~+/=-]{1,4096}$/;

export const ACCESS_COOKIE_NAME = 'access_token';

export function readAccessToken(headers: { readonly authorization?: unknown; readonly cookie?: unknown } | undefined): string | undefined {
  const header = headers?.authorization;
  if (header !== undefined) return typeof header === 'string' ? BEARER.exec(header)?.[1] : undefined;
  const cookie = typeof headers?.cookie === 'string' ? headers.cookie : '';
  const found = cookie.split(';').map((part) => part.trim()).filter((part) => part.startsWith(`${ACCESS_COOKIE_NAME}=`));
  // two cookies of this name: which one is meant cannot be told, so neither is used
  if (found.length !== 1) return undefined;
  const value = found[0]!.slice(ACCESS_COOKIE_NAME.length + 1);
  return PLAIN.test(value) ? value : undefined;
}
