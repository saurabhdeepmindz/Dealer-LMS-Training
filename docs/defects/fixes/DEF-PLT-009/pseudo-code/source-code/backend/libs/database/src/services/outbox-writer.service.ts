/**
 * @file    outbox-writer.service.ts
 * @module  Database
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/services/outbox-writer.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-006-BE-02
 * @story   US-PLT01-006
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * OutboxWriter: add. All-or-nothing actions and effects after commit. In plain words: Call add(effect, payload) inside run(fn) for mail, session revoke or any side effect that must not run on rollback.
 */

import { randomUUID } from 'node:crypto';
import { OutboxEntry } from '../models/outbox-entry.model.js';
import type { OutboxEntryRepository } from '../repositories/outbox-entry/contract.js';
// @fix DEF-PLT-009
import type { UnitOfWork } from './transaction-helper.service.js';

/** What the writer needs from TenantContext (structural). */
export interface TenantSource {
  requireTenant(): string;
}

/**
 * OutboxWriter: add. All-or-nothing actions and effects after commit.
 * In plain words: Call add(effect, payload) inside run(fn) for mail, session revoke or any side effect that must not run on rollback.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-006 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-006-BE-02
 * @story    US-PLT01-006
 * @subtask  ST-PLT01-006-BE-02
 * @contract none
 * @ac       AC-US-PLT01-006-02
 * @dependencies none (framework only)
 */
export class OutboxWriter {
  constructor(
    private readonly repository: OutboxEntryRepository,
    private readonly tenant: TenantSource,
    private readonly now: () => number = Date.now,
    private readonly newId: () => string = randomUUID,
  ) {}

  /**
   * Writes the effect to the outbox on the handle of the action's own transaction (`within`), so it commits or rolls back with the action.
   * The tenant is the one of the request scope. Returns the entry id.
   */
  async add(within: UnitOfWork, effect: string, payload: Record<string, unknown>): Promise<string> {
    if (!within || typeof within.query !== 'function') throw new Error('Outbox: an effect is written only inside an open transaction');
    const at = new Date(this.now()).toISOString();
    const entry = OutboxEntry.from({
      id: this.newId(), tenant_id: this.tenant.requireTenant(), effect, payload, status: 'new', attempts: 0, next_attempt_at: at, created_at: at,
    });
    await this.repository.add(entry, within);
    return entry.id;
  }
}
