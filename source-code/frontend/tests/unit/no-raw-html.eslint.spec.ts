/**
 * @file    no-raw-html.eslint.spec.ts
 * @module  Frontend
 * @story   US-PLT01-003
 * @subtask ST-PLT01-003-FE-02
 * @tc      TC-PLT01-003-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the lint settings of the front end refuse the ways of putting raw markup on a page (dangerouslySetInnerHTML,
 * innerHTML and outerHTML, insertAdjacentHTML, document.write), and the code of the front end holds none of them.
 */
import { ESLint } from 'eslint';
import { fileURLToPath } from 'node:url';

const cwd = fileURLToPath(new URL('../..', import.meta.url));
const eslint = new ESLint({ cwd, overrideConfigFile: fileURLToPath(new URL('../../eslint.config.mjs', import.meta.url)) });

async function rawHtmlMessages(code: string, filePath = 'src/components/shared/Probe/Probe.tsx'): Promise<string[]> {
  const [result] = await eslint.lintText(code, { filePath });
  return (result?.messages ?? []).filter((m) => m.ruleId === 'no-restricted-syntax').map((m) => m.message);
}

describe('NoRawHtmlRule (eslint.config.mjs)', () => {
  it.each([
    ['dangerouslySetInnerHTML', 'export const A = (p: { h: string }) => <div dangerouslySetInnerHTML={{ __html: p.h }} />;'],
    ['an innerHTML assignment', 'export function f(el: HTMLElement, h: string) { el.innerHTML = h; }'],
    ['an outerHTML assignment', 'export function f(el: HTMLElement, h: string) { el.outerHTML = h; }'],
    ['insertAdjacentHTML', 'export function f(el: HTMLElement, h: string) { el.insertAdjacentHTML("beforeend", h); }'],
    ['document.write', 'export function f(h: string) { document.write(h); }'],
  ])('refuses %s', async (_n, code) => {
    const found = await rawHtmlMessages(code);
    expect(found.length).toBeGreaterThan(0);
    expect(found[0]).toContain('OutputEncoder');
  });

  it('lets a normal component through', async () => {
    expect(await rawHtmlMessages('export const A = (p: { t: string }) => <p>{p.t}</p>;')).toEqual([]);
  });

  it('the code of the front end holds no raw HTML', async () => {
    const results = await eslint.lintFiles(['src/**/*.{ts,tsx}']);
    const bad = results.flatMap((r) => r.messages.filter((m) => m.ruleId === 'no-restricted-syntax').map(() => r.filePath));
    expect(bad).toEqual([]);
  });
});
