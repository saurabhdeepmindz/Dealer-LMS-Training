/**
 * @file    local.spec.ts
 * @module  Config
 * @story   DEF-PLT-001
 */
import { describe, expect, it } from 'vitest';
import { LocalConfig } from './local.js';

const GOOD = { APP_ENV: 'local', LOCAL_TENANT_ID: '3f2b8c1e-9d4a-4c7b-8a21-5e6f7a8b9c0d', LOCAL_DEALER_ID: '4f2b8c1e-9d4a-4c7b-8a21-5e6f7a8b9c0d', LOCAL_DEALER_TOKEN: 'synthetic-token', LOCAL_SMS_FILE: 'sms.log', LOCAL_KEY_SEED: 'x'.repeat(32) };

describe('LocalConfig', () => {
  it('reads the local settings', () => {
    expect(new LocalConfig(GOOD).values().tenantId).toBe(GOOD.LOCAL_TENANT_ID);
  });
  it('is refused outside local', () => {
    for (const APP_ENV of ['test', 'staging', 'production', undefined]) expect(() => new LocalConfig({ ...GOOD, APP_ENV }).values()).toThrow(/APP_ENV/);
  });
  it('has no default: a missing or weak value names its setting', () => {
    for (const name of Object.keys(GOOD).slice(1)) expect(() => new LocalConfig({ ...GOOD, [name]: '' }).values()).toThrow(new RegExp(name));
    expect(() => new LocalConfig({ ...GOOD, LOCAL_KEY_SEED: 'short' }).values()).toThrow(/LOCAL_KEY_SEED/);
  });
});
