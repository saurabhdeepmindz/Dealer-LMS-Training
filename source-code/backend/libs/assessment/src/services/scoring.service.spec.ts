/**
 * @file    scoring.service.spec.ts
 * @module  Assessment
 * @story   US-CUS06-005
 * @subtask ST-CUS06-005-BE-04
 * @tc      TC-CUS06-005-S09, TC-CUS06-005-S10
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: ScoringService works out the score on the server from the stored answers and the question bank's keys. It is the only place the right option is read. A skipped or empty answer is not correct; the counts of correct, wrong and skipped add up to the total; it also lists the questions missed (wrong or skipped) for the lessons to look at again; nothing a device sends can change the score; a question without a key stops the scoring.
 */
import { describe, expect, it, vi } from 'vitest';
import { AssessmentPortStandIns } from '../ports/assessment-ports.fakes.js';
import { ScoringService } from './scoring.service.js';

const answer = (n: number, option: number | null, skipped = false, extra: Record<string, unknown> = {}) => ({ question_id: `q-${n}`, question_version: 1, number: n, option_chosen: option, skipped, ...extra }) as never;

const make = (rights: Array<1 | 2 | 3>) => {
  const stand = new AssessmentPortStandIns();
  stand.questionReader().seed('t1', rights.map((r, i) => ({ questionId: `q-${i + 1}`, version: 1, lessonId: 'l-1', vehicleType: 'generic', language: 'en', text: 'T', options: ['a', 'b', 'c'] as [string, string, string], pictureId: null, rightOption: r })));
  const reader = stand.questionReader();
  return { service: new ScoringService(reader), reader };
};

describe('ScoringService.score', () => {
  it('counts answers equal to the key as correct, other chosen options as wrong, skipped and empty apart', async () => {
    const { service } = make([1, 2, 3, 1, 2]);
    const result = await service.score('t1', [answer(1, 1), answer(2, 3), answer(3, null, true), answer(4, null), answer(5, 2)]);
    expect(result).toMatchObject({ correct: 2, wrong: 1, skipped: 2, total: 5 });
    expect(result.missed.map((m) => m.questionId)).toEqual(['q-2', 'q-3', 'q-4']);
  });

  it('S09: reads the keys once, through keysFor, for the versions of the attempt only', async () => {
    const { service, reader } = make([1, 2]);
    const spy = vi.spyOn(reader, 'keysFor');
    await service.score('t1', [answer(1, 1), answer(2, 2)]);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith('t1', [{ questionId: 'q-1', version: 1 }, { questionId: 'q-2', version: 1 }]);
  });

  it('S10: a score or a pass flag that came with the answers changes nothing', async () => {
    const { service } = make([1, 1]);
    const cheat = { score: 100, correct: 2, passed: true };
    expect(await service.score('t1', [answer(1, 2, false, cheat), answer(2, 3, false, cheat)])).toMatchObject({ correct: 0, wrong: 2, skipped: 0, total: 2 });
  });

  it('does not put a key into its answer', async () => {
    const { service } = make([3]);
    expect(JSON.stringify(await service.score('t1', [answer(1, 3)]))).not.toMatch(/right|key/i);
  });

  it('stops when the bank gives no key for a question of the attempt (fails closed)', async () => {
    const { service } = make([1]);
    await expect(service.score('t1', [answer(1, 1), answer(2, 1)])).rejects.toThrow('no key');
  });

  it('refuses an empty attempt and a missing tenant', async () => {
    const { service } = make([1]);
    await expect(service.score('t1', [])).rejects.toThrow('no answers');
    await expect(service.score('', [answer(1, 1)])).rejects.toThrow('a tenant is needed');
  });

  it('passes a failure of the bank on, so nothing is scored', async () => {
    const { service, reader } = make([1]);
    reader.failNext(new Error('bank down'));
    await expect(service.score('t1', [answer(1, 1)])).rejects.toThrow('bank down');
  });
});
