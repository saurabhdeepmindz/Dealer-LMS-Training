/**
 * @file    verify-branch-rules.spec.ts
 * @module  Scripts
 * @story   US-PLT01-015
 * @subtask ST-PLT01-015-IN-09
 * @tc      TC-PLT01-015-S06, TC-PLT01-015-S07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: reads a snapshot of the repository and pipeline settings and checks that the main line is protected,
 * a second person must review, the author cannot approve alone, runners are isolated, pipeline secrets are in the
 * secret service and the release image is built by the pipeline. A setting that is wrong or missing stops the build.
 */
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const SCRIPT = join(import.meta.dirname, 'verify-branch-rules.cjs');
type Finding = { rule: string };
const { BranchRulesCheck } = createRequire(import.meta.url)(SCRIPT) as {
  BranchRulesCheck: new () => { run(o: { settings: unknown }): Finding[] };
};
const good = () => ({
  mainBranch: { protected: true, requirePullRequest: true, requiredReviewers: 1, authorMayApproveOwn: false, allowForcePush: false, allowDelete: false },
  runners: { isolated: true, sharedWithOtherProjects: false },
  pipelineSecrets: { store: 'secret-service', storedInRepository: false },
  releaseImage: { builtBy: 'pipeline', pushedByPerson: false },
});
const rules = (s: unknown) => new BranchRulesCheck().run({ settings: s }).map((f) => f.rule).sort();
const change = (fn: (s: ReturnType<typeof good>) => void) => { const s = good(); fn(s); return s; };

let dir: string;
beforeAll(() => { dir = mkdtempSync(join(tmpdir(), 'branchrules-')); });
afterAll(() => rmSync(dir, { recursive: true, force: true }));

describe('BranchRulesCheck.run', () => {
  /**
   * @tc TC-PLT01-015-S06
   * @ac AC-US-PLT01-015-06
   */
  it('passes the settings of a protected main line, isolated runners and secrets in the secret service', () => {
    expect(rules(good())).toEqual([]);
  });

  it('stops when the main line is not protected, allows force push or delete, or needs no pull request', () => {
    expect(rules(change((s) => { s.mainBranch.protected = false; }))).toContain('main-not-protected');
    expect(rules(change((s) => { s.mainBranch.allowForcePush = true; }))).toContain('main-force-push-allowed');
    expect(rules(change((s) => { s.mainBranch.allowDelete = true; }))).toContain('main-delete-allowed');
    expect(rules(change((s) => { s.mainBranch.requirePullRequest = false; }))).toContain('main-no-pull-request');
  });

  it('stops when no second person must review or the author may approve their own change', () => {
    expect(rules(change((s) => { s.mainBranch.requiredReviewers = 0; }))).toContain('main-reviewers-below-one');
    expect(rules(change((s) => { s.mainBranch.authorMayApproveOwn = true; }))).toContain('author-may-approve-own');
  });

  it('stops when runners are shared or not isolated', () => {
    expect(rules(change((s) => { s.runners.isolated = false; }))).toContain('runners-not-isolated');
    expect(rules(change((s) => { s.runners.sharedWithOtherProjects = true; }))).toContain('runners-shared');
  });

  it('stops when pipeline secrets are not in the secret service or are kept in the repository', () => {
    expect(rules(change((s) => { s.pipelineSecrets.store = 'repository-variables'; }))).toContain('secrets-not-in-secret-service');
    expect(rules(change((s) => { s.pipelineSecrets.storedInRepository = true; }))).toContain('secrets-in-repository');
  });

  /**
   * @tc TC-PLT01-015-S07
   * @ac AC-US-PLT01-015-07
   */
  it('stops when the release image is not built by the pipeline or was pushed by a person', () => {
    expect(rules(change((s) => { s.releaseImage.builtBy = 'laptop'; }))).toContain('release-image-not-from-pipeline');
    expect(rules(change((s) => { s.releaseImage.pushedByPerson = true; }))).toContain('release-image-pushed-by-person');
  });

  it('treats a missing setting as a finding, never as a pass, and counts a string "true" as not true', () => {
    expect(rules({})).toEqual(expect.arrayContaining(['main-not-protected', 'runners-not-isolated', 'secrets-not-in-secret-service', 'release-image-not-from-pipeline']));
    expect(rules(change((s) => { (s.mainBranch as Record<string, unknown>).protected = 'true'; }))).toContain('main-not-protected');
    expect(rules(change((s) => { (s.mainBranch as Record<string, unknown>).requiredReviewers = '2'; }))).toContain('main-reviewers-below-one');
  });

  it('refuses a snapshot that is not an object', () => {
    for (const bad of [null, undefined, 'x', 3, []]) expect(() => new BranchRulesCheck().run({ settings: bad })).toThrow();
  });
});

describe('verify-branch-rules.cjs command line', () => {
  const cli = (...args: string[]) => spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });
  it('exits 0 for good settings, 1 for a finding (naming the rule) and 2 for a bad call or file', () => {
    const ok = join(dir, 'ok.json'); writeFileSync(ok, JSON.stringify(good()));
    const bad = join(dir, 'bad.json'); writeFileSync(bad, JSON.stringify(change((s) => { s.mainBranch.protected = false; })));
    const junk = join(dir, 'junk.json'); writeFileSync(junk, '{nope');
    const a = cli('--settings', ok);
    expect(a.status).toBe(0); expect(a.stdout).toContain('Branch rules check: PASS');
    const b = cli('--settings', bad);
    expect(b.status).toBe(1); expect(b.stdout).toContain('main-not-protected'); expect(b.stdout).toContain('FAIL');
    expect(cli().status).toBe(2);
    expect(cli('--settings', junk).status).toBe(2);
    expect(cli('--settings', join(dir, 'missing.json')).status).toBe(2);
  });
});
