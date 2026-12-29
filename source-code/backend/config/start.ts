/**
 * @file    start.ts
 * @module  Config
 * @fix     DEF-PLT-001
 *
 * In plain words: the settings every application needs to start, checked once. Opening the database and the cache is left
 * to the caller, who calls `open` when it is ready to.
 */
import { resolve } from 'node:path';
import { StartupCheck, openResources } from '@libs/core';
import type { AppResources } from '@libs/core';
import { DatabaseSettings } from './database.js';
import { EnvSchema } from './env.js';
import { SecurityConfig } from './security.js';
import type { SettingsSource } from './security.js';

export function startSettings(source: SettingsSource = process.env) {
  const env = new StartupCheck({ envSchema: new EnvSchema(), securityConfig: (s) => new SecurityConfig(s) }).run(source).env;
  const security = new SecurityConfig(source);
  const database = DatabaseSettings.read(source, 'app');
  return {
    env: source,
    appEnv: env.appEnv as 'local' | 'test' | 'staging' | 'production',
    security,
    database,
    host: { appEnv: env.appEnv, publicBaseUrl: env.publicBaseUrl, port: source.PORT, maxBodyBytes: security.limits().maxBodyBytes, extraOrigins: source.ALLOWED_ORIGINS },
    /** The documentation page of one API; the application runs from the backend folder. */
    apiDocs: (api: 'customer' | 'admin') => ({ enabled: env.docsEnabled, contractFile: resolve('..', '..', 'docs', 'openapi', `${api}.v1.json`) }),
    open: (): AppResources => openResources(database, env.databaseUrl, env.cacheUrl),
  };
}
