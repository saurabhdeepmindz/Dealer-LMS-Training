/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/lib/offline/encrypted-queue-store.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-011-FE-02
 * @story US-CUS02-011
 * @contract none
 * @slice 11  @action new  @kind lib
 * @hf   (states: )
 */
/** One queued step. It holds only an opaque customer id, never a name or a number. */
export interface QueuedItem {
  readonly idempotencyKey: string;
  readonly customerId: string;
  readonly lessonId: string;
  readonly body: unknown;
}

/** A stored row: only the key and the ciphertext are readable. */
export interface Row {
  readonly id: number;
  readonly idempotencyKey: string;
  readonly iv: string;
  readonly data: string;
}

/** Where the rows live (IndexedDB in the browser, memory in the tests). */
export interface RowStore {
  add(row: Omit<Row, 'id'>): Promise<void>;
  all(): Promise<Row[]>;
  remove(ids: readonly number[]): Promise<void>;
  clear(): Promise<void>;
}

export class MemoryRows implements RowStore {
  private rows: Row[] = [];
  private next = 1;
  async add(row: Omit<Row, 'id'>): Promise<void> { this.rows.push({ ...row, id: this.next++ }); }
  async all(): Promise<Row[]> { return this.rows.map((r) => ({ ...r })); }
  async remove(ids: readonly number[]): Promise<void> { this.rows = this.rows.filter((r) => !ids.includes(r.id)); }
  async clear(): Promise<void> { this.rows = []; }
}

/** The IndexedDB store of the browser (one database, one table). Not run in the unit tests: there is no browser. */
export class IndexedDbRows implements RowStore {
  constructor(private readonly name = 'cx-offline-queue') {}

  private open(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(this.name, 1);
      req.onupgradeneeded = () => void req.result.createObjectStore('rows', { keyPath: 'id', autoIncrement: true });
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  private async run<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
    const db = await this.open();
    return new Promise<T>((resolve, reject) => {
      const req = fn(db.transaction('rows', mode).objectStore('rows'));
      req.onsuccess = () => { db.close(); resolve(req.result); };
      req.onerror = () => { db.close(); reject(req.error); };
    });
  }

  async add(row: Omit<Row, 'id'>): Promise<void> { await this.run('readwrite', (s) => s.add(row)); }
  async all(): Promise<Row[]> { return this.run('readonly', (s) => s.getAll() as IDBRequest<Row[]>); }
  async remove(ids: readonly number[]): Promise<void> { for (const id of ids) await this.run('readwrite', (s) => s.delete(id)); }
  async clear(): Promise<void> { await this.run('readwrite', (s) => s.clear()); }
}

const FIELDS = ['idempotencyKey', 'customerId', 'lessonId', 'body'];
const PERSONAL = /\b\d{10}\b|\+\d{2}\s?\d{5}/;

function valid(i: QueuedItem): boolean {
  if (!i || typeof i !== 'object') return false;
  if (Object.keys(i).some((k) => !FIELDS.includes(k))) return false;
  if (typeof i.idempotencyKey !== 'string' || i.idempotencyKey.length === 0) return false;
  if (typeof i.customerId !== 'string' || i.customerId.length === 0) return false;
  if (typeof i.lessonId !== 'string' || i.lessonId.length === 0) return false;
  return !PERSONAL.test(JSON.stringify(i.body ?? null));
}

const toB64 = (b: ArrayBuffer | Uint8Array): string => btoa(String.fromCharCode(...new Uint8Array(b instanceof Uint8Array ? b : new Uint8Array(b))));
const fromB64 = (s: string): Uint8Array => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

/**
 * Class RTM: ST-CUS02-011-FE-02 | US-CUS02-011 | none | criteria none of its own (platform controls apply)
 * @class EncryptedQueueStore
 * In plain words: Keeps queued steps encrypted (Web Crypto, AES-GCM) with a key held only in memory, so a closed session cannot read them.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class EncryptedQueueStore {
  private key: Promise<CryptoKey> | null = null;

  constructor(private readonly rows: RowStore = new IndexedDbRows()) {}

  private sessionKey(): Promise<CryptoKey> {
    this.key ??= globalThis.crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    return this.key;
  }

  /** Encrypt the item with the session key and store it with its Idempotency-Key. */
  async put(item: QueuedItem): Promise<void> {
    if (!valid(item)) throw new Error('The queued item is not valid.');
    const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
    const plain = new TextEncoder().encode(JSON.stringify(item));
    const sealed = await globalThis.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await this.sessionKey(), plain);
    await this.rows.add({ idempotencyKey: item.idempotencyKey, iv: toB64(iv), data: toB64(sealed) });
  }

  /**
   * Return, in order, the items of one customer id and remove them. Rows of another customer stay; rows this session cannot
   * read (written under an earlier key) are removed because nobody can read them.
   */
  async takeAll(customerId: string): Promise<QueuedItem[]> {
    const key = await this.sessionKey();
    const out: QueuedItem[] = [];
    const gone: number[] = [];
    for (const row of await this.rows.all()) {
      try {
        const plain = await globalThis.crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(row.iv) as BufferSource }, key, fromB64(row.data) as BufferSource);
        const item = JSON.parse(new TextDecoder().decode(plain)) as QueuedItem;
        if (item.customerId !== customerId) continue;
        out.push(item);
      } catch {
        // unreadable: dropped
      }
      gone.push(row.id);
    }
    await this.rows.remove(gone);
    return out;
  }

  /** Delete everything stored (on exit and when the session ends). */
  async wipe(): Promise<void> {
    await this.rows.clear();
    this.key = null;
  }
}
