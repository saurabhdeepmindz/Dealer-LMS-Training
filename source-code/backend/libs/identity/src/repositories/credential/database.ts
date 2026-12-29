/**
 * @file    database.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-008
 * @subtask ST-PLT01-008-BE-07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: CredentialRepository on the database, as ObjectionJS queries on Knex. Values (the hash too) go as bindings only,
 * and every read names the tenant.
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import { columnsOf } from '@libs/database';
import type { TenantDatabase } from '@libs/database';
import { Credential } from '../../models/credential.model.js';
import type { CredentialKind, CredentialRow } from '../../models/credential.model.js';
import { CredentialRepository } from './contract.js';

const COLUMNS = ['id', 'tenant_id', 'owner_id', 'kind', 'hash', 'algorithm', 'created_at'];

export class DatabaseCredentialRepository extends CredentialRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async save(credential: Credential): Promise<void> {
    const values = Object.fromEntries(COLUMNS.map((c) => [c, (credential as unknown as Record<string, unknown>)[c]]));
    await this.db.run(async (trx) => {
      await Credential.query(trx).insert(values as never);
    });
  }

  override async findByOwner(tenantId: string, ownerId: string, kind: CredentialKind): Promise<Credential | undefined> {
    return this.db.run(async (trx) => {
      const row = await Credential.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('owner_id', ownerId).where('kind', kind).orderBy('created_at', 'desc').limit(1).first();
      if (!row) return undefined;
      const r = columnsOf(row);
      return Credential.from({ ...r, created_at: new Date(r.created_at as string | Date).toISOString() } as unknown as CredentialRow);
    });
  }
}
