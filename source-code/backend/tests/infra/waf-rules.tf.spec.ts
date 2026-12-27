/**
 * @file    waf-rules.tf.spec.ts
 * @module  Tests
 * @subtask ST-PLT01-007-IN-01
 * @story   US-PLT01-007
 * @tc      TC-PLT01-007-S01
 *
 * In plain words: reads infra/terraform/waf-rules.tf and checks that the edge blocks a caller that
 * sends too many requests, that the limit is a setting, and that the rule is attached to the
 * load balancer. terraform validate / plan is NOT run here (no Terraform binary).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const raw = readFileSync(join(import.meta.dirname, '..', '..', '..', 'infra', 'terraform', 'waf-rules.tf'), 'utf8');
const code = raw.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');

describe('waf-rules.tf (WafRules)', () => {
  it('defines one regional web ACL that allows by default, so only the named rules block', () => {
    expect(code).toMatch(/resource\s+"aws_wafv2_web_acl"\s+"edge"/);
    expect(code).toMatch(/scope\s*=\s*"REGIONAL"/);
    expect(code).toMatch(/default_action\s*\{\s*allow\s*\{\s*\}\s*\}/);
  });

  it('blocks a caller address that passes the request limit in the window', () => {
    expect(code).toMatch(/rate_based_statement\s*\{[^}]*limit\s*=\s*var\.waf_rate_limit[^}]*aggregate_key_type\s*=\s*"IP"/s);
    expect(code).toMatch(/action\s*\{\s*block\s*\{\s*\}\s*\}/);
  });

  it('keeps the limit and the window as settings with a floor, not as numbers in the rule', () => {
    expect(code).toMatch(/variable\s+"waf_rate_limit"[\s\S]*?default\s*=\s*2000/);
    expect(code).toMatch(/var\.waf_rate_limit\s*>=\s*100/);
    expect(code).toMatch(/evaluation_window_sec\s*=\s*var\.waf_rate_window_seconds/);
    expect(code).toMatch(/variable\s+"waf_rate_window_seconds"[\s\S]*?default\s*=\s*300/);
    expect(code).toMatch(/contains\(\[60,\s*120,\s*300,\s*600\],\s*var\.waf_rate_window_seconds\)/);
  });

  it('attaches the web ACL to the load balancer given as a variable (no ARN written in the file)', () => {
    expect(code).toMatch(/resource\s+"aws_wafv2_web_acl_association"\s+"edge"/);
    expect(code).toMatch(/resource_arn\s*=\s*var\.edge_load_balancer_arn/);
    expect(code).toMatch(/web_acl_arn\s*=\s*aws_wafv2_web_acl\.edge\.arn/);
    expect(code).not.toMatch(/arn:aws:/);
  });

  it('counts blocked requests in CloudWatch so the alarms of Story 013 can see them', () => {
    const hits = code.match(/cloudwatch_metrics_enabled\s*=\s*true/g) ?? [];
    expect(hits.length).toBeGreaterThanOrEqual(2);
    expect(code).toMatch(/sampled_requests_enabled\s*=\s*true/);
  });

  it('holds no address, key or secret, and shares the environment variable of log-store.tf', () => {
    expect(code).not.toMatch(/\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/);
    expect(code).not.toMatch(/AKIA[0-9A-Z]{12,}/);
    expect(code).toContain('${var.environment}');
    expect(code).not.toMatch(/variable\s+"environment"/);
  });

  it('keeps the header tags of the pseudo-code and the built status', () => {
    expect(raw).toMatch(/# @status\s+built/);
    expect(raw).toMatch(/# @subtask ST-PLT01-007-IN-01/);
    expect(raw).toMatch(/# @ac\s+AC-US-PLT01-007-01/);
  });
});
