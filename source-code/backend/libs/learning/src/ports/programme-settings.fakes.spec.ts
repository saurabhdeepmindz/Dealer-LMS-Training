/**
 * @file    programme-settings.fakes.spec.ts
 * @module  Learning
 * @story   US-CUS03-001
 * @subtask ST-CUS03-001-BE-12
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: InMemoryProgrammeSettings answers as ProgrammeSettingsPort says from what a test seeded for a tenant (the safe default for an unseeded tenant: unlock in order, no later-phase module on), never mixes tenants, and fails once when told to.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryProgrammeSettings } from './programme-settings.fakes.js';
import { isProgrammeSettings } from './programme-settings.port.js';

describe('InMemoryProgrammeSettings', () => {
  it('answers what was seeded for the tenant, in the shape the port says', async () => {
    const settings = new InMemoryProgrammeSettings();
    settings.seed('t1', { unlockInOrder: false, modulesOn: ['reaction_time'], modelsCovered: ['m1'] });
    const got = await settings.read({ tenantId: 't1' });
    expect(isProgrammeSettings(got)).toBe(true);
    expect(got).toEqual({ unlockInOrder: false, modulesOn: ['reaction_time'], modelsCovered: ['m1'] });
  });

  it('gives the safe default to a tenant that was not seeded: unlock in order, no later-phase module on, and never another tenant\'s values', async () => {
    const settings = new InMemoryProgrammeSettings();
    settings.seed('t1', { unlockInOrder: false, modulesOn: ['hazard_scenarios'], modelsCovered: ['m1'] });
    expect(await settings.read({ tenantId: 't2' })).toEqual({ unlockInOrder: true, modulesOn: [], modelsCovered: [] });
  });

  it('hands out copies', async () => {
    const settings = new InMemoryProgrammeSettings();
    settings.seed('t1', { unlockInOrder: true, modulesOn: ['reaction_time'], modelsCovered: [] });
    (await settings.read({ tenantId: 't1' })).modulesOn.length;
    const again = await settings.read({ tenantId: 't1' });
    expect(again.modulesOn).toEqual(['reaction_time']);
  });

  it('failNext makes the next call fail once; answerNext gives one bad answer to see a caller refuse it', async () => {
    const settings = new InMemoryProgrammeSettings();
    settings.failNext(new Error('settings down'));
    await expect(settings.read({ tenantId: 't1' })).rejects.toThrow('settings down');
    expect(isProgrammeSettings(await settings.read({ tenantId: 't1' }))).toBe(true);
    settings.answerNext({ unlockInOrder: 'maybe' } as never);
    expect(isProgrammeSettings(await settings.read({ tenantId: 't1' }))).toBe(false);
  });
});
