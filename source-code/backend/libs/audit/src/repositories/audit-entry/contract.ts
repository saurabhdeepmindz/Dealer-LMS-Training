/**
 * @file    contract.ts
 * @module  Audit
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/audit/src/repositories/audit-entry/contract.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-012-BE-07
 * @story   US-PLT01-012
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * AuditEntryRepository: append, lastHash, range. Audit: tamper-evident entries. In plain words: Helps the platform keep this promise: Given the audit log, when a past entry is changed or removed, then the change is detected.
 */

import type { AuditEntry } from '../../models/audit-entry.model.js';

/** Which entries `range` gives: a time window and a count, all optional. */
export interface AuditRange {
  readonly from?: string;
  readonly to?: string;
  readonly limit?: number;
}

/** The hash before the first entry of a tenant. */
const GENESIS = '0'.repeat(64);

/**
 * AuditEntryRepository: append, lastHash, range. Audit: tamper-evident entries.
 * In plain words: Helps the platform keep this promise: Given the audit log, when a past entry is changed or removed, then the change is detected.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-012 | workflow none | frd FR-009.4 | contract none | subtask ST-PLT01-012-BE-07
 * @story    US-PLT01-012
 * @subtask  ST-PLT01-012-BE-07
 * @contract none
 * @ac       AC-US-PLT01-012-01
 * @ac       AC-US-PLT01-012-02
 * @dependencies none (framework only)
 */
export abstract class AuditEntryRepository {
  /** Adds one entry. There is no update and no delete: the log only grows. */
  abstract append(entry: AuditEntry): Promise<void>;

  /** The newest entry of the tenant, or undefined when it has none. Takes a per-tenant lock held until the open transaction ends (call inside TransactionHelper.run), so two writers cannot take the same last entry. */
  abstract last(tenantId: string): Promise<AuditEntry | undefined>;

  /** The entries of the tenant in time order (the order of the chain). */
  abstract range(tenantId: string, range?: AuditRange): Promise<AuditEntry[]>;

  /** The hash the next entry of the tenant must carry as its previous hash: the newest entry's hash, or 64 zeros when there is none. */
  async lastHash(tenantId: string): Promise<string> {
    return (await this.last(tenantId))?.hash ?? GENESIS;
  }
}
