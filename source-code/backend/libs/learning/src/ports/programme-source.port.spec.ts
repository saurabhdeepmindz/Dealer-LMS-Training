/**
 * @file    programme-source.port.spec.ts
 * @module  Learning
 * @story   US-CUS03-001
 * @subtask ST-CUS03-001-BE-08
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: ProgrammeSourcePort is the named door to the published programme of the content epic; isPublishedProgramme accepts the answer the owner epic will give (version, stages in order, each with its parts) and refuses anything else, so that the service can fail closed on a bad answer.
 */
import { describe, expect, it } from 'vitest';
import { isPublishedProgramme } from './programme-source.port.js';

const stage = (o: Record<string, unknown> = {}) => ({ stageId: 's1', name: 'Awareness', order: 1, hidden: false, parts: [{ partId: 'l1', name: 'Why', order: 1 }], ...o });

describe('ProgrammeSourcePort answer', () => {
  it('accepts a published programme with its version and its stages, minutes optional', () => {
    expect(isPublishedProgramme({ version: 4, stages: [stage(), stage({ stageId: 's2', order: 2, minutes: 12 })] })).toBe(true);
    expect(isPublishedProgramme({ version: 1, stages: [] })).toBe(true);
  });

  it('refuses a version that is not a whole number above zero, and stages that are not a list', () => {
    expect(isPublishedProgramme({ version: 0, stages: [] })).toBe(false);
    expect(isPublishedProgramme({ version: '4', stages: [] })).toBe(false);
    expect(isPublishedProgramme({ version: 4, stages: 'none' })).toBe(false);
    expect(isPublishedProgramme(undefined)).toBe(false);
  });

  it('refuses a stage without an id or a name, with a bad order, a hidden flag that is not a boolean or a bad part', () => {
    expect(isPublishedProgramme({ version: 1, stages: [stage({ stageId: '' })] })).toBe(false);
    expect(isPublishedProgramme({ version: 1, stages: [stage({ name: ' ' })] })).toBe(false);
    expect(isPublishedProgramme({ version: 1, stages: [stage({ order: 1.5 })] })).toBe(false);
    expect(isPublishedProgramme({ version: 1, stages: [stage({ hidden: 'no' })] })).toBe(false);
    expect(isPublishedProgramme({ version: 1, stages: [stage({ parts: [{ partId: 'l1' }] })] })).toBe(false);
  });

  it('refuses a field outside the list', () => {
    expect(isPublishedProgramme({ version: 1, stages: [], tenantId: 't1' })).toBe(false);
    expect(isPublishedProgramme({ version: 1, stages: [stage({ done: true })] })).toBe(false);
  });
});
