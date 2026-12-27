/**
 * @file    plt01-015-pipeline-gates.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-015
 * @subtask ST-PLT01-015-IN-10
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the security tests of the story "The build pipeline stops insecure code, vulnerable dependencies and
 * unreviewed releases". Each one runs the real gate scripts (as the pipeline does) on the real project files and on
 * files made on purpose to be wrong, and reads the Jenkinsfile for the order of the gates. Jenkins, gitleaks and
 * Docker are NOT run (no server or binary). Results go to docs/releases/R1/sprints/S02/test-results/security/.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const BACKEND = join(import.meta.dirname, '..', '..');
const SRC = join(BACKEND, '..');
const GATES = join(BACKEND, 'scripts', 'security-gates');
const S02_RESULTS = join(SRC, '..', 'docs', 'releases', 'R1', 'sprints', 'S02', 'test-results');
const jenkins = readFileSync(join(SRC, 'Jenkinsfile'), 'utf8').split('\n').filter((l) => !l.trim().startsWith('//')).join('\n');
const node = (script: string, ...args: string[]) => spawnSync(process.execPath, [join(GATES, script), ...args], { encoding: 'utf8' });
const lockOf = () => JSON.parse(readFileSync(join(BACKEND, 'package-lock.json'), 'utf8')) as { lockfileVersion: number; packages: Record<string, Record<string, unknown>> };

let dir: string;
const put = (name: string, value: unknown) => { const f = join(dir, name); mkdirSync(join(f, '..'), { recursive: true }); writeFileSync(f, typeof value === 'string' ? value : JSON.stringify(value)); return f; };
beforeAll(() => { dir = mkdtempSync(join(tmpdir(), 's015-')); });
afterAll(() => rmSync(dir, { recursive: true, force: true }));

const vuln = (name: string, severity: string, fixAvailable: boolean) => ({ name, severity, via: [{ url: `https://advisory.example.test/${name}` }], fixAvailable });
const audit = (...v: ReturnType<typeof vuln>[]) => ({ vulnerabilities: Object.fromEntries(v.map((x) => [x.name, x])) });
const goodSettings = () => ({
  mainBranch: { protected: true, requirePullRequest: true, requiredReviewers: 1, authorMayApproveOwn: false, allowForcePush: false, allowDelete: false },
  runners: { isolated: true, sharedWithOtherProjects: false },
  pipelineSecrets: { store: 'secret-service', storedInRepository: false },
  releaseImage: { builtBy: 'pipeline', pushedByPerson: false },
});

describe('US-PLT01-015 security tests', () => {
  /**
   * @tc TC-PLT01-015-S01
   * @ac AC-US-PLT01-015-01
   * @owasp A02 AC-SEC-PLT-09
   * Given the repository, the build images, the test fixtures and the logs, when they are scanned, then no secret, key, token or password is found.
   */
  it('TC-PLT01-015-S01 the project passes the environment scan, the test logs pass the log scan, and a planted password is found', () => {
    const env = node('check-environment.cjs', '--root', SRC);
    expect(env.status, env.stdout + env.stderr).toBe(0);
    const logs = join(S02_RESULTS, 'jest');
    if (existsSync(logs)) {
      const r = node('scan-test-logs.cjs', logs);
      expect(r.status, r.stdout + r.stderr).toBe(0);
    }
    const planted = join(dir, 'planted');
    put('planted/src/db.ts', `const u = '${['postgresql://svc:Hunter2-Real@', 'db.prod.acme-corp.com:5432/lms'].join('')}';\n`);
    const bad = node('check-environment.cjs', '--root', planted);
    expect(bad.status).toBe(1);
    expect(bad.stdout + bad.stderr).not.toContain('Hunter2');
    put('planted/run.log', `token=${['ghp_', 'A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q7r8'].join('')}\n`);
    expect(node('scan-test-logs.cjs', join(planted, 'run.log')).status).not.toBe(0);
  });

  it('TC-PLT01-015-S01 the secret scan rules exist, the image ignore list keeps secrets out, and the pipeline scans before it installs', () => {
    const toml = readFileSync(join(SRC, '.gitleaks.toml'), 'utf8');
    expect(toml.match(/^\[\[rules\]\]/gm)?.length).toBeGreaterThanOrEqual(3);
    expect(toml).toContain('useDefault = true');
    const ignore = readFileSync(join(SRC, '.dockerignore'), 'utf8').split('\n').map((l) => l.trim());
    for (const entry of ['.env', '**/*.pem', '.git']) expect(ignore, entry).toContain(entry);
    expect(jenkins.indexOf('gitleaks detect')).toBeGreaterThan(-1);
    expect(jenkins.indexOf('gitleaks detect')).toBeLessThan(jenkins.indexOf('npm ci'));
    expect(jenkins).toContain('--exit-code 1');
  });

  /**
   * @tc TC-PLT01-015-S02
   * @ac AC-US-PLT01-015-02
   * @owasp A06 AC-SEC-PLT-34
   * Given a build, when the dependency audit runs, then known critical and high findings that have a fix stop the build; findings without a fix are logged with a reason.
   */
  it('TC-PLT01-015-S02 a critical or high finding with a fix stops the build; one without a fix is logged with a reason', () => {
    const accepted = put('accepted.json', { version: 1, findings: [] });
    const run = (a: unknown, ...more: string[]) => node('dependency-audit.cjs', '--audit-file', put(`a${Math.random()}.json`, a), '--accepted', accepted, '--today', '2026-12-27', ...more);
    for (const severity of ['critical', 'high']) {
      const r = run(audit(vuln('pkg-a', severity, true)));
      expect(r.status).toBe(1);
      expect(r.stdout).toContain('pkg-a');
    }
    const noFix = run(audit(vuln('pkg-b', 'critical', false)));
    expect(noFix.status).toBe(0);
    expect(noFix.stdout).toContain('pkg-b');
    expect(noFix.stdout).toContain('No fix is available yet.');
    expect(run(audit(vuln('pkg-c', 'moderate', true))).status).toBe(0);
    expect(run('not an audit').status).toBe(2);
    const expired = put('expired.json', { version: 1, findings: [{ package: 'pkg-b', severity: 'critical', reason: 'waiting for the maintainer', reviewBy: '2026-12-01' }] });
    expect(node('dependency-audit.cjs', '--audit-file', put('a-exp.json', audit(vuln('pkg-b', 'critical', false))), '--accepted', expired, '--today', '2026-12-27').status).toBe(1);
  });

  it('TC-PLT01-015-S02 the pipeline runs the audit on every build and nothing in it hides the result', () => {
    expect(jenkins).toContain('dependency-audit.cjs --accepted scripts/security-gates/accepted-findings.json');
    expect(jenkins).not.toMatch(/\|\|\s*(true|:)|catchError|returnStatus\s*:\s*true|allowFailure/i);
    // The project's own accepted-findings file is valid (checked offline with a clean audit; the live run is in the task 26 log).
    const real = node('dependency-audit.cjs', '--audit-file', put('clean.json', audit()), '--accepted', join(GATES, 'accepted-findings.json'));
    expect(real.status, real.stdout + real.stderr).toBe(0);
  });

  /**
   * @tc TC-PLT01-015-S03
   * @ac AC-US-PLT01-015-03
   * @owasp A06 AC-SEC-PLT-35
   * Given the dependency files, when they are read, then versions are locked and updates are done on a schedule.
   */
  it('TC-PLT01-015-S03 the lock file is complete and in step with package.json, and new packages are saved exact', () => {
    const lock = lockOf();
    const pkg = JSON.parse(readFileSync(join(BACKEND, 'package.json'), 'utf8')) as { dependencies: Record<string, string>; devDependencies: Record<string, string> };
    expect(lock.lockfileVersion).toBeGreaterThanOrEqual(2);
    expect(lock.packages[''].dependencies).toEqual(pkg.dependencies);
    expect(lock.packages[''].devDependencies).toEqual(pkg.devDependencies);
    for (const name of [...Object.keys(pkg.dependencies), ...Object.keys(pkg.devDependencies)]) {
      expect(typeof lock.packages[`node_modules/${name}`]?.version, name).toBe('string');
    }
    const npmrc = readFileSync(join(BACKEND, '.npmrc'), 'utf8');
    expect(npmrc).toMatch(/^package-lock\s*=\s*true$/m);
    expect(npmrc).toMatch(/^save-exact\s*=\s*true$/m);
    expect(jenkins).toContain('npm ci');
    expect(jenkins).not.toMatch(/npm (install|i)\b/);
  });

  it('TC-PLT01-015-S03 the update schedule names how often, who, and the time limit for a fix', () => {
    const doc = readFileSync(join(GATES, 'update-schedule.md'), 'utf8');
    expect(doc).toContain('@status       built');
    expect(doc).toContain('## Schedule');
    for (const part of ['Every Monday', 'First working week of each month', 'Within 7 days', 'Every 30 days', 'npm ci', 'package-lock.json', 'Platform lead']) expect(doc, part).toContain(part);
    expect(doc).toMatch(/second person|one reviewer other than the author/i);
  });

  /**
   * @tc TC-PLT01-015-S04
   * @ac AC-US-PLT01-015-04
   * @owasp A06 AC-SEC-PLT-36
   * Given a release, when asked, then the list of all components, direct and indirect, with versions is available for that exact release.
   */
  it('TC-PLT01-015-S04 a component list is written for each release, with every package, direct and indirect, and its version', () => {
    const out = join(dir, 'sbom');
    const args = (rel: string) => ['--lock', join(BACKEND, 'package-lock.json'), '--package', join(BACKEND, 'package.json'), '--release', rel, '--out-dir', out];
    expect(node('sbom.cjs', ...args('1.0.0')).status).toBe(0);
    expect(node('sbom.cjs', ...args('1.1.0')).status).toBe(0);
    expect(readdirSync(out).sort()).toEqual(['sbom-backend-1.0.0.cdx.json', 'sbom-backend-1.1.0.cdx.json']);
    const bom = JSON.parse(readFileSync(join(out, 'sbom-backend-1.1.0.cdx.json'), 'utf8')) as { metadata: { component: { version: string } }; components: { name: string; version: string; properties: { value: string }[] }[] };
    expect(bom.metadata.component.version).toBe('1.1.0');
    const lock = lockOf();
    const want = Object.entries(lock.packages).filter(([k, p]) => k !== '' && !p.link).length;
    expect(bom.components).toHaveLength(want);
    expect(bom.components.every((c) => c.name && c.version)).toBe(true);
    const scopes = new Set(bom.components.map((c) => c.properties[0].value));
    expect(scopes).toEqual(new Set(['direct', 'indirect']));
    expect(jenkins).toMatch(/archiveArtifacts[^\n]*sbom-/);
  });

  /**
   * @tc TC-PLT01-015-S05
   * @ac AC-US-PLT01-015-05
   * @owasp A06 AC-SEC-PLT-37
   * Given a build, when dependencies are installed, then they come only from the approved registry, are installed from the lock file, and a package whose hash or signature does not match stops the build.
   */
  it('TC-PLT01-015-S05 the real lock file passes; a missing hash, a weak hash and another registry each stop the build', () => {
    const npmrc = join(BACKEND, '.npmrc');
    const ok = node('verify-lock-hashes.cjs', '--lock', join(BACKEND, 'package-lock.json'), '--npmrc', npmrc);
    expect(ok.status, ok.stdout).toBe(0);
    const names = Object.entries(lockOf().packages).filter(([k, p]) => k !== '' && p.integrity).map(([k]) => k);
    const tamper = (fn: (p: Record<string, unknown>) => void) => {
      const l = lockOf(); fn(l.packages[names[0]]); return node('verify-lock-hashes.cjs', '--lock', put(`l${Math.random()}.json`, l), '--npmrc', npmrc);
    };
    const noHash = tamper((p) => { delete p.integrity; });
    expect(noHash.status).toBe(1); expect(noHash.stdout).toContain('missing-integrity');
    expect(tamper((p) => { p.integrity = 'sha1-AAAAAAAAAAAAAAAAAAAAAAAAAAA='; }).stdout).toContain('weak-integrity');
    const other = tamper((p) => { p.resolved = 'https://registry.other.example.test/x/-/x-1.0.0.tgz'; });
    expect(other.status).toBe(1); expect(other.stdout).toContain('registry-not-approved');
  });

  it('TC-PLT01-015-S05 the pipeline installs from the lock file, then checks hashes and registry signatures, before anything else runs', () => {
    const order = ['npm ci', 'verify-lock-hashes.cjs', 'npm audit signatures', 'dependency-audit.cjs', 'npm test'].map((s) => jenkins.indexOf(s));
    expect(order.every((i) => i > -1)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    expect(readFileSync(join(BACKEND, '.npmrc'), 'utf8')).toMatch(/^registry\s*=\s*https:\/\//m);
  });

  /**
   * @tc TC-PLT01-015-S06
   * @ac AC-US-PLT01-015-06
   * @owasp A06 AC-SEC-PLT-38
   * Given the pipeline, when its settings are read, then the main line is protected, the person who writes a change is not the only one who can release it, build runners are isolated, and pipeline secrets are held in the secret service.
   */
  it('TC-PLT01-015-S06 good settings pass; an unprotected main line, shared runners or secrets outside the secret service stop the build', () => {
    expect(node('verify-branch-rules.cjs', '--settings', put('good.json', goodSettings())).status).toBe(0);
    const bad = (fn: (s: ReturnType<typeof goodSettings>) => void, rule: string) => {
      const s = goodSettings(); fn(s);
      const r = node('verify-branch-rules.cjs', '--settings', put(`b${Math.random()}.json`, s));
      expect(r.status).toBe(1); expect(r.stdout).toContain(rule);
    };
    bad((s) => { s.mainBranch.protected = false; }, 'main-not-protected');
    bad((s) => { s.mainBranch.authorMayApproveOwn = true; }, 'author-may-approve-own');
    bad((s) => { s.runners.isolated = false; }, 'runners-not-isolated');
    bad((s) => { s.pipelineSecrets.store = 'repository-variables'; }, 'secrets-not-in-secret-service');
    expect(node('verify-branch-rules.cjs', '--settings', put('empty.json', {})).status).toBe(1);
  });

  it('TC-PLT01-015-S06 the pipeline reads the settings with a credential from the credential store and runs on an isolated runner', () => {
    expect(jenkins).toContain("credentialsId: 'repo-settings-reader'");
    expect(jenkins).toContain("agent { label 'isolated-build' }");
    expect(jenkins).not.toMatch(/agent\s+any/);
    expect(jenkins).not.toMatch(/(token|password|secret)\s*[:=]\s*['"][A-Za-z0-9+/_-]{12,}['"]/i);
  });

  /**
   * @tc TC-PLT01-015-S07
   * @ac AC-US-PLT01-015-07
   * @owasp A08 AC-SEC-PLT-48
   * Given a change to the main line, when it is merged, then it was reviewed and the release image was built by the pipeline.
   */
  it('TC-PLT01-015-S07 a main line without a required review, or an image not built by the pipeline, stops the build', () => {
    const run = (fn: (s: ReturnType<typeof goodSettings>) => void) => { const s = goodSettings(); fn(s); return node('verify-branch-rules.cjs', '--settings', put(`r${Math.random()}.json`, s)); };
    const noReview = run((s) => { s.mainBranch.requiredReviewers = 0; });
    expect(noReview.status).toBe(1); expect(noReview.stdout).toContain('main-reviewers-below-one');
    const noPr = run((s) => { s.mainBranch.requirePullRequest = false; });
    expect(noPr.stdout).toContain('main-no-pull-request');
    const laptop = run((s) => { s.releaseImage.builtBy = 'laptop'; });
    expect(laptop.stdout).toContain('release-image-not-from-pipeline');
    expect(run((s) => { s.releaseImage.pushedByPerson = true; }).stdout).toContain('release-image-pushed-by-person');
  });

  it('TC-PLT01-015-S07 the pipeline builds and pushes the release image itself, only on main, as its last stage, after the branch rules', () => {
    const stages = [...jenkins.matchAll(/stage\('([^']+)'\)/g)].map((m) => m[1]);
    expect(stages.at(-1)).toBe('Release image');
    expect(stages.indexOf('Branch rules')).toBeLessThan(stages.indexOf('Release image'));
    expect(jenkins).toMatch(/when\s*\{\s*branch 'main'\s*\}/);
    expect(jenkins.match(/docker push/g)).toHaveLength(1);
    expect(jenkins.match(/docker build/g)).toHaveLength(1);
  });
});
