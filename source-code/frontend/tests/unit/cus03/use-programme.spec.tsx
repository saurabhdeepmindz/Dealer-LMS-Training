/**
 * @file    use-programme.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-008
 * @subtask ST-CUS03-008-FE-08
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the programme read has a loading, a success and an error state; a 401 or 404 goes to the session-expired handler; a read can be repeated; and nothing is kept after the screen is left or the data is cleared.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { ApiError } from '@/lib/api-client';
import { ReadLoader, useProgramme, programmeLoader } from '@/features/programme/hooks/useProgramme';
import { keyText, programmeKeys } from '@/features/programme/hooks/programme.keys';
import type { Programme } from '@/features/programme/types/programme.types';

const PROGRAMME: Programme = { version: 1, unlockInOrder: true, stages: [], modules: [] };
const tick = () => new Promise<void>((r) => setTimeout(r, 0));

describe('ReadLoader states', () => {
  it('starts loading with no data', () => {
    const l = new ReadLoader(async () => PROGRAMME, () => undefined, 'k');
    expect(l.snapshot()).toEqual({ status: 'loading' });
  });
  it('goes to ready with the data after the read', async () => {
    const l = new ReadLoader(async () => PROGRAMME, () => undefined, 'k');
    await l.load();
    expect(l.snapshot()).toEqual({ status: 'ready', data: PROGRAMME });
  });
  it('goes to error with the error when the read fails, and a read again recovers', async () => {
    let fail = true;
    const l = new ReadLoader(async () => { if (fail) throw new ApiError(500, 'INTERNAL', 'x'); return PROGRAMME; }, () => undefined, 'k');
    await l.load();
    expect(l.snapshot().status).toBe('error');
    expect(l.snapshot().error).toBeInstanceOf(ApiError);
    fail = false;
    await l.reload();
    expect(l.snapshot()).toEqual({ status: 'ready', data: PROGRAMME });
  });
  it('reads once for many load calls', async () => {
    const read = vi.fn(async () => PROGRAMME);
    const l = new ReadLoader(read, () => undefined, 'k');
    await Promise.all([l.load(), l.load()]);
    expect(read).toHaveBeenCalledTimes(1);
  });
  it('sends a 401 or a 404 to the session-expired handler and not a 500', async () => {
    for (const [status, lost] of [[401, 1], [404, 1], [500, 0], [403, 0]] as const) {
      const onLost = vi.fn();
      await new ReadLoader(async () => { throw new ApiError(status, 'X', 'x'); }, onLost, 'k').load();
      expect(onLost).toHaveBeenCalledTimes(lost);
    }
  });
  it('tells every reader when the state changes and nobody after they stop', async () => {
    const l = new ReadLoader(async () => PROGRAMME, () => undefined, 'k');
    const seen: string[] = [];
    const off = l.subscribe(() => seen.push(l.snapshot().status));
    await l.load();
    off();
    await l.reload();
    expect(seen).toEqual(['ready']);
  });
  it('clear drops the data, and an answer that arrives after clear is thrown away', async () => {
    let release: (p: Programme) => void = () => undefined;
    const l = new ReadLoader(() => new Promise<Programme>((r) => { release = r; }), () => undefined, 'k');
    const pending = l.load();
    l.clear();
    release(PROGRAMME);
    await pending;
    await tick();
    expect(l.snapshot()).toEqual({ status: 'loading' });
  });
  it('keeps no data after clear when it had been read', async () => {
    const l = new ReadLoader(async () => PROGRAMME, () => undefined, 'k');
    await l.load();
    l.clear();
    expect(l.snapshot().data).toBeUndefined();
  });
});

describe('useProgramme', () => {
  it('draws loading first, with the key of the programme read', () => {
    const l = new ReadLoader(async () => PROGRAMME, () => undefined, keyText(programmeKeys.programme()));
    function Probe() { const p = useProgramme(l); return <p data-s={p.status} data-k={l.key}>{String(p.programme === undefined)}</p>; }
    expect(renderToStaticMarkup(<Probe />)).toContain('data-s="loading"');
    expect(renderToStaticMarkup(<Probe />)).toContain(`data-k="${keyText(programmeKeys.programme()).replace(/"/g, '&quot;')}"`);
  });
  it('draws the data of a loader that has read already', async () => {
    const l = new ReadLoader(async () => PROGRAMME, () => undefined, 'k');
    await l.load();
    function Probe() { const p = useProgramme(l); return <p data-s={p.status}>{p.programme?.version}</p>; }
    expect(renderToStaticMarkup(<Probe />)).toContain('data-s="ready"');
  });
  it('makes the loader of the programme with the programme key and the programme client', () => {
    const l = programmeLoader({ getProgramme: async () => PROGRAMME });
    expect(l.key).toBe(keyText(programmeKeys.programme()));
  });
});
