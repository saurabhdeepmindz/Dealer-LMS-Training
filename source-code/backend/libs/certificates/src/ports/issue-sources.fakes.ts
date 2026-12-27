/**
 * @file    issue-sources.fakes.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-13
 * @status  built
 * @since   2026-12-28
 *
 * In-memory stand-ins for the three doors of `issue-sources.port.ts`, until the quiz, stage and customer epics give the real classes.
 */
import type { AttemptSummaryPort, AttemptSummaryValue, CustomerFacts, CustomerFactsPort, StageCompletionReaderPort } from './issue-sources.port.js';

const key = (t: string, c: string): string => `${t}|${c}`;

export class InMemoryAttemptSummary implements AttemptSummaryPort {
  private readonly held = new Map<string, AttemptSummaryValue>();
  seed(tenantId: string, customerId: string, value: AttemptSummaryValue): void {
    this.held.set(key(tenantId, customerId), { ...value });
  }
  async summarise(tenantId: string, customerId: string): Promise<AttemptSummaryValue | null> {
    const v = this.held.get(key(tenantId, customerId));
    return v ? { ...v } : null;
  }
}

export class InMemoryStageCompletionReader implements StageCompletionReaderPort {
  private readonly held = new Map<string, readonly string[]>();
  seed(tenantId: string, customerId: string, open: readonly string[]): void {
    this.held.set(key(tenantId, customerId), [...open]);
  }
  async openStages(tenantId: string, customerId: string): Promise<readonly string[]> {
    return [...(this.held.get(key(tenantId, customerId)) ?? [])];
  }
}

export class InMemoryCustomerFacts implements CustomerFactsPort {
  private readonly held = new Map<string, CustomerFacts>();
  seed(tenantId: string, customerId: string, value: CustomerFacts): void {
    this.held.set(key(tenantId, customerId), { ...value });
  }
  async facts(tenantId: string, customerId: string): Promise<CustomerFacts | null> {
    const v = this.held.get(key(tenantId, customerId));
    return v ? { ...v } : null;
  }
}
