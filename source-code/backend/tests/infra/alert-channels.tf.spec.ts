/**
 * @file    alert-channels.tf.spec.ts
 * @module  Tests
 * @subtask ST-PLT01-013-IN-03
 * @story   US-PLT01-013
 * @tc      TC-PLT01-013-S01
 *
 * In plain words: reads infra/terraform/alert-channels.tf and checks the two channels (an
 * e-mail contact and a chat web hook) that carry the alert to the named owner.
 * terraform validate / plan is NOT run here (no Terraform binary).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const tf = readFileSync(join(import.meta.dirname, '..', '..', '..', 'infra', 'terraform', 'alert-channels.tf'), 'utf8');
const code = tf.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');

describe('alert-channels.tf (AlertChannels)', () => {
  it('has one alert topic that the alarm uses, encrypted with the key service', () => {
    expect(code).toMatch(/resource\s+"aws_sns_topic"\s+"security_alerts"/);
    expect(code).toMatch(/kms_master_key_id\s*=\s*var\.log_kms_key_arn/);
  });

  it('has exactly two channels: an e-mail contact and a chat web hook', () => {
    const subs = code.match(/resource\s+"aws_sns_topic_subscription"\s+"[a-z_]+"/g) ?? [];
    expect(subs).toHaveLength(2);
    expect(code).toMatch(/protocol\s*=\s*"email"/);
    expect(code).toMatch(/protocol\s*=\s*"https"/);
  });

  it('reads the owner contact and the web hook from variables, never a value in the file', () => {
    expect(code).toMatch(/endpoint\s*=\s*var\.alert_owner_email/);
    expect(code).toMatch(/endpoint\s*=\s*var\.alert_webhook_url/);
    expect(code).toMatch(/variable\s+"alert_owner_email"/);
    expect(code).toMatch(/variable\s+"alert_webhook_url"[\s\S]*?sensitive\s*=\s*true/);
    expect(code).not.toMatch(/@[a-z0-9-]+\.(com|in|org)/i);
    expect(code).not.toMatch(/https:\/\/hooks\./);
  });

  it('requires a non-empty owner contact (the named owner)', () => {
    expect(code).toMatch(/condition\s*=\s*length\(var\.alert_owner_email\)\s*>\s*0/);
  });

  it('carries the header tags and the build status', () => {
    expect(tf).toMatch(/@subtask ST-PLT01-013-IN-03/);
    expect(tf).toMatch(/@status\s+built/);
  });
});
