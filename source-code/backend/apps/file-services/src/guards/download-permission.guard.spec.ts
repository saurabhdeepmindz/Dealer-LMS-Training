/**
 * @file    download-permission.guard.spec.ts
 * @module  FileServices
 * @story   US-PLT01-004
 * @subtask ST-PLT01-004-BE-08
 * @tc      TC-PLT01-004-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a stored file is given out only after a permission check for the signed-in caller and the file asked for; a
 * missing caller, a bad file id, a refusal and a check that breaks all end in the same refusal, which is recorded.
 */
import { describe, expect, it } from 'vitest';
import type { ExecutionContext } from '@nestjs/common';
import { AccessDeniedException, FailClosedRunner } from '@libs/security';
import { DownloadPermissionGuard } from './download-permission.guard.js';
import type { FileAccessChecker } from './download-permission.guard.js';

const caller = { userId: 'u1', tenantId: 't1', unitId: 'unit1' };
const ctx = (req: Record<string, unknown>) => ({ switchToHttp: () => ({ getRequest: () => req }) }) as unknown as ExecutionContext;

function world(access: FileAccessChecker, options: { failRecord?: boolean } = {}) {
  const refusals: { what: string; actorId?: string; tenantId?: string }[] = [];
  const reports: string[] = [];
  const runner = new FailClosedRunner({ emit: (k) => reports.push(k) }, { timeoutMs: 200 });
  const guard = new DownloadPermissionGuard(access, runner, {
    recordRefusal: async (e) => {
      if (options.failRecord) throw new Error('log down');
      refusals.push(e);
    },
  });
  return { guard, refusals, reports };
}
const allow: FileAccessChecker = { canDownload: async () => true };
const deny: FileAccessChecker = { canDownload: async () => false };

describe('DownloadPermissionGuard', () => {
  it('lets the caller through when the permission check says yes, for the file named in the path', async () => {
    const asked: unknown[] = [];
    const { guard } = world({ canDownload: async (c, id) => { asked.push([c, id]); return true; } });
    expect(await guard.canActivate(ctx({ caller, params: { id: 'file_1' } }))).toBe(true);
    expect(asked).toEqual([[caller, 'file_1']]);
  });

  it('refuses with the standard 403 and records the refusal when the check says no', async () => {
    const { guard, refusals } = world(deny);
    await expect(guard.canActivate(ctx({ caller, params: { id: 'file_1' } }))).rejects.toBeInstanceOf(AccessDeniedException);
    expect(refusals).toHaveLength(1);
    expect(refusals[0]).toMatchObject({ actorId: 'u1', tenantId: 't1' });
    expect(refusals[0]?.what).toContain('file_1');
  });

  it('refuses when there is no verified caller (nothing to record the refusal for)', async () => {
    const { guard, refusals } = world(allow);
    await expect(guard.canActivate(ctx({ params: { id: 'file_1' } }))).rejects.toBeInstanceOf(AccessDeniedException);
    await expect(guard.canActivate(ctx({ caller: { userId: 'u1' }, params: { id: 'file_1' } }))).rejects.toBeInstanceOf(AccessDeniedException);
    expect(refusals).toHaveLength(0);
  });

  it.each(['', '../x', 'a/b', 'a b', 'x'.repeat(65), undefined, 5, ['file_1']])('refuses a file id that is not a plain word: %j', async (id) => {
    const { guard } = world(allow);
    await expect(guard.canActivate(ctx({ caller, params: { id } }))).rejects.toBeInstanceOf(AccessDeniedException);
  });

  it('a check that throws, answers nothing or takes too long ends in a refusal (fail closed)', async () => {
    for (const access of [
      { canDownload: async () => { throw new Error('database down'); } },
      { canDownload: async () => undefined as never },
      { canDownload: () => new Promise<boolean>(() => undefined) },
    ]) {
      const { guard, reports } = world(access);
      await expect(guard.canActivate(ctx({ caller, params: { id: 'file_1' } }))).rejects.toBeDefined();
      expect(reports.length).toBe(1);
    }
  });

  it('a check that answers anything but true is a refusal', async () => {
    for (const answer of ['yes', 1, {}, 'true']) {
      const { guard } = world({ canDownload: async () => answer as never });
      await expect(guard.canActivate(ctx({ caller, params: { id: 'file_1' } }))).rejects.toBeInstanceOf(AccessDeniedException);
    }
  });

  it('the refusal still stands when the log cannot be written', async () => {
    const { guard } = world(deny, { failRecord: true });
    await expect(guard.canActivate(ctx({ caller, params: { id: 'file_1' } }))).rejects.toBeInstanceOf(AccessDeniedException);
  });

  it('the answer is the same for a file that exists but is not yours and for one that does not exist', async () => {
    const { guard } = world(deny);
    const a = await guard.canActivate(ctx({ caller, params: { id: 'file_1' } })).catch((e: AccessDeniedException) => e);
    const b = await guard.canActivate(ctx({ caller, params: { id: 'file_999' } })).catch((e: AccessDeniedException) => e);
    expect((a as AccessDeniedException).toBody('r')).toEqual((b as AccessDeniedException).toBody('r'));
  });
});
