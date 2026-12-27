/**
 * @file    device-data-cleaner.spec.ts
 * @module  Frontend
 * @story   US-CUS02-009
 * @subtask ST-CUS02-009-FE-03
 * @contract none
 * @owasp   A02 AC-SEC-CUS-22-01
 * @testcase TC-CUS02-009-S01
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: when a session ends the cleaner removes name, number and scores from every store, the query cache, local and
 * session storage and the cache storage; it keeps the language and the encrypted offline queue; it replaces the history entry.
 */
import { DeviceDataCleaner, type CleanerParts } from '@/features/auth/utils/device-data-cleaner';

class Bag {
  private m = new Map<string, string>();
  constructor(init: Record<string, string> = {}) { Object.entries(init).forEach(([k, v]) => this.m.set(k, v)); }
  get length(): number { return this.m.size; }
  key(i: number): string | null { return [...this.m.keys()][i] ?? null; }
  getItem(k: string): string | null { return this.m.get(k) ?? null; }
  setItem(k: string, v: string): void { this.m.set(k, v); }
  removeItem(k: string): void { this.m.delete(k); }
  keys(): string[] { return [...this.m.keys()]; }
}

function parts(over: Partial<CleanerParts> = {}) {
  const seen: string[] = [];
  const local = new Bag({ 'cx-session': '{"name":"Asha"}', 'cx-language': 'hi', 'cx-score': '9', 'cx-offline-queue': 'x', other: '1' });
  const session = new Bag({ 'cx-registration-draft': '{"mobile":"9876543210"}', 'cx-session': 'tok' });
  let caches = ['api-v1', 'pages'];
  const p: CleanerParts = {
    session: { clear: () => void seen.push('session') },
    draft: { clear: () => void seen.push('draft') },
    queryCache: { clear: () => void seen.push('query') },
    local, session2: session,
    caches: { keys: async () => caches, delete: async (n: string) => { caches = caches.filter((c) => c !== n); return true; } },
    history: { replaceState: (_s: unknown, _t: string, url: string) => void seen.push(`history ${url}`) },
    entryPath: '/',
    ...over,
  };
  return { p, seen, local, session, caches: () => caches };
}

describe('TC-CUS02-009-S01 DeviceDataCleaner.clear (A02)', () => {
  it('resets the session store, the draft store and the query cache', async () => {
    const w = parts();
    await new DeviceDataCleaner(w.p).clear();
    expect(w.seen).toEqual(expect.arrayContaining(['session', 'draft', 'query']));
  });
  it('removes everything from local and session storage except the language', async () => {
    const w = parts();
    await new DeviceDataCleaner(w.p).clear();
    expect(w.local.keys().sort()).toEqual(['cx-language', 'cx-offline-queue']);
    expect(w.session.keys()).toEqual([]);
  });
  it('keeps the language the customer chose', async () => {
    const w = parts();
    await new DeviceDataCleaner(w.p).clear();
    expect(w.local.getItem('cx-language')).toBe('hi');
  });
  it('removes the cache storage', async () => {
    const w = parts();
    await new DeviceDataCleaner(w.p).clear();
    expect(w.caches()).toEqual([]);
  });
  it('replaces the history entry with the entry address so Back shows no earlier signed-in screen', async () => {
    const w = parts();
    await new DeviceDataCleaner(w.p).clear();
    expect(w.seen).toContain('history /');
  });
  it('leaves nothing of the name, the number or the scores anywhere it can reach', async () => {
    const w = parts();
    await new DeviceDataCleaner(w.p).clear();
    const left = JSON.stringify([w.local.keys().map((k) => w.local.getItem(k)), w.session.keys()]);
    expect(left).not.toMatch(/Asha|9876543210|score/);
  });
  it('does not touch the encrypted offline queue (it is in the database, not in these stores)', async () => {
    const w = parts();
    await new DeviceDataCleaner(w.p).clear();
    expect(w.local.getItem('cx-offline-queue')).toBe('x');
  });
  it('goes on when one step fails and reports which failed', async () => {
    const w = parts({ queryCache: { clear: () => { throw new Error('boom'); } } });
    const out = await new DeviceDataCleaner(w.p).clear();
    expect(out.failed).toEqual(['queryCache']);
    expect(w.seen).toEqual(expect.arrayContaining(['session', 'draft']));
    expect(w.session.keys()).toEqual([]);
  });
  it('works where there is no cache storage, no history or no storage (kiosk or server)', async () => {
    const w = parts({ caches: undefined, history: undefined, local: undefined, session2: undefined });
    const out = await new DeviceDataCleaner(w.p).clear();
    expect(out.failed).toEqual([]);
  });
  it('can run twice with the same result', async () => {
    const w = parts();
    const c = new DeviceDataCleaner(w.p);
    await c.clear();
    await expect(c.clear()).resolves.toEqual({ failed: [] });
  });
});
