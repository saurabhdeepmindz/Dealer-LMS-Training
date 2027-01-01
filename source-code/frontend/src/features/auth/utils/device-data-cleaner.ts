/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/utils/device-data-cleaner.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-009-FE-03
 * @story US-CUS02-009
 * @contract none
 * @slice 9  @action new  @kind lib
 * @hf HF-CUS-22-session-ended.html  (states: main, kiosk-with-automatic-return, phone-with-a-come-back-any-time-line)
 */
import { sessionStore } from '@/store/session.store';
import { registrationDraftStore } from '@/store/registration-draft.store';
import { guideCardStore } from '@/store/guide-card.store';
import { clearQueryCache } from '@/lib/query-client';
import { signInMark } from '@/lib/offline/sign-in-mark';
import { EncryptedQueueStore } from '@/lib/offline/encrypted-queue-store';
import { ROUTES } from '@/constants/addressMap';

/** What is kept on purpose: the language the customer chose. The offline queue is wiped by its own step (DEF-CUS-039). */
const KEEP = ['cx-language', 'cx-offline-queue'];
/** Kept for the tab after a session end: phone or kiosk. It is about the device, not about the customer. */
const DEVICE_KEY = 'cx-device';

interface Bag {
  readonly length: number;
  key(index: number): string | null;
  removeItem(key: string): void;
}

export interface CleanerParts {
  /** The mark of this sign-in: removed first, so that nothing kept before is sent or written again. */
  readonly signIn?: { forget(): void };
  /** The tips waiting on the device. */
  readonly queue?: { wipe(): Promise<void> };
  readonly session: { clear(): void };
  readonly draft: { clear(): void };
  readonly queryCache?: { clear(): void };
  /** The guide card's sound and open settings. */
  readonly guide?: { clear(): void };
  readonly local?: Bag;
  /** Session storage of the tab. */
  readonly session2?: Bag;
  readonly caches?: { keys(): Promise<string[]>; delete(name: string): Promise<boolean> };
  readonly history?: { replaceState(state: unknown, title: string, url: string): void };
  readonly entryPath: string;
}

function browserParts(): CleanerParts {
  const w = typeof window === 'undefined' ? undefined : window;
  return {
    signIn: signInMark,
    queue: typeof indexedDB === 'undefined' ? undefined : new EncryptedQueueStore(),
    session: sessionStore,
    draft: registrationDraftStore,
    queryCache: { clear: () => clearQueryCache() },
    guide: guideCardStore,
    local: w?.localStorage,
    session2: w?.sessionStorage,
    caches: typeof caches === 'undefined' ? undefined : caches,
    history: w?.history,
    // DEF-CUS-019: Session ended keeps its own address. Changing it to the entry made the screen be drawn again, with nothing left to show.
    entryPath: w?.location?.pathname === ROUTES.ended ? ROUTES.ended : ROUTES.welcome,
  };
}

function emptyBag(bag: Bag | undefined, keep: readonly string[]): void {
  if (!bag) return;
  const names: string[] = [];
  for (let i = 0; i < bag.length; i += 1) {
    const k = bag.key(i);
    if (k !== null && !keep.includes(k)) names.push(k);
  }
  names.forEach((k) => bag.removeItem(k));
}

/**
 * Class RTM: ST-CUS02-009-FE-03 | US-CUS02-009 | none | criteria AC-SEC-CUS-22-01
 * @class DeviceDataCleaner
 * @owasp A02 AC-SEC-CUS-22-01
 * Control (A02): After a session end name, number and scores are removed from the screen, browser storage and cache and the page is not stored [New (front end)]
 * In plain words: Call clear() on every session end; it removes the customer's details and the waiting tips from the device and keeps only the language.
 * @dependencies SessionStore.clear (other epic or framework); RegistrationDraftStore.clear (other epic or framework)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DeviceDataCleaner {
  constructor(private readonly parts: CleanerParts = browserParts()) {}

  /** Every step runs even if an earlier one failed; the result names the steps that failed (no detail of the customer in it). */
  async clear(): Promise<{ failed: string[] }> {
    const p = this.parts;
    const failed: string[] = [];
    const step = async (name: string, fn: () => unknown): Promise<void> => {
      try {
        await fn();
      } catch {
        failed.push(name);
      }
    };
    await step('signIn', () => p.signIn?.forget());
    await step('session', () => p.session.clear());
    await step('draft', () => p.draft.clear());
    await step('queryCache', () => p.queryCache?.clear());
    await step('guide', () => p.guide?.clear());
    await step('local', () => emptyBag(p.local, KEEP));
    await step('sessionStorage', () => emptyBag(p.session2, [DEVICE_KEY]));
    await step('cacheStorage', async () => {
      if (p.caches) for (const name of await p.caches.keys()) await p.caches.delete(name);
    });
    await step('history', () => p.history?.replaceState(null, '', p.entryPath));
    await step('queue', () => p.queue?.wipe());
    return { failed };
  }
}
