/**
 * @file    audit-chain-hasher.service.ts
 * @module  Audit
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/audit/src/services/audit-chain-hasher.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-012-BE-04
 * @story   US-PLT01-012
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * AuditChainHasher: link. Audit: tamper-evident entries. In plain words: Helps the platform keep this promise: Given the audit log, when a past entry is changed or removed, then the change is detected.
 */

import { createHmac } from 'node:crypto';

/** The hash before the first entry of a tenant. */
export const GENESIS_HASH = '0'.repeat(64);

/** Only what the hasher needs from the key service (KeyServicePort fits it). */
export interface ChainKeyProvider {
  getKey(name: string): Promise<Buffer>;
}

/** The fields of one entry that the hash covers (not the hashes themselves). */
export interface ChainFields {
  readonly id: string;
  readonly tenantId: string;
  readonly unitId: string | null;
  readonly kind: string;
  readonly actorId: string;
  readonly what: string;
  readonly result: string;
  readonly occurredAt: string;
}

const KEY_NAME = 'audit-chain';
const MIN_KEY_BYTES = 32;
const HASH = /^[0-9a-f]{64}$/;
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * AuditChainHasher: link. Audit: tamper-evident entries.
 * In plain words: Helps the platform keep this promise: Given the audit log, when a past entry is changed or removed, then the change is detected.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-012 | workflow none | frd FR-009.4 | contract none | subtask ST-PLT01-012-BE-04
 * @story    US-PLT01-012
 * @subtask  ST-PLT01-012-BE-04
 * @contract none
 * @ac       AC-US-PLT01-012-01
 * @dependencies none (framework only)
 */
export class AuditChainHasher {
  constructor(private readonly keys: ChainKeyProvider) {}

  /** The hash of an entry: HMAC-SHA256, keyed from the key service, over the previous hash and every field (written as JSON, so no field can run into the next). */
  async link(prevHash: string, fields: ChainFields): Promise<string> {
    if (typeof prevHash !== 'string' || !HASH.test(prevHash)) throw new Error('AuditChainHasher.link: the previous hash must be 64 hex characters');
    if (!text(fields?.id) || !text(fields.tenantId) || !text(fields.kind) || !text(fields.actorId) || !text(fields.what) || !text(fields.result) || !text(fields.occurredAt)) {
      throw new Error('AuditChainHasher.link: a field is missing');
    }
    const key = await this.keys.getKey(KEY_NAME);
    if (!Buffer.isBuffer(key) || key.length < MIN_KEY_BYTES) throw new Error('AuditChainHasher.link: the key must be at least 32 bytes');
    const body = JSON.stringify([prevHash, fields.id, fields.tenantId, fields.unitId ?? null, fields.kind, fields.actorId, fields.what, fields.result, fields.occurredAt]);
    return createHmac('sha256', key).update(body, 'utf8').digest('hex');
  }
}
