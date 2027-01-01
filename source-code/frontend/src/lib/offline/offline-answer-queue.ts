/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/lib/offline/offline-answer-queue.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-011-FE-01
 * @story US-CUS02-011
 * @contract API-PRG-04
 * @slice 11  @action new  @kind lib
 * @hf   (states: )
 */
import { ApiError } from '@/lib/api-client';
import type { EncryptedQueueStore, QueuedItem } from '@/lib/offline/encrypted-queue-store';
import type { ConnectionStatus } from '@/lib/connection-status';
import { idempotencyKey } from '@/lib/idempotency-key';

export type StepState = 'seen' | 'skipped' | 'done';
export interface StepBody { readonly state: StepState; readonly tipIndex?: number }
export interface SaveAnswer { readonly lessonId: string; readonly state: string; readonly tipIndex: number; readonly savedAt: string; readonly stageState: string }

/** What a save gives back: saved, kept on the device for later, or refused by the platform (dropped). */
export type SaveOutcome =
  | { readonly kind: 'saved'; readonly answer: SaveAnswer }
  | { readonly kind: 'kept' }
  | { readonly kind: 'dropped'; readonly error: ApiError };

/** The offline queue as the progress client sees it (a port, so the two classes do not import each other). */
export interface AnswerQueue {
  add(lessonId: string, body: StepBody): Promise<SaveOutcome>;
}

/** The progress client as the queue sees it: one send with a key made earlier. */
export interface ProgressSender {
  send(lessonId: string, body: StepBody, key: string): Promise<SaveAnswer>;
}

export interface QueueParts {
  readonly api: ProgressSender;
  readonly store: Pick<EncryptedQueueStore, 'put' | 'takeAll' | 'wipe'>;
  readonly connection: Pick<ConnectionStatus, 'online' | 'onChange' | 'requestFailed' | 'requestWorked'>;
  /** A new Idempotency-Key for each step. */
  readonly newKey: () => string;
  /** The opaque customer id of the signed-in customer (never the name or the number); undefined when no one is signed in. */
  readonly customerId: () => string | undefined;
  readonly cleaner: { clear(): Promise<unknown> };
}

export interface FlushResult { readonly sent: number; readonly kept: number; readonly dropped: number }

let counter = 0;
const defaultKey = (): string => idempotencyKey.create(`queued-${Date.now()}-${(counter += 1)}`);

/** A failure that is worth trying again later: no network, a server failure or a slow-down. */
const retryable = (e: unknown): boolean => e instanceof ApiError && (e.status === 0 || e.status >= 500 || e.status === 429);
/** A failure that means this step will never be accepted: the platform refused it. */
const refused = (e: unknown): boolean => e instanceof ApiError && e.status >= 400 && e.status < 500 && e.status !== 401 && e.status !== 429;

