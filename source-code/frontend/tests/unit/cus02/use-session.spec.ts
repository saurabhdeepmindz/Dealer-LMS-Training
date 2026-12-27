/**
 * @file    use-session.spec.ts
 * @module  Frontend
 * @story   US-CUS02-008
 * @subtask ST-CUS02-008-FE-04
 * @tc      supporting (no case id of its own); TC-CUS02-008-J07, J08 are proved in the layout card
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: useSession gives the name, language and the idle and notice seconds from API-AUTH-06 (the server values win, 90 and 20 until they are read), caches the read, can read again, and sends a lost session to the expired handler.
 */
import { ApiError } from '@/lib/api-client';
import { SessionLoader, DEFAULT_IDLE_SECONDS, DEFAULT_NOTICE_SECONDS, type SessionLoaderParts } from '@/features/auth/hooks/useSession';
import type { SessionSummary } from '@/features/auth/services/session.service';

const SUMMARY: SessionSummary = { name: 'Ravi', language: 'hi', idleSeconds: 120, noticeSeconds: 30, deviceKind: 'phone' };

function make(over: Partial<SessionLoaderParts> = {}) {
  const calls = { read: 0, expired: 0 };
  const parts: SessionLoaderParts = {
    api: { read: async () => { calls.read += 1; return SUMMARY; } },
    expired: { handle: () => { calls.expired += 1; } },
    stored: () => undefined,
    ...over,
  };
  return { loader: new SessionLoader(parts), calls };
}

describe('SessionLoader', () => {
  it('uses 90 and 20 seconds until the session is read (tenant default)', () => {
    const { loader } = make();
    expect(DEFAULT_IDLE_SECONDS).toBe(90);
    expect(DEFAULT_NOTICE_SECONDS).toBe(20);
    expect(loader.snapshot()).toMatchObject({ status: 'loading', idleSeconds: 90, noticeSeconds: 20 });
  });
  it('uses the times kept at sign-in until the read answers', () => {
    const { loader } = make({ stored: () => ({ name: 'Ravi', language: 'en', deviceKind: 'kiosk', idleSeconds: 60, noticeSeconds: 15 }) });
    expect(loader.snapshot()).toMatchObject({ idleSeconds: 60, noticeSeconds: 15, deviceKind: 'kiosk', name: 'Ravi' });
  });
  it('the server values win once the read answers (API-AUTH-06)', async () => {
    const { loader } = make();
    await loader.load();
    expect(loader.snapshot()).toEqual({ status: 'ready', ...SUMMARY });
  });
  it('reads once however many screens ask (cached)', async () => {
    const { loader, calls } = make();
    await Promise.all([loader.load(), loader.load()]);
    await loader.load();
    expect(calls.read).toBe(1);
  });
  it('refetch reads again so the server records the use', async () => {
    const { loader, calls } = make();
    await loader.load();
    await loader.refetch();
    expect(calls.read).toBe(2);
  });
  it('a 401 or a 404 sends the screen to the expired handler and shows nothing personal', async () => {
    for (const status of [401, 404]) {
      const { loader, calls } = make({ api: { read: async () => { throw new ApiError(status, 'X', 'x'); } } });
      await loader.load();
      expect(calls.expired).toBe(1);
      expect(loader.snapshot()).toMatchObject({ status: 'ended', name: '' });
    }
  });
  it('another failure keeps the default times and says error, with no handler call', async () => {
    const { loader, calls } = make({ api: { read: async () => { throw new Error('offline'); } } });
    await loader.load();
    expect(calls.expired).toBe(0);
    expect(loader.snapshot()).toMatchObject({ status: 'error', idleSeconds: 90, noticeSeconds: 20 });
  });
  it('tells listeners when the answer arrives', async () => {
    const { loader } = make();
    let n = 0;
    loader.subscribe(() => { n += 1; });
    await loader.load();
    expect(n).toBeGreaterThan(0);
  });
});
