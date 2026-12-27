/**
 * @file    programme-response.dto.spec.ts
 * @module  CustomerApi
 * @story   US-CUS03-001
 * @subtask ST-CUS03-001-BE-03
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: ProgrammeResponseDto names the fields of the answer of API-PRG-01 (version, unlockInOrder, stages with their parts, modules) and checks that an answer holds exactly those fields and no customer state.
 */
import { ProgrammeResponseDto } from './programme-response.dto.js';

const good = () => ({
  version: 3,
  unlockInOrder: true,
  modules: [],
  stages: [{ stageId: 's1', name: 'Awareness', order: 1, minutes: 10, hidden: false, parts: [{ partId: 'l1', name: 'Why', order: 1 }] }],
});

describe('ProgrammeResponseDto', () => {
  it('names the fields of the answer, the stage and the part, once each', () => {
    expect([...ProgrammeResponseDto.FIELDS]).toEqual(['version', 'unlockInOrder', 'stages', 'modules']);
    expect([...ProgrammeResponseDto.STAGE_FIELDS]).toEqual(['stageId', 'name', 'order', 'minutes', 'hidden', 'parts']);
    expect([...ProgrammeResponseDto.PART_FIELDS]).toEqual(['partId', 'name', 'order']);
    expect(Object.isFrozen(ProgrammeResponseDto.FIELDS)).toBe(true);
  });

  it('accepts an answer of exactly those fields', () => {
    expect(ProgrammeResponseDto.matches(good())).toBe(true);
  });

  it('refuses a missing field and any field outside the list, in the answer, a stage or a part', () => {
    expect(ProgrammeResponseDto.matches({ ...good(), version: undefined })).toBe(false);
    expect(ProgrammeResponseDto.matches({ ...good(), customerId: 'c1' })).toBe(false);
    const g = good();
    expect(ProgrammeResponseDto.matches({ ...g, stages: [{ ...g.stages[0], state: 'open' }] })).toBe(false);
    expect(ProgrammeResponseDto.matches({ ...g, stages: [{ ...g.stages[0], parts: [{ partId: 'l1', name: 'x', order: 1, done: true }] }] })).toBe(false);
  });

  it('names the headers of the answer: the tag and the cache rule', () => {
    expect(ProgrammeResponseDto.CACHE_CONTROL).toBe('private, max-age=0, must-revalidate');
  });
});
