/**
 * @file    content-programme-source.service.spec.ts
 * @module  Learning
 * @story   US-CUS03-001
 * @subtask ST-CUS03-001-BE-10
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: ContentProgrammeSource reads the published stages and the published lessons of the content epic for the tenant (two small doors, each with a stand-in here) and returns the stages in order with their lessons and the published version, nothing else; a lesson that belongs to no stage is left out, and a bad answer is refused.
 */
import { describe, expect, it } from 'vitest';
import { isPublishedProgramme } from '../ports/programme-source.port.js';
import { ContentProgrammeSource } from './content-programme-source.service.js';
import type { PublishedLessonReaderPort, StageReaderPort } from './content-programme-source.service.js';

const stages: StageReaderPort = {
  async listForTenant({ tenantId }) {
    return tenantId === 't1'
      ? { version: 5, stages: [{ stageId: 's2', name: 'Education', order: 2, minutes: 15, hidden: false }, { stageId: 's1', name: 'Awareness', order: 1, hidden: true }] }
      : { version: 1, stages: [] };
  },
};
const lessons: PublishedLessonReaderPort = {
  async listPublished({ tenantId }) {
    return tenantId === 't1'
      ? [{ lessonId: 'l3', stageId: 's2', name: 'Know your bike', order: 2 }, { lessonId: 'l1', stageId: 's1', name: 'Why', order: 1 }, { lessonId: 'l2', stageId: 's2', name: 'Helmet', order: 1 }, { lessonId: 'lx', stageId: 'gone', name: 'Orphan', order: 1 }]
      : [];
  },
};

describe('ContentProgrammeSource.readPublished', () => {
  it('returns the stages in order with their lessons in order and the published version', async () => {
    const got = await new ContentProgrammeSource({ stages, lessons }).readPublished({ tenantId: 't1' });
    expect(isPublishedProgramme(got)).toBe(true);
    expect(got.version).toBe(5);
    expect(got.stages.map((s) => s.stageId)).toEqual(['s1', 's2']);
    expect(got.stages[1].parts.map((p) => p.partId)).toEqual(['l2', 'l3']);
    expect(got.stages[0]).toMatchObject({ hidden: true, parts: [{ partId: 'l1', name: 'Why', order: 1 }] });
    expect(got.stages[1].minutes).toBe(15);
  });

  it('leaves out a lesson that belongs to no stage, and a tenant with nothing published gets no stage', async () => {
    const source = new ContentProgrammeSource({ stages, lessons });
    expect(JSON.stringify(await source.readPublished({ tenantId: 't1' }))).not.toContain('lx');
    expect(await source.readPublished({ tenantId: 't2' })).toEqual({ version: 1, stages: [] });
  });

  it('gives nothing but the fields of the programme: no lesson text, picture or file address', async () => {
    const rich: PublishedLessonReaderPort = { async listPublished() { return [{ lessonId: 'l1', stageId: 's1', name: 'Why', order: 1, body: 'text', fileAddress: 'x/y' } as never]; } };
    const got = await new ContentProgrammeSource({ stages, lessons: rich }).readPublished({ tenantId: 't1' });
    expect(JSON.stringify(got)).not.toMatch(/body|fileAddress|x\/y/);
  });

  it('refuses a bad answer of the content epic and an empty tenant', async () => {
    const bad: StageReaderPort = { async listForTenant() { return { version: 0, stages: [] }; } };
    await expect(new ContentProgrammeSource({ stages: bad, lessons }).readPublished({ tenantId: 't1' })).rejects.toThrow();
    await expect(new ContentProgrammeSource({ stages, lessons }).readPublished({ tenantId: '' })).rejects.toThrow();
  });

  it('lets a failure of either door through, so that the service can fail closed', async () => {
    const down: PublishedLessonReaderPort = { async listPublished() { throw new Error('content down'); } };
    await expect(new ContentProgrammeSource({ stages, lessons: down }).readPublished({ tenantId: 't1' })).rejects.toThrow('content down');
  });
});
