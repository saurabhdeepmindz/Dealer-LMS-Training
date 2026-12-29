/**
 * @file    local.ts
 * @module  Config
 * @fix     DEF-PLT-001
 *
 * In plain words: the settings of a local run: the one synthetic tenant and dealer, its dealer token, the file of the text
 * messages and the seed of the local keys. Read only when APP_ENV is local; no value has a default.
 */
import { ConfigInvalidException } from '@libs/core';
import type { SettingsSource } from './security.js';

export interface LocalSettings {
  readonly tenantId: string;
  readonly dealerId: string;
  readonly dealerToken: string;
  readonly smsFile: string;
  readonly keySeed: string;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const TOKEN = /^[A-Za-z0-9._~-]{8,512}$/;

/** The synthetic look of the one local tenant. */
export const LOCAL_LOOK = { programmeName: 'Safe Rider', logo: 'logo.png', assistantName: 'Asha', assistantLabel: 'Your guide', languages: ['en', 'hi'], ownerName: 'Local Motors' };

export class LocalConfig {
  constructor(private readonly env: SettingsSource = process.env) {}

  values(): LocalSettings {
    if (this.env.APP_ENV !== 'local') throw new ConfigInvalidException('APP_ENV', 'invalid');
    return {
      tenantId: this.read('LOCAL_TENANT_ID', UUID),
      dealerId: this.read('LOCAL_DEALER_ID', UUID),
      dealerToken: this.read('LOCAL_DEALER_TOKEN', TOKEN),
      smsFile: this.read('LOCAL_SMS_FILE', /\S/),
      keySeed: this.read('LOCAL_KEY_SEED', /^.{32,}$/),
    };
  }

  private read(name: string, form: RegExp): string {
    const value = this.env[name];
    if (value === undefined || value === '') throw new ConfigInvalidException(name, 'missing');
    if (!form.test(value)) throw new ConfigInvalidException(name, 'invalid');
    return value;
  }
}
