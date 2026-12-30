/**
 * @file    main.ts
 * @module  CustomerApi
 * @fix     DEF-PLT-001
 *
 * In plain words: starts the customer API. It checks its settings first and stops if one is missing or unsafe. Parts that
 * other epics build exist only for a local run, so any other environment stops here until they are built.
 */
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { frameworkLogger } from '@libs/observability';
import { serveApplication } from '@libs/core';
import { LocalConfig } from '../../../config/local.js';
import { startSettings } from '../../../config/start.js';
import { composeCustomerApi } from './wiring/compose.js';
import { CustomerApiRoot } from './wiring/root.js';
import { seedLocal } from './wiring/seed.js';

const start = startSettings();
const local = start.appEnv === 'local' ? new LocalConfig(start.env).values() : undefined;
const resources = start.open();
const api = composeCustomerApi(
  { appEnv: start.appEnv, env: start.env, security: start.security, publicBaseUrl: start.host.publicBaseUrl, ...(local && { local }) },
  resources,
);
if (local) await seedLocal(api.seed, local, start.appEnv);
const app = await NestFactory.create(CustomerApiRoot.with([...api.libraryParts, ...api.controllerParts]), { logger: frameworkLogger(), abortOnError: false });
app.useGlobalInterceptors(api.consentNoticeTenant);
await serveApplication(app as never, { ...start.host, pieces: api.pieces, resources, apiDocs: start.apiDocs('customer') });
