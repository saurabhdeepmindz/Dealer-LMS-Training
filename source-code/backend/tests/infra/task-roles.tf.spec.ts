/**
 * @file    task-roles.tf.spec.ts
 * @module  Tests
 * @subtask ST-PLT01-014-IN-03
 * @story   US-PLT01-014
 * @tc      TC-PLT01-014-S05
 *
 * In plain words: reads infra/terraform/task-roles.tf and checks that the role of a running service holds only the
 * named rights on the named resources: no administrator policy, no wildcard action, no wildcard resource.
 * terraform validate / plan is NOT run here (no Terraform binary).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const raw = readFileSync(join(import.meta.dirname, '..', '..', '..', 'infra', 'terraform', 'task-roles.tf'), 'utf8');
const code = raw.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');

describe('task-roles.tf (LeastPrivilegeRoles)', () => {
  /**
   * @tc TC-PLT01-014-S05
   * @ac AC-US-PLT01-014-05
   * @owasp A05 AC-SEC-PLT-32
   * Given a running service, when its settings are read, then it holds only the cloud permissions it needs (no wildcard permissions).
   */
  it('TC-PLT01-014-S05 gives the service one role that only the container service can take', () => {
    expect(code).toMatch(/resource\s+"aws_iam_role"\s+"service"/);
    expect(code).toMatch(/identifiers\s*=\s*\["ecs-tasks\.amazonaws\.com"\]/);
    expect(code).toMatch(/actions\s*=\s*\["sts:AssumeRole"\]/);
  });

  it('TC-PLT01-014-S05 names every action: no "*" and no "service:*" anywhere', () => {
    expect(code).not.toMatch(/"\*"/);
    expect(code).not.toMatch(/"[a-z0-9-]+:\*"/);
    expect(code).not.toMatch(/actions\s*=\s*\[\s*\]/);
  });

  it('TC-PLT01-014-S05 ties every right to a named resource of this project (no wildcard resource)', () => {
    expect(code).not.toMatch(/resources\s*=\s*\[\s*"\*"\s*\]/);
    expect(code).toMatch(/resources\s*=\s*\["\$\{aws_s3_bucket\.files\.arn\}\/\*"\]/);
    expect(code).toMatch(/resources\s*=\s*\[aws_kms_key\.data\.arn\]/);
  });

  it('TC-PLT01-014-S05 allows only reading and writing files and using the one key', () => {
    const actions = [...code.matchAll(/actions\s*=\s*\[([^\]]*)\]/g)].flatMap((m) => m[1].split(',').map((a) => a.trim().replace(/"/g, ''))).sort();
    expect(actions).toEqual(['kms:Decrypt', 'kms:GenerateDataKey', 's3:GetObject', 's3:PutObject', 'sts:AssumeRole']);
  });

  it('TC-PLT01-014-S05 attaches the write-only log policy of the log store and no administrator policy', () => {
    expect(code).toMatch(/policy_arn\s*=\s*aws_iam_policy\.log_writer\.arn/);
    expect(code).not.toMatch(/AdministratorAccess|PowerUserAccess|FullAccess/);
  });

  it('writes no account number or ARN', () => {
    expect(code).not.toMatch(/arn:aws:/);
    expect(code).not.toMatch(/\b\d{12}\b/);
  });

  it('keeps the header tags of the pseudo-code and the built status', () => {
    expect(raw).toMatch(/# @subtask ST-PLT01-014-IN-03/);
    expect(raw).toMatch(/# @status\s+built/);
    expect(raw).toMatch(/# @owasp A05 AC-SEC-PLT-32/);
  });
});
