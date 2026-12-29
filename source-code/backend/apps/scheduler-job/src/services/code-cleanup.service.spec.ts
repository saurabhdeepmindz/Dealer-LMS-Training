/**
 * @file    code-cleanup.service.spec.ts
 * @module  SchedulerJob
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-13
 * @status  built
 * @since   2026-12-30
 *
 * In plain words: the job removes what is older than the keeping time and audits a count only when something went.
 */
import { InMemoryRegistrationCleanupRepository } from '@libs/identity';
import { describe, expect, it } from 'vitest';
import { CodeCleanup } from './code-cleanup.service.js';

const NOW = Date.parse('2026-12-30T12:00:00.000Z');
const setup = () => {
  const stale = new InMemoryRegistrationCleanupRepository();
  const audited: string[] = [];
  const job = new CodeCleanup({ stale, record: async (what) => { audited.push(what); }, keepSeconds: 86400, now: () => NOW });
  return { stale, audited, job };
};

describe('CodeCleanup.run', () => {
  it('cuts off at now less the keeping time and audits the counts', async () => {
    const { stale, audited, job } = setup();
    stale.counts = { codes: 3, registrations: 2 };
    expect(await job.run()).toEqual({ codes: 3, registrations: 2 });
    expect(stale.cutoffs).toEqual([new Date('2026-12-29T12:00:00.000Z')]);
    expect(audited).toEqual(['code cleanup: removed 3 codes and 2 unfinished registrations']);
  });

  it('writes no audit entry when nothing was removed', async () => {
    const { audited, job } = setup();
    await job.run();
    expect(audited).toEqual([]);
  });
});
