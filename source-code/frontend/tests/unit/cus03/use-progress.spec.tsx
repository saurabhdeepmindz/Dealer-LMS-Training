/**
 * @file    use-progress.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-008
 * @subtask ST-CUS03-008-FE-09
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the progress read (API-PRG-02, through ProgressApi) has a loading, a success and an error state, sends a lost session to the session-expired handler, can be read again and keeps nothing after the screen is left.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { ApiClient, ApiError, type FetchResponse } from '@/lib/api-client';
import { ProgressApi, type ProgressView } from '@/features/programme/services/progress.service';
import { progressLoader, useProgress } from '@/features/programme/hooks/useProgress';
import { keyText, programmeKeys } from '@/features/programme/hooks/programme.keys';

const VIEW: ProgressView = { percent: 11, stagesStarted: 1, stagesTotal: 3, lessonsDone: 1, lessonsTotal: 9, stages: [{ stageId: 's1', state: 'open', percent: 11 }], next: { stageId: 's1', lessonId: 'l2', tipIndex: 0 }, certificateEarned: false };

describe('progressLoader', () => {
  it('reads the progress through ProgressApi and gives the loading then the ready state', async () => {
    const l = progressLoader({ read: async () => VIEW }, () => undefined);
    expect(l.snapshot()).toEqual({ status: 'loading' });
    await l.load();
    expect(l.snapshot()).toEqual({ status: 'ready', data: VIEW });
  });
  it('has the key of the progress read', () => {
    expect(progressLoader({ read: async () => VIEW }).key).toBe(keyText(programmeKeys.progress()));
  });
  it('gives the error state for a failed read and sends a 401 to the session-expired handler', async () => {
    const onLost = vi.fn();
    const l = progressLoader({ read: async () => { throw new ApiError(401, 'SESSION_EXPIRED', 'x'); } }, onLost);
    await l.load();
    expect(l.snapshot().status).toBe('error');
    expect(onLost).toHaveBeenCalledTimes(1);
    const other = progressLoader({ read: async () => { throw new ApiError(500, 'INTERNAL', 'x'); } }, onLost);
    await other.load();
    expect(onLost).toHaveBeenCalledTimes(1);
  });
  it('reads again on reload and keeps nothing after clear', async () => {
    const read = vi.fn(async () => VIEW);
    const l = progressLoader({ read }, () => undefined);
    await l.load(); await l.reload();
    expect(read).toHaveBeenCalledTimes(2);
    l.clear();
    expect(l.snapshot()).toEqual({ status: 'loading' });
  });
  it('maps an answer that is not the progress to the error state (the client refuses it)', async () => {
    const res: FetchResponse = { status: 200, json: async () => ({ data: { nope: true } }) };
    const l = progressLoader(new ProgressApi(new ApiClient({ fetch: async () => res })), () => undefined);
    await l.load();
    expect(l.snapshot().status).toBe('error');
  });
});

describe('useProgress', () => {
  it('draws loading first and the data once the loader has read', async () => {
    const l = progressLoader({ read: async () => VIEW }, () => undefined);
    function Probe() { const p = useProgress(l); return <p data-s={p.status}>{p.progress?.percent}</p>; }
    expect(renderToStaticMarkup(<Probe />)).toContain('data-s="loading"');
    await l.load();
    expect(renderToStaticMarkup(<Probe />)).toContain('data-s="ready"');
    expect(renderToStaticMarkup(<Probe />)).toContain('>11<');
  });
});
