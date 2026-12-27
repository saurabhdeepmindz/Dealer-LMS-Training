/**
 * @file    log-store.tf.spec.ts
 * @module  Tests
 * @subtask ST-PLT01-013-IN-01
 * @story   US-PLT01-013
 * @tc      TC-PLT01-013-S02
 *
 * In plain words: reads infra/terraform/log-store.tf and checks the settings the criterion names:
 * one log store, services can only write to it, kept for the stated days, encrypted.
 * terraform validate / plan is NOT run here (no Terraform binary on the machine).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const TF_DIR = join(import.meta.dirname, '..', '..', '..', 'infra', 'terraform');
const tf = readFileSync(join(TF_DIR, 'log-store.tf'), 'utf8');
const code = tf.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');

describe('log-store.tf (LogStoreConfig)', () => {
  it('declares exactly one log group: all logs go to one store', () => {
    expect(code.match(/resource\s+"aws_cloudwatch_log_group"/g)).toHaveLength(1);
  });

  it('keeps logs for the stated days (default 90, never below 90) read from one variable', () => {
    expect(code).toMatch(/retention_in_days\s*=\s*var\.log_retention_days/);
    expect(code).toMatch(/variable\s+"log_retention_days"[\s\S]*?default\s*=\s*90/);
    expect(code).toMatch(/condition\s*=\s*var\.log_retention_days\s*>=\s*90/);
  });

  it('encrypts the store with a key from the key service', () => {
    expect(code).toMatch(/kms_key_id\s*=\s*var\.log_kms_key_arn/);
  });

  it('gives writing services only the right to add log lines, on this one group', () => {
    const allow = code.split(/statement\s*\{/).find((b) => /effect\s*=\s*"Allow"/.test(b)) ?? '';
    expect(allow).toContain('"logs:CreateLogStream"');
    expect(allow).toContain('"logs:PutLogEvents"');
    expect(allow).not.toMatch(/logs:(Delete|Put(Retention|Resource)|Associate|Disassociate|\*)/);
    expect(allow).toMatch(/aws_cloudwatch_log_group\.platform\.arn/);
  });

  it('refuses writing services any right to delete, shorten, re-key or open the store', () => {
    for (const action of [
      'logs:DeleteLogGroup',
      'logs:DeleteLogStream',
      'logs:DeleteRetentionPolicy',
      'logs:PutRetentionPolicy',
      'logs:AssociateKmsKey',
      'logs:DisassociateKmsKey',
      'logs:PutResourcePolicy',
    ]) {
      expect(code).toContain(`"${action}"`);
    }
    expect(code).toMatch(/effect\s*=\s*"Deny"/);
  });

  it('uses no wildcard action and no wildcard resource', () => {
    expect(code).not.toMatch(/"\*"/);
    expect(code).not.toMatch(/"logs:\*"/);
  });

  it('carries the header tags and the build status', () => {
    expect(tf).toMatch(/@subtask ST-PLT01-013-IN-01/);
    expect(tf).toMatch(/@owasp A09 AC-SEC-PLT-58/);
    expect(tf).toMatch(/@status\s+built/);
  });
});
