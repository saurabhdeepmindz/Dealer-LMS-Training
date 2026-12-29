/**
 * @file    main.ts
 * @module  AdminApi
 * @fix     DEF-PLT-001
 *
 * In plain words: starts the admin API. It checks its settings first and stops if one is missing or unsafe.
 */
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { SecureBootstrap, StandardErrorFilter } from '@libs/core';
import { MaskedLogger } from '@libs/observability';
import { mountHealth } from '../../../libs/observability/src/health.js';
import { EnvSchema } from '../../../config/env.js';
import { AdminApiModule } from './module.js';

const env = new EnvSchema().parse(process.env);
const app = await NestFactory.create(AdminApiModule);
new SecureBootstrap().apply(app as never, {
  appEnv: env.appEnv, publicBaseUrl: env.publicBaseUrl, maxBodyBytes: 1_048_576, docsEnabled: false, trustForwardedProto: true,
  pieces: { standardErrorFilter: new StandardErrorFilter(new MaskedLogger()) },
});
mountHealth(app.getHttpAdapter() as never, async () => true);
app.enableShutdownHooks();
await app.listen(Number(process.env.PORT), env.appEnv === 'local' ? '127.0.0.1' : '0.0.0.0');
