/**
 * @file    main.ts
 * @module  AdminApi
 * @fix     DEF-PLT-001
 *
 * In plain words: starts the admin API. It checks its settings first and stops if one is missing or unsafe.
 */
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { StandardErrorFilter, serveApplication } from '@libs/core';
import { MaskedLogger, frameworkLogger } from '@libs/observability';
import { SecurityHeadersInterceptor } from '@libs/security';
import { startSettings } from '../../../config/start.js';
import { AdminApiModule } from './module.js';

const start = startSettings();
const app = await NestFactory.create(AdminApiModule, { logger: frameworkLogger() });
await serveApplication(app as never, {
  ...start.host,
  pieces: { securityHeadersInterceptor: new SecurityHeadersInterceptor(), standardErrorFilter: new StandardErrorFilter(new MaskedLogger()) },
  resources: start.open(),
  apiDocs: start.apiDocs('admin'),
});
