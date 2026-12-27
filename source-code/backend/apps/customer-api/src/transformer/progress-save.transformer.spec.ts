/**
 * @file    progress-save.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS02-005
 * @subtask ST-CUS02-005-BE-03
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the answer of a progress save holds only the fields of the contract API-PRG-04 (lessonId, state, tipIndex, savedAt, stageState); a secret, a mobile
 * number, the id of a row or any other field of the input never comes out; a result that is not shaped as the contract says is refused.
 */
import { describe, expect, it } from 'vitest';
import { ProgressSaveTransformer } from './progress-save.transformer.js';

const saved = { lessonId: 'l1', state: 'seen', tipIndex: 2, savedAt: '2026-12-27T10:00:00.000Z', stageState: 'open' } as const;

describe('ProgressSaveTransformer.toResponse', () => {
  it('step 1 answers {data} with the five fields of the contract and nothing else', () => {
    expect(new ProgressSaveTransformer().toResponse(saved)).toEqual({ data: { lessonId: 'l1', state: 'seen', tipIndex: 2, savedAt: '2026-12-27T10:00:00.000Z', stageState: 'open' } });
  });
  it('step 2 a secret or personal field of the input never comes out: the row id, the customer, the tenant, a mobile number, a token', () => {
    const dirty = { ...saved, id: 'p1', customer_id: 'c1', customerId: 'c1', tenant_id: 't1', mobile: '9876543210', token: 'abc', refresh: 'r', password: 'p' } as never;
    const out = JSON.stringify(new ProgressSaveTransformer().toResponse(dirty));
    expect(out).not.toMatch(/p1|c1|t1|9876543210|abc|"refresh"|password/);
    expect(Object.keys((JSON.parse(out) as { data: object }).data).sort()).toEqual(['lessonId', 'savedAt', 'stageState', 'state', 'tipIndex']);
  });
  it('refuses a result with a missing field or a field of the wrong kind, so a doubtful answer never reaches the screen', () => {
    const t = new ProgressSaveTransformer();
    for (const bad of [null, undefined, 'x', {}, { ...saved, state: 'started' }, { ...saved, tipIndex: -1 }, { ...saved, tipIndex: 1.5 }, { ...saved, savedAt: 'yesterday' }, { ...saved, stageState: 'finished' }, { ...saved, lessonId: '' }]) {
      expect(() => t.toResponse(bad as never), JSON.stringify(bad)).toThrow(/ProgressSaveTransformer/);
    }
  });
});
