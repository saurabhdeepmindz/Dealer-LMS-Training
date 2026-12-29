/**
 * @file    masked-logger.service.ts
 * @module  Observability
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/observability/src/services/masked-logger.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-011-BE-03
 * @story   US-PLT01-011
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * MaskedLogger: log, warn, error. Nothing sensitive in answers and logs, no failure detail. In plain words: The only logger an epic uses.
 */

import { LogMasker } from '@libs/common';
import { pino } from 'pino';
import type { Logger } from 'pino';
import { lineOptions, maskedDestination } from './log-pipeline.js';

export type LogLevel = 'log' | 'warn' | 'error';
export type LogSink = (level: LogLevel, line: string) => void;

const defaultSink: LogSink = (level, line) => {
  (level === 'log' ? process.stdout : process.stderr).write(`${line}\n`);
};

/**
 * MaskedLogger: log, warn, error. Nothing sensitive in answers and logs, no failure detail.
 * In plain words: The only logger an epic uses. Every line is one JSON text; sensitive values are masked first.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-011 | workflow none | frd FR-009.1, FR-009.3 | contract none | subtask ST-PLT01-011-BE-03
 * @story    US-PLT01-011
 * @subtask  ST-PLT01-011-BE-03
 * @contract none
 * @ac       AC-US-PLT01-011-01
 * @ac       AC-US-PLT01-011-04
 * @dependencies LogMasker
 */
export class MaskedLogger {
  private readonly masker = new LogMasker();
  private readonly lines: Logger;
  private level: LogLevel = 'log';

  constructor(private readonly sink: LogSink = defaultSink) {
    this.lines = pino(lineOptions('info'), maskedDestination((line) => this.sink(this.level, line)));
  }

  log(message: string, context?: unknown): void {
    this.write('log', message, context);
  }

  warn(message: string, context?: unknown): void {
    this.write('warn', message, context);
  }

  error(message: string, context?: unknown): void {
    this.write('error', message, context);
  }

  private write(level: LogLevel, message: string, context: unknown): void {
    let text = String(message);
    let fields: { context?: unknown } = {};
    try {
      if (context !== undefined) fields = { context: this.plain(this.masker.mask(context)) };
    } catch {
      text = 'log entry could not be written';
    }
    this.level = level;
    this.lines[level === 'log' ? 'info' : level](fields, text);
  }

  // Plain JSON data before pino sees it: a bigint becomes text.
  private plain(value: unknown): unknown {
    const json = JSON.stringify(value, (_key, v) => (typeof v === 'bigint' ? v.toString() : v));
    return json === undefined ? undefined : (JSON.parse(json) as unknown);
  }
}
