/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/lib/idempotency-key.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-13
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action new  @kind lib
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

function randomHex(bytes: number): string {
  const values = new Uint8Array(bytes);
  globalThis.crypto.getRandomValues(values);
  return Array.from(values, (v) => v.toString(16).padStart(2, '0')).join('');
}

const MIN = 16;
const MAX = 64;

/**
 * Class RTM: ST-CUS01-007-FE-13 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class IdempotencyKey
 * In plain words: Makes the key that stops a double tap from acting twice.
 * @dependencies none beyond the platform base
 */
export class IdempotencyKey {
  private readonly open = new Map<string, string>();

  constructor(private readonly random: () => string = () => randomHex(16)) {}

  /** IdempotencyKey.create: the key of an action; the same key is returned while the action is open, so a repeat sends it again. */
  create(action: string): string {
    const kept = this.open.get(action);
    if (kept) return kept;
    const key = this.fresh();
    this.open.set(action, key);
    return key;
  }

  /** The action has its answer: the next call of the action gets a new key. */
  release(action: string): void {
    this.open.delete(action);
  }

  private fresh(): string {
    const plain = this.random().replace(/[^A-Za-z0-9_-]/g, '');
    const padded = plain.length >= MIN ? plain : plain + randomHex(MIN);
    return padded.slice(0, MAX);
  }
}

/** The one key keeper of the running screens. */
export const idempotencyKey = new IdempotencyKey();
