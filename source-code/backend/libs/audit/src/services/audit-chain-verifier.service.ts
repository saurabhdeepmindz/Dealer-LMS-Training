/**
 * @file    audit-chain-verifier.service.ts
 * @module  Audit
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/audit/src/services/audit-chain-verifier.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-012-BE-05
 * @story   US-PLT01-012
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * AuditChainVerifier: verify, verifyOnRead. Audit: tamper-evident entries. In plain words: The audit read operation calls verifyOnRead.
 */

import type { AuditEntry } from '../models/audit-entry.model.js';
import type { AuditEntryRepository, AuditRange } from '../repositories/audit-entry/contract.js';
import type { AuditChainHasher } from './audit-chain-hasher.service.js';
import { GENESIS_HASH } from './audit-chain-hasher.service.js';

export type ChainReport =
  | { readonly ok: true; readonly checked: number }
  | { readonly ok: false; readonly entryId: string; readonly index: number; readonly reason: 'hash-mismatch' | 'broken-link' | 'bad-start' };

/**
 * AuditChainVerifier: verify, verifyOnRead. Audit: tamper-evident entries.
 * In plain words: The audit read operation calls verifyOnRead.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-012 | workflow none | frd FR-009.4 | contract none | subtask ST-PLT01-012-BE-05
 * @story    US-PLT01-012
 * @subtask  ST-PLT01-012-BE-05
 * @contract none
 * @ac       AC-US-PLT01-012-01
 * @owasp A08 AC-SEC-PLT-50
 * @dependencies AuditEntryRepository.range, AuditChainHasher.link, AuditChainCheck.run
 */
export class AuditChainVerifier {
  constructor(
    private readonly entries: Pick<AuditEntryRepository, 'range'>,
    private readonly hasher: Pick<AuditChainHasher, 'link'>,
  ) {}

  /** Recomputes the hash of each entry of the tenant (in a window) from the one before it and reports the first entry that does not fit. */
  async verify(tenantId: string, range: AuditRange = {}): Promise<ChainReport> {
    const list = await this.entries.range(tenantId, range);
    return this.check(list, range.from === undefined);
  }

  /** The same check over the entries a read is about to return (a window of the chain); the first entry of the window is trusted unless it claims to be the first of all. */
  async verifyOnRead(entries: readonly AuditEntry[]): Promise<ChainReport> {
    return this.check(entries, false);
  }

  private async check(list: readonly AuditEntry[], fromStart: boolean): Promise<ChainReport> {
    for (let i = 0; i < list.length; i += 1) {
      const e = list[i] as AuditEntry;
      if (i === 0 && fromStart && e.prev_hash !== GENESIS_HASH) return { ok: false, entryId: e.id, index: i, reason: 'bad-start' };
      if (i > 0 && e.prev_hash !== (list[i - 1] as AuditEntry).hash) return { ok: false, entryId: e.id, index: i, reason: 'broken-link' };
      const again = await this.hasher.link(e.prev_hash, {
        id: e.id, tenantId: e.tenant_id as string, unitId: e.unit_id ?? null, kind: e.kind, actorId: e.actor_id, what: e.what, result: e.result, occurredAt: e.occurred_at,
      });
      if (again !== e.hash) return { ok: false, entryId: e.id, index: i, reason: 'hash-mismatch' };
    }
    return { ok: true, checked: list.length };
  }
}
