/**
 * @file    programme-definition.service.spec.ts
 * @module  Learning
 * @story   US-CUS03-001
 * @subtask ST-CUS03-001-BE-05
 * @tc      TC-CUS03-001-J01, TC-CUS03-001-J02, TC-CUS03-001-J03, TC-CUS03-001-S02, TC-CUS03-001-S03
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: ProgrammeDefinitionService.read serves the programme of the signed-in tenant: stages with their name, parts and time and no customer state (J01), in the tenant's own names and order (J02), with an added stage shown and a hidden stage left out but kept (J03); the tenant comes from the session and never from a request (S02); a failed or bad lookup refuses and no stage is shown as open (S03); the later-phase modules and the ETag are part of the answer.
 */
import { describe, expect, it } from 'vitest';
import { TenantContext } from '@libs/database';
import { CheckFailedException, FailClosedRunner } from '@libs/security';
import { MaskedLogger } from '@libs/observability';
import { isProgrammeDefinition } from '../interfaces/programme-definition.interface.js';
import { InMemoryProgrammeSettings } from '../ports/programme-settings.fakes.js';
import { InMemoryProgrammeSource } from '../ports/programme-source.fakes.js';
import { ModuleSwitchPolicy } from '../policies/module-switch.policy.js';
import { ProgrammeDefinitionService } from './programme-definition.service.js';
import { ProgrammeEtag } from './programme-etag.service.js';

const stage = (id: string, order: number, name: string, extra: Record<string, unknown> = {}) => ({ stageId: id, name, order, hidden: false, parts: [{ partId: `${id}-1`, name: `${name} part`, order: 1 }], ...extra });
const tenant = new TenantContext();
const emitted: string[] = [];

const build = () => {
  const source = new InMemoryProgrammeSource();
  const settings = new InMemoryProgrammeSettings();
  source.seed('t1', { version: 7, stages: [stage('s2', 2, 'Know your bike', { minutes: 12 }), stage('s1', 1, 'Before you ride'), stage('s3', 3, 'Old stage', { hidden: true })] });
  source.seed('t2', { version: 2, stages: [stage('x1', 1, 'Other tenant stage')] });
  settings.seed('t1', { unlockInOrder: true, modulesOn: [], modelsCovered: [] });
  settings.seed('t2', { unlockInOrder: false, modulesOn: ['reaction_time'], modelsCovered: [] });
  emitted.length = 0;
  const service = new ProgrammeDefinitionService({
    tenant,
    source,
    settings,
    switches: new ModuleSwitchPolicy({ settings, logger: new MaskedLogger(() => undefined) }),
    etag: new ProgrammeEtag(),
    runner: new FailClosedRunner({ emit: (kind) => void emitted.push(kind) }, { timeoutMs: 200 }),
  });
  const as = <T>(tenantId: string, fn: () => Promise<T>) => tenant.run({ tenantId }, fn);
  return { source, settings, service, as };
};

describe('TC-CUS03-001-J01: each stage carries its name, parts and time, and no customer state', () => {
  it('J01 gives the version, the unlock switch and the stages with name, parts and minutes', async () => {
    const { service, as } = build();
    const { definition } = await as('t1', () => service.read());
    expect(isProgrammeDefinition(definition)).toBe(true);
    expect(definition.version).toBe(7);
    expect(definition.unlockInOrder).toBe(true);
    expect(definition.stages[1]).toEqual({ stageId: 's2', name: 'Know your bike', order: 2, minutes: 12, hidden: false, parts: [{ partId: 's2-1', name: 'Know your bike part', order: 1 }] });
  });

  it('J01 holds no state (done, open, locked) and no percent: that is added by the progress read', async () => {
    const { service, as } = build();
    const text = JSON.stringify((await as('t1', () => service.read())).definition);
    expect(text).not.toMatch(/"state"|"percent"|done|locked|customer/);
  });
});

