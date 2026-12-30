/**
 * @file    rules.ts
 * @module  Tests (production build)
 *
 * @description
 * The rules of the production check (DEF-PLT-017), kept apart from the browser so that each can be tried on a broken sample. In
 * plain words: what the policy header, the cache header and the script tags of a page response must be, and which pages the
 * check must visit. A function returns the problems it finds; an empty list is a pass.
 */

/** The policy of every page, the nonce apart. A change here is a change of the security policy and needs the owner's yes. */
export const EXPECTED_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'nonce-{nonce}' 'strict-dynamic'",
  "style-src 'self' 'nonce-{nonce}'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');

export function nonceOf(policy: string): string | null {
  return /'nonce-([^']+)'/.exec(policy)?.[1] ?? null;
}

export function policyProblems(policy: string | undefined): string[] {
  if (!policy) return ['the response has no Content-Security-Policy'];
  const nonce = nonceOf(policy);
  if (!nonce) return ['the policy has no nonce'];
  return policy.split(nonce).join('{nonce}') === EXPECTED_POLICY ? [] : [`the policy is not the expected one: ${policy}`];
}

/** A page carries the nonce of one answer, so no cache may keep it and give it again. */
export function cacheProblems(cacheControl: string | undefined): string[] {
  const value = (cacheControl ?? '').toLowerCase();
  if (/\bno-store\b/.test(value) && !/\bs-maxage\b|\bpublic\b/.test(value)) return [];
  return [`the page may be cached: Cache-Control is "${cacheControl ?? ''}"`];
}

/** Every script tag of the page carries the nonce of its own answer. */
export function scriptProblems(html: string, nonce: string): string[] {
  const tags = html.match(/<script\b[^>]*>/g) ?? [];
  if (tags.length === 0) return ['the page has no script'];
  const without = tags.filter((tag) => !tag.includes(` nonce="${nonce}"`)).length;
  return without === 0 ? [] : [`${without} of ${tags.length} script tags do not carry the nonce of this answer`];
}

export function nonceRepeatProblems(first: string | undefined, second: string | undefined): string[] {
  const a = nonceOf(first ?? '');
  const b = nonceOf(second ?? '');
  if (!a || !b) return ['a response has no nonce'];
  return a === b ? ['two requests got the same nonce'] : [];
}

/** The address pattern of a page file, given relative to src/app: groups in round brackets are not part of the address. */
export function routeOfPage(file: string): string {
  const parts = file.replaceAll('\\', '/').split('/').slice(0, -1).filter((part) => !/^\(.*\)$/.test(part));
  return `/${parts.join('/')}`;
}

/** Page files with no entry in the check, and entries with no page file. */
export function listProblems(pageFiles: readonly string[], listed: readonly string[]): string[] {
  const routes = pageFiles.map(routeOfPage);
  return [
    ...routes.filter((route) => !listed.includes(route)).map((route) => `no entry in the production check for the page ${route}`),
    ...listed.filter((route) => !routes.includes(route)).map((route) => `the production check names ${route}, which has no page file`),
  ];
}
