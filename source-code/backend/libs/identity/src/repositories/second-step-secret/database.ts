/**
 * @file    database.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-10
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: SecondStepSecretRepository on the database, as ObjectionJS queries on Knex. The table holds a reference to the
 * secret only; every statement names the tenant.
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import type { TenantDatabase } from '@libs/database';
import { SecondStepSecretModel } from '../../models/second-step-secret.model.js';
import { SecondStepSecretRepository } from './contract.js';
import type { SecondStepSecret } from './contract.js';

export class DatabaseSecondStepSecretRepository extends SecondStepSecretRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async find(tenantId: string, accountId: string): Promise<SecondStepSecret | undefined> {
    return this.db.run(async (trx) => {
      const r = await SecondStepSecretModel.query(trx).select('tenant_id', 'account_id', 'secret_ref', 'enrolled_at').where('tenant_id', tenantId).where('account_id', accountId).first();
      return r ? { tenantId: r.tenant_id as string, accountId: r.account_id, secretRef: r.secret_ref, enrolledAt: new Date(r.enrolled_at).toISOString() } : undefined;
    });
  }
}
