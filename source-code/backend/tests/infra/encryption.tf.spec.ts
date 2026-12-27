/**
 * @file    encryption.tf.spec.ts
 * @module  Tests
 * @subtask ST-PLT01-014-IN-02
 * @story   US-PLT01-014
 * @tc      TC-PLT01-014-S02
 *
 * In plain words: reads infra/terraform/encryption.tf and checks that stored files and backups are encrypted with
 * a key held in the key service (rotation on), that the file bucket is closed to the public, and that no key,
 * ARN or account number is written in the file. terraform validate / plan is NOT run here (no Terraform binary).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const raw = readFileSync(join(import.meta.dirname, '..', '..', '..', 'infra', 'terraform', 'encryption.tf'), 'utf8');
const code = raw.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');
const block = (type: string, name: string): string =>
  code.match(new RegExp(`resource\\s+"${type}"\\s+"${name}"\\s*\\{[\\s\\S]*?\\n\\}`))?.[0] ?? '';

describe('encryption.tf (EncryptionBaseline)', () => {
  /**
   * @tc TC-PLT01-014-S02
   * @ac AC-US-PLT01-014-02
   * @owasp A02 AC-SEC-PLT-07
   * Given stored business data, files and backups, when the storage settings are read, then encryption at rest is on
   * and keys are held in a key service.
   */
  it('TC-PLT01-014-S02 holds one key in the key service with automatic rotation on', () => {
    const key = block('aws_kms_key', 'data');
    expect(key).toMatch(/enable_key_rotation\s*=\s*true/);
    expect(key).toMatch(/deletion_window_in_days\s*=\s*var\.kms_deletion_window_days/);
    expect(code).toMatch(/resource\s+"aws_kms_alias"\s+"data"/);
  });

  it('TC-PLT01-014-S02 encrypts the file store with that key (not the provider default) and keeps it closed to the public', () => {
    const enc = block('aws_s3_bucket_server_side_encryption_configuration', 'files');
    expect(enc).toMatch(/sse_algorithm\s*=\s*"aws:kms"/);
    expect(enc).toMatch(/kms_master_key_id\s*=\s*aws_kms_key\.data\.arn/);
    expect(enc).toMatch(/bucket_key_enabled\s*=\s*true/);
    expect(code).not.toMatch(/sse_algorithm\s*=\s*"AES256"/);
    const pub = block('aws_s3_bucket_public_access_block', 'files');
    for (const flag of ['block_public_acls', 'block_public_policy', 'ignore_public_acls', 'restrict_public_buckets']) {
      expect(pub).toMatch(new RegExp(`${flag}\\s*=\\s*true`));
    }
  });

  it('TC-PLT01-014-S02 keeps old versions of files and encrypts them too (the bucket is versioned)', () => {
    expect(block('aws_s3_bucket_versioning', 'files')).toMatch(/status\s*=\s*"Enabled"/);
  });

  it('TC-PLT01-014-S02 encrypts the backups with the same key', () => {
    expect(block('aws_backup_vault', 'platform')).toMatch(/kms_key_arn\s*=\s*aws_kms_key\.data\.arn/);
  });

  it('TC-PLT01-014-S02 hands the key to the database definition through an output (storage_encrypted + kms_key_id)', () => {
    expect(code).toMatch(/output\s+"data_key_arn"\s*\{[^}]*aws_kms_key\.data\.arn/);
  });

  it('keeps the rotation window as a setting with a floor and writes no key, ARN or account number', () => {
    expect(code).toMatch(/variable\s+"kms_deletion_window_days"[\s\S]*?default\s*=\s*30/);
    expect(code).toMatch(/var\.kms_deletion_window_days\s*>=\s*7/);
    expect(code).not.toMatch(/arn:aws:/);
    expect(code).not.toMatch(/\b\d{12}\b/);
    expect(code).not.toMatch(/(secret|private_key|access_key)\s*=/i);
    expect(code).toContain('${var.environment}');
    expect(code).not.toMatch(/variable\s+"environment"/);
  });

  it('keeps the header tags of the pseudo-code and the built status', () => {
    expect(raw).toMatch(/# @subtask ST-PLT01-014-IN-02/);
    expect(raw).toMatch(/# @status\s+built/);
    expect(raw).toMatch(/# @owasp A02 AC-SEC-PLT-07/);
  });
});
