/**
 * @file    database.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-10
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: SecondStepSecretRepository on the database, through the small SqlRunner door. The table holds a reference to the
 * secret only; every statement names the tenant.
 */
import type { SqlRunner } from '@libs/database';
import { SecondStepSecretRepository } from './contract.js';
import type { SecondStepSecret } from './contract.js';

export class DatabaseSecondStepSecretRepository extends SecondStepSecretRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async find(tenantId: string, accountId: string): Promise<SecondStepSecret | undefined> {
    const res = await this.db.query<Record<string, unknown>>(
      'SELECT tenant_id, account_id, secret_ref, enrolled_at FROM second_step_secret WHERE tenant_id = $1 AND account_id = $2',
      [tenantId, accountId],
    );
    const r = res.rows[0];
    return r ? { tenantId: r.tenant_id as string, accountId: r.account_id as string, secretRef: r.secret_ref as string, enrolledAt: new Date(r.enrolled_at as string | Date).toISOString() } : undefined;
  }
}
