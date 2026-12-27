/**
 * @file    plt01-003-browser-protections.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-003
 * @subtask ST-PLT01-003-FE-06
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the four security tests of the story "Platform shows text as text and sends the project's browser protections
 * with every response", run against the built classes of the page shell (OutputEncoder, the lint settings, ShellProxy,
 * SecurityHeaderSet, SriHashes, SriCheck) and of the API (SecurityHeadersInterceptor, CorsAllowList). Run with `npm run test:unit`
 * in the front end. Results go to docs/releases/R2/sprints/S04/test-results/security/.
 */
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ESLint } from 'eslint';
import { NextRequest } from 'next/server';
import { renderToStaticMarkup } from 'react-dom/server';
import { OutputEncoder } from '../../src/components/shared/OutputEncoder';
import { SriHashes } from '../../src/lib/security/sri-hashes';
import { proxy, ShellProxy } from '../../src/proxy';
import { CorsAllowList } from '../../../backend/libs/security/src/services/cors-allow-list.service';
import { SecurityHeadersInterceptor } from '../../../backend/libs/security/src/interceptors/security-headers.interceptor';

const require = createRequire(import.meta.url);
const { SriCheck } = require('../../scripts/check-sri.cjs') as { SriCheck: new () => { run(dirs: string[]): { ok: boolean; findings: unknown[] } } };
const FRONT = fileURLToPath(new URL('../..', import.meta.url));
const ORIGINS = 'https://learn.example.test,https://admin.example.test';

/** The five protections of the criterion, as the names of the headers that carry them. */
const PROTECTIONS = ['Content-Security-Policy', 'X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Strict-Transport-Security'];

describe('US-PLT01-003 security tests', () => {
  /**
   * @tc TC-PLT01-003-S01
   * @ac AC-US-PLT01-003-01
   * @owasp A03 AC-SEC-PLT-15 (markup or script shown as text)
   * Given text that contains markup or script, when it is shown on any screen, then it is shown as text and does not run.
   */
  it('TC-PLT01-003-S01 text with markup or script is shown as text; raw markup is a lint error', async () => {
    const hostile = ['<script>alert(1)</script>', '"><img src=x onerror=alert(1)>', '<a href="javascript:alert(1)">x</a>'];
    for (const text of hostile) {
      const html = renderToStaticMarkup(<OutputEncoder text={text} />);
      expect(html).not.toMatch(/<(script|img|a)[\s>/]/i);
      expect(html.slice('<span>'.length, -'</span>'.length)).not.toMatch(/[<>]/);
    }
    const eslint = new ESLint({ cwd: FRONT, overrideConfigFile: join(FRONT, 'eslint.config.mjs') });
    const [raw] = await eslint.lintText('export const A = (p: { h: string }) => <div dangerouslySetInnerHTML={{ __html: p.h }} />;', { filePath: 'src/components/shared/Probe/Probe.tsx' });
    expect(raw?.messages.some((m) => m.ruleId === 'no-restricted-syntax')).toBe(true);
  });

  /**
   * @tc TC-PLT01-003-S02
   * @ac AC-US-PLT01-003-02
   * @owasp A05 AC-SEC-PLT-27 (header set on every response)
   * Given any response, when its headers are read, then the project's header set is present (content policy, no content-type
   * guessing, frame protection, referrer policy, transport policy).
   */
  it('TC-PLT01-003-S02 every response of the page shell and of the API carries the five protections, also a refusal and an error answer', async () => {
    process.env.ALLOWED_ORIGINS = ORIGINS;
    const shellAnswers = [
      await proxy(new NextRequest('https://learn.example.test/learn')),
      await proxy(new NextRequest('https://learn.example.test/api/x', { method: 'POST', headers: { origin: 'https://evil.example.test' } })),
    ];
    for (const res of shellAnswers) for (const h of PROTECTIONS) expect(res.headers.get(h), h).toBeTruthy();
    const csp = shellAnswers[0]?.headers.get('Content-Security-Policy') ?? '';
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).not.toMatch(/unsafe-inline|unsafe-eval/);
    const sent: Record<string, string> = {};
    const res = { setHeader: (n: string, v: string) => { sent[n] = v; }, removeHeader: () => undefined };
    const ctx = { switchToHttp: () => ({ getResponse: () => res }) } as never;
    const failing = { handle: () => { throw new Error('route failed'); } };
    expect(() => new SecurityHeadersInterceptor().intercept(ctx, failing as never)).toThrow('route failed');
    for (const h of PROTECTIONS) expect(sent[h], h).toBeTruthy();
    expect(sent['X-Content-Type-Options']).toBe('nosniff');
  });

  /**
   * @tc TC-PLT01-003-S03
   * @ac AC-US-PLT01-003-03
   * @owasp A05 AC-SEC-PLT-28 (origin not on the list is refused)
   * Given a request from an origin that is not on the allow-list, when it is made, then it is refused.
   */
  it('TC-PLT01-003-S03 a request from an origin that is not on the list is refused by the page shell and by the API, from the same list', async () => {
    const shell = ShellProxy.fromSetting(ORIGINS);
    const api = CorsAllowList.fromSetting(ORIGINS);
    for (const origin of ['https://evil.example.test', 'https://learn.example.test.evil.test', 'null', 'http://learn.example.test']) {
      const refusal = shell.checkOrigin(new Request('https://learn.example.test/api/x', { method: 'DELETE', headers: { origin } }));
      expect(refusal?.status, origin).toBe(403);
      expect(((await refusal?.json()) as { code: string }).code).toBe('ORIGIN_NOT_ALLOWED');
      expect(api.isAllowed(origin), origin).toBe(false);
    }
    for (const origin of ORIGINS.split(',')) {
      expect(shell.checkOrigin(new Request('https://learn.example.test/api/x', { method: 'POST', headers: { origin } }))).toBeNull();
      expect(api.isAllowed(origin)).toBe(true);
    }
  });

  /**
   * @tc TC-PLT01-003-S04
   * @ac AC-US-PLT01-003-04
   * @owasp A08 AC-SEC-PLT-52 (cross-origin script and style carry a hash)
   * Given a page that loads a script or style from another origin, when it is loaded, then the page names the expected hash and a
   * changed file is refused by the browser.
   */
  it('TC-PLT01-003-S04 an outside script or style needs its written hash; a page without it fails the build check; a changed file does not match', () => {
    const url = 'https://cdn.example.test/lib/widget.min.js';
    const original = new TextEncoder().encode('console.log("widget v1");');
    const hashes = new SriHashes({ [url]: SriHashes.compute(original) });
    const tag = hashes.forUrl(url);
    expect(tag?.integrity).toMatch(/^sha384-/);
    expect(tag?.crossOrigin).toBe('anonymous');
    expect(() => hashes.forUrl('https://cdn.example.test/lib/unlisted.js')).toThrow();
    expect(hashes.matches(url, original)).toBe(true);
    expect(hashes.matches(url, new TextEncoder().encode('console.log("widget v1 with a backdoor");'))).toBe(false);
    const dir = mkdtempSync(join(tmpdir(), 'sri-s04-'));
    try {
      writeFileSync(join(dir, 'ok.html'), `<script src="${url}" integrity="${tag?.integrity}" crossorigin="anonymous"></script>`);
      expect(new SriCheck().run([dir]).ok).toBe(true);
      writeFileSync(join(dir, 'bad.html'), `<script src="${url}"></script>`);
      expect(new SriCheck().run([dir]).ok).toBe(false);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
    expect(new SriCheck().run([join(FRONT, 'src'), join(FRONT, 'public')]).ok).toBe(true);
  });
});
