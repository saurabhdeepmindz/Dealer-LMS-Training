/**
 * @file    session-expired-handler.spec.ts
 * @module  Frontend
 * @story   US-CUS02-007
 * @subtask ST-CUS02-007-FE-07
 * @tc      TC-CUS02-007-S01
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: a refusal of the session (a stale screen, or Back after exit) clears the session and the device and opens Session ended once, with no earlier detail kept.
 */
import { ApiClient, getApiClient, type FetchLike, type FetchResponse } from '@/lib/api-client';
import { SessionExpiredHandler, handleSessionEnded, installSessionExpiredHandler } from '@/lib/session-expired-handler';
import { ROUTES } from '@/constants/addressMap';

const reply = (status: number, body: unknown): FetchResponse => ({ status, ok: status < 300, headers: { get: () => null }, json: async () => body, text: async () => JSON.stringify(body) }) as unknown as FetchResponse;

function parts(path = '/menu') {
  const log: string[] = [];
  return {
    log,
    p: {
      cleaner: { clear: async () => { log.push('clean'); return { failed: [] }; } },
      go: (to: string) => { log.push(`go:${to}`); },
      currentPath: () => path,
    },
  };
}
const tick = (): Promise<void> => new Promise((r) => setTimeout(r, 0));

describe('SessionExpiredHandler.handle (TC-CUS02-007-S01)', () => {
  it('cleans the device first and then opens Session ended', async () => {
    const t = parts();
    new SessionExpiredHandler(t.p).handle();
    await tick();
    expect(t.log).toEqual(['clean', `go:${ROUTES.ended}`]);
  });
  it('acts once however many refusals arrive together', async () => {
    const t = parts();
    const h = new SessionExpiredHandler(t.p);
    h.handle(); h.handle(); h.handle();
    await tick();
    expect(t.log.filter((l) => l === 'clean')).toHaveLength(1);
    expect(t.log.filter((l) => l.startsWith('go:'))).toHaveLength(1);
  });
  it('still opens Session ended when the clean-up fails', async () => {
    const t = parts();
    new SessionExpiredHandler({ ...t.p, cleaner: { clear: async () => { throw new Error('boom'); } } }).handle();
    await tick();
    expect(t.log).toEqual([`go:${ROUTES.ended}`]);
  });
  it('does not route again when Session ended is already open', async () => {
    const t = parts(ROUTES.ended);
    new SessionExpiredHandler(t.p).handle();
    await tick();
    expect(t.log).toEqual(['clean']);
  });
  it('can act again after the customer signs in again (reset)', async () => {
    const t = parts();
    const h = new SessionExpiredHandler(t.p);
    h.handle(); await tick(); h.reset(); h.handle(); await tick();
    expect(t.log.filter((l) => l === 'clean')).toHaveLength(2);
  });
  it('is what the shared client calls when a call is refused with 401 and the renewal fails', async () => {
    const t = parts();
    const h = new SessionExpiredHandler(t.p);
    installSessionExpiredHandler(h);
    const answers = [reply(401, { code: 'UNAUTHORIZED', message: 'x' }), reply(401, { code: 'UNAUTHORIZED', message: 'x' })];
    const fetch = (async () => answers.shift() as FetchResponse) as unknown as FetchLike;
    await expect(new ApiClient({ fetch, onSessionEnded: handleSessionEnded }).get('/api/customer/v1/programme/progress')).rejects.toBeDefined();
    await tick();
    expect(t.log).toContain(`go:${ROUTES.ended}`);
    installSessionExpiredHandler(null);
  });
  it('does nothing when no handler is installed', () => {
    installSessionExpiredHandler(null);
    expect(() => handleSessionEnded()).not.toThrow();
  });
  it('the shared client of the running screens is wired to the installed handler', async () => {
    const t = parts();
    installSessionExpiredHandler(new SessionExpiredHandler(t.p));
    const answers = [reply(401, { code: 'UNAUTHORIZED', message: 'x' }), reply(401, { code: 'UNAUTHORIZED', message: 'x' })];
    const seen = vi.spyOn(globalThis, 'fetch').mockImplementation((async () => answers.shift()) as unknown as typeof fetch);
    await expect(getApiClient().get('/api/customer/v1/programme/progress')).rejects.toBeDefined();
    seen.mockRestore();
    await tick();
    expect(t.log).toContain(`go:${ROUTES.ended}`);
    installSessionExpiredHandler(null);
  });
});
