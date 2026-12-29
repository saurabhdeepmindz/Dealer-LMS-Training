/**
 * @file    record-platform-action.command.spec.ts
 * @module  ControlPanel
 * @story   US-PLT02-003
 * @subtask ST-PLT02-003-BE-11
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: an environment change, a deployment or a tenant creation writes one audit entry (who, what, when, from where) in one
 * transaction and prints the entry id; a missing or odd argument writes nothing; if the entry cannot be written the action is refused.
 */
import { describe, expect, it } from 'vitest';
import { PLATFORM_TENANT_ID } from '@libs/database';
import { RecordPlatformActionCommand } from './record-platform-action.command.js';

const good = ['--kind=deployment', '--target=staging', '--operator=ops-pipeline', '--tenant=platform', '--from=203.0.113.7'];

function build(over: { recordError?: boolean } = {}) {
  const events: Array<Record<string, unknown>> = [];
  const order: string[] = [];
  const printed: string[] = [];
  const command = new RecordPlatformActionCommand(
    { record: async (e: Record<string, unknown>) => { order.push('record'); if (over.recordError) throw new Error('audit down'); events.push(e); return { id: 'entry-1' }; } },
    { run: async <T>(work: () => Promise<T>) => { order.push('begin'); const v = await work(); order.push('commit'); return v; } },
    (line: string) => { printed.push(line); },
  );
  return { command, events, order, printed };
}

describe('RecordPlatformActionCommand.run', () => {
  it('writes one audit entry with who, what and from where, inside one transaction, and prints the entry id', async () => {
    const { command, events, order, printed } = build();
    expect(await command.run(good)).toBe('entry-1');
    expect(order).toEqual(['begin', 'record', 'commit']);
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({ kind: 'action', result: 'applied', actorId: 'ops-pipeline', tenantId: PLATFORM_TENANT_ID });
    expect(String(events[0]?.what)).toContain('deployment');
    expect(String(events[0]?.what)).toContain('staging');
    expect(String(events[0]?.what)).toContain('203.0.113.7');
    expect(printed).toEqual(['entry-1']);
  });

  it.each(['environment-change', 'deployment', 'tenant-creation'])('accepts the kind %s', async (kind) => {
    const { command, events } = build();
    await command.run(good.map((a) => (a.startsWith('--kind=') ? `--kind=${kind}` : a)));
    expect(String(events[0]?.what)).toContain(kind);
  });

  it('accepts an IPv6 source address', async () => {
    const { command } = build();
    await expect(command.run(good.map((a) => (a.startsWith('--from=') ? '--from=2001:db8::7' : a)))).resolves.toBe('entry-1');
  });

  it('writes nothing when an argument is missing, odd or repeated', async () => {
    const bad: string[][] = [
      good.filter((a) => !a.startsWith('--kind=')),
      good.filter((a) => !a.startsWith('--target=')),
      good.filter((a) => !a.startsWith('--operator=')),
      good.filter((a) => !a.startsWith('--tenant=')),
      good.filter((a) => !a.startsWith('--from=')),
      good.map((a) => (a.startsWith('--kind=') ? '--kind=reboot' : a)),
      good.map((a) => (a.startsWith('--from=') ? '--from=not-an-address' : a)),
      good.map((a) => (a.startsWith('--target=') ? '--target=staging; drop table' : a)),
      good.map((a) => (a.startsWith('--operator=') ? '--operator=' : a)),
      [...good, '--target=production'],
      [...good, '--unknown=1'],
      [...good, 'positional'],
    ];
    for (const argv of bad) {
      const { command, events, order, printed } = build();
      await expect(command.run(argv)).rejects.toThrow(/RecordPlatformActionCommand/);
      expect(events).toHaveLength(0);
      expect(order).toEqual([]);
      expect(printed).toEqual([]);
    }
  });

  it('accepts a tenant id and writes its entry for that tenant', async () => {
    const tenantId = '7f3d2c1a-9b8e-4f60-8a1b-2c3d4e5f6a7b';
    const { command, events } = build();
    await command.run(good.map((a) => (a.startsWith('--tenant=') ? `--tenant=${tenantId}` : a)));
    expect(events[0]).toMatchObject({ tenantId });
  });

  it.each(['dealer-7', 'Platform', '7f3d2c1a-9b8e-4f60-8a1b', '7f3d2c1a9b8e4f608a1b2c3d4e5f6a7b'])('writes nothing when --tenant is %s: not a tenant id and not the word platform', async (tenant) => {
    const { command, events, order } = build();
    await expect(command.run(good.map((a) => (a.startsWith('--tenant=') ? `--tenant=${tenant}` : a)))).rejects.toThrow(/--tenant/);
    expect(events).toHaveLength(0);
    expect(order).toEqual([]);
  });

  it('refuses when the entry cannot be written: nothing is printed and the error reaches the caller', async () => {
    const { command, printed, order } = build({ recordError: true });
    await expect(command.run(good)).rejects.toThrow(/audit down/);
    expect(printed).toEqual([]);
    expect(order).not.toContain('commit');
  });

  it('does not print a value of the arguments other than the entry id', async () => {
    const { command, printed } = build();
    await command.run(good);
    expect(printed.join('')).not.toMatch(/203\.0|staging|ops-pipeline/);
  });
});
