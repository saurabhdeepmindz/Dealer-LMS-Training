/**
 * @file    YYYYMMDDHHmm_create_credential.ts
 * @module  Migrations
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_credential.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-008-BE-09
 * @story   US-PLT01-008
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * CreateCredentialMigration: up, down. Secrets: salted hashes and secure random. In plain words: Creates the database table for credential (up) and removes it again (down).
 */

import { TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';

/**
 * CreateCredentialMigration: up, down. Secrets: salted hashes and secure random.
 * In plain words: Creates the database table for credential (up) and removes it again (down).
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-008 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-008-BE-09
 * @story    US-PLT01-008
 * @subtask  ST-PLT01-008-BE-09
 * @contract none
 * @ac       AC-US-PLT01-008-01
 * @dependencies TenantPolicyBuilder.apply
 */
export class CreateCredentialMigration {
  /** Creates the table (a hash column only), the index for the newest-credential lookup, and the tenant row-level policy. */
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE credential (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  owner_id uuid NOT NULL,
  kind varchar(16) NOT NULL CHECK (kind IN ('password', 'token')),
  hash varchar(512) NOT NULL,
  algorithm varchar(16) NOT NULL CHECK (algorithm IN ('argon2id', 'hmac-sha256')),
  created_at timestamptz NOT NULL DEFAULT now()
)`);
    await db.raw('CREATE INDEX credential_owner ON credential (tenant_id, owner_id, kind, created_at)');
    await TenantPolicyBuilder.apply(db, 'credential');
  }

  /** The reverse of up, in the reverse order. */
  async down(db: StatementRunner): Promise<void> {
    await TenantPolicyBuilder.remove(db, 'credential');
    await db.raw('DROP TABLE IF EXISTS credential');
  }
}

export const up = (db: StatementRunner): Promise<void> => new CreateCredentialMigration().up(db);
export const down = (db: StatementRunner): Promise<void> => new CreateCredentialMigration().down(db);
