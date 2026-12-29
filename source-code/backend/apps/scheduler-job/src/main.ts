/**
 * @file    main.ts
 * @module  SchedulerJob
 * @fix     DEF-PLT-001
 *
 * In plain words: starts the scheduled jobs. It answers the health routes and runs each job once at start-up and then at
 * its interval, never two passes of one job at a time. Parts other epics build exist only for a local run.
 */
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { createDatabase } from '@libs/database';
import { frameworkLogger } from '@libs/observability';
import { StandardErrorFilter, serveApplication } from '@libs/core';
import { SecurityHeadersInterceptor } from '@libs/security';
import { DatabaseSettings } from '../../../config/database.js';
import { LocalConfig } from '../../../config/local.js';
import { startSettings } from '../../../config/start.js';
import { SchedulerJobModule } from './module.js';
import { composeScheduler } from './wiring/compose.js';

const start = startSettings();
const local = start.appEnv === 'local' ? new LocalConfig(start.env).values() : undefined;
const resources = start.open();
const jobsSettings = DatabaseSettings.read(start.env, 'jobs');
const jobsDatabase = createDatabase(jobsSettings.connection, jobsSettings.pool);
const scheduler = composeScheduler({ appEnv: start.appEnv, env: start.env, security: start.security, ...(local && { local }) }, resources, jobsDatabase);

const app = await NestFactory.create(SchedulerJobModule, { logger: frameworkLogger() });
await serveApplication(app as never, {
  ...start.host,
  pieces: { securityHeadersInterceptor: new SecurityHeadersInterceptor(), standardErrorFilter: new StandardErrorFilter(scheduler.logger) },
  resources,
});

for (const job of scheduler.jobs) {
  const pass = async (): Promise<void> => {
    try {
      await job.run();
    } catch (error) {
      scheduler.onError(error);
    }
    setTimeout(() => void pass(), job.seconds * 1000);
  };
  void pass();
}
