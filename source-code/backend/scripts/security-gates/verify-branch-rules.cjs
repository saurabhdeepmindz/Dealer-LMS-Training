/**
 * @file    verify-branch-rules.cjs
 * @module  Scripts
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/verify-branch-rules.cjs
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-015-IN-09
 * @story   US-PLT01-015
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * BranchRulesCheck: run. Pipeline gates. In plain words: Protected main line, second reviewer, isolated runners, secrets in the secret service.
 */

const { readFileSync } = require('node:fs');

/** One rule: the finding name, and the test on the snapshot. A setting that is missing or of another type fails. */
const RULES = [
  ['main-not-protected', (s) => s.mainBranch?.protected === true],
  ['main-no-pull-request', (s) => s.mainBranch?.requirePullRequest === true],
  ['main-reviewers-below-one', (s) => Number.isInteger(s.mainBranch?.requiredReviewers) && s.mainBranch.requiredReviewers >= 1],
  ['author-may-approve-own', (s) => s.mainBranch?.authorMayApproveOwn === false],
  ['main-force-push-allowed', (s) => s.mainBranch?.allowForcePush === false],
  ['main-delete-allowed', (s) => s.mainBranch?.allowDelete === false],
  ['runners-not-isolated', (s) => s.runners?.isolated === true],
  ['runners-shared', (s) => s.runners?.sharedWithOtherProjects === false],
  ['secrets-not-in-secret-service', (s) => s.pipelineSecrets?.store === 'secret-service'],
  ['secrets-in-repository', (s) => s.pipelineSecrets?.storedInRepository === false],
  ['release-image-not-from-pipeline', (s) => s.releaseImage?.builtBy === 'pipeline'],
  ['release-image-pushed-by-person', (s) => s.releaseImage?.pushedByPerson === false],
];

/**
 * BranchRulesCheck: run. Pipeline gates.
 * In plain words: Reads a snapshot of the repository and pipeline settings (taken by the pipeline with a credential
 * from the credential store) and stops the build when the main line is not protected, no second person must review,
 * the author can approve their own change, runners are shared, pipeline secrets are outside the secret service, or
 * the release image was not built by the pipeline. A missing setting counts as a finding. Exit code 0 clean, 1
 * findings, 2 bad call.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-015 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-015-IN-09
 * @story    US-PLT01-015
 * @subtask  ST-PLT01-015-IN-09
 * @contract none
 * @ac       AC-US-PLT01-015-06
 * @ac       AC-US-PLT01-015-07
 * @owasp A06 AC-SEC-PLT-38
 * @dependencies none (framework only)
 */
class BranchRulesCheck {
  /**
   * BranchRulesCheck.run: returns one finding {rule} for each setting that is wrong or missing.
   *
   * @story    US-PLT01-015
   * @subtask  ST-PLT01-015-IN-09
   * @contract none
   * @ac       AC-US-PLT01-015-06
   * @ac       AC-US-PLT01-015-07
   */
  run({ settings }) {
    if (!settings || typeof settings !== 'object' || Array.isArray(settings)) throw new Error('settings snapshot must be an object');
    return RULES.filter(([, ok]) => !ok(settings)).map(([rule]) => ({ rule }));
  }
}

function main(argv) {
  const i = argv.indexOf('--settings');
  if (i < 0 || !argv[i + 1]) {
    console.error('usage: verify-branch-rules.cjs --settings <snapshot.json>');
    return 2;
  }
  try {
    const findings = new BranchRulesCheck().run({ settings: JSON.parse(readFileSync(argv[i + 1], 'utf8')) });
    for (const f of findings) console.log(f.rule);
    console.log(findings.length === 0 ? 'Branch rules check: PASS' : `Branch rules check: FAIL (${findings.length} finding(s))`);
    return findings.length === 0 ? 0 : 1;
  } catch (e) {
    console.error(String(e.message));
    return 2;
  }
}

module.exports = { BranchRulesCheck };
if (require.main === module) process.exit(main(process.argv.slice(2)));