/**
 * Class RTM: ST-CUS02-011-FE-01 | US-CUS02-011 | API-PRG-04 | criteria AC-SEC-CUS-23-03
 * @class OfflineAnswerQueue
 * @owasp A02 AC-SEC-CUS-23-03
 * Control (A02): After sign-out no personal detail stays in the device store other than what the exit rule allows [New (front end; rule of open point P-8)]
 * In plain words: Call add(step) for every step or answer; it saves at once when online and keeps it when offline; flush sends each once with its key.
 * @dependencies ProgressApi.send (ST-CUS02-011-FE-04); EncryptedQueueStore (ST-CUS02-011-FE-02); ConnectionStatus.onChange (ST-CUS02-011-FE-03); IdempotencyKey.create; DeviceDataCleaner.clear (ST-CUS02-009-FE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class OfflineAnswerQueue implements AnswerQueue {
  private running: Promise<FlushResult> | null = null;
  private lastRun: Promise<unknown> = Promise.resolve();

  constructor(private readonly parts: QueueParts) {}

  /** Listen for the connection to return and then send what is kept; returns the function that stops listening. */
  start(): () => void {
    return this.parts.connection.onChange((online) => {
      if (online) this.lastRun = this.flush().catch(() => undefined);
    });
  }

  /** Resolves when the flush started by a connection change has finished. */
  idle(): Promise<unknown> {
    return this.lastRun;
  }

  /** Try again now, although the last request failed: waits for a send on its way, then sends what is kept (DEF-CUS-039). */
  async retry(): Promise<FlushResult> {
    await this.running?.catch(() => undefined);
    this.parts.connection.requestWorked();
    return this.flush();
  }

  /** Save the step now when online, otherwise (or when saving fails) keep it encrypted; a refused step is dropped. */
  async add(lessonId: string, body: StepBody): Promise<SaveOutcome> {
    const customer = this.parts.customerId();
    if (!customer) throw new ApiError(401, 'SESSION_REQUIRED', 'Please sign in.');
    const item: QueuedItem = { idempotencyKey: this.parts.newKey(), customerId: customer, lessonId, body };
    if (!this.parts.connection.online()) return this.keep(item);
    const waiting = await this.flush();
    if (waiting.kept > 0) return this.keep(item);
    try {
      const answer = await this.parts.api.send(lessonId, body, item.idempotencyKey);
      this.parts.connection.requestWorked();
      return { kind: 'saved', answer };
    } catch (e) {
      if (e instanceof ApiError && e.status === 0) this.parts.connection.requestFailed();
      if (retryable(e)) return this.keep(item);
      if (refused(e)) return { kind: 'dropped', error: e as ApiError };
      throw e;
    }
  }

  /** Send each kept step in order with its own key; one flush at a time, so no step goes twice. */
  flush(): Promise<FlushResult> {
    this.running ??= this.drain().finally(() => { this.running = null; });
    return this.running;
  }

  /** On session end: flush once, then clear the device (the cleaner keeps only the encrypted steps that could not be sent). */
  async clearOnExit(): Promise<FlushResult> {
    let result: FlushResult = { sent: 0, kept: 0, dropped: 0 };
    try {
      result = await this.flush();
    } finally {
      await this.parts.cleaner.clear();
    }
    return result;
  }

  /** Remove every kept step (used when the exit rule is to keep nothing). */
  wipe(): Promise<void> {
    return this.parts.store.wipe();
  }

  /** Puts steps back on the device, unless their sign-in is over: then the device keeps nothing of them (DEF-CUS-039). */
  private async putBack(items: readonly QueuedItem[]): Promise<number> {
    let kept = 0;
    for (const item of items) {
      if (this.parts.customerId() !== item.customerId) break;
      await this.parts.store.put(item);
      kept += 1;
    }
    return kept;
  }

  private async keep(item: QueuedItem): Promise<SaveOutcome> {
    if (this.parts.customerId() !== item.customerId) throw new ApiError(401, 'SESSION_REQUIRED', 'Please sign in.');
    await this.parts.store.put(item);
    return { kind: 'kept' };
  }

  private async drain(): Promise<FlushResult> {
    const customer = this.parts.customerId();
    const out = { sent: 0, kept: 0, dropped: 0 };
    if (!customer) return out;
    const items = await this.parts.store.takeAll(customer);
    if (!this.parts.connection.online()) {
      return { ...out, kept: await this.putBack(items) };
    }
    for (let i = 0; i < items.length; i += 1) {
      const item = items[i] as QueuedItem;
      // the sign-in can change while the steps are being sent (another tab)
      if (this.parts.customerId() !== customer) return out;
      try {
        await this.parts.api.send(item.lessonId, item.body as StepBody, item.idempotencyKey);
        out.sent += 1;
      } catch (e) {
        if (refused(e)) {
          out.dropped += 1;
          continue;
        }
        if (e instanceof ApiError && e.status === 0) this.parts.connection.requestFailed();
        out.kept = await this.putBack(items.slice(i));
        return out;
      }
    }
    if (out.sent > 0) this.parts.connection.requestWorked();
    return out;
  }
}

export { defaultKey as newQueueKey };
