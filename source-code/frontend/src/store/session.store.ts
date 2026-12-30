/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/store/session.store.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-010-FE-09
 * @story US-CUS01-010
 * @contract none
 * @slice 10  @action new  @kind store
 * @hf HF-CUS-04-enter-the-code.html  (states: main, code-expired, too-many-wrong-codes)
 */

import { createStore } from 'zustand/vanilla';
import { readsCurrent } from '@/lib/reads-current';

export interface SessionStorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export type DeviceKind = 'phone' | 'kiosk';

/** What the screens keep after sign-in. The tokens are never here: they stay in http-only cookies. */
export interface SessionInfo {
  readonly name: string;
  readonly language: 'en' | 'hi';
  readonly deviceKind: DeviceKind;
  readonly idleSeconds: number;
  readonly noticeSeconds?: number;
}

const KEY = 'cx-session';
/** DEF-CUS-019: phone or kiosk, kept after the session ends so that a kiosk still returns to the start. */
const DEVICE_KEY = 'cx-device';

function tabStorage(): SessionStorageLike | null {
  try {
    return typeof window !== 'undefined' && window.sessionStorage ? window.sessionStorage : null;
  } catch {
    return null;
  }
}

const seconds = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0);

/** Only the five known fields, with safe values. */
function clean(raw: unknown): SessionInfo {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const info: SessionInfo = {
    name: typeof r.name === 'string' ? r.name.slice(0, 80) : '',
    language: r.language === 'hi' ? 'hi' : 'en',
    deviceKind: r.deviceKind === 'kiosk' ? 'kiosk' : 'phone',
    idleSeconds: seconds(r.idleSeconds),
  };
  return typeof r.noticeSeconds === 'number' ? { ...info, noticeSeconds: seconds(r.noticeSeconds) } : info;
}

/**
 * Class RTM: ST-CUS01-010-FE-09 | US-CUS01-010 | none | criteria none of its own (platform controls apply)
 * @class SessionStore
 * In plain words: Client-only marker of the session (no token).
 * @dependencies none beyond the platform base
 */
export class SessionStore {
  readonly api = readsCurrent(createStore<{ readonly info?: SessionInfo }>(() => ({})));
  private generation = 0;

  constructor(private readonly storage: SessionStorageLike | null = tabStorage()) {
    try {
      const text = storage?.getItem(KEY);
      if (text) this.api.setState({ info: clean(JSON.parse(text)) });
    } catch {
      this.api.setState({ info: undefined });
    }
  }

  /** The ticket of the session in progress: a call takes it before it starts and hands it back with its answer. */
  begin(): number {
    return this.generation;
  }

  /** SessionStore.set: keeps name, language, device kind and idle times from the verify answer; a late answer (old ticket) sets nothing. */
  set(info: SessionInfo, ticket?: number): void {
    if (ticket !== undefined && ticket !== this.generation) return;
    const kept = clean(info);
    try {
      this.storage?.setItem(KEY, JSON.stringify(kept));
      this.storage?.setItem(DEVICE_KEY, kept.deviceKind);
    } catch {
      // the session then lives in memory only
    }
    this.api.setState({ info: kept });
  }

  read(): SessionInfo | undefined {
    const info = this.api.getState().info;
    return info ? { ...info } : undefined;
  }

  /** The kind of device of the last session of this tab; known also after clear(). */
  device(): DeviceKind | undefined {
    try {
      const kept = this.storage?.getItem(DEVICE_KEY);
      return kept === 'kiosk' || kept === 'phone' ? kept : undefined;
    } catch {
      return undefined;
    }
  }

  /** SessionStore.clear: forgets everything; called by the session-ended handler (EPIC-CUS-02). Answers still on their way are ignored. */
  clear(): void {
    this.generation += 1;
    try {
      this.storage?.removeItem(KEY);
    } catch {
      // nothing more to forget
    }
    this.api.setState({ info: undefined });
  }

  subscribe = (listener: () => void): (() => void) => this.api.subscribe(() => listener());
}

/** The one session store of the running screens. */
export const sessionStore = new SessionStore();
