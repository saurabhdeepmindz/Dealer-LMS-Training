/**
 * @file    module-switch.policy.spec.ts
 * @module  Learning
 * @story   US-CUS03-007
 * @subtask ST-CUS03-007-BE-01
 * @tc      TC-CUS03-007-J01, TC-CUS03-007-J02, TC-CUS03-007-J03, TC-CUS03-007-J04, TC-CUS03-007-J05, TC-CUS03-007-J06, TC-CUS03-007-J07, TC-CUS03-007-J08, TC-CUS03-007-S01
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: ModuleSwitchPolicy keeps the later-phase modules (hazard scenarios, reaction time) off in the MVP and ready for later: a module is offered only when the tenant switched it on, an unreadable switch is off, a request for a module that is off is a 404, a module passes exactly as the tenant supplied it with no reaction time or pass mark added, and only counts reach a log (never a reaction time or a child's name).
 */
import { describe, expect, it } from 'vitest';
import { LogMasker, SensitiveFieldList } from '@libs/common';
import { MaskedLogger } from '@libs/observability';
import { InMemoryProgrammeSettings } from '../ports/programme-settings.fakes.js';
import { ModuleSwitchedOffException } from '../errors/module-switched-off.exception.js';
import type { LaterModule } from '../interfaces/later-module.interface.js';
import { ModuleSwitchPolicy } from './module-switch.policy.js';

const HAZARD: LaterModule = { kind: 'hazard_scenarios', on: true, clipAddress: 'clips/hazard-1', answers: [{ answerId: 'a1', text: 'Slow down' }, { answerId: 'a2', text: 'Overtake' }] };
const REACTION: LaterModule = { kind: 'reaction_time', on: true };
const lines: string[] = [];
const build = (switched: ReadonlyArray<'hazard_scenarios' | 'reaction_time'> = []) => {
  const settings = new InMemoryProgrammeSettings();
  settings.seed('t1', { unlockInOrder: true, modulesOn: [...switched], modelsCovered: [] });
  lines.length = 0;
  return { settings, policy: new ModuleSwitchPolicy({ settings, logger: new MaskedLogger((_l, line) => void lines.push(line)) }) };
};

describe('TC-CUS03-007-J04 and TC-CUS03-007-J08: in the MVP the later-phase modules are not offered', () => {
  it('J04 hazard scenarios are left out when the tenant has not switched them on', async () => {
    const { policy } = build();
    expect(await policy.filterOn('t1', [HAZARD, REACTION])).toEqual([]);
    expect(await policy.isOn('t1', 'hazard_scenarios')).toBe(false);
  });

  it('J08 the reaction-time module is left out in the MVP', async () => {
    const { policy } = build();
    expect(await policy.isOn('t1', 'reaction_time')).toBe(false);
  });

  it('J04 and J08 a tenant that has no settings at all gets none: the default is off', async () => {
    const { policy } = build();
    expect(await policy.filterOn('t-other', [HAZARD, REACTION])).toEqual([]);
  });
});

describe('TC-CUS03-007-J01, TC-CUS03-007-J02 and TC-CUS03-007-J03: a module the tenant switched on is offered, as the tenant supplied it', () => {
  it('J01 hazard scenarios on: the module comes with its clip address and the answers to choose from', async () => {
    const { policy } = build(['hazard_scenarios']);
    const out = await policy.filterOn('t1', [HAZARD, REACTION]);
    expect(out).toEqual([HAZARD]);
    expect(out[0].answers?.length).toBe(2);
  });

  it('J02 the clips and answers are the ones supplied: nothing is added, changed or made up', async () => {
    const { policy } = build(['hazard_scenarios']);
    const supplied: LaterModule = { kind: 'hazard_scenarios', on: true, clipAddress: 'clips/tenant-own', answers: [{ answerId: 'x', text: 'Brake early' }] };
    expect(await policy.filterOn('t1', [supplied])).toEqual([supplied]);
  });

  it('J03 the switch is what lets a completion count: a module the record says is off stays out even when the tenant switch is on', async () => {
    const { policy } = build(['hazard_scenarios']);
    expect(await policy.filterOn('t1', [{ ...HAZARD, on: false }])).toEqual([]);
    expect(await policy.isOn('t1', 'hazard_scenarios')).toBe(true);
  });
});

