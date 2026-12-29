/**
 * @file    main.ts
 * @module  VoiceGateway
 * @fix     DEF-PLT-001
 *
 * In plain words: starts the voice gateway. It checks its settings first and stops if one is missing or unsafe.
 */
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { StandardErrorFilter, serveApplication } from '@libs/core';
import { MaskedLogger, frameworkLogger } from '@libs/observability';
import { SecurityHeadersInterceptor } from '@libs/security';
import { startSettings } from '../../../config/start.js';
import { VoiceGatewayModule } from './module.js';

const start = startSettings();
const app = await NestFactory.create(VoiceGatewayModule, { logger: frameworkLogger() });
await serveApplication(app as never, {
  ...start.host,
  pieces: { securityHeadersInterceptor: new SecurityHeadersInterceptor(), standardErrorFilter: new StandardErrorFilter(new MaskedLogger()) },
  resources: start.open(),
});
