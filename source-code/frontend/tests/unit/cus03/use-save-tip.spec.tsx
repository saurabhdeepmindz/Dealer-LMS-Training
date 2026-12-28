/**
 * @file    use-save-tip.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-009
 * @subtask ST-CUS03-009-FE-08
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: saving a tip as seen or skipped goes through ProgressApi (API-PRG-04), one save at a time (a second tap while one is on its way gets the same answer and sends nothing), the key of the action is kept for a retry, a kept (offline) save is reported as kept, and the progress is read again only after a save that reached the server.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { ApiClient, ApiError, type FetchInit, type FetchLike, type FetchResponse } from '@/lib/api-client';
import { ProgressApi, type SaveAnswer, type SaveOutcome } from '@/features/programme/services/progress.service';
import { TipSaver, useSaveTip } from '@/features/programme/hooks/useSaveTip';

const ANSWER: SaveAnswer = { lessonId: 'l1', state: 'seen', tipIndex: 1, savedAt: '2026-12-28T10:00:00Z', stageState: 'open' };
const saved: SaveOutcome = { kind: 'saved', answer: ANSWER };
const later = <T,>(): { promise: Promise<T>; resolve: (v: T) => void } => { let resolve!: (v: T) => void; const promise = new Promise<T>((r) => { resolve = r; }); return { promise, resolve }; };

describe('TipSaver.save', () => {
  it('sends the lesson id, the state and the tip number through ProgressApi.save', async () => {
    const save = vi.fn(async () => saved);
    const out = await new TipSaver({ save }).save('l1', 1, 'seen');
    expect(save).toHaveBeenCalledWith('l1', { state: 'seen', tipIndex: 1 });
    expect(out).toEqual(saved);
    await new TipSaver({ save }).save('l1', 2, 'skipped');
    expect(save).toHaveBeenLastCalledWith('l1', { state: 'skipped', tipIndex: 2 });
  });
  it('reads the progress again once, only after a save that reached the server', async () => {
    const onSaved = vi.fn();
    await new TipSaver({ save: async () => saved }, onSaved).save('l1', 1, 'seen');
    expect(onSaved).toHaveBeenCalledTimes(1);
    for (const out of [{ kind: 'kept' }, { kind: 'dropped', error: new ApiError(422, 'X', 'x') }] as SaveOutcome[]) {
      const again = vi.fn();
      expect(await new TipSaver({ save: async () => out }, again).save('l1', 1, 'seen')).toEqual(out);
      expect(again).not.toHaveBeenCalled();
    }
    const failing = vi.fn();
    await new TipSaver({ save: async () => { throw new ApiError(500, 'X', 'x'); } }, failing).save('l1', 1, 'seen').catch(() => undefined);
    expect(failing).not.toHaveBeenCalled();
  });
  it('sends one request for a double tap: a second call while one is on its way gets the same answer', async () => {
    const wait = later<SaveOutcome>();
    const save = vi.fn(() => wait.promise);
    const saver = new TipSaver({ save });
    const first = saver.save('l1', 1, 'seen');
    const second = saver.save('l1', 1, 'seen');
    const other = saver.save('l1', 2, 'skipped');
    expect(saver.pending).toBe(true);
    wait.resolve(saved);
    expect(await Promise.all([first, second, other])).toEqual([saved, saved, saved]);
    expect(save).toHaveBeenCalledTimes(1);
    expect(saver.pending).toBe(false);
    await saver.save('l1', 2, 'seen');
    expect(save).toHaveBeenCalledTimes(2);
  });
  it('lets the next save go after a failed one, and throws the failure to the caller', async () => {
    const save = vi.fn().mockRejectedValueOnce(new ApiError(500, 'X', 'x')).mockResolvedValueOnce(saved);
    const saver = new TipSaver({ save });
    await expect(saver.save('l1', 1, 'seen')).rejects.toBeInstanceOf(ApiError);
    expect(saver.pending).toBe(false);
    expect(await saver.save('l1', 1, 'seen')).toEqual(saved);
  });
  it('tells its readers when a save starts and ends', async () => {
    const wait = later<SaveOutcome>();
    const saver = new TipSaver({ save: () => wait.promise });
    const seen: boolean[] = [];
    saver.subscribe(() => seen.push(saver.snapshot()));
    const p = saver.save('l1', 1, 'seen');
    wait.resolve(saved);
    await p;
    expect(seen).toEqual([true, false]);
  });
  it('keeps the key of the action for a retry: a save that lost the network and is sent again carries the same Idempotency-Key', async () => {
    const heads: string[] = [];
    let n = 0;
    const fetch: FetchLike = async (_url: string, init: FetchInit): Promise<FetchResponse> => {
      heads.push(init.headers['Idempotency-Key'] ?? '');
      n += 1;
      if (n === 1) throw new Error('offline');
      return { status: 200, json: async () => ({ data: ANSWER }) };
    };
    const saver = new TipSaver(new ProgressApi(new ApiClient({ fetch })));
    await expect(saver.save('l1', 1, 'seen')).rejects.toMatchObject({ code: 'NETWORK_ERROR' });
    expect(await saver.save('l1', 1, 'seen')).toEqual(saved);
    expect(heads).toHaveLength(2);
    expect(heads[0]).toBeTruthy();
    expect(heads[1]).toBe(heads[0]);
  });
});

describe('useSaveTip', () => {
  it('gives a save function and a saving flag that is false at rest', () => {
    function Probe() { const s = useSaveTip({ save: async () => saved }); return <p data-saving={String(s.saving)}>{typeof s.save}</p>; }
    const html = renderToStaticMarkup(<Probe />);
    expect(html).toContain('data-saving="false"');
    expect(html).toContain('>function<');
  });
});
