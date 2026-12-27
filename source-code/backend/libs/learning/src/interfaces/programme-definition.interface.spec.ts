/**
 * @file    programme-definition.interface.spec.ts
 * @module  Learning
 * @story   US-CUS03-001
 * @subtask ST-CUS03-001-BE-07
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: ProgrammeDefinition is the programme as the customer API gives it (version, unlock in order, stages with their parts, the modules switched on); isProgrammeDefinition accepts the well-formed record and refuses a missing field, a field outside the list and a customer state field.
 */
import { describe, expect, it } from 'vitest';
import { isProgrammeDefinition } from './programme-definition.interface.js';
import type { ProgrammeDefinition } from './programme-definition.interface.js';

const good = (): ProgrammeDefinition => ({
  version: 3,
  unlockInOrder: true,
  modules: [],
  stages: [
    { stageId: 's1', name: 'Awareness', order: 1, minutes: 10, hidden: false, parts: [{ partId: 'l1', name: 'Why it matters', order: 1 }] },
    { stageId: 's2', name: 'Education', order: 2, hidden: false, parts: [] },
  ],
});

describe('ProgrammeDefinition', () => {
  it('accepts the programme with the minutes of a stage optional', () => {
    expect(isProgrammeDefinition(good())).toBe(true);
  });

  it('refuses a missing version, a switch that is not a boolean and a stage list that is not a list', () => {
    expect(isProgrammeDefinition({ ...good(), version: undefined })).toBe(false);
    expect(isProgrammeDefinition({ ...good(), unlockInOrder: 'yes' })).toBe(false);
    expect(isProgrammeDefinition({ ...good(), stages: 'none' })).toBe(false);
    expect(isProgrammeDefinition(null)).toBe(false);
  });

  it('refuses a stage with a missing name, a bad order, bad minutes or a part without an id', () => {
    const d = good();
    expect(isProgrammeDefinition({ ...d, stages: [{ ...d.stages[0], name: '' }] })).toBe(false);
    expect(isProgrammeDefinition({ ...d, stages: [{ ...d.stages[0], order: 0 }] })).toBe(false);
    expect(isProgrammeDefinition({ ...d, stages: [{ ...d.stages[0], minutes: -1 }] })).toBe(false);
    expect(isProgrammeDefinition({ ...d, stages: [{ ...d.stages[0], parts: [{ name: 'x', order: 1 }] }] })).toBe(false);
  });

  it('refuses any field outside the list: no customer state can ride on the programme', () => {
    const d = good();
    expect(isProgrammeDefinition({ ...d, customerId: 'c1' })).toBe(false);
    expect(isProgrammeDefinition({ ...d, stages: [{ ...d.stages[0], state: 'open' }] })).toBe(false);
    expect(isProgrammeDefinition({ ...d, stages: [{ ...d.stages[0], percent: 40 }] })).toBe(false);
  });

  it('refuses a module that is not a later-phase kind', () => {
    expect(isProgrammeDefinition({ ...good(), modules: ['reaction_time'] })).toBe(true);
    expect(isProgrammeDefinition({ ...good(), modules: ['quiz'] })).toBe(false);
  });
});
