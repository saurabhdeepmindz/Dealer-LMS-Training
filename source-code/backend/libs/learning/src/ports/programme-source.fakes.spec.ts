/**
 * @file    programme-source.fakes.spec.ts
 * @module  Learning
 * @story   US-CUS03-001
 * @subtask ST-CUS03-001-BE-09
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: InMemoryProgrammeSource answers as ProgrammeSourcePort says from what a test seeded for a tenant, never shows one tenant's programme to another, hands out copies, and fails once when told to.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryProgrammeSource } from './programme-source.fakes.js';
import { isPublishedProgramme } from './programme-source.port.js';

const stage = (id: string, order: number) => ({ stageId: id, name: `Stage ${id}`, order, hidden: false, parts: [{ partId: `${id}-l1`, name: 'Lesson', order: 1 }] });

describe('InMemoryProgrammeSource', () => {
  it('answers what was seeded for the tenant, in the shape the port says', async () => {
    const source = new InMemoryProgrammeSource();
    source.seed('t1', { version: 4, stages: [stage('s1', 1), stage('s2', 2)] });
    const got = await source.readPublished({ tenantId: 't1' });
    expect(isPublishedProgramme(got)).toBe(true);
    expect(got.version).toBe(4);
    expect(got.stages.map((s) => s.stageId)).toEqual(['s1', 's2']);
  });

  it('never gives the programme of one tenant to another: an unseeded tenant gets an empty programme', async () => {
    const source = new InMemoryProgrammeSource();
    source.seed('t1', { version: 4, stages: [stage('s1', 1)] });
    expect(await source.readPublished({ tenantId: 't2' })).toEqual({ version: 1, stages: [] });
  });

  it('hands out copies: a change to the answer does not change what is held', async () => {
    const source = new InMemoryProgrammeSource();
    source.seed('t1', { version: 4, stages: [stage('s1', 1)] });
    const first = await source.readPublished({ tenantId: 't1' });
    (first.stages as unknown[]).length = 0;
    expect((await source.readPublished({ tenantId: 't1' })).stages).toHaveLength(1);
  });

  it('failNext makes the next call fail once and then answers again', async () => {
    const source = new InMemoryProgrammeSource();
    source.seed('t1', { version: 2, stages: [] });
    source.failNext(new Error('source down'));
    await expect(source.readPublished({ tenantId: 't1' })).rejects.toThrow('source down');
    expect((await source.readPublished({ tenantId: 't1' })).version).toBe(2);
  });

  it('answerNext lets a test give a bad answer once, to see the service refuse it', async () => {
    const source = new InMemoryProgrammeSource();
    source.answerNext({ version: 'x' } as never);
    expect(isPublishedProgramme(await source.readPublished({ tenantId: 't1' }))).toBe(false);
  });
});
