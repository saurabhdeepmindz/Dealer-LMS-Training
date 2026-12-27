/**
 * @file    in-memory.fakes.ts
 * @module  Identity
 * @story   US-PLT01-008
 * @subtask ST-PLT01-008-BE-07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a test double of CredentialRepository that keeps credentials in memory.
 */
import type { Credential, CredentialKind } from '../../models/credential.model.js';
import { CredentialRepository } from './contract.js';

export class InMemoryCredentialRepository extends CredentialRepository {
  readonly rows = new Map<string, Credential>();

  override async save(credential: Credential): Promise<void> {
    if (this.rows.has(credential.id)) throw new Error('Credential: this id is already saved');
    this.rows.set(credential.id, credential);
  }

  override async findByOwner(tenantId: string, ownerId: string, kind: CredentialKind): Promise<Credential | undefined> {
    let best: Credential | undefined;
    for (const c of this.rows.values()) {
      if (c.tenant_id !== tenantId || c.owner_id !== ownerId || c.kind !== kind) continue;
      if (!best || Date.parse(c.created_at) > Date.parse(best.created_at)) best = c;
    }
    return best;
  }
}
