/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/apps/control-panel/src/commands/record-platform-action.command.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-PLT02-003-BE-11
 * @story US-PLT02-003
 * @contract none (platform)
 * @slice 3  @action new  @kind other
 * @fix     DEF-PLT-002 (2026-12-29, S1): gives the tenant and the unit to its repository calls
 * @fix     DEF-PLT-006 (2026-12-29): --tenant=platform is stored as PLATFORM_TENANT_ID
 */

import { PLATFORM_TENANT_ID, TenantContext } from '@libs/database';

/** What the command needs from AuditWriter.record. */
export interface PlatformAuditSink {
  record(event: { kind: 'action'; what: string; result: 'applied'; actorId: string; tenantId: string }): Promise<{ id: string }>;
}
/** What the command needs from TransactionHelper.run. */
export interface PlatformTransaction {
  run<T>(work: () => Promise<T>): Promise<T>;
}

const KINDS = ['environment-change', 'deployment', 'tenant-creation'] as const;
/** A tenant id, or the word platform for an action of no one tenant, stored under the reserved id (DEF-PLT-006). */
const TENANT = /^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|platform)$/;
const NAME = /^[A-Za-z0-9._:/-]{1,128}$/;
const IPV4 = /^(\d{1,3}\.){3}\d{1,3}$/;
const IPV6 = /^[0-9A-Fa-f:.]{2,45}$/;
const FLAGS = ['kind', 'target', 'operator', 'tenant', 'from'] as const;
const fail = (why: string): never => {
  throw new Error(`RecordPlatformActionCommand: ${why}`);
};

/**
 * Class RTM: ST-PLT02-003-BE-11 | US-PLT02-003 | none (platform) | criteria none of its own (platform controls apply)
 * @class RecordPlatformActionCommand
 * @owasp A09 AC-SEC-PLT02-X-15
 * Control (A09): An audit entry records who, what, when and from where [Reuse AuditWriter, AuditInterceptor (LLD-EPIC-PLT-01)]
 * In plain words: Part of the story. Others use it: Pipeline stages and operators call it after an environment change or a deployment.
 * @dependencies AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RecordPlatformActionCommand {
  constructor(
    private readonly audit: PlatformAuditSink,
    private readonly transaction: PlatformTransaction,
    private readonly print: (line: string) => void,
    /** Gives the tenant of --tenant to the repositories. */
    private readonly tenant: Pick<TenantContext, 'run'> = new TenantContext(),
  ) {}

  /** Reads the arguments, writes the entry in one transaction and prints the entry id; returns the id. Any problem writes nothing. */
  async run(argv: readonly string[]): Promise<string> {
    const args = this.read(argv);
    const what = `platform action ${args.kind}: target ${args.target} from ${args.from}`;
    const record = () => this.audit.record({ kind: 'action', what, result: 'applied', actorId: args.operator, tenantId: args.tenant });
    const entry = await this.tenant.run({ tenantId: args.tenant }, () => this.transaction.run(record));
    this.print(entry.id);
    return entry.id;
  }

  private read(argv: readonly string[]): Record<(typeof FLAGS)[number], string> {
    const found: Record<string, string> = {};
    for (const arg of Array.isArray(argv) ? argv : fail('the arguments are not a list')) {
      const m = /^--([a-z]+)=(.*)$/.exec(typeof arg === 'string' ? arg : '');
      const key = m?.[1];
      if (!m || !key || !(FLAGS as readonly string[]).includes(key)) return fail('an argument is not one of --kind, --target, --operator, --tenant, --from');
      if (key in found) return fail(`--${key} is given twice`);
      found[key] = m[2] ?? '';
    }
    const kind = found.kind, target = found.target, operator = found.operator, tenant = found.tenant, from = found.from;
    if (!kind || !(KINDS as readonly string[]).includes(kind)) return fail('--kind must be environment-change, deployment or tenant-creation');
    if (!target || !NAME.test(target)) return fail('--target is missing or not valid');
    if (!operator || !NAME.test(operator)) return fail('--operator is missing or not valid');
    if (!tenant || !TENANT.test(tenant)) return fail('--tenant is missing or not valid');
    if (!from || !(IPV4.test(from) || (IPV6.test(from) && from.includes(':')))) return fail('--from (the source address) is missing or not valid');
    return { kind, target, operator, tenant: tenant === 'platform' ? PLATFORM_TENANT_ID : tenant, from };
  }
}
