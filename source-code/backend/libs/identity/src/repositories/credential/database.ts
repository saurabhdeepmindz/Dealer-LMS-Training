/**
 * @file    database.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-008
 * @subtask ST-PLT01-008-BE-07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: CredentialRepository on the database, through the small SqlRunner door. Values (the hash too) go as bindings only,
 * and every read names the tenant.
 */
import type { SqlRunner } from '@libs/database';
import { Credential } from '../../models/credential.model.js';
import type { CredentialKind, CredentialRow } from '../../models/credential.model.js';
import { CredentialRepository } from './contract.js';

const COLUMNS = 'id, tenant_id, owner_id, kind, hash, algorithm, created_at';

export class DatabaseCredentialRepository extends CredentialRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async save(credential: Credential): Promise<void> {
    await this.db.query(`INSERT INTO credential (${COLUMNS}) VALUES ($1, $2, $3, $4, $5, $6, $7)`, [
      credential.id, credential.tenant_id, credential.owner_id, credential.kind, credential.hash, credential.algorithm, credential.created_at,
    ]);
  }

  override async findByOwner(tenantId: string, ownerId: string, kind: CredentialKind): Promise<Credential | undefined> {
    const res = await this.db.query<Record<string, unknown>>(
      `SELECT ${COLUMNS} FROM credential WHERE tenant_id = $1 AND owner_id = $2 AND kind = $3 ORDER BY created_at DESC LIMIT 1`,
      [tenantId, ownerId, kind],
    );
    const row = res.rows[0];
    return row ? Credential.from({ ...row, created_at: new Date(row.created_at as string | Date).toISOString() } as unknown as CredentialRow) : undefined;
  }
}
