/**
 * @file    main.ts
 * @module  FileServices
 * @fix     DEF-PLT-001
 *
 * In plain words: starts the file services. It checks its settings first and stops if one is missing or unsafe.
 */
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { StandardErrorFilter, serveApplication } from '@libs/core';
import { MaskedLogger, frameworkLogger } from '@libs/observability';
import { SecurityHeadersInterceptor } from '@libs/security';
import { startSettings } from '../../../config/start.js';
import { FileServicesModule } from './module.js';

const start = startSettings();
const app = await NestFactory.create(FileServicesModule, { logger: frameworkLogger() });
await serveApplication(app as never, {
  ...start.host,
  pieces: { securityHeadersInterceptor: new SecurityHeadersInterceptor(), standardErrorFilter: new StandardErrorFilter(new MaskedLogger()) },
  resources: start.open(),
});
