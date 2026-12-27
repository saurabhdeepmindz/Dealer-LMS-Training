/**
 * @file    issue-sources.port.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-13
 * @status  built
 * @since   2026-12-28
 *
 * The three doors the issue step reads through, owned by other epics that are not built yet: the quiz summary (EPIC-CUS-06), the stage completion reader (EPIC-CUS-03)
 * and the customer facts (EPIC-CUS-01). In plain words: each gives only what the issue needs; `issue-sources.fakes.ts` holds the in-memory stand-ins.
 */

/** The result of the customer's final quiz as the quiz epic reports it. */
export interface AttemptSummaryValue {
  readonly attemptId: string;
  readonly result: string;
}

export interface AttemptSummaryPort {
  /** The final attempt summary of the customer, or nothing when there is none. */
  summarise(tenantId: string, customerId: string): Promise<AttemptSummaryValue | null>;
}

export interface StageCompletionReaderPort {
  /** The stages the customer has not finished yet (empty when all are done). */
  openStages(tenantId: string, customerId: string): Promise<readonly string[]>;
}

/** What the certificate shows about the holder. */
export interface CustomerFacts {
  readonly holderName: string;
  readonly dealerName: string | null;
  readonly language: string;
}

export interface CustomerFactsPort {
  facts(tenantId: string, customerId: string): Promise<CustomerFacts | null>;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

export const isAttemptSummary = (v: unknown): v is AttemptSummaryValue => {
  const s = v as Partial<AttemptSummaryValue> | null;
  return typeof s === 'object' && s !== null && text(s.attemptId) && text(s.result);
};

export const isCustomerFacts = (v: unknown): v is CustomerFacts => {
  const s = v as Partial<CustomerFacts> | null;
  return typeof s === 'object' && s !== null && text(s.holderName) && text(s.language) && (s.dealerName === null || text(s.dealerName));
};
