/**
 * @file    check-sri.spec.ts
 * @module  Frontend
 * @story   US-PLT01-003
 * @subtask ST-PLT01-003-FE-06
 * @tc      TC-PLT01-003-S04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the build check finds every script or style that is loaded from another origin without a hash and the
 * cross-origin setting, and every script made by code at run time; the code of the front end holds none.
 */
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { SriCheck } = require('../../scripts/check-sri.cjs') as { SriCheck: new () => { run(dirs: string[]): { ok: boolean; findings: { file: string; problem: string }[] } } };
const FRONT = fileURLToPath(new URL('../..', import.meta.url));
const hash = 'sha384-OLBgp1GsljhM2TJ+sbHjaiH9txEUvgdDTAzHv2P24donTt6/529l+9Ua0vFImLlb';

let dir = '';
beforeEach(() => { dir = mkdtempSync(join(tmpdir(), 'sri-')); });
afterEach(() => { rmSync(dir, { recursive: true, force: true }); });
const put = (name: string, text: string): void => {
  mkdirSync(join(dir, name, '..'), { recursive: true });
  writeFileSync(join(dir, name), text);
};
const run = () => new SriCheck().run([dir]);

describe('SriCheck', () => {
  it('passes a page whose outside script and style carry a hash and the cross-origin setting', () => {
    put('a.html', `<script src="https://cdn.example.test/a.js" integrity="${hash}" crossorigin="anonymous"></script><link rel="stylesheet" href="https://cdn.example.test/a.css" integrity="${hash}" crossorigin="anonymous">`);
    put('b.tsx', `export const B = () => <script src="https://cdn.example.test/b.js" integrity="${hash}" crossOrigin="anonymous" />;`);
    expect(run()).toEqual({ ok: true, findings: [] });
  });

  it('passes files of the site itself and links that are not styles or scripts', () => {
    put('a.html', '<script src="/_next/static/app.js"></script><link rel="stylesheet" href="/app.css"><a href="https://other.example.test/page">x</a><link rel="icon" href="https://cdn.example.test/i.png">');
    expect(run().ok).toBe(true);
  });

  it.each([
    ['a script with no hash', '<script src="https://cdn.example.test/a.js"></script>'],
    ['a script with a hash but no cross-origin setting', `<script src="https://cdn.example.test/a.js" integrity="${hash}"></script>`],
    ['a style with no hash', '<link rel="stylesheet" href="https://cdn.example.test/a.css">'],
    ['a protocol-relative script', '<script src="//cdn.example.test/a.js"></script>'],
    ['a script in a component with no hash', 'export const A = () => <script src="https://cdn.example.test/a.js" />;'],
    ['a next/script with no hash', 'export const A = () => <Script src="https://cdn.example.test/a.js" strategy="afterInteractive" />;'],
    ['a script made by code', 'const s = document.createElement("script"); s.src = u; document.head.appendChild(s);'],
    ['a style that is imported from another origin', '@import url("https://cdn.example.test/a.css");'],
  ])('finds %s', (_n, text) => {
    put('x.tsx', text);
    const r = run();
    expect(r.ok).toBe(false);
    expect(r.findings).toHaveLength(1);
    expect(r.findings[0]?.file).toContain('x.tsx');
  });

  it('names the file and what is wrong, never the whole line', () => {
    put('sub/y.html', '<script src="https://cdn.example.test/a.js?token=SECRET123"></script>');
    const r = run();
    expect(r.findings[0]?.problem).toMatch(/hash|integrity/i);
    expect(JSON.stringify(r)).not.toContain('SECRET123');
  });

  it('the code of the front end holds no outside script or style without a hash', () => {
    expect(new SriCheck().run([join(FRONT, 'src'), join(FRONT, 'public')])).toEqual({ ok: true, findings: [] });
  });

  it('as a command: exit code 0 when clean, 1 when a finding exists', () => {
    const { spawnSync } = require('node:child_process') as typeof import('node:child_process');
    const script = join(FRONT, 'scripts', 'check-sri.cjs');
    put('ok.html', '<p>hello</p>');
    expect(spawnSync(process.execPath, [script, dir]).status).toBe(0);
    put('bad.html', '<script src="https://cdn.example.test/a.js"></script>');
    const bad = spawnSync(process.execPath, [script, dir], { encoding: 'utf8' });
    expect(bad.status).toBe(1);
    expect(bad.stdout + bad.stderr).toContain('bad.html');
  });
});
