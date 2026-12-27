/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/lib/session-expired-handler.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-007-FE-07
 * @story US-CUS02-007
 * @contract none
 * @slice 7  @action new  @kind lib
 * @hf HF-CUS-20-menu.html  (states: main, hindi-labels, certificate-earned)
 */
import { ROUTES } from '@/constants/addressMap';

export interface ExpiredParts {
  readonly cleaner: { clear(): Promise<unknown> };
  /** Opens a path and leaves no step to go Back to (replace, not push). */
  readonly go: (path: string) => void;
  readonly currentPath?: () => string;
}

/** The page parts of a browser: replace the address, read the address. The cleaner comes from the app (a low layer holds no feature). */
export function browserNavigation(): Pick<ExpiredParts, 'go' | 'currentPath'> {
  return {
    go: (path) => { if (typeof window !== 'undefined') window.location.replace(path); },
    currentPath: () => (typeof window === 'undefined' ? '' : window.location.pathname),
  };
}

/**
 * Class RTM: ST-CUS02-007-FE-07 | US-CUS02-007 | none | criteria AC-SEC-CUS-20-01
 * @class SessionExpiredHandler
 * @owasp A07 AC-SEC-CUS-20-01
 * Control (A07): A stale screen or the Back button after exit shows Session ended and no earlier detail [New (front end: one handler for every refusal)]
 * In plain words: A small shared helper of the front end. Others use it: Called by ApiClient on a 401: clears the screen and opens Session ended; a stale screen shows no earlier detail.
 * @dependencies SessionStore.clear (other epic or framework); DeviceDataCleaner.clear (ST-CUS02-009-FE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SessionExpiredHandler {
  private running = false;

  constructor(private readonly parts: ExpiredParts) {}

  /** SessionExpiredHandler.handle: clean the device (the session marker goes with it), then open Session ended; runs once until reset. */
  handle(): void {
    if (this.running) return;
    this.running = true;
    void this.run();
  }

  /** Called after a new sign-in so a later refusal is handled again. */
  reset(): void {
    this.running = false;
  }

  private async run(): Promise<void> {
    try {
      await this.parts.cleaner.clear();
    } catch {
      // the customer still leaves the screen
    }
    if (this.parts.currentPath?.() !== ROUTES.ended) this.parts.go(ROUTES.ended);
  }
}

let installed: SessionExpiredHandler | null = null;
/** The app installs the one handler when the customer screens open; the shared client calls it on a lost session. */
export function installSessionExpiredHandler(handler: SessionExpiredHandler | null): void {
  installed = handler;
}
/** Called by the shared client; does nothing until a handler is installed. */
export function handleSessionEnded(): void {
  installed?.handle();
}
