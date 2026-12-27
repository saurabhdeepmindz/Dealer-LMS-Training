/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/OtpBoxes/OtpBoxes.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-010-FE-03
 * @story US-CUS01-010
 * @contract none
 * @slice 10  @action new  @kind component
 * @hf HF-CUS-04-enter-the-code.html  (states: main, code-expired, too-many-wrong-codes)
 */

'use client';

import { useRef, type ClipboardEvent, type KeyboardEvent, type ReactElement } from 'react';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import { onlyDigits } from '@/features/auth/schemas/codeSchema';

const BOXES = 6;
export interface OtpChange { readonly value: string; readonly focus: number }

/** A digit is typed in a box: only a digit is taken (the last one if more came), and focus moves on. No gap is left. */
export function typeDigit(value: string, index: number, typed: string): OtpChange {
  const digit = onlyDigits(typed).slice(-1);
  if (digit === '') return { value, focus: index };
  const at = Math.min(index, value.length);
  const next = (value.slice(0, at) + digit + value.slice(at + 1)).slice(0, BOXES);
  return { value: next, focus: Math.min(at + 1, BOXES - 1) };
}

/** Backspace clears the box, or goes back one box and clears it when the box is empty. */
export function goBack(value: string, index: number): OtpChange {
  if (index < value.length) return { value: value.slice(0, index), focus: index };
  const at = Math.max(0, Math.min(index, value.length) - 1);
  return { value: value.slice(0, at), focus: at };
}

/** onPaste: keep digits only, fill up to six boxes and move focus to the last filled (or the next empty) box. */
export function pasteCode(text: string): OtpChange {
  const value = onlyDigits(text);
  return { value, focus: value === '' ? 0 : Math.min(value.length, BOXES - 1) };
}

export interface OtpBoxesProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  /** The code was not right: the boxes show the error border. */
  readonly bad?: boolean;
  /** The boxes cannot be used (expired code, too many wrong codes, or a call is running). */
  readonly off?: boolean;
  readonly store?: LanguageStore;
}

/**
 * Class RTM: ST-CUS01-010-FE-03 | US-CUS01-010 | none | criteria none of its own (platform controls apply)
 * @class OtpBoxes
 * In plain words: Draws cx-otp, cx-otp-box (bad, dis) of the screen (CUS-04 Code expired; CUS-04 Enter the code (main); CUS-04 Too many wrong codes). All text comes from UseText.
 * @dependencies none beyond the platform base
 */
export function OtpBoxes({ value, onChange, bad, off, store = languageStore }: OtpBoxesProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = onlyDigits(value);
  const apply = (c: OtpChange): void => {
    onChange(c.value);
    refs.current[c.focus]?.focus();
  };
  const onKey = (i: number) => (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key !== 'Backspace') return;
    e.preventDefault();
    apply(goBack(digits, i));
  };
  const onPaste = (e: ClipboardEvent<HTMLInputElement>): void => {
    e.preventDefault();
    apply(pasteCode(e.clipboardData.getData('text')));
  };
  const cls = ['cx-otp', bad ? 'bad' : '', off ? 'off' : ''].filter(Boolean).join(' ');
  return (
    <div className={cls} id="otp">
      {Array.from({ length: BOXES }, (_, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className="cx-otp-box"
          inputMode="numeric"
          maxLength={1}
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          aria-label={t('auth.code.digit', { n: String(i + 1) })}
          aria-invalid={bad ? true : undefined}
          value={digits[i] ?? ''}
          disabled={off}
          onChange={(e) => apply(typeDigit(digits, i, e.target.value))}
          onKeyDown={onKey(i)}
          onPaste={onPaste}
        />
      ))}
    </div>
  );
}
