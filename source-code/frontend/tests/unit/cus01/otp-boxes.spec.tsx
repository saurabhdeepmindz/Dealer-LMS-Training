/**
 * @file    otp-boxes.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-010
 * @subtask ST-CUS01-010-FE-03
 * @hf      HF-CUS-04-enter-the-code.html (cx-otp, cx-otp-box; states main, code-expired, too-many-wrong-codes)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: six single-digit boxes that carry the digits of the code; typing moves on, backspace goes back, a pasted code
 * fills the boxes and anything that is not a digit is dropped.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { OtpBoxes, typeDigit, goBack, pasteCode } from '@/features/auth/components/OtpBoxes';
import { LanguageStore } from '@/store/language.store';

const memory = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) }; };
const html = (props: Partial<Parameters<typeof OtpBoxes>[0]> = {}, lang: 'en' | 'hi' = 'en'): string =>
  renderToStaticMarkup(<OtpBoxes value="" onChange={() => undefined} store={new LanguageStore(memory(), lang)} {...props} />);

describe('OtpBoxes markup', () => {
  it('draws six empty numeric boxes with their labels (main state)', () => {
    const out = html();
    expect(out.startsWith('<div class="cx-otp" id="otp">')).toBe(true);
    for (let n = 1; n <= 6; n++) expect(out).toContain(`aria-label="Digit ${n}"`);
    expect(out.match(/class="cx-otp-box"/g)).toHaveLength(6);
    expect(out.match(/inputMode="numeric"/g)).toHaveLength(6);
    expect(out.match(/maxLength="1"/g)).toHaveLength(6);
    expect(out).not.toContain('disabled');
  });

  it('shows each digit in its own box', () => {
    const out = html({ value: '482159' });
    ['4', '8', '2', '1', '5', '9'].forEach((d, i) => expect(out).toContain(`aria-label="Digit ${i + 1}" value="${d}"`));
  });

  it('shows the boxes as off and disabled for an expired code, with the digits kept (code-expired)', () => {
    const out = html({ value: '482159', off: true });
    expect(out).toContain('class="cx-otp off"');
    expect(out.match(/disabled=""/g)).toHaveLength(6);
    expect(out).toContain('value="4"');
  });

  it('shows the boxes as bad and off when the wrong codes are too many (too-many-wrong-codes)', () => {
    const out = html({ bad: true, off: true });
    expect(out).toContain('class="cx-otp bad off"');
  });

  it('marks a wrong code as bad and keeps the boxes usable', () => {
    const out = html({ bad: true, value: '111111' });
    expect(out).toContain('class="cx-otp bad"');
    expect(out).not.toContain('disabled');
    expect(out).toContain('aria-invalid="true"');
  });

  it('uses the Hindi label of a digit when the language is Hindi', () => {
    expect(html({}, 'hi')).not.toContain('aria-label="Digit 1"');
  });

  it('shows a value with markup as nothing (only digits are drawn)', () => {
    const out = html({ value: '<b>1</b>' });
    expect(out).not.toContain('<b>');
    expect(out).toContain('aria-label="Digit 1" value="1"');
  });
});

describe('OtpBoxes typing', () => {
  it('puts a digit in its box and moves on to the next', () => {
    expect(typeDigit('', 0, '4')).toEqual({ value: '4', focus: 1 });
    expect(typeDigit('48', 2, '2')).toEqual({ value: '482', focus: 3 });
  });

  it('stays on the last box after the sixth digit', () => {
    expect(typeDigit('48215', 5, '9')).toEqual({ value: '482159', focus: 5 });
  });

  it('replaces a digit when a box in the middle is typed over', () => {
    expect(typeDigit('482159', 1, '7')).toEqual({ value: '472159', focus: 2 });
  });

  it('ignores a letter or a symbol and keeps the focus', () => {
    expect(typeDigit('48', 2, 'a')).toEqual({ value: '48', focus: 2 });
    expect(typeDigit('48', 2, '<')).toEqual({ value: '48', focus: 2 });
  });

  it('takes only the last digit when a box gets more than one', () => {
    expect(typeDigit('', 0, '45')).toEqual({ value: '5', focus: 1 });
  });

  it('does not leave a gap when a box after the next one is typed', () => {
    expect(typeDigit('4', 3, '9')).toEqual({ value: '49', focus: 2 });
  });
});

describe('OtpBoxes backspace', () => {
  it('clears the box and stays when the box has a digit', () => {
    expect(goBack('482', 2)).toEqual({ value: '48', focus: 2 });
  });

  it('goes back to the box before and clears it when the box is empty', () => {
    expect(goBack('48', 2)).toEqual({ value: '4', focus: 1 });
  });

  it('does nothing in the first empty box', () => {
    expect(goBack('', 0)).toEqual({ value: '', focus: 0 });
  });
});

describe('OtpBoxes paste', () => {
  it('fills all six boxes from a pasted code and moves focus to the last', () => {
    expect(pasteCode('482159')).toEqual({ value: '482159', focus: 5 });
  });

  it('keeps digits only, so a code with spaces or a dash is accepted', () => {
    expect(pasteCode(' 482-159 ')).toEqual({ value: '482159', focus: 5 });
  });

  it('cuts a longer text at six digits', () => {
    expect(pasteCode('48215977')).toEqual({ value: '482159', focus: 5 });
  });

  it('fills a part of the boxes from a short paste and focuses the next empty box', () => {
    expect(pasteCode('48')).toEqual({ value: '48', focus: 2 });
  });

  it('ignores a paste that has no digit', () => {
    expect(pasteCode('abc<script>')).toEqual({ value: '', focus: 0 });
    expect(pasteCode(undefined as never)).toEqual({ value: '', focus: 0 });
  });
});
