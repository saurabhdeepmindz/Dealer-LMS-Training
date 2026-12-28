/**
 * @file    stage-completion.service.spec.ts
 * @module  Frontend
 * @story   US-CUS03-011
 * @subtask ST-CUS03-011-FE-06
 * @tc      supporting (US-CUS03-011)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the client asks API-PRG-06 for one stage, maps the answer, gives 409 as not complete and refuses a badly shaped answer.
 */
import { ApiError } from '@/lib/api-client';
import { StageCompletionClient } from '@/features/programme/services/stage-completion.service';

const data = {
  stageId: 's1', order: 1, tipsSeen: 4, tipsTotal: 5, stages: [{ stageId: 's1', name: 'Awareness', state: 'done' }],
  next: { kind: 'stage', stageId: 's2', label: 'Start: Education' }, assistant: { firstName: 'Amit' },
};
const client = (answer: () => Promise<unknown>, seen: string[] = []) => new StageCompletionClient({ get: (async (path: string) => { seen.push(path); return answer(); }) as never });

describe('StageCompletionClient.getCompletion', () => {
  it('reads the stage of the address, with the id encoded, and maps the answer', async () => {
    const seen: string[] = [];
    const read = await client(async () => data, seen).getCompletion('a/b');
    expect(seen).toEqual(['/api/customer/v1/programme/stages/a%2Fb/completion']);
    expect(read).toEqual({ kind: 'summary', summary: { stageId: 's1', order: 1, tipsSeen: 4, tipsTotal: 5, stages: data.stages, next: { kind: 'stage', stageId: 's2' }, firstName: 'Amit' } });
  });

  it('keeps the quiz result and its total when given', async () => {
    const read = await client(async () => ({ ...data, result: { score: 8, passMark: 7, passed: true, total: 10 } })).getCompletion('s3');
    expect(read.kind === 'summary' && read.summary.result).toEqual({ score: 8, passMark: 7, passed: true, total: 10 });
  });

  it('gives a 409 as not complete and throws other failures', async () => {
    await expect(client(async () => { throw new ApiError(409, 'STAGE_NOT_COMPLETE', 'x'); }).getCompletion('s1')).resolves.toEqual({ kind: 'not-complete' });
    await expect(client(async () => { throw new ApiError(500, 'ERR', 'x'); }).getCompletion('s1')).rejects.toBeInstanceOf(ApiError);
  });

  it('refuses an answer of the wrong shape', async () => {
    for (const bad of [null, {}, { ...data, order: '1' }, { ...data, stages: [{ stageId: 's1', name: 'A', state: 'odd' }] }, { ...data, next: { kind: 'x', stageId: 's2' } }]) {
      await expect(client(async () => bad).getCompletion('s1')).rejects.toBeInstanceOf(ApiError);
    }
  });
});
