/**
 * @file    permission-change-recorder.service.spec.ts
 * @module  Security
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-07
 * @tc      TC-PLT01-001-S05
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: every role or permission change is written to the audit log with who, what and when.
 */
import { describe, expect, it } from 'vitest';
import { PermissionChangeRecorder } from './permission-change-recorder.service.js';

const NOW = Date.UTC(2026, 11, 27, 10, 0, 0);
const change = { actorId: 'admin-1', tenantId: 't-1', unitId: 'unit-1', targetUserId: 'u-9', change: 'permission-granted' as const, name: 'course.write' };

const sink = (fail = false) => {
  const entries: Record<string, unknown>[] = [];
  return {
    entries,
    audit: {
      async record(e: Record<string, unknown>) {
        if (fail) throw new Error('audit down');
        entries.push(e);
      },
    },
  };
};

describe('PermissionChangeRecorder.record', () => {
  it('writes one privilege entry with who (actor), what (change, name, target) and when', async () => {
    const { entries, audit } = sink();
    await new PermissionChangeRecorder(audit, () => NOW).record(change);
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({
      kind: 'privilege',
      actorId: 'admin-1',
      tenantId: 't-1',
      unitId: 'unit-1',
      result: 'applied',
      occurredAt: new Date(NOW).toISOString(),
    });
    expect(String(entries[0].what)).toContain('permission-granted');
    expect(String(entries[0].what)).toContain('course.write');
    expect(String(entries[0].what)).toContain('u-9');
  });

  it('records a removal and a role change the same way', async () => {
    const { entries, audit } = sink();
    const recorder = new PermissionChangeRecorder(audit, () => NOW);
    await recorder.record({ ...change, change: 'role-removed', name: 'trainer' });
    expect(String(entries[0].what)).toContain('role-removed');
  });

  it('refuses a change with no actor, no tenant, no target or an unknown kind (nothing written)', async () => {
    const { entries, audit } = sink();
    const recorder = new PermissionChangeRecorder(audit, () => NOW);
    await expect(recorder.record({ ...change, actorId: '' })).rejects.toThrow();
    await expect(recorder.record({ ...change, tenantId: '' })).rejects.toThrow();
    await expect(recorder.record({ ...change, targetUserId: '' })).rejects.toThrow();
    await expect(recorder.record({ ...change, change: 'sudo' as never })).rejects.toThrow();
    expect(entries).toHaveLength(0);
  });

  it('does not hide an audit failure: the change must not go on without its entry', async () => {
    await expect(new PermissionChangeRecorder(sink(true).audit, () => NOW).record(change)).rejects.toThrow('audit down');
  });
});
