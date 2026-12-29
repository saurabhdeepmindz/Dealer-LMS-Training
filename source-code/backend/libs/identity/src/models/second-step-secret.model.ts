/**
 * @file    second-step-secret.model.ts
 * @module  Identity
 * @lld     LLD-EPIC-PLT-01-security-baseline-v0.1.md section 3b
 * @story   DEF-PLT-002
 * @status  built
 * @since   2026-12-29
 * @fix     DEF-PLT-002
 *
 * In plain words: the columns of the second_step_secret table, for the queries of its repository.
 */
import { BaseModel } from '@libs/database';

export class SecondStepSecretModel extends BaseModel {
  static readonly tableName = 'second_step_secret';
  static readonly idColumn = ['tenant_id', 'account_id'];

  account_id!: string;
  secret_ref!: string;
  enrolled_at!: string;
}
