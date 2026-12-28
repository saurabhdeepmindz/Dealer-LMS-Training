/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/lib/use-text.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-11
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action new  @kind lib
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

/**
 * Class RTM: ST-CUS01-007-FE-11 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class UseText
 * In plain words: Reads a screen text by its key in the chosen language.
 * @dependencies LanguageStore.current (ST-CUS01-007-FE-21)
 */
import { useSyncExternalStore } from 'react';
import { authTextEn } from '@/resources/en/auth';
import { authTextHi } from '@/resources/hi/auth';
import { statesTextEn } from '@/resources/en/states';
import { statesTextHi } from '@/resources/hi/states';
import { menuTextEn } from '@/resources/en/menu';
import { menuTextHi } from '@/resources/hi/menu';
import { idleTextEn } from '@/resources/en/idle';
import { idleTextHi } from '@/resources/hi/idle';
import { homeTextEn } from '@/resources/en/programme-home';
import { homeTextHi } from '@/resources/hi/programme-home';
import { lessonTextEn } from '@/resources/en/programme-lesson';
import { lessonTextHi } from '@/resources/hi/programme-lesson';
import { stageTextEn } from '@/resources/en/programme-stage';
import { stageTextHi } from '@/resources/hi/programme-stage';
import { vehicleTextEn } from '@/resources/en/programme-vehicle';
import { vehicleTextHi } from '@/resources/hi/programme-vehicle';
import { languageStore, type Language, type LanguageStore } from '@/store/language.store';

export type TextParams = Readonly<Record<string, string | number>>;
export type TFunction = (key: string, params?: TextParams) => string;

/** The tables of each language, kept as they are (not copied) so a table that changes is read as it is. */
const SOURCES: Readonly<Record<Language, ReadonlyArray<Readonly<Record<string, string>>>>> = { en: [authTextEn, statesTextEn, menuTextEn, idleTextEn, homeTextEn, lessonTextEn, vehicleTextEn, stageTextEn], hi: [authTextHi, statesTextHi, menuTextHi, idleTextHi, homeTextHi, lessonTextHi, vehicleTextHi, stageTextHi] };

function lookup(language: Language, key: string): string | undefined {
  for (const table of SOURCES[language]) {
    const text = table[key];
    if (text !== undefined) return text;
  }
  return undefined;
}
const reported = new Set<string>();
let reporter: ((entry: string) => void) | null = null;

/** Replace the way a missing text is logged (the tests use it); null restores the default. The entry holds the language and key only. */
export function setMissingReporter(fn: ((entry: string) => void) | null): void {
  reporter = fn;
  reported.clear();
}

function reportOnce(language: Language, key: string): void {
  const entry = `${language}:${key}`;
  if (reported.has(entry)) return;
  reported.add(entry);
  (reporter ?? ((e: string) => console.warn(`text missing: ${e}`)))(entry);
}

/** The text of `key` in `language`; English when the table of the language lacks it; the key itself when no table has it. */
export function translate(language: Language, key: string, params?: TextParams): string {
  const own = lookup(language, key);
  const text = own ?? lookup('en', key);
  if (own === undefined) reportOnce(language, key);
  if (text === undefined) return key;
  return params ? text.replace(/\{([A-Za-z]+)\}/g, (hole, name: string) => (name in params ? String(params[name]) : hole)) : text;
}

/** A text function that reads the language of the store each time it is called. */
export function makeText(store: Pick<LanguageStore, 'current'> = languageStore): TFunction {
  return (key, params) => translate(store.current(), key, params);
}

/** UseText.useText: the text function of the screen; the screen draws again when the language changes. */
export function useText(store: LanguageStore = languageStore): TFunction {
  const language = useSyncExternalStore(store.subscribe, () => store.current(), () => store.current());
  return (key, params) => translate(language, key, params);
}

/** The language of the store as a hook. */
export function useLanguage(store: LanguageStore = languageStore): Language {
  return useSyncExternalStore(store.subscribe, () => store.current(), () => store.current());
}

/** The two parts of a text around `{slot}`, so a caller can put an element (a bold name) between them; null when the slot is missing. */
export function splitSlot(text: string, slot: string): [string, string] | null {
  const at = text.indexOf(`{${slot}}`);
  return at < 0 ? null : [text.slice(0, at), text.slice(at + slot.length + 2)];
}
