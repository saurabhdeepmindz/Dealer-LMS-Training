/**
 * @file    log-pipeline.ts
 * @module  Observability
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/observability/src/services/masked-logger.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-011-BE-02
 * @story   US-PLT01-011
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-29
 *
 * In plain words: the one way a line is written, for our own logger and for the framework's. pino writes JSON; our
 * masker goes over every field before pino sees it and over the finished line again (pino's own redact is not used: it
 * works by path and misses nested names and text). Each line carries the request id and tenant id when they are known.
 * No request or header is ever bound to a line.
 * @fix DEF-PLT-003
 */
import type { DestinationStream, LoggerOptions } from 'pino';
import { LogMasker } from '@libs/common';
import { TenantContext } from '@libs/database';
import { currentRequestId } from './request-scope.js';

const masker = new LogMasker();
const tenant = new TenantContext();

/** pino's name for an ordinary line is `info`; ours has always been `log`. */
const LABELS: Readonly<Record<string, string>> = { info: 'log' };

export const lineOptions = (level: string): LoggerOptions => ({
  level,
  base: null,
  messageKey: 'message',
  timestamp: () => `,"time":"${new Date().toISOString()}"`,
  formatters: { level: (label) => ({ level: LABELS[label] ?? label }) },
  // The masker has already cut an error to name and message; pino would add an empty stack and a type of its own.
  serializers: { err: (e: { name?: string; message?: string }) => ({ name: e?.name, message: e?.message }) },
  mixin: () => {
    const requestId = currentRequestId();
    const tenantId = tenant.current()?.tenantId;
    return { ...(requestId && { requestId }), ...(tenantId && { tenantId }) };
  },
  hooks: {
    // Fields and errors are masked by name at any depth; an error keeps its name and message only, never a stack.
    logMethod(args, method) {
      method.apply(this, args.map((a) => (typeof a === 'string' ? masker.maskLine(a) : masker.mask(a))) as typeof args);
    },
  },
});

/** The last step before a line leaves the process: the whole text is masked once more. */
export const maskedDestination = (write: (line: string) => void): DestinationStream => ({
  write: (line: string) => write(masker.maskLine(line.replace(/\n$/, ''))),
});
