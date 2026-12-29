/**
 * @file    framework-logger.ts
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
 * In plain words: the logger handed to the framework, so that its own messages are written as the same masked JSON
 * lines as ours. Warnings and errors only, as the applications had it. It is built without nestjs-pino's module, so no
 * request logging and no request details are added.
 * @fix DEF-PLT-003
 */
import { Logger, PinoLogger } from 'nestjs-pino';
import { lineOptions, maskedDestination } from './log-pipeline.js';

export function frameworkLogger(): Logger {
  const params = { pinoHttp: [lineOptions('warn'), maskedDestination((line) => void process.stderr.write(`${line}\n`))] as never };
  return new Logger(new PinoLogger(params), params);
}
