/**
 * @file    audit-writer.service.ts
 * @module  Audit
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/audit/src/services/audit-writer.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-012-BE-01
 * @story   US-PLT01-012
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * AuditWriter: record, recordRefusal. Audit: tamper-evident entries. In plain words: Call record(event) in the action's transaction for any administrator action or privilege change.
 * @fix     DEF-PLT-002 (2026-12-29, S1): gives the tenant and the unit to its repository calls
 */

import { AuditWriteFailedException } from '../errors/audit-write-failed.exception.js';
import { AuditEntry } from '../models/audit-entry.model.js';
import type { AuditKind, AuditResult } from '../models/audit-entry.model.js';
import type { AuditEntryRepository } from '../repositories/audit-entry/contract.js';
import type { AuditChainHasher } from './audit-chain-hasher.service.js';
import { GENESIS_HASH } from './audit-chain-hasher.service.js';
import type { AuditContextBuilder, RequestCaller } from './audit-context-builder.service.js';

/** What the writer needs from LogMasker. */
export interface TextMasker {
  maskLine(line: string): string;
}

/** What one entry is made from. Who and tenant come from `request.caller`, or are given by the platform code. */
export interface AuditEvent {
  readonly kind: AuditKind;
  readonly what: string;
  readonly result: AuditResult;
  readonly request?: { caller?: RequestCaller };
  readonly actorId?: string;
  readonly tenantId?: string;
  readonly unitId?: string;
}

const MAX_WHAT = 1000;

/**
 * AuditWriter: record, recordRefusal. Audit: tamper-evident entries.
 * In plain words: Call record(event) in the action's transaction for any administrator action or privilege change.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-012 | workflow none | frd FR-009.4 | contract none | subtask ST-PLT01-012-BE-01
 * @story    US-PLT01-012
 * @subtask  ST-PLT01-012-BE-01
 * @contract none
 * @ac       AC-US-PLT01-012-02
 * @owasp A09 AC-SEC-PLT-55
 * @dependencies AuditContextBuilder.fromRequest, AuditChainHasher.link, AuditEntryRepository.append, LogMasker.mask
 */
export class AuditWriter {
  constructor(
    private readonly context: AuditContextBuilder,
    private readonly hasher: AuditChainHasher,
    private readonly entries: Pick<AuditEntryRepository, 'append' | 'last'>,
    private readonly masker: TextMasker,
    private readonly now: () => number,
    private readonly newId: () => string,
    /**
     * TransactionHelper: the read of the last entry and the append are one transaction, so the lock of the read holds until
     * the entry is written and two writers cannot fork the chain (S2). The default runs them as they are, for in-memory
     * entries; the application wiring must pass TransactionHelper (DEF-PLT-005).
     */
    private readonly transaction: { run<T>(work: () => Promise<T>): Promise<T> } = { run: (work) => work() },
  ) {}

  /**
   * Writes one entry in the open transaction (the entry and the action commit or roll back together). Any problem (who or tenant not known,
   * a bad value, a write error) is AuditWriteFailedException: the action is refused, never done without its record.
   */
  async record(event: AuditEvent): Promise<AuditEntry> {
    try {
      const ctx = this.context.fromRequest(event.request, {
        ...(event.actorId !== undefined ? { actorId: event.actorId } : {}),
        ...(event.tenantId !== undefined ? { tenantId: event.tenantId } : {}),
        ...(event.unitId !== undefined ? { unitId: event.unitId } : {}),
      });
      if (typeof event.what !== 'string' || event.what.trim() === '') throw new Error('AuditWriter: what happened is missing');
      const what = this.masker.maskLine(event.what).slice(0, MAX_WHAT);
      return await this.transaction.run(() => this.chain(event.kind, event.result, ctx, what));
    } catch (cause) {
      throw new AuditWriteFailedException(cause);
    }
  }

  /** The new entry, linked to the last one of the tenant and appended. */
  private async chain(kind: AuditKind, result: AuditResult, ctx: ReturnType<AuditContextBuilder['fromRequest']>, what: string): Promise<AuditEntry> {
    const last = await this.entries.last(ctx.tenantId);
    const occurredAt = new Date(Math.max(this.now(), last ? Date.parse(last.occurred_at) + 1 : 0)).toISOString();
    const prev = last?.hash ?? GENESIS_HASH;
    const id = this.newId();
    const unit = ctx.unitId ?? null;
    const hash = await this.hasher.link(prev, { id, tenantId: ctx.tenantId, unitId: unit, kind, actorId: ctx.actorId, what, result, occurredAt });
    const entry = AuditEntry.from({ id, tenant_id: ctx.tenantId, unit_id: unit, kind, actor_id: ctx.actorId, what, result, occurred_at: occurredAt, prev_hash: prev, hash });
    await this.entries.append(entry);
    return entry;
  }

  /** A refusal (no access, rate limit, illegal step): kind refusal, result refused. */
  recordRefusal(event: Omit<AuditEvent, 'kind' | 'result'>): Promise<AuditEntry> {
    return this.record({ ...event, kind: 'refusal', result: 'refused' });
  }
}
