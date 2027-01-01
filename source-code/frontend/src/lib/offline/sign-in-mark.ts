/**
 * @file    sign-in-mark.ts
 * @module  Frontend
 * @story   US-CUS02-011
 * @fix     DEF-CUS-039
 * @owasp   A02 AC-SEC-CUS-23-03
 * @status  built
 * @since   2027-01-01
 *
 * In plain words: a random mark of the sign-in of this device, with no name, number or customer id in it. Every sign-in writes a new
 * one and every end of a session removes it. A page remembers the mark it started with; when the stored mark is another one, what the
 * page kept for its customer is not sent.
 */

export interface MarkStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const KEY = 'cx-signin';

function deviceStorage(): MarkStorage | null {
  try {
    return typeof window !== 'undefined' && window.localStorage ? window.localStorage : null;
  } catch {
    return null;
  }
}

const fresh = (): string => globalThis.crypto.randomUUID();

export class SignInMark {
  private mine: string | undefined;
  private ended = false;

  constructor(private readonly storage?: MarkStorage | null) {}

  private get place(): MarkStorage | null {
    return this.storage === undefined ? deviceStorage() : this.storage;
  }

  /** A sign-in succeeded on this device. */
  renew(): void {
    this.mine = fresh();
    this.ended = false;
    try {
      this.place?.setItem(KEY, this.mine);
    } catch {
      // the mark then lives in this page only
    }
  }

  /** The session ended: nothing kept before is sent any more. */
  forget(): void {
    this.ended = true;
    try {
      this.place?.removeItem(KEY);
    } catch {
      // the page itself already knows
    }
  }

  /** The mark of this page while its sign-in is still the one of the device; undefined once it is not. */
  current(): string | undefined {
    if (this.ended) return undefined;
    let stored: string | null = null;
    try {
      stored = this.place?.getItem(KEY) ?? null;
    } catch {
      return this.mine;
    }
    if (this.mine === undefined) {
      this.mine = stored ?? fresh();
      if (stored === null) {
        try {
          this.place?.setItem(KEY, this.mine);
        } catch {
          // kept in the page only
        }
      }
      return this.mine;
    }
    return !this.place || stored === this.mine ? this.mine : undefined;
  }
}

/** The one mark of the running page. */
export const signInMark = new SignInMark();