describe('TC-CUS03-001-J02 and TC-CUS03-001-J03: the tenant\'s own names, order, additions and hidden stages', () => {
  it('J02 the stages follow the tenant\'s order and names whatever they are; no name is fixed in the code', async () => {
    const { service, source, as } = build();
    source.seed('t1', { version: 8, stages: [stage('a', 3, 'Zebra'), stage('b', 1, 'Mango'), stage('c', 2, 'Alpha')] });
    const { definition } = await as('t1', () => service.read());
    expect(definition.stages.map((s) => s.name)).toEqual(['Mango', 'Alpha', 'Zebra']);
  });

  it('J03 a stage the tenant adds shows at the next read without a change of the platform', async () => {
    const { service, source, as } = build();
    expect((await as('t1', () => service.read())).definition.stages).toHaveLength(2);
    source.seed('t1', { version: 8, stages: [stage('s1', 1, 'Before you ride'), stage('s2', 2, 'Know your bike'), stage('s4', 3, 'Night riding')] });
    const again = (await as('t1', () => service.read())).definition;
    expect(again.stages.map((s) => s.name)).toContain('Night riding');
    expect(again.version).toBe(8);
  });

  it('J03 a hidden stage is left out of the answer but not deleted from the source', async () => {
    const { service, source, as } = build();
    const { definition } = await as('t1', () => service.read());
    expect(definition.stages.map((s) => s.stageId)).toEqual(['s1', 's2']);
    expect((await source.readPublished({ tenantId: 't1' })).stages.map((s) => s.stageId)).toContain('s3');
  });

  it('J03 the ETag changes with the published version and with the unlock switch and the module switches, and is the same for an unchanged programme', async () => {
    const { service, settings, source, as } = build();
    const first = (await as('t1', () => service.read())).etag;
    expect((await as('t1', () => service.read())).etag).toBe(first);
    settings.seed('t1', { unlockInOrder: false, modulesOn: [], modelsCovered: [] });
    const second = (await as('t1', () => service.read())).etag;
    expect(second).not.toBe(first);
    source.seed('t1', { version: 9, stages: [] });
    expect((await as('t1', () => service.read())).etag).not.toBe(second);
  });

  it('a later-phase module appears in the answer only when the tenant switched it on', async () => {
    const { service, as } = build();
    expect((await as('t1', () => service.read())).definition.modules).toEqual([]);
    expect((await as('t2', () => service.read())).definition.modules).toEqual(['reaction_time']);
  });
});

describe('TC-CUS03-001-S02: the tenant comes from the session, never from a request', () => {
  it('S02 the programme of the signed-in tenant is returned and never the programme of another tenant', async () => {
    const { service, as } = build();
    expect((await as('t2', () => service.read())).definition.stages.map((s) => s.stageId)).toEqual(['x1']);
    expect((await as('t1', () => service.read())).definition.stages.map((s) => s.stageId)).not.toContain('x1');
  });

  it('S02 read takes no value from the request, so there is nothing to change: an argument is ignored', async () => {
    const { service, as } = build();
    expect(service.read.length).toBe(0);
    const forged = (await as('t1', () => (service.read as unknown as (x: unknown) => ReturnType<typeof service.read>)({ tenantId: 't2' }))).definition;
    expect(forged.stages.map((s) => s.stageId)).toEqual(['s1', 's2']);
  });

  it('S02 without a tenant in the session the read is refused', () => {
    const { service } = build();
    expect(() => service.read()).toThrow();
  });
});

describe('TC-CUS03-001-S03: a failed lookup refuses and no stage is open by default', () => {
  it('S03 a failed read of the programme refuses with the standard check-failed error and returns no stage', async () => {
    const { service, source, as } = build();
    source.failNext(new Error('content down'));
    await expect(as('t1', () => service.read())).rejects.toBeInstanceOf(CheckFailedException);
    expect(emitted).toContain('check_failed');
  });

  it('S03 a failed read of the tenant settings refuses too', async () => {
    const { service, settings, as } = build();
    settings.failNext(new Error('settings down'));
    await expect(as('t1', () => service.read())).rejects.toBeInstanceOf(CheckFailedException);
  });

  it('S03 a bad answer of either door refuses instead of being passed on', async () => {
    const { service, source, settings, as } = build();
    source.answerNext({ version: 'x', stages: [] } as never);
    await expect(as('t1', () => service.read())).rejects.toBeInstanceOf(CheckFailedException);
    settings.answerNext({ unlockInOrder: 'maybe' } as never);
    await expect(as('t1', () => service.read())).rejects.toBeInstanceOf(CheckFailedException);
  });

  it('S03 the refusal carries no stage, no tenant and no error text of the owner epic', async () => {
    const { service, source, as } = build();
    source.failNext(new Error('content down for tenant t1 stage s1'));
    const err = await as('t1', () => service.read()).catch((e: unknown) => e as CheckFailedException);
    expect(JSON.stringify((err as CheckFailedException).toBody('r'))).not.toMatch(/content down|t1|s1|stage/);
  });
});
