/**
 * @file    hf-stylesheet.spec.ts
 * @module  Frontend
 * @story   US-CUS01-007, US-CUS01-008, US-CUS01-009, US-CUS01-010
 * @subtask UX base (Task 1 of S08, no card)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the ported stylesheet defines every `cx-*` class that the four high-fidelity customer pages use, and it takes its
 * colours from the token variables (a tenant sets the tokens), never from a colour written into a rule.
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const HF = resolve(process.cwd(), '..', '..', 'docs', 'HF-Mockups', 'HighFidelity', '05-Customer');
const PAGES = [
  'HF-CUS-01-welcome.html',
  'HF-CUS-02-registration-name-and-mobile-number.html',
  'HF-CUS-03-consent.html',
  'HF-CUS-04-enter-the-code.html',
];
const CSS = resolve(process.cwd(), 'src', 'styles', 'customer.css');

function usedClasses(): string[] {
  const found = new Set<string>();
  for (const page of PAGES) {
    const html = readFileSync(resolve(HF, page), 'utf8');
    for (const m of html.matchAll(/class="([^"]*)"/g)) {
      for (const c of (m[1] ?? '').split(/\s+/)) if (c.startsWith('cx-')) found.add(c);
    }
  }
  return [...found].sort();
}

describe('HF customer stylesheet', () => {
  it('exists in src/styles/customer.css', () => {
    expect(existsSync(CSS)).toBe(true);
  });

  it('defines every cx-* class used by the four HF pages', () => {
    const css = readFileSync(CSS, 'utf8');
    const used = usedClasses();
    expect(used.length).toBeGreaterThan(20);
    const missing = used.filter((c) => !css.includes('.' + c));
    expect(missing).toEqual([]);
  });

  it('writes no colour into a rule: colours come from the token variables', () => {
    const css = readFileSync(CSS, 'utf8');
    const afterTokens = css.slice(css.indexOf('/* end of tokens */'));
    expect(css).toContain('/* end of tokens */');
    expect(afterTokens).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(afterTokens).toContain('var(--primary-500)');
  });

  it('is loaded by the global stylesheet', () => {
    const globals = readFileSync(resolve(process.cwd(), 'src', 'app', 'globals.css'), 'utf8');
    expect(globals).toContain('../styles/customer.css');
  });
});
