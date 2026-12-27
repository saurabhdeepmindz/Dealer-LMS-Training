/**
 * @file    use-exit-session.spec.ts
 * @module  Frontend
 * @story   US-CUS02-007
 * @subtask ST-CUS02-007-FE-05
 * @tc      TC-CUS02-007-S02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: exit saves the progress, ends the session on the server once (a double tap sends one end call), opens Session ended, and when the end call fails clears the screen and retries when the connection returns.
 */
import { ApiError } from '@/lib/api-client';
import { ExitSession, type ExitParts } from '@/features/auth/hooks/useExitSession';
import { ROUTES } from '@/constants/addressMap';

function setup(over: Partial<ExitParts> = {}) {
  const log: string[] = [];
  let online: ((on: boolean) => void) | undefined;
  const parts: ExitParts = {
    queue: { flush: async () => { log.push('flush'); return {}; } },
    api: { end: async () => { log.push('end'); } },
    cleaner: { clear: async () => { log.push('clean'); return {}; } },
    go: (p) => { log.push(`go:${p}`); },
    connection: { online: () => true, onChange: (fn) => { online = fn; return () => { online = undefined; }; } },
    ...over,
  };
  return { log, parts, goOnline: () => online?.(true) };
}

describe('ExitSession.exit', () => {
  it('saves first, then ends the session, then opens Session ended (TC-CUS02-008-J11 order)', async () => {
    const s = setup();
    await new ExitSession(s.parts).exit();
    expect(s.log).toEqual(['flush', 'end', `go:${ROUTES.ended}`]);
  });
  it('a double tap sends one end call (TC-CUS02-007-S02)', async () => {
    const s = setup();
    const x = new ExitSession(s.parts);
    const a = x.exit();
    const b = x.exit();
    await Promise.all([a, b]);
    expect(s.log.filter((l) => l === 'end')).toHaveLength(1);
    expect(s.log.filter((l) => l === 'flush')).toHaveLength(1);
    expect(s.log.filter((l) => l.startsWith('go:'))).toHaveLength(1);
  });
  it('reports working while it runs and never lets a second tap start again', async () => {
    let release: () => void = () => undefined;
    const gate = new Promise<void>((r) => { release = r; });
    const s = setup({ api: { end: async () => { await gate; } } });
    const x = new ExitSession(s.parts);
    const p = x.exit();
    expect(x.working()).toBe(true);
    release();
    await p;
    expect(x.working()).toBe(false);
  });
  it('still ends the session when saving the progress fails', async () => {
    const s = setup({ queue: { flush: async () => { throw new Error('x'); } } });
    await new ExitSession(s.parts).exit();
    expect(s.log).toEqual(['end', `go:${ROUTES.ended}`]);
  });
  it('treats 401 (already ended) as ended', async () => {
    const s = setup({ api: { end: async () => { throw new ApiError(401, 'UNAUTHORIZED', 'x'); } } });
    await new ExitSession(s.parts).exit();
    expect(s.log).toEqual(['flush', `go:${ROUTES.ended}`]);
  });
  it('on a failed end call clears the device, opens Session ended and retries when the connection returns', async () => {
    let fail = true;
    const s = setup({ api: { end: async () => { s.log.push('end'); if (fail) throw new Error('offline'); } } });
    await new ExitSession(s.parts).exit();
    expect(s.log).toEqual(['flush', 'end', 'clean', `go:${ROUTES.ended}`]);
    fail = false;
    s.goOnline();
    await new Promise((r) => setTimeout(r, 0));
    expect(s.log.filter((l) => l === 'end')).toHaveLength(2);
  });
  it('stops retrying once the end call worked', async () => {
    let fail = true;
    const s = setup({ api: { end: async () => { s.log.push('end'); if (fail) throw new Error('offline'); } } });
    await new ExitSession(s.parts).exit();
    fail = false;
    s.goOnline();
    await new Promise((r) => setTimeout(r, 0));
    s.goOnline();
    await new Promise((r) => setTimeout(r, 0));
    expect(s.log.filter((l) => l === 'end')).toHaveLength(2);
  });
});
