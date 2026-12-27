/**
 * @file    YYYYMMDDHHmm_create_session.ts
 * @module  Migrations
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_session.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-010-BE-12
 * @story   US-PLT01-010
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * CreateSessionMigration: up, down. Sessions: token, expiry, rotation, one way to end. In plain words: Creates the database table for session (up) and removes it again (down).
 */

import { TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';

/**
 * CreateSessionMigration: up, down. Sessions: token, expiry, rotation, one way to end.
 * In plain words: Creates the database table for session (up) and removes it again (down).
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-010 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-010-BE-12
 * @story    US-PLT01-010
 * @subtask  ST-PLT01-010-BE-12
 * @contract none
 * @ac       AC-US-PLT01-010-01
 * @ac       AC-US-PLT01-010-03
 * @dependencies TenantPolicyBuilder.apply
 */
export class CreateSessionMigration {
  /** Creates the table (one row per refresh value, the family is the sign-in), its indexes and the tenant row-level policy. */
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE session (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  owner_id uuid NOT NULL,
  family_id uuid NOT NULL,
  refresh_hash char(64) NOT NULL UNIQUE,
  status varchar(16) NOT NULL CHECK (status IN ('active', 'used', 'revoked')),
  issued_at timestamptz NOT NULL,
  last_seen_at timestamptz NOT NULL,
  absolute_expires_at timestamptz NOT NULL,
  ended_reason varchar(64),
  CHECK (status <> 'revoked' OR ended_reason IS NOT NULL)
)`);
    await db.raw('CREATE INDEX session_owner_active ON session (tenant_id, owner_id, status)');
    await db.raw('CREATE INDEX session_family ON session (tenant_id, family_id)');
    await db.raw('CREATE INDEX session_expiry ON session (tenant_id, status, last_seen_at)');
    await TenantPolicyBuilder.apply(db, 'session');
  }

  /** The reverse of up, in the reverse order. */
  async down(db: StatementRunner): Promise<void> {
    await TenantPolicyBuilder.remove(db, 'session');
    await db.raw('DROP TABLE IF EXISTS session');
  }
}

export const up = (db: StatementRunner): Promise<void> => new CreateSessionMigration().up(db);
export const down = (db: StatementRunner): Promise<void> => new CreateSessionMigration().down(db);
