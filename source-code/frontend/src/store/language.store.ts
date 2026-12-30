/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/store/language.store.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-21
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action new  @kind store
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

import { createStore } from 'zustand/vanilla';
import { readsCurrent } from '@/lib/reads-current';

export type Language = 'en' | 'hi';

/** The small part of a browser storage object that the store needs (a fake is used in the tests). */
export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

const KEY = 'cx-language';

function isLanguage(value: unknown): value is Language {
  return value === 'en' || value === 'hi';
}

/** The device storage when there is one (never fails; a missing or blocked storage means no storage). */
export function deviceStorage(): KeyValueStorage | null {
  try {
    return typeof window !== 'undefined' && window.localStorage ? window.localStorage : null;
  } catch {
    return null;
  }
}

/**
 * Class RTM: ST-CUS01-007-FE-21 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class LanguageStore
 * In plain words: Holds the chosen language in browser memory.
 * @dependencies UseText (ST-CUS01-007-FE-11)
 */
export class LanguageStore {
  /** The Zustand store: a part reads it with useStore. */
  readonly api = readsCurrent(createStore<{ readonly language: Language }>(() => ({ language: 'en' })));

  constructor(private readonly storage: KeyValueStorage | null = null, requested?: string | null) {
    this.api.setState({ language: [requested, this.stored()].find(isLanguage) ?? 'en' });
  }

  /** LanguageStore.set: keeps en or hi and tells every reader; any other value changes nothing. */
  set(language: unknown): Language {
    if (!isLanguage(language) || language === this.current()) return this.current();
    try {
      this.storage?.setItem(KEY, language);
    } catch {
      // a blocked storage only means the choice is not kept for the next visit
    }
    this.api.setState({ language });
    return this.current();
  }

  /** LanguageStore.current: the stored language; default is the language the address asked for, then English. */
  current(): Language {
    return this.api.getState().language;
  }

  subscribe = (listener: () => void): (() => void) => this.api.subscribe(() => listener());

  private stored(): string | null {
    try {
      return this.storage?.getItem(KEY) ?? null;
    } catch {
      return null;
    }
  }
}

/** The one store of the running screens; it reads the device storage in the browser. */
export const languageStore = new LanguageStore(deviceStorage());
