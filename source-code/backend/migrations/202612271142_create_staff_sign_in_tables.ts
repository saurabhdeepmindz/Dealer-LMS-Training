/**
 * @file    202612271142_create_staff_sign_in_tables.ts
 * @module  Migrations
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_staff_sign_in_tables.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-009-BE-13
 * @story   US-PLT01-009
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * CreateStaffSignInTablesMigration: up, down. Staff sign-in strength: lock-out, passwords, reset link, second step. In plain words: Creates the database table for staff sign in tables (up) and removes it again (down).
 */

import { TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';

const TABLES = ['sign_in_attempt_state', 'password_history', 'reset_link', 'second_step_secret'] as const;

const DROPS: Record<string, string> = {
  sign_in_attempt_state: 'DROP TABLE IF EXISTS sign_in_attempt_state',
  password_history: 'DROP TABLE IF EXISTS password_history',
  reset_link: 'DROP TABLE IF EXISTS reset_link',
  second_step_secret: 'DROP TABLE IF EXISTS second_step_secret',
};

/**
 * CreateStaffSignInTablesMigration: up, down. Staff sign-in strength: lock-out, passwords, reset link, second step.
 * In plain words: Creates the database table for staff sign in tables (up) and removes it again (down).
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-009 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-009-BE-13
 * @story    US-PLT01-009
 * @subtask  ST-PLT01-009-BE-13
 * @contract none
 * @ac       AC-US-PLT01-009-01
 * @ac       AC-US-PLT01-009-02
 * @ac       AC-US-PLT01-009-05
 * @dependencies none (framework only)
 */
export class CreateStaffSignInTablesMigration {
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE sign_in_attempt_state (
  tenant_id uuid NOT NULL,
  account_id uuid NOT NULL,
  failed_count integer NOT NULL DEFAULT 0 CHECK (failed_count >= 0),
  last_failed_at timestamptz,
  locked_until timestamptz,
  PRIMARY KEY (tenant_id, account_id)
)`);
    await db.raw(`CREATE TABLE password_history (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  account_id uuid NOT NULL,
  password_hash text NOT NULL,
  created_at timestamptz NOT NULL
)`);
    await db.raw('CREATE INDEX password_history_account ON password_history (tenant_id, account_id, created_at DESC)');
    await db.raw(`CREATE TABLE reset_link (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  account_id uuid NOT NULL,
  token_hash char(64) NOT NULL UNIQUE,
  expires_at timestamptz NOT NULL,
  used_at timestamptz,
  created_at timestamptz NOT NULL
)`);
    await db.raw('CREATE INDEX reset_link_account ON reset_link (tenant_id, account_id)');
    await db.raw(`CREATE TABLE second_step_secret (
  tenant_id uuid NOT NULL,
  account_id uuid NOT NULL,
  secret_ref text NOT NULL,
  enrolled_at timestamptz NOT NULL,
  PRIMARY KEY (tenant_id, account_id)
)`);
    for (const table of TABLES) await TenantPolicyBuilder.apply(db, table);
  }

  async down(db: StatementRunner): Promise<void> {
    for (const table of [...TABLES].reverse()) {
      await TenantPolicyBuilder.remove(db, table);
      await db.raw(DROPS[table]);
    }
  }
}

export const up = (db: StatementRunner): Promise<void> => new CreateStaffSignInTablesMigration().up(db);
export const down = (db: StatementRunner): Promise<void> => new CreateStaffSignInTablesMigration().down(db);
