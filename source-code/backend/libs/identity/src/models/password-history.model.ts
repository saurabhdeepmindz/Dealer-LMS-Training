/**
 * @file    password-history.model.ts
 * @module  Identity
 * @lld     LLD-EPIC-PLT-01-security-baseline-v0.1.md section 3b
 * @story   DEF-PLT-002
 * @status  built
 * @since   2026-12-29
 * @fix     DEF-PLT-002
 *
 * In plain words: the columns of the password_history table, for the queries of its repository.
 */
import { BaseModel } from '@libs/database';

export class PasswordHistory extends BaseModel {
  static readonly tableName = 'password_history';

  id!: string;
  account_id!: string;
  password_hash!: string;
  created_at!: string;
}
