/**
 * @file    main.ts
 * @module  BackgroundWorker
 * @fix     DEF-PLT-001
 *
 * In plain words: starts the background worker. It answers the health routes and, one pass after another, works through
 * the outbox. Parts other epics build exist only for a local run, so any other environment stops here.
 */
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { frameworkLogger } from '@libs/observability';
import { StandardErrorFilter, serveApplication } from '@libs/core';
import { createDatabase } from '@libs/database';
import { SecurityHeadersInterceptor } from '@libs/security';
import { DatabaseSettings } from '../../../config/database.js';
import { LocalConfig } from '../../../config/local.js';
import { startSettings } from '../../../config/start.js';
import { BackgroundWorkerModule } from './module.js';
import { composeWorker } from './wiring/compose.js';

const start = startSettings();
const local = start.appEnv === 'local' ? new LocalConfig(start.env).values() : undefined;
const resources = start.open();
const jobsSettings = DatabaseSettings.read(start.env, 'jobs');
const jobsDatabase = createDatabase(jobsSettings.connection, jobsSettings.pool);
const worker = composeWorker({ appEnv: start.appEnv, env: start.env, publicBaseUrl: start.host.publicBaseUrl, ...(local && { local }) }, resources, jobsDatabase);

const app = await NestFactory.create(BackgroundWorkerModule, { logger: frameworkLogger() });
await serveApplication(app as never, {
  ...start.host,
  pieces: { securityHeadersInterceptor: new SecurityHeadersInterceptor(), standardErrorFilter: new StandardErrorFilter(worker.logger) },
  resources,
});

const pass = async (): Promise<void> => {
  try {
    await worker.processor.run();
  } catch (error) {
    worker.logger.error('outbox pass failed', { reason: error instanceof Error ? error.name : 'unknown' });
  }
  setTimeout(() => void pass(), worker.pollMs);
};
void pass();
