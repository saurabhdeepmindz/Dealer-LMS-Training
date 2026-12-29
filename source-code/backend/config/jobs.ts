/**
 * @file    jobs.ts
 * @module  Config
 * @fix     DEF-PLT-001
 *
 * In plain words: how often the worker and the scheduled jobs run, and how much they take at a time. The numbers are
 * suggestions, to be confirmed before production.
 */
import { ConfigInvalidException } from '@libs/core';
import type { SettingsSource } from './security.js';

export class JobsConfig {
  constructor(private readonly env: SettingsSource) {}

  values() {
    return {
      outboxPollMs: this.whole('JOB_OUTBOX_POLL_MS', 1000),
      outboxBatchSize: this.whole('JOB_OUTBOX_BATCH', 10),
      outboxLeaseSeconds: this.whole('JOB_OUTBOX_LEASE_SECONDS', 60),
      outboxMaxAttempts: this.whole('JOB_OUTBOX_ATTEMPTS', 3),
      outboxBaseDelayMs: this.whole('JOB_OUTBOX_BASE_DELAY_MS', 1000),
      outboxMaxDelayMs: this.whole('JOB_OUTBOX_MAX_DELAY_MS', 60_000),
      sweepSeconds: this.whole('CUS_SESSION_SWEEP_SECONDS', 900),
      cleanupSeconds: this.whole('JOB_SESSION_CLEANUP_SECONDS', 300),
      retentionSeconds: this.whole('JOB_RETENTION_SECONDS', 86_400),
      chainCheckSeconds: this.whole('JOB_AUDIT_CHECK_SECONDS', 86_400),
      batchSize: this.whole('JOB_BATCH_SIZE', 100),
      // How long a code, an unfinished registration and an ended session are kept (HLD 19.8: 24 hours and 30 days).
      codeKeepSeconds: this.whole('JOB_CODE_KEEP_SECONDS', 86_400),
      sessionKeepSeconds: this.whole('JOB_SESSION_KEEP_SECONDS', 2_592_000),
    };
  }

  private whole(name: string, standard: number): number {
    const raw = this.env[name];
    if (raw === undefined || raw === '') return standard;
    const value = Number(raw);
    if (!Number.isInteger(value) || value < 1 || value > 86_400_000) throw new ConfigInvalidException(name, 'invalid');
    return value;
  }
}
