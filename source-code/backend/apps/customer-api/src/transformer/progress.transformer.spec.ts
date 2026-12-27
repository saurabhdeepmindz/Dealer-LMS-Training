/**
 * @file    progress.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-02
 * @tc      TC-CUS02-004-S04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the progress answer holds only the fields of the contract API-PRG-02: the counts and percent, each stage with its state and percent, the next step, the
 * scores, the rewards and the certificate flag; a mobile number, a token, an id of a row or any other field of the input never comes out, and a result that is not shaped
 * as the contract says is refused (S04). The "not stored by browsers" part is asserted on the real route in the controller spec.
 */
import { describe, expect, it } from 'vitest';
import { ProgressTransformer } from './progress.transformer.js';
import type { ProgressView } from './progress.transformer.js';

const read: ProgressView = {
  percent: 50, stagesStarted: 2, stagesTotal: 2, lessonsDone: 2, lessonsTotal: 4,
  stages: [{ stageId: 'st1', name: 'Basics', state: 'done', lessonsDone: 2, lessonsTotal: 2 }, { stageId: 'st2', name: 'Road', state: 'open', lessonsDone: 0, lessonsTotal: 2 }],
  next: { stageId: 'st2', lessonId: 'l3', tipIndex: 2 },
  scores: [{ stageId: 'st1', score: 9, outOf: 10 }],
  rewards: [{ rewardId: 'r1', name: 'Basics done', earnedAt: '2026-12-27T10:00:00.000Z' }],
  certificateEarned: false,
};

describe('ProgressTransformer.toResponse', () => {
  it('TC-CUS02-004-S04 answers {data} with the counts, the stages with state and percent, the next step, scores, rewards and certificate flag', () => {
    const out = new ProgressTransformer().toResponse(read);
    expect(out).toEqual({
      data: {
        percent: 50, stagesStarted: 2, stagesTotal: 2, lessonsDone: 2, lessonsTotal: 4,
        stages: [{ stageId: 'st1', state: 'done', percent: 100 }, { stageId: 'st2', state: 'open', percent: 0 }],
        next: { stageId: 'st2', lessonId: 'l3', tipIndex: 2 },
        scores: [{ stageId: 'st1', score: 9, outOf: 10 }],
        rewards: [{ rewardId: 'r1', name: 'Basics done', earnedAt: '2026-12-27T10:00:00.000Z' }],
        certificateEarned: false,
      },
    });
  });

  it('TC-CUS02-004-S04 gives next null when everything is done, and an empty stage list with percent 0', () => {
    const out = new ProgressTransformer().toResponse({ ...read, next: null, stages: [{ stageId: 's', name: 'n', state: 'locked', lessonsDone: 0, lessonsTotal: 0 }] });
    expect(out.data.next).toBeNull();
    expect(out.data.stages).toEqual([{ stageId: 's', state: 'locked', percent: 0 }]);
  });

  it('TC-CUS02-004-S04 leaves out every secret and personal field of the input, at the top and inside stages, scores and rewards', () => {
    const dirty = {
      ...read, mobile: '9876543210', token: 'secret-token', customer_id: 'cu1', tenant_id: 't1', id: 'p1',
      stages: read.stages.map((s) => ({ ...s, mobile: '9876543210', tenant_id: 't1' })),
      scores: read.scores.map((s) => ({ ...s, answers: ['a'], customer_id: 'cu1' })),
      rewards: read.rewards.map((r) => ({ ...r, mobile: '9876543210' })),
      next: { ...read.next, customer_id: 'cu1' },
    } as unknown as ProgressView;
    const text = JSON.stringify(new ProgressTransformer().toResponse(dirty));
    expect(text).not.toMatch(/9876543210|secret-token|cu1|"t1"|"p1"|answers|mobile|Basics"|Road/);
    expect(text).toContain('Basics done');
  });

  it('TC-CUS02-004-S04 refuses a result that is not shaped as the contract says, so a stored value is never copied as it is', () => {
    const t = new ProgressTransformer();
    for (const bad of [undefined, {}, { ...read, next: undefined, stages: [] , percent: 101 }, { ...read, percent: 101 }, { ...read, stages: 'x' }, { ...read, stages: [{ stageId: '', state: 'open', lessonsDone: 0, lessonsTotal: 1, name: '' }] }, { ...read, stages: [{ ...read.stages[0], state: 'finished' }] }, { ...read, scores: [{ stageId: 'a', score: 'x', outOf: 1 }] }, { ...read, certificateEarned: 'yes' }, { ...read, next: { lessonId: 'l' } }]) {
      expect(() => t.toResponse(bad as never)).toThrow();
    }
  });
});
