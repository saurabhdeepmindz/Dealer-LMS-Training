/**
 * @file    hf.ts
 * @module  Frontend
 * @story   US-CUS01-007
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: reads a high-fidelity (HF) page and gives the class names and the texts of one of its states, so a test can check
 * that the markup of a screen carries the same classes and the same texts (the pixel comparison needs a browser and is not run).
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const DIR = fileURLToPath(new URL('../../../../../../docs/HF-Mockups/HighFidelity/05-Customer/', import.meta.url));

/** The inner markup of one state (data-view) of an HF page. */
export function hfView(file: string, view: string): string {
  const html = readFileSync(DIR + file, 'utf8');
  const parts = html.split('<div data-view="').slice(1);
  const part = parts.find((p) => p.startsWith(`${view}"`));
  if (!part) throw new Error(`no state ${view} in ${file}`);
  return part.slice(part.indexOf('>') + 1).split('</main>')[0]!.split('<script')[0]!;
}

const ENTITIES: Record<string, string> = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#x27;': "'", '&#39;': "'", '&nbsp;': ' ' };
export const decode = (s: string): string => s.replace(/&(amp|lt|gt|quot|nbsp|#x27|#39);/g, (m) => ENTITIES[m] ?? m);

/** The plain text lines of some markup (tags, svg and reference tags removed). */
export function textLines(html: string): string[] {
  return decode(
    html
      .replace(/<svg[\s\S]*?<\/svg>/g, '')
      .replace(/<span class="cx-ref">[\s\S]*?<\/span>/g, '')
      .replace(/<[^>]+>/g, '\n'),
  )
    .split('\n')
    .map((l) => l.replace(/\s*\(K-[A-Z]\d+\)/g, '').replace(/\s+/g, ' ').trim())
    .filter((l) => l.length > 1);
}

export function classNames(html: string): string[] {
  return [...new Set([...html.matchAll(/class="([^"]*)"/g)].flatMap((m) => m[1]!.split(/\s+/)).filter(Boolean))];
}

/** Every class of the HF state is in the markup, and every text of the HF state is in the text (except the ones named to be ignored). */
export function expectLikeHf(markup: string, file: string, view: string, ignore: { texts?: RegExp[]; classes?: RegExp[] } = {}): void {
  const hf = hfView(file, view);
  const ours = classNames(markup);
  const missingClasses = classNames(hf).filter((c) => !ours.includes(c) && !(ignore.classes ?? []).some((r) => r.test(c)) && !/^(cx-head|cx-ref|cx-lang|cx-logo|cx-menu|cx-back|ic$)/.test(c));
  expect(missingClasses).toEqual([]);
  const text = textLines(markup).join(' ');
  const missingTexts = textLines(hf).filter((l) => !text.includes(l) && !(ignore.texts ?? []).some((r) => r.test(l)));
  expect(missingTexts).toEqual([]);
}
