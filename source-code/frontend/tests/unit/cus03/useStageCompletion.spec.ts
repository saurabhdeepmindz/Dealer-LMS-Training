/**
 * @file    useStageCompletion.spec.ts
 * @module  Frontend
 * @story   US-CUS03-011
 * @subtask ST-CUS03-011-FE-05
 * @tc      supporting (US-CUS03-011)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the read of the stage summary goes from loading to the summary, not complete or error; a refusal is not a lost session.
 */
import { ApiError } from '@/lib/api-client';
import { stageCompletionLoader } from '@/features/programme/hooks/useStageCompletion';

const fail = (status: number) => ({ getCompletion: async () => { throw new ApiError(status, 'X', 'x'); } });

describe('stageCompletionLoader', () => {
  it('starts loading and ends with the summary', async () => {
    const summary = { kind: 'summary' as const, summary: { stageId: 's1' } as never };
    const l = stageCompletionLoader('s1', { getCompletion: async () => summary });
    expect(l.snapshot().status).toBe('loading');
    await l.load();
    expect(l.snapshot()).toMatchObject({ status: 'ready', data: summary });
  });

  it('takes a locked or unknown stage as a result, without ending the session', async () => {
    for (const status of [403, 404, 422]) {
      const lost = vi.fn();
      const l = stageCompletionLoader('s9', fail(status), lost);
      await l.load();
      expect([l.snapshot().data, lost.mock.calls.length], String(status)).toEqual([{ kind: 'not-complete' }, 0]);
    }
  });

  it('ends the session on a 401 and shows an error on a failure', async () => {
    const lost = vi.fn();
    const a = stageCompletionLoader('s1', fail(401), lost);
    await a.load();
    expect(lost).toHaveBeenCalledTimes(1);
    const b = stageCompletionLoader('s1', fail(500), lost);
    await b.load();
    expect(b.snapshot().status).toBe('error');
  });
});
