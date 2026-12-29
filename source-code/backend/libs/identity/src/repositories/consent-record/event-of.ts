/**
 * @file    event-of.ts
 * @module  Identity
 * @story   US-CUS01-002
 * @fix     DEF-PLT-013
 *
 * In plain words: the history row for a consent record as it is now.
 */
import { randomUUID } from 'node:crypto';
import type { ConsentChannel, ConsentEventRow } from '../../models/consent-event.model.js';
import type { ConsentRecord, ConsentRecordRow } from '../../models/consent-record.model.js';

export const eventOf = (record: ConsentRecordRow | ConsentRecord, channel: ConsentChannel | null): ConsentEventRow => {
  const r = record as ConsentRecordRow;
  return {
  id: randomUUID(), tenant_id: r.tenant_id, customer_id: r.customer_id, registration_id: r.registration_id, choice: r.choice, given: r.given,
  notice_version: r.notice_version, language_shown: r.language_shown, channel, changed_at: r.changed_at,
  };
};
