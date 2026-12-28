/**
 * @file    programme-types.spec.ts
 * @module  Frontend
 * @story   US-CUS03-008
 * @subtask ST-CUS03-008-FE-12
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the types of the programme (stage, part, programme) and the checks that a server answer has exactly the fields of the contract.
 */
import { isPart, isProgramme, isStage, STAGE_STATES, type Programme } from '@/features/programme/types/programme.types';

const PART = { partId: 'p1', name: 'Safety tips', order: 1 };
const STAGE = { stageId: 's1', name: 'Awareness', order: 1, hidden: false, parts: [PART] };
const PROGRAMME: Programme = { version: 3, unlockInOrder: true, stages: [STAGE, { ...STAGE, stageId: 's2', name: 'Education', order: 2, minutes: 8 }], modules: [] };

describe('ProgrammeTypes parts and stages', () => {
  it('accepts a well-formed part and a stage with and without minutes', () => {
    expect(isPart(PART)).toBe(true);
    expect(isStage(STAGE)).toBe(true);
    expect(isStage({ ...STAGE, minutes: 5 })).toBe(true);
  });
  it('refuses a part with a missing, empty or wrong field and a field outside the list', () => {
    expect(isPart({ partId: 'p1', name: 'x' })).toBe(false);
    expect(isPart({ ...PART, name: '' })).toBe(false);
    expect(isPart({ ...PART, order: '1' })).toBe(false);
    expect(isPart({ ...PART, mobile: '9999999999' })).toBe(false);
    expect(isPart(null)).toBe(false);
  });
  it('refuses a stage with a missing field, a wrong kind, a bad part or a field outside the list', () => {
    expect(isStage({ ...STAGE, parts: 'x' })).toBe(false);
    expect(isStage({ ...STAGE, hidden: 'no' })).toBe(false);
    expect(isStage({ ...STAGE, minutes: -1 })).toBe(false);
    expect(isStage({ ...STAGE, parts: [{ partId: 'p1' }] })).toBe(false);
    expect(isStage({ ...STAGE, state: 'open' })).toBe(false);
    const { stageId: _gone, ...rest } = STAGE;
    expect(isStage(rest)).toBe(false);
  });
});

describe('ProgrammeTypes programme', () => {
  it('accepts the programme of the contract', () => {
    expect(isProgramme(PROGRAMME)).toBe(true);
    expect(isProgramme({ ...PROGRAMME, stages: [] })).toBe(true);
  });
  it('refuses a programme with a missing field, a bad stage or a field outside the list', () => {
    expect(isProgramme({ ...PROGRAMME, unlockInOrder: 'yes' })).toBe(false);
    expect(isProgramme({ ...PROGRAMME, version: 'x' })).toBe(false);
    expect(isProgramme({ ...PROGRAMME, stages: [{ nope: 1 }] })).toBe(false);
    expect(isProgramme({ ...PROGRAMME, modules: 'a' })).toBe(false);
    expect(isProgramme({ ...PROGRAMME, customer: 'Amit' })).toBe(false);
    expect(isProgramme(undefined)).toBe(false);
  });
  it('names the three stage states the screen draws', () => {
    expect([...STAGE_STATES]).toEqual(['done', 'open', 'locked']);
  });
});
