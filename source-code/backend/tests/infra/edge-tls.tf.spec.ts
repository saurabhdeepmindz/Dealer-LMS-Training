/**
 * @file    edge-tls.tf.spec.ts
 * @module  Tests
 * @subtask ST-PLT01-014-IN-01
 * @story   US-PLT01-014
 * @tc      TC-PLT01-014-S01
 *
 * In plain words: reads infra/terraform/edge-tls.tf and checks that the edge sends every plain HTTP request to
 * HTTPS (permanent redirect), that the secure listener allows TLS 1.2 or higher only, and that no certificate
 * or address is written in the file. terraform validate / plan is NOT run here (no Terraform binary).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const raw = readFileSync(join(import.meta.dirname, '..', '..', '..', 'infra', 'terraform', 'edge-tls.tf'), 'utf8');
const code = raw.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');

describe('edge-tls.tf (TlsBaseline)', () => {
  it('redirects every plain HTTP request on port 80 to HTTPS with a permanent redirect, and forwards nothing', () => {
    const http = code.match(/resource\s+"aws_lb_listener"\s+"http_redirect"\s*\{[\s\S]*?\n\}/)?.[0] ?? '';
    expect(http).toMatch(/port\s*=\s*80/);
    expect(http).toMatch(/protocol\s*=\s*"HTTP"/);
    expect(http).toMatch(/type\s*=\s*"redirect"/);
    expect(http).toMatch(/protocol\s*=\s*"HTTPS"/);
    expect(http).toMatch(/port\s*=\s*"443"/);
    expect(http).toMatch(/status_code\s*=\s*"HTTP_301"/);
    expect(http).not.toMatch(/type\s*=\s*"forward"/);
  });

  it('serves HTTPS on port 443 with a policy that has TLS 1.2 as the lowest version', () => {
    const https = code.match(/resource\s+"aws_lb_listener"\s+"https"\s*\{[\s\S]*?\n\}/)?.[0] ?? '';
    expect(https).toMatch(/port\s*=\s*443/);
    expect(https).toMatch(/protocol\s*=\s*"HTTPS"/);
    expect(https).toMatch(/ssl_policy\s*=\s*var\.edge_tls_policy/);
    expect(https).toMatch(/certificate_arn\s*=\s*var\.edge_certificate_arn/);
    expect(https).toMatch(/load_balancer_arn\s*=\s*var\.edge_load_balancer_arn/);
  });

  it('only accepts a policy of the TLS 1.2 or higher family, and the default is one of them', () => {
    expect(code).toMatch(/variable\s+"edge_tls_policy"[\s\S]*?default\s*=\s*"ELBSecurityPolicy-TLS13-1-2-2021-06"/);
    expect(code).toMatch(/contains\(\[[^\]]*"ELBSecurityPolicy-TLS13-1-2-2021-06"[^\]]*\],\s*var\.edge_tls_policy\)/);
    expect(code).not.toMatch(/TLS-1-0|TLS-1-1|ELBSecurityPolicy-2016|SSLv3/);
  });

  it('takes the certificate, the target group and the load balancer from settings, never writes one', () => {
    for (const v of ['edge_certificate_arn', 'edge_target_group_arn']) {
      expect(code).toMatch(new RegExp(`variable\\s+"${v}"\\s*\\{[^}]*type\\s*=\\s*string[^}]*\\}`));
    }
    expect(code).not.toMatch(/arn:aws:/);
    expect(code).not.toMatch(/\b\d{12}\b/);
  });

  it('reuses the load balancer variable of waf-rules.tf and does not declare it a second time', () => {
    expect(code).not.toMatch(/variable\s+"edge_load_balancer_arn"/);
    const waf = readFileSync(join(import.meta.dirname, '..', '..', '..', 'infra', 'terraform', 'waf-rules.tf'), 'utf8');
    expect(waf).toMatch(/variable\s+"edge_load_balancer_arn"/);
  });

  it('keeps the header tags of the pseudo-code and the built status', () => {
    expect(raw).toMatch(/@subtask ST-PLT01-014-IN-01/);
    expect(raw).toMatch(/@status\s+built/);
    expect(raw).toMatch(/@lld-synced\s+v0\.1/);
  });
});
