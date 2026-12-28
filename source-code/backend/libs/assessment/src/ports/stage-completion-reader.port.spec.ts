/**
 * @file    stage-completion-reader.port.spec.ts
 * @module  Assessment
 * @story   US-CUS06-005
 * @subtask ST-CUS06-005-BE-08
 * @tc      supporting contract test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: StageCompletionReaderPort tells which stages a customer has not finished yet; the submit step issues a certificate only when none is left. The checks fix the answer shape and the door check.
 */
import { describe, expect, it } from 'vitest';
import { STAGE_COMPLETION_METHODS, isOpenStageList, isStageCompletionReaderPort } from './stage-completion-reader.port.js';

describe('StageCompletionReaderPort shapes', () => {
  it('names the one method of the door', () => {
    expect([...STAGE_COMPLETION_METHODS]).toEqual(['openStages']);
  });

  it('accepts a list of stage ids, empty meaning none is left', () => {
    expect(isOpenStageList([])).toBe(true);
    expect(isOpenStageList(['s-1', 's-2'])).toBe(true);
    expect(isOpenStageList(['s-1', ''])).toBe(false);
    expect(isOpenStageList('s-1')).toBe(false);
  });

  it('knows an object that has the method', () => {
    expect(isStageCompletionReaderPort({ openStages: async () => [] })).toBe(true);
    expect(isStageCompletionReaderPort({})).toBe(false);
  });
});
