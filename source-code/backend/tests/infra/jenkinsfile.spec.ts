/**
 * @file    jenkinsfile.spec.ts
 * @module  Tests
 * @subtask ST-PLT01-015-IN-01
 * @story   US-PLT01-015
 * @tc      TC-PLT01-015-S01, TC-PLT01-015-S02, TC-PLT01-015-S07
 *
 * In plain words: reads the Jenkinsfile and checks the order and the strictness of the gates: secret scan before
 * install, install from the lock file, hash and signature checks, dependency audit, branch rules with a credential
 * from the credential store, the release image built by the pipeline only on main, and no step that hides a failure.
 * Jenkins is NOT run here (no server).
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = join(import.meta.dirname, '..', '..', '..');
const text = readFileSync(join(ROOT, 'Jenkinsfile'), 'utf8');
const code = text.split('\n').filter((l) => !l.trim().startsWith('//')).join('\n');
const at = (needle: string | RegExp): number => (typeof needle === 'string' ? code.indexOf(needle) : code.search(needle));
const stage = (name: string): string => {
  const start = code.indexOf(`stage('${name}')`);
  expect(start, `stage ${name}`).toBeGreaterThan(-1);
  const next = code.indexOf("stage('", start + 10);
  return code.slice(start, next < 0 ? undefined : next);
};

describe('Jenkinsfile (PipelineGates)', () => {
  /**
   * @tc TC-PLT01-015-S01
   * @ac AC-US-PLT01-015-01
   * @owasp A02 AC-SEC-PLT-09
   * Given the repository, images, fixtures and logs, when they are scanned, then no secret is found.
   */
  it('scans the repository for secrets before anything is installed, with the project rules', () => {
    expect(at('gitleaks')).toBeGreaterThan(-1);
    expect(at('gitleaks')).toBeLessThan(at('npm ci'));
    expect(stage('Secret scan')).toContain('--config .gitleaks.toml ');
    expect(existsSync(join(ROOT, '.gitleaks.toml'))).toBe(true);
  });

  it('scans test logs and the environment files after the tests, and the image folder is the one .dockerignore covers', () => {
    expect(stage('Tests and structure')).toContain('scan-test-logs.cjs');
    expect(stage('Tests and structure')).toContain('check-environment.cjs');
    expect(existsSync(join(ROOT, '.dockerignore'))).toBe(true);
  });

  /**
   * @tc TC-PLT01-015-S02
   * @ac AC-US-PLT01-015-02
   * @owasp A06 AC-SEC-PLT-34
   */
  it('installs from the lock file only (npm ci), never npm install, and checks hashes and signatures', () => {
    const install = stage('Install');
    expect(install).toContain('npm ci');
    expect(code).not.toMatch(/npm (install|i)\b/);
    const verify = stage('Verify packages');
    expect(verify).toContain('verify-lock-hashes.cjs');
    expect(verify).toContain('--npmrc .npmrc');
    expect(verify).toContain('npm audit signatures');
    expect(at("stage('Install')")).toBeLessThan(at("stage('Verify packages')"));
  });

  /** The screens are part of the release: their checks stop the build like the back-end ones (added after sprint S17.5). */
  it('installs, checks and tests the front end: packages, unit tests, structure, Storybook, production build and screen comparison', () => {
    expect(stage('Install')).toContain("dir('frontend')");
    expect(stage('Verify packages')).toMatch(/dir\('frontend'\)[\s\S]*verify-lock-hashes\.cjs[\s\S]*npm audit signatures/);
    expect(stage('Dependency audit')).toMatch(/dir\('frontend'\)[\s\S]*dependency-audit\.cjs/);
    const tests = stage('Tests and structure');
    const order = ['npm run test:unit', 'check-structure.mjs', 'npm run build', 'npm run test:ux', 'npm run build-storybook'].map((step) => tests.indexOf(step, tests.indexOf("dir('frontend')")));
    expect(order.every((i) => i > -1)).toBe(true);
    // Storybook last: its build output inside the front-end folder makes the unit tests run out of time.
    expect([...order].sort((x, y) => x - y)).toEqual(order);
    expect(code).toContain('UX_CHANNEL');
  });

  it('runs the dependency audit with the accepted findings file and stops the build on its exit code', () => {
    const audit = stage('Dependency audit');
    expect(audit).toContain('dependency-audit.cjs');
    expect(audit).toContain('--accepted scripts/security-gates/accepted-findings.json');
    expect(audit).not.toMatch(/--record/);
  });

  it('never hides a failure: no "|| true", no catchError, no ignored return status, no unstable result, no allowFailure', () => {
    expect(code).not.toMatch(/\|\|\s*(true|:|exit 0)/);
    expect(code).not.toMatch(/catchError|unstable\(|returnStatus\s*:\s*true|allowFailure|warnError|ignoreFailures/i);
    expect(code).not.toMatch(/set \+e/);
    expect(code).not.toMatch(/currentBuild\.result\s*=\s*['"](SUCCESS|UNSTABLE)/);
  });

  it('writes the component list (SBOM) for the exact release and keeps it with the build', () => {
    const sbom = stage('Component list');
    expect(sbom).toContain('sbom.cjs');
    expect(sbom).toMatch(/--release\s+"?\$\{?(RELEASE_VERSION|releaseVersion)/);
    expect(code).toMatch(/archiveArtifacts[^\n]*sbom-/);
  });

  /**
   * @tc TC-PLT01-015-S07
   * @ac AC-US-PLT01-015-07
   * @owasp A08 AC-SEC-PLT-48
   */
  it('checks the branch rules with a credential from the credential store, never one written in the file', () => {
    const rules = stage('Branch rules');
    expect(rules).toContain('withCredentials');
    expect(rules).toMatch(/credentialsId:\s*'[a-z0-9-]+'/);
    expect(rules).toContain('verify-branch-rules.cjs');
    expect(rules).toContain("sh '");
    expect(rules).not.toMatch(/sh "[^"]*\$\{?REPO_TOKEN/);
    expect(text).not.toMatch(/(token|password|secret|apikey)\s*[:=]\s*['"][A-Za-z0-9+/_-]{12,}['"]/i);
    expect(at("stage('Branch rules')")).toBeLessThan(at("stage('Release image')"));
  });

  it('builds the release image in the pipeline, only on main, after every gate, and pushes it only there', () => {
    const rel = stage('Release image');
    expect(rel).toMatch(/branch\s+'main'/);
    expect(rel).toContain('docker build');
    expect(rel).toContain('docker push');
    expect(rel).toContain('withCredentials');
    expect(code.match(/docker push/g)).toHaveLength(1);
    const names = [...code.matchAll(/stage\('([^']+)'\)/g)].map((m) => m[1]);
    expect(names[names.length - 1]).toBe('Release image');
    expect(names).toEqual(['Secret scan', 'Install', 'Verify packages', 'Dependency audit', 'Tests and structure', 'Component list', 'Branch rules', 'Release image']);
  });

  it('points only at script files that exist, and has a time limit and no automatic trigger from a fork', () => {
    for (const rel of [...code.matchAll(/(scripts\/security-gates\/[A-Za-z0-9.-]+\.(?:cjs|json))/g)].map((m) => m[1])) {
      expect(existsSync(join(ROOT, 'backend', rel)), rel).toBe(true);
    }
    expect(code).toMatch(/timeout\(time:\s*\d+,\s*unit:\s*'MINUTES'\)/);
    expect(code).toContain('disableConcurrentBuilds');
    expect(code).not.toMatch(/agent\s+any/);
  });
});
