/**
 * @file    module-switch.api.spec.ts
 * @module  Tests
 * @story   US-CUS03-007
 * @subtask ST-CUS03-007-IN-01
 * @tc      TC-CUS03-007-P01, TC-CUS03-007-P02, TC-CUS03-007-P03, TC-CUS03-007-P04, TC-CUS03-007-P05, TC-CUS03-007-P06, TC-CUS03-007-P07, TC-CUS03-007-P08
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the module switches of the tenant over the programme route (API-PRG-01): in the MVP the stage list offers no hazard scenarios and no reaction-time module (P04, P08); a module the tenant switched on is offered by kind only (P01, P05), as the tenant supplied it with nothing made up (P02), never with a pass or fail mark (P06), and a reaction time is not kept anywhere (P07); the switch is the tenant's, so it is what lets a completion count (P03). The lesson route API-PRG-03 is built in a later sprint (S14).
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { buildProgrammeWorld } from './programme-api.world.js';
import type { ProgrammeApiWorld } from './programme-api.world.js';

let world: ProgrammeApiWorld;
beforeEach(async () => { world = await buildProgrammeWorld(); });
afterEach(async () => world.close());

const modulesOf = async (token = 'kiosk-token'): Promise<string[]> => (await world.get(token)).body.data.modules;
const switchOn = (...kinds: Array<'hazard_scenarios' | 'reaction_time'>) => world.settings.seed('t1', { unlockInOrder: true, modulesOn: kinds, modelsCovered: [] });

describe('in the MVP the later-phase modules are not offered', () => {
  it('TC-CUS03-007-P04 the stage list shows no hazard scenarios: the module list is empty and no stage is a hazard stage', async () => {
    const res = await world.get();
    expect(res.body.data.modules).toEqual([]);
    expect(JSON.stringify(res.body.data.stages)).not.toMatch(/hazard/i);
  });

  it('TC-CUS03-007-P08 the reaction-time module is not offered either', async () => {
    const res = await world.get();
    expect(res.body.data.modules).not.toContain('reaction_time');
    expect(JSON.stringify(res.body)).not.toMatch(/reaction/i);
  });
});

describe('a module the tenant switched on is offered by kind, as the tenant supplied it', () => {
  it('TC-CUS03-007-P01 hazard scenarios switched on: the route offers the module, and not for another tenant', async () => {
    switchOn('hazard_scenarios');
    expect(await modulesOf()).toEqual(['hazard_scenarios']);
    expect(await modulesOf('tenant2-token')).toEqual([]);
  });

  it('TC-CUS03-007-P02 the clips and answers are the tenant\'s own: the programme answer carries no clip address and no answer text that the tenant did not give', async () => {
    switchOn('hazard_scenarios');
    const text = JSON.stringify((await world.get()).body);
    expect(text).not.toMatch(/clip|answer|scenario text/i);
    expect(JSON.parse(text).data.modules).toEqual(['hazard_scenarios']);
  });

  it('TC-CUS03-007-P03 the switch is the tenant\'s and takes effect at the next read, which is what lets a completion count towards the second reward later', async () => {
    expect(await modulesOf()).toEqual([]);
    switchOn('hazard_scenarios');
    expect(await modulesOf()).toEqual(['hazard_scenarios']);
    switchOn();
    expect(await modulesOf()).toEqual([]);
  });

  it('TC-CUS03-007-P05 reaction time switched on: the module is offered, and with it the tag of the programme changes', async () => {
    const before = (await world.get()).headers.etag;
    switchOn('reaction_time');
    const res = await world.get();
    expect(res.body.data.modules).toEqual(['reaction_time']);
    expect(res.headers.etag).not.toBe(before);
  });
});

describe('the reaction-time test keeps nothing and judges nothing', () => {
  it('TC-CUS03-007-P06 the answer holds no pass or fail mark and no score for the module', async () => {
    switchOn('reaction_time', 'hazard_scenarios');
    const text = JSON.stringify((await world.get()).body);
    expect(text).not.toMatch(/pass|fail|score|mark|result/i);
  });

  it('TC-CUS03-007-P07 no reaction time is stored or sent: a reaction time given to the settings or the programme never comes back in any answer', async () => {
    world.settings.seed('t1', { unlockInOrder: true, modulesOn: ['reaction_time'], modelsCovered: [], reactionTime: 312, childName: 'Asha' } as never);
    const res = await world.get();
    expect(JSON.stringify(res.body)).not.toMatch(/312|Asha|reactionTime|childName/);
    expect(res.status === 200 || res.status === 403).toBe(true);
  });
});
