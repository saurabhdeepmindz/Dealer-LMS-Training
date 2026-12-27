/**
 * @file    gitleaks.toml.spec.ts
 * @module  Tests
 * @subtask ST-PLT01-015-IN-02
 * @story   US-PLT01-015
 * @tc      TC-PLT01-015-S01
 *
 * In plain words: reads .gitleaks.toml and checks that it extends the default secret rules, adds the project rules,
 * allows only placeholders and build folders; and runs each project rule (as a JavaScript expression) on planted
 * secrets and on clean text. The gitleaks program itself is NOT run here (no binary).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const raw = readFileSync(join(import.meta.dirname, '..', '..', '..', '.gitleaks.toml'), 'utf8');
const toml = raw.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');

/** Splits the file into its [[rules]] tables and returns id, regex and entropy of each. */
const rules = toml.split(/^\[\[rules\]\]/m).slice(1).map((block) => ({
  id: block.match(/^id\s*=\s*"([^"]+)"/m)?.[1] ?? '',
  regex: block.match(/^regex\s*=\s*'''([\s\S]*?)'''/m)?.[1] ?? '',
  entropy: Number(block.match(/^entropy\s*=\s*([\d.]+)/m)?.[1] ?? 0),
}));
const rule = (id: string): RegExp => new RegExp(rules.find((r) => r.id === id)?.regex.replace(/^\(\?i\)/, '') ?? '(?!)', /^\(\?i\)/.test(rules.find((r) => r.id === id)?.regex ?? '') ? 'i' : '');
/** Fake secrets are put together at run time, so this file holds no secret-looking text itself. */
const join2 = (...p: string[]): string => p.join('');

describe('.gitleaks.toml (SecretScanRules)', () => {
  /**
   * @tc TC-PLT01-015-S01
   * @ac AC-US-PLT01-015-01
   * @owasp A02 AC-SEC-PLT-09
   * Given the repository, the build images, the test fixtures and the logs, when they are scanned, then no secret,
   * key, token or password is found.
   */
  it('TC-PLT01-015-S01 extends the default rules of the scanner and adds three rules of the project', () => {
    expect(toml).toMatch(/\[extend\]\s*\n\s*useDefault\s*=\s*true/);
    expect(rules.map((r) => r.id)).toEqual(['dealer-lms-address-with-password', 'dealer-lms-secret-assignment', 'dealer-lms-private-key-block']);
    for (const r of rules) expect(r.regex, r.id).not.toBe('');
  });

  it('TC-PLT01-015-S01 rule address-with-password finds a database or cache address with a login and passes a placeholder host', () => {
    const re = rule('dealer-lms-address-with-password');
    expect(re.test(join2('postgresql://svc:Zr7-vQ2m', '@db.prod.acme-corp.com:5432/lms'))).toBe(true);
    expect(re.test(join2('redis://default:abcd1234', '@cache.acme-corp.com'))).toBe(true);
    expect(re.test('postgresql://app@localhost:5432/lms')).toBe(false);
    expect(re.test('https://lms.example.test/path')).toBe(false);
  });

  it('TC-PLT01-015-S01 rule secret-assignment finds a long value for a secret-named setting and passes a number or a name', () => {
    const re = rule('dealer-lms-secret-assignment');
    expect(re.test(join2('API_SECRET', '=', 'k3Jd9sLq0pZxW7vB2nM4')) ).toBe(true);
    expect(re.test(join2('db_password: "', 'Tr0ub4dor-and-3x-longer', '"'))).toBe(true);
    expect(re.test('SEC_ACCESS_TOKEN_SECONDS=900')).toBe(false);
    expect(re.test('const TOKEN_HEADER = authorization')).toBe(false);
    expect(re.test('PASSWORD=')).toBe(false);
  });

  it('TC-PLT01-015-S01 rule private-key-block finds the start of a private key', () => {
    const re = rule('dealer-lms-private-key-block');
    expect(re.test(join2('-----BEGIN ', 'RSA PRIVATE KEY-----'))).toBe(true);
    expect(re.test(join2('-----BEGIN ', 'PRIVATE KEY-----'))).toBe(true);
    expect(re.test('-----BEGIN CERTIFICATE-----')).toBe(false);
  });

  it('TC-PLT01-015-S01 allows only placeholder hosts and build folders, never a whole source folder or a secret file', () => {
    const allow = toml.match(/^\[allowlist\]([\s\S]*?)(?=^\[|$(?![\s\S]))/m)?.[1] ?? '';
    expect(allow).toMatch(/paths\s*=\s*\[[^\]]*node_modules[^\]]*\]/);
    expect(allow).toMatch(/regexes\s*=\s*\[/);
    expect(allow).toContain('example\\.(test|com)');
    expect(allow).not.toMatch(/(src|libs|apps|config|tests|scripts)\//);
    expect(allow).not.toMatch(/\.env|\.pem|\.key/);
  });

  it('TC-PLT01-015-S01 keeps the header tags of the pseudo-code and the built status', () => {
    expect(raw).toMatch(/# @subtask ST-PLT01-015-IN-02/);
    expect(raw).toMatch(/# @status\s+built/);
    expect(raw).toMatch(/# @ac\s+AC-US-PLT01-015-01/);
  });
});
