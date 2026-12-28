/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/providers/tenant.provider.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-14
 * @story US-CUS01-007
 * @contract API-AUTH-09
 * @slice 7  @action new  @kind provider
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

'use client';

import { paint } from '@/lib/paint';
import { createContext, useContext, useSyncExternalStore, type CSSProperties, type ReactElement, type ReactNode } from 'react';

export interface TenantLook {
  readonly programmeName: string;
  readonly logo: string;
  readonly assistantName: string;
  readonly assistantLabel: string;
  readonly languages: readonly ('en' | 'hi')[];
  /** DEF-CUS-025: the legal name of the owner of the programme, named in the consent; empty when the tenant gives none. */
  readonly ownerName: string;
  /** Optional colour variables (for example --primary-500) that the tenant sets; only safe names and colour values are kept. */
  readonly theme: Readonly<Record<string, string>>;
}

/** The look before the entry answer arrives: no name, no logo, no colour of any tenant. */
export const NEUTRAL_LOOK: TenantLook = { programmeName: '', logo: '', assistantName: 'Assistant', assistantLabel: '', languages: ['en', 'hi'], ownerName: '', theme: {} };

const HIDDEN = /[\u0000-\u001f\u007f-\u009f\u200e\u200f\u2028\u2029\u202a-\u202e\u2066-\u2069]/g;

function text(value: unknown, max: number, fallback: string): string {
  return typeof value === 'string' ? value.replace(HIDDEN, '').trim().slice(0, max) : fallback;
}

/** A logo is an https address or a path on this site; anything else (script, data, protocol-relative, plain http) is dropped. */
function logoAddress(value: unknown): string {
  if (typeof value !== 'string' || value.length > 500 || /[\s"'<>\\]/.test(value)) return '';
  return /^https:\/\/[^/]/.test(value) || /^\/(?!\/)/.test(value) ? value : '';
}

function theme(value: unknown): Record<string, string> {
  if (!value || typeof value !== 'object') return {};
  return Object.fromEntries(Object.entries(value as Record<string, unknown>).filter(([k, v]) => /^--[a-z0-9-]{1,40}$/.test(k) && typeof v === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(v))) as Record<string, string>;
}

/** The clean look from whatever the server sent. */
export function cleanLook(raw: unknown): TenantLook {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const languages = Array.isArray(r.languages) ? r.languages.filter((l): l is 'en' | 'hi' => l === 'en' || l === 'hi') : [];
  return {
    programmeName: text(r.programmeName, 80, ''),
    logo: logoAddress(r.logo),
    assistantName: text(r.assistantName, 40, NEUTRAL_LOOK.assistantName) || NEUTRAL_LOOK.assistantName,
    assistantLabel: text(r.assistantLabel, 60, ''),
    languages: languages.length ? languages : NEUTRAL_LOOK.languages,
    ownerName: text(r.ownerName, 120, ''),
    theme: theme(r.theme),
  };
}

/** The CSS variables of the look (F19: the tenant sets colours through variables, never through names in code). */
export function lookStyle(look: TenantLook): CSSProperties {
  return theme(look.theme) as CSSProperties;
}

/**
 * Class RTM: ST-CUS01-007-FE-14 | US-CUS01-007 | API-AUTH-09 | criteria none of its own (platform controls apply)
 * @class TenantProvider
 * In plain words: Holds the tenant look for every component.
 * @dependencies none beyond the platform base
 */
/** The key of the look in the session storage; the exit of the session empties the storage and so removes it. */
const LOOK_KEY = 'cx-look';
type LookStorage = Pick<Storage, 'getItem' | 'setItem'>;

function tabStorage(): LookStorage | null {
  try {
    return typeof window !== 'undefined' && window.sessionStorage ? window.sessionStorage : null;
  } catch {
    return null;
  }
}

export class TenantLookStore {
  private current: TenantLook = NEUTRAL_LOOK;
  private readonly listeners = new Set<() => void>();
  /** True while the look comes from the storage: the server did not have it. */
  private restored = false;

  constructor(private readonly storage: LookStorage | null = tabStorage()) {
    try {
      const kept = storage?.getItem(LOOK_KEY);
      // A kept value is cleaned again: the storage can be changed by hand.
      if (kept) {
        this.current = cleanLook(JSON.parse(kept));
        this.restored = true;
      }
    } catch {
      this.current = NEUTRAL_LOOK;
    }
  }

  /** TenantProvider.setLook: takes the look from the entry answer, cleans it and tells every reader. */
  setLook(raw: unknown): void {
    this.current = cleanLook(raw);
    this.restored = false;
    try {
      this.storage?.setItem(LOOK_KEY, JSON.stringify(this.current));
    } catch {
      /* A full or blocked storage leaves the look in memory only. */
    }
    this.listeners.forEach((fn) => fn());
  }

  /** TenantProvider.look: the stored look; the neutral defaults before the entry answer arrives. */
  look(): TenantLook {
    return this.current;
  }

  /** What the server drew: a look read back from the storage is not in the server's HTML (no hydration error). */
  serverLook(): TenantLook {
    return this.restored ? NEUTRAL_LOOK : this.current;
  }

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => void this.listeners.delete(listener);
  };
}

/** The one look store of the running screens. */
export const tenantLookStore = new TenantLookStore();

const Context = createContext<TenantLookStore>(tenantLookStore);

export function TenantProvider({ store = tenantLookStore, children }: { store?: TenantLookStore; children?: ReactNode }): ReactElement {
  const look = useSyncExternalStore(store.subscribe, () => store.look(), () => store.serverLook());
  return (
    <Context.Provider value={store}>
      <div data-s="contents" ref={paint(lookStyle(look))}>{children}</div>
    </Context.Provider>
  );
}

/** The look of the tenant for the component below the provider (the neutral look outside any provider). */
export function useLook(): TenantLook {
  const store = useContext(Context);
  return useSyncExternalStore(store.subscribe, () => store.look(), () => store.serverLook());
}
