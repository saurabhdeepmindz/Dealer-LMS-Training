import { PLATFORM_TENANT_ID } from '@libs/database';
import type { StatementRunner } from '@libs/database';

/** Every table of the current schema that holds tenant data: it has a tenant_id and is not the audit trail. */
const eachTenantTable = (statement: string): string => `DO $$
DECLARE t record;
BEGIN
  FOR t IN
    SELECT c.table_name FROM information_schema.columns c JOIN information_schema.tables b USING (table_schema, table_name)
    WHERE c.table_schema = current_schema() AND c.column_name = 'tenant_id' AND b.table_type = 'BASE TABLE' AND c.table_name <> 'audit_entry'
  LOOP
    ${statement}
  END LOOP;
END $$`;

/**
 * CreatePlatformTenantGuardMigration: up, down (DEF-PLT-006).
 * In plain words: the reserved platform id is for the audit trail only. Every other tenant table refuses it, so no real
 * tenant can be made with it. A later migration that adds a tenant table adds the same check; an integration test fails
 * when one does not.
 */
export class CreatePlatformTenantGuardMigration {
  async up(db: StatementRunner): Promise<void> {
    await db.raw(eachTenantTable(`EXECUTE format('ALTER TABLE %I ADD CONSTRAINT %I CHECK (tenant_id <> %L)', t.table_name, t.table_name || '_real_tenant', '${PLATFORM_TENANT_ID}');`));
  }

  async down(db: StatementRunner): Promise<void> {
    await db.raw(eachTenantTable(`EXECUTE format('ALTER TABLE %I DROP CONSTRAINT IF EXISTS %I', t.table_name, t.table_name || '_real_tenant');`));
  }
}
