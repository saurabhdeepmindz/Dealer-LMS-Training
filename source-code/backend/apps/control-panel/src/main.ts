/**
 * @file    main.ts
 * @module  ControlPanel
 * @fix     DEF-PLT-001
 *
 * In plain words: with arguments it records a platform action and ends; with none it starts and answers its health routes.
 * It checks its settings first and stops if one is missing or unsafe.
 */
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { StandardErrorFilter, openData, serveApplication } from '@libs/core';
import { localStandIn } from '@libs/local-stand-ins';
import { MaskedLogger, frameworkLogger } from '@libs/observability';
import { SecurityHeadersInterceptor } from '@libs/security';
import { LocalConfig } from '../../../config/local.js';
import { startSettings } from '../../../config/start.js';
import { RecordPlatformActionCommand } from './commands/record-platform-action.command.js';
import { ControlPanelModule } from './module.js';

const start = startSettings();
const args = process.argv.slice(3);
const resources = start.open();

if (args.length > 0) {
  // the key that signs the audit chain: only the local stand-in exists, so outside local the command stops here
  const local = start.appEnv === 'local' ? new LocalConfig(start.env).values() : undefined;
  const keys = localStandIn(start.appEnv, 'KeyServicePort', local && { keySeed: local.keySeed, smsFile: local.smsFile, tenantIds: [] });
  const data = openData(resources, keys);
  try {
    await new RecordPlatformActionCommand(data.audit, data.tx, (line) => process.stdout.write(`${line}\n`)).run(args);
  } finally {
    await resources.close();
  }
} else {
  const app = await NestFactory.create(ControlPanelModule, { logger: frameworkLogger() });
  await serveApplication(app as never, {
    ...start.host,
    pieces: { securityHeadersInterceptor: new SecurityHeadersInterceptor(), standardErrorFilter: new StandardErrorFilter(new MaskedLogger()) },
    resources,
  });
}
