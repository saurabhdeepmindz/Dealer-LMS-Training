/**
 * @file    proxy.spec.ts
 * @module  Frontend
 * @story   US-PLT01-003
 * @subtask ST-PLT01-003-FE-04
 * @tc      TC-PLT01-003-S02, TC-PLT01-003-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the page shell's proxy puts the header set with a new nonce on every response, and refuses a state-changing
 * request whose origin is not on the written list (closed by default) with the standard failure body.
 */
import { NextRequest } from 'next/server';
import { proxy, ShellProxy } from '../../src/proxy';

const ALLOWED = 'https://learn.example.test,https://admin.example.test';
const shell = ShellProxy.fromSetting(ALLOWED);
const req = (method: string, headers: Record<string, string> = {}) => new Request('https://learn.example.test/api/x', { method, headers });

describe('ShellProxy.applyHeaders', () => {
  it('sets the full header set on the response and returns the nonce it used, the same one in the content policy', () => {
    const res = new Response('x');
    const nonce = shell.applyHeaders(res);
    expect(res.headers.get('Content-Security-Policy')).toContain(`'nonce-${nonce}'`);
    for (const h of ['X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Strict-Transport-Security', 'Permissions-Policy']) {
      expect(res.headers.get(h)).toBeTruthy();
    }
  });

  it('uses a new nonce for each response', () => {
    const a = shell.applyHeaders(new Response('x'));
    const b = shell.applyHeaders(new Response('x'));
    expect(a).not.toBe(b);
  });

  it('overwrites a weaker value that was set before', () => {
    const res = new Response('x', { headers: { 'X-Frame-Options': 'ALLOWALL' } });
    shell.applyHeaders(res);
    expect(res.headers.get('X-Frame-Options')).toBe('DENY');
  });
});

describe('ShellProxy.checkOrigin', () => {
  it('lets a read through without looking at the origin', () => {
    for (const m of ['GET', 'HEAD', 'OPTIONS']) expect(shell.checkOrigin(req(m, { origin: 'https://evil.example.test' }))).toBeNull();
  });

  it('lets a state-changing request through when its origin is on the list', () => {
    for (const m of ['POST', 'PUT', 'PATCH', 'DELETE']) expect(shell.checkOrigin(req(m, { origin: 'https://learn.example.test' }))).toBeNull();
  });

  it.each([
    ['another origin', { origin: 'https://evil.example.test' }],
    ['a look-alike host', { origin: 'https://learn.example.test.evil.test' }],
    ['the null origin', { origin: 'null' }],
    ['plain http', { origin: 'http://learn.example.test' }],
    ['no origin from another site', { 'sec-fetch-site': 'cross-site' }],
    ['no origin from a sibling site', { 'sec-fetch-site': 'same-site' }],
  ])('refuses a state-changing request with %s: 403 standard body, nothing echoed', async (_n, headers) => {
    const refusal = shell.checkOrigin(req('POST', headers as Record<string, string>));
    expect(refusal?.status).toBe(403);
    const body = (await refusal!.json()) as Record<string, unknown>;
    expect(Object.keys(body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    expect(body.code).toBe('ORIGIN_NOT_ALLOWED');
    expect(JSON.stringify(body)).not.toContain('evil');
    expect(refusal!.headers.get('Content-Security-Policy')).toBeTruthy();
  });

  it('lets a request with no origin through when the browser says it is the same origin or the user typed it', () => {
    expect(shell.checkOrigin(req('POST', { 'sec-fetch-site': 'same-origin' }))).toBeNull();
    expect(shell.checkOrigin(req('POST', { 'sec-fetch-site': 'none' }))).toBeNull();
    expect(shell.checkOrigin(req('POST'))).toBeNull();
  });

  it('an empty list refuses every state-changing request that names an origin (closed by default)', () => {
    const closed = ShellProxy.fromSetting(undefined);
    expect(closed.checkOrigin(req('POST', { origin: 'https://learn.example.test' }))?.status).toBe(403);
  });

  it('refuses a bad list in the setting at start', () => {
    expect(() => ShellProxy.fromSetting('*')).toThrow();
    expect(() => ShellProxy.fromSetting('https://a.test/path')).toThrow();
  });
});

describe('proxy (the Next entry)', () => {
  const OLD = process.env.ALLOWED_ORIGINS;
  beforeEach(() => { process.env.ALLOWED_ORIGINS = ALLOWED; });
  afterAll(() => { if (OLD === undefined) delete process.env.ALLOWED_ORIGINS; else process.env.ALLOWED_ORIGINS = OLD; });

  it('answers a page request with the header set and hands the nonce to the page', async () => {
    const res = await proxy(new NextRequest('https://learn.example.test/learn'));
    const nonce = /'nonce-([^']+)'/.exec(res.headers.get('Content-Security-Policy') ?? '')?.[1];
    expect(nonce).toBeTruthy();
    expect(res.headers.get('x-middleware-request-x-nonce')).toBe(nonce);
  });

  it('refuses a cross-origin write with 403 and the header set', async () => {
    const res = await proxy(new NextRequest('https://learn.example.test/api/x', { method: 'POST', headers: { origin: 'https://evil.example.test' } }));
    expect(res.status).toBe(403);
    expect(res.headers.get('X-Frame-Options')).toBe('DENY');
  });

  it('does not let a caller choose the nonce through a request header', async () => {
    const res = await proxy(new NextRequest('https://learn.example.test/learn', { headers: { 'x-nonce': 'attackerchosennonce1234567890' } }));
    expect(res.headers.get('Content-Security-Policy')).not.toContain('attackerchosen');
  });
});
