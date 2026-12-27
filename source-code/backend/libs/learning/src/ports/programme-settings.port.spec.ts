/**
 * @file    programme-settings.port.spec.ts
 * @module  Learning
 * @story   US-CUS03-001
 * @subtask ST-CUS03-001-BE-11
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: ProgrammeSettingsPort is the named door to the tenant's programme settings (the unlock switch, the modules switched on and the vehicle models covered); isProgrammeSettings accepts the answer the owner epic will give and refuses anything else.
 */
import { describe, expect, it } from 'vitest';
import { isProgrammeSettings } from './programme-settings.port.js';

describe('ProgrammeSettingsPort answer', () => {
  it('accepts the three settings', () => {
    expect(isProgrammeSettings({ unlockInOrder: true, modulesOn: [], modelsCovered: ['m1', 'm2'] })).toBe(true);
    expect(isProgrammeSettings({ unlockInOrder: false, modulesOn: ['reaction_time'], modelsCovered: [] })).toBe(true);
  });

  it('refuses an unlock switch that is not a boolean', () => {
    expect(isProgrammeSettings({ unlockInOrder: 1, modulesOn: [], modelsCovered: [] })).toBe(false);
    expect(isProgrammeSettings({ modulesOn: [], modelsCovered: [] })).toBe(false);
  });

  it('refuses a module that is not a later-phase kind, a model that is not a name, and lists that are not lists', () => {
    expect(isProgrammeSettings({ unlockInOrder: true, modulesOn: ['quiz'], modelsCovered: [] })).toBe(false);
    expect(isProgrammeSettings({ unlockInOrder: true, modulesOn: [], modelsCovered: [3] })).toBe(false);
    expect(isProgrammeSettings({ unlockInOrder: true, modulesOn: 'none', modelsCovered: [] })).toBe(false);
    expect(isProgrammeSettings(null)).toBe(false);
  });

  it('refuses a field outside the list', () => {
    expect(isProgrammeSettings({ unlockInOrder: true, modulesOn: [], modelsCovered: [], mobile: '98XXXXXX12' })).toBe(false);
  });
});
