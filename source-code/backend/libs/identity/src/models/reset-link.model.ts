/**
 * @file    reset-link.model.ts
 * @module  Identity
 * @lld     LLD-EPIC-PLT-01-security-baseline-v0.1.md section 3b
 * @story   DEF-PLT-002
 * @status  built
 * @since   2026-12-29
 * @fix     DEF-PLT-002
 *
 * In plain words: the columns of the reset_link table, for the queries of its repository.
 */
import { BaseModel } from '@libs/database';

export class ResetLink extends BaseModel {
  static readonly tableName = 'reset_link';

  id!: string;
  account_id!: string;
  token_hash!: string;
  expires_at!: string;
  used_at!: string | null;
  created_at!: string;
}
