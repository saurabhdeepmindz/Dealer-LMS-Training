/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/store/registration-draft.store.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-008-FE-10
 * @story US-CUS01-008
 * @contract none
 * @slice 8  @action new  @kind store
 * @hf HF-CUS-02-registration-name-and-mobile-number.html  (states: main, mobile-number-already-registered, text-message-could-not-be-sent)
 */

/** The small part of a tab storage object that the store needs. */
import { createStore } from 'zustand/vanilla';

export interface DraftStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface RegistrationDraft {
  readonly name: string;
  readonly mobile: string;
  readonly agreed: boolean;
  readonly messages: boolean;
  readonly improveLessons: boolean;
  readonly registrationId?: string;
  readonly maskedMobile?: string;
  readonly resendAfterSeconds?: number;
}

const KEY = 'cx-registration-draft';
const EMPTY: RegistrationDraft = { name: '', mobile: '', agreed: false, messages: true, improveLessons: false };

/** The storage of this tab only (it does not outlive the tab); null when the page runs without a browser. */
export function tabStorage(): DraftStorage | null {
  try {
    return typeof window !== 'undefined' && window.sessionStorage ? window.sessionStorage : null;
  } catch {
    return null;
  }
}

const str = (v: unknown, max: number): string | undefined => (typeof v === 'string' ? v.slice(0, max) : undefined);
const bool = (v: unknown): boolean | undefined => (typeof v === 'boolean' ? v : undefined);

/** Only the known fields with the right types; everything else is dropped. */
function clean(raw: unknown): Partial<RegistrationDraft> {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const seconds = typeof r.resendAfterSeconds === 'number' && Number.isFinite(r.resendAfterSeconds) ? Math.max(0, Math.floor(r.resendAfterSeconds)) : undefined;
  const picked = { name: str(r.name, 80), mobile: str(r.mobile, 20), agreed: bool(r.agreed), messages: bool(r.messages), improveLessons: bool(r.improveLessons), registrationId: str(r.registrationId, 200), maskedMobile: str(r.maskedMobile, 30), resendAfterSeconds: seconds };
  return Object.fromEntries(Object.entries(picked).filter(([, v]) => v !== undefined)) as Partial<RegistrationDraft>;
}

/**
 * Class RTM: ST-CUS01-008-FE-10 | US-CUS01-008 | none | criteria none of its own (platform controls apply)
 * @class RegistrationDraftStore
 * In plain words: Keeps what the customer typed while they read the consent screen.
 * @dependencies none beyond the platform base
 */
export class RegistrationDraftStore {
  /** The copy in memory, used when the tab's storage is blocked or damaged. */
  readonly api = createStore<{ readonly draft?: Partial<RegistrationDraft> }>(() => ({}));

  constructor(private readonly storage: DraftStorage | null = tabStorage()) {}

  /** RegistrationDraftStore.save: keeps name, number and choices for this tab only; later saves are merged into the draft. */
  save(part: Partial<RegistrationDraft>): void {
    const next = { ...(this.load() ?? {}), ...clean(part) };
    this.api.setState({ draft: next });
    try {
      this.storage?.setItem(KEY, JSON.stringify(next));
    } catch {
      // the draft then lives in memory only
    }
  }

  /** RegistrationDraftStore.read: the draft (a copy) or nothing. */
  read(): RegistrationDraft | undefined {
    const part = this.load();
    return part ? { ...EMPTY, ...part } : undefined;
  }

  /** RegistrationDraftStore.clear: forgets the draft (at sign-in and at session end). */
  clear(): void {
    this.api.setState({ draft: undefined });
    try {
      this.storage?.removeItem(KEY);
    } catch {
      // nothing more to forget
    }
  }

  private load(): Partial<RegistrationDraft> | undefined {
    try {
      const text = this.storage?.getItem(KEY);
      if (text) return clean(JSON.parse(text));
    } catch {
      // a damaged or blocked value is treated as no value; the memory copy below is used
    }
    return this.api.getState().draft;
  }
}

/** The one draft store of the running screens. */
export const registrationDraftStore = new RegistrationDraftStore();
