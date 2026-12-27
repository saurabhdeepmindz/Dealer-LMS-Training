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

  constructor(private readonly sink: LogSink = defaultSink) {}

  /**
   * MaskedLogger.log: writes an information line.
   * In plain words: writes an information line with the sensitive values masked.
   *
   * @story    US-PLT01-011
   * @subtask  ST-PLT01-011-BE-03
   * @contract none
   * @ac       AC-US-PLT01-011-01
   * @ac       AC-US-PLT01-011-04
   */
  log(message: string, context?: unknown): void {
    this.write('log', message, context);
  }

  /**
   * MaskedLogger.warn: writes a warning line.
   * In plain words: writes a warning line with the sensitive values masked.
   *
   * @story    US-PLT01-011
   * @subtask  ST-PLT01-011-BE-03
   * @contract none
   * @ac       AC-US-PLT01-011-01
   * @ac       AC-US-PLT01-011-04
   */
  warn(message: string, context?: unknown): void {
    this.write('warn', message, context);
  }

  /**
   * MaskedLogger.error: writes an error line.
   * In plain words: writes an error line with the sensitive values masked; an error object is reduced to name and message.
   *
   * @story    US-PLT01-011
   * @subtask  ST-PLT01-011-BE-03
   * @contract none
   * @ac       AC-US-PLT01-011-01
   * @ac       AC-US-PLT01-011-04
   */
  error(message: string, context?: unknown): void {
    this.write('error', message, context);
  }

  private write(level: LogLevel, message: string, context: unknown): void {
    const entry: Record<string, unknown> = {
      level,
      time: new Date().toISOString(),
      message: this.masker.maskLine(String(message)),
    };
    if (context !== undefined) entry.context = this.masker.mask(context);
    this.sink(level, this.masker.maskLine(this.toText(entry)));
  }

  private toText(entry: Record<string, unknown>): string {
    try {
      return JSON.stringify(entry, (_key, value) => (typeof value === 'bigint' ? value.toString() : value));
    } catch {
      return JSON.stringify({ level: entry.level, time: entry.time, message: 'log entry could not be written' });
    }
  }
}
