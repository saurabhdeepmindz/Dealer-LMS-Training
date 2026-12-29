/**
 * @file    tenant-policy.util.ts
 * @module  Database
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/utils/tenant-policy.util.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-001-BE-12
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * TenantPolicyBuilder: apply. Guarded request: who may do what, and one tenant never sees another. In plain words: Call apply(knex, 'table') in the migration that adds a tenant-owned table.
 */

/** What a migration gives the builder: one way to run a statement. */
export interface StatementRunner {
  /** `bindings` fill the `??` of a name, so that no table name is put into the text by hand. */
  raw(sql: string, bindings?: readonly string[]): Promise<unknown>;
}

/** Options of a table: `hasUnit` when it has a `unit_id` column. */
export interface TenantPolicyOptions {
  readonly hasUnit?: boolean;
}

const TABLE_NAME = /^[a-z][a-z0-9_]*$/;

const checked = (table: string): string => {
  if (typeof table !== 'string' || !TABLE_NAME.test(table)) throw new Error('Tenant policy: the table name must be lower-case letters, digits and underscores');
  return table;
};

/**
 * TenantPolicyBuilder: apply. Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Call apply(knex, 'table') in the migration that adds a tenant-owned table.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-12
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-12
 * @contract none
 * @ac       AC-US-PLT01-001-02
 * @dependencies none (framework only)
 */
export class TenantPolicyBuilder {
  /** The statements that protect one tenant-owned table. The names are checked, so no SQL can be put in them. */
  static statements(table: string, options: TenantPolicyOptions = {}): string[] {
    const t = checked(table);
    const tenant = "tenant_id::text = current_setting('app.tenant_id', true)";
    const unit = options.hasUnit
      ? " AND (current_setting('app.unit_id', true) = '' OR unit_id::text = current_setting('app.unit_id', true))"
      : '';
    const rule = `(${tenant}${unit})`;
    return [
      `ALTER TABLE "${t}" ENABLE ROW LEVEL SECURITY`,
      `ALTER TABLE "${t}" FORCE ROW LEVEL SECURITY`,
      `CREATE POLICY "${t}_tenant_isolation" ON "${t}" USING ${rule} WITH CHECK ${rule}`,
    ];
  }

  /** Runs the statements, for the `up` step of a migration of a tenant-owned table. */
  static async apply(runner: StatementRunner, table: string, options: TenantPolicyOptions = {}): Promise<void> {
    for (const sql of TenantPolicyBuilder.statements(table, options)) await runner.raw(sql);
  }

  /** Takes the policy away, for the `down` step. */
  static async remove(runner: StatementRunner, table: string): Promise<void> {
    const t = checked(table);
    await runner.raw(`DROP POLICY IF EXISTS "${t}_tenant_isolation" ON "${t}"`);
    await runner.raw(`ALTER TABLE "${t}" NO FORCE ROW LEVEL SECURITY`);
    await runner.raw(`ALTER TABLE "${t}" DISABLE ROW LEVEL SECURITY`);
  }
}