describe('TC-CUS03-007-J05, TC-CUS03-007-J06 and TC-CUS03-007-J07: the reaction-time test keeps nothing and judges nothing', () => {
  it('J05 reaction time on: the module is offered with no clip and no stored answer, so the measuring stays in the browser', async () => {
    const { policy } = build(['reaction_time']);
    expect(await policy.filterOn('t1', [REACTION])).toEqual([REACTION]);
  });

  it('J06 and J07 a field that is not in the record (a reaction time, a pass mark) is dropped, so it is never stored or used to pass or fail', async () => {
    const { policy } = build(['reaction_time']);
    const hostile = { ...REACTION, reactionTime: 312, passed: true, childName: 'Asha' } as unknown as LaterModule;
    expect(await policy.filterOn('t1', [hostile])).toEqual([]);
    expect(await policy.filterOn('t1', [REACTION])).toEqual([REACTION]);
  });
});

describe('refusals of the switch', () => {
  it('a request for a module that is off raises ModuleSwitchedOffException, which answers 404', async () => {
    const { policy } = build(['reaction_time']);
    await expect(policy.assertOn('t1', 'hazard_scenarios')).rejects.toBeInstanceOf(ModuleSwitchedOffException);
    await expect(policy.assertOn('t1', 'hazard_scenarios')).rejects.toMatchObject({ status: 404 });
    await expect(policy.assertOn('t1', 'reaction_time')).resolves.toBeUndefined();
  });

  it('an unreadable switch is treated as off: the lookup fails, a bad answer comes back, or the tenant is missing', async () => {
    const { policy, settings } = build(['hazard_scenarios']);
    settings.failNext(new Error('settings down'));
    expect(await policy.isOn('t1', 'hazard_scenarios')).toBe(false);
    settings.failNext(new Error('settings down'));
    expect(await policy.filterOn('t1', [HAZARD])).toEqual([]);
    settings.answerNext({ unlockInOrder: true, modulesOn: 'all' } as never);
    expect(await policy.isOn('t1', 'hazard_scenarios')).toBe(false);
    await expect(policy.isOn('', 'hazard_scenarios')).resolves.toBe(false);
    settings.failNext(new Error('settings down'));
    await expect(policy.assertOn('t1', 'hazard_scenarios')).rejects.toBeInstanceOf(ModuleSwitchedOffException);
  });
});

describe('TC-CUS03-007-S01: no child data and no reaction time are written to any log', () => {
  it('S01 the log lines hold only counts, even when the modules carry a reaction time and a child name', async () => {
    const { policy } = build(['reaction_time', 'hazard_scenarios']);
    const dirty = [{ ...REACTION, reactionTime: 312, childName: 'Asha' }, HAZARD] as unknown as LaterModule[];
    await policy.filterOn('t1', dirty);
    expect(lines.length).toBeGreaterThan(0);
    const all = lines.join('\n');
    expect(all).toMatch(/offered/);
    expect(all).not.toMatch(/312|Asha|clips\/hazard|Slow down/);
  });

  it('S01 the two names are on the platform list of sensitive fields, so a log line that does carry them is masked', () => {
    expect(SensitiveFieldList).toContain('reactiontime');
    expect(SensitiveFieldList).toContain('childname');
    expect(new LogMasker().mask({ reactionTime: 312, childName: 'Asha', count: 2 })).toEqual({ reactionTime: '***', childName: '***', count: 2 });
  });

  it('S01 a failed lookup writes a line with no tenant setting values and no error text of the owner epic', async () => {
    const { policy, settings } = build();
    settings.failNext(new Error('settings down for reactionTime=312'));
    await policy.isOn('t1', 'reaction_time');
    expect(lines.join('\n')).not.toMatch(/312|settings down/);
  });
});
