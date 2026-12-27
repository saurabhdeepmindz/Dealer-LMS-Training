# Sub-tasks · US-PLT01-015 · The build pipeline stops insecure code, vulnerable dependencies and unreviewed releases

**Version 0.1** · 27 Dec 2026 · Draft for review · Built from the LLD v0.1, the story and the pseudo-code  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document lists the work of one story as small cards. Each card names the file, the class and method, what to do, what it needs, the test to write first and when it is done. The LLD reserved the IDs; this document adds the detail and does not change an ID.

| Item | Value |
|---|---|
| Story | US-PLT01-015 · The build pipeline stops insecure code, vulnerable dependencies and unreviewed releases |
| Epic | EPIC-PLT-01 |
| Built from | LLD LLD-EPIC-PLT-01-security-baseline-v0.1.md (v0.1), slice 15; section 7a for the controls; pseudo-code folder `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code` |
| Sub-tasks | 10 cards (10 IN) |
| Criteria | 7 (7 security) |
| Test closer | ST-PLT01-015-IN-10 (see section 8) |
| Version | 0.1 |

## 2. Acceptance criteria and tests

A security criterion has one security test (`S01`, `S02`, ...). Other criteria have two tests, as the story test plan names them. Results are saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/` for security tests.

| Criterion | Epic criterion | Meaning (Given / When / Then) | Unit or API test | End-to-end or security test | Cards that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT01-015-01 | AC-SEC-PLT-09 | Given the repository, the build images, the test fixtures and the logs, when they are scanned, then no secret, key, token or password is found. | - | `TC-PLT01-015-S01` (S01) | ST-PLT01-015-IN-01, ST-PLT01-015-IN-02, ST-PLT01-015-IN-03 |
| AC-US-PLT01-015-02 | AC-SEC-PLT-34 | Given a build, when the dependency audit runs, then known critical and high findings that have a fix stop the build; findings without a fix are logged with a reason. | - | `TC-PLT01-015-S02` (S02) | ST-PLT01-015-IN-01, ST-PLT01-015-IN-04, ST-PLT01-015-IN-05 |
| AC-US-PLT01-015-03 | AC-SEC-PLT-35 | Given the dependency files, when they are read, then versions are locked and updates are done on a schedule. | - | `TC-PLT01-015-S03` (S03) | ST-PLT01-015-IN-06, ST-PLT01-015-IN-10 |
| AC-US-PLT01-015-04 | AC-SEC-PLT-36 | Given a release, when asked, then the list of all components, direct and indirect, with versions is available for that exact release. | - | `TC-PLT01-015-S04` (S04) | ST-PLT01-015-IN-08 |
| AC-US-PLT01-015-05 | AC-SEC-PLT-37 | Given a build, when dependencies are installed, then they come only from the approved registry, are installed from the lock file, and a package whose hash or signature does not match stops the build. | - | `TC-PLT01-015-S05` (S05) | ST-PLT01-015-IN-06, ST-PLT01-015-IN-07 |
| AC-US-PLT01-015-06 | AC-SEC-PLT-38 | Given the pipeline, when its settings are read, then the main line is protected, the person who writes a change is not the only one who can release it, build runners are isolated, and pipeline secrets are held in the secret service. | - | `TC-PLT01-015-S06` (S06) | ST-PLT01-015-IN-09 |
| AC-US-PLT01-015-07 | AC-SEC-PLT-48 | Given a change to the main line, when it is merged, then it was reviewed and the release image was built by the pipeline. | - | `TC-PLT01-015-S07` (S07) | ST-PLT01-015-IN-01, ST-PLT01-015-IN-09 |

## 3. What must exist first

There is no foundation sub-task (story number 000) in this epic. The folders, libraries and apps of the scaffold exist; the cards fill them.

No card of this story calls a class of another story of this epic.

## 4. Work order (test first)

Step 0: **ST-PLT01-015-IN-10** writes the placeholder for each security test of this story (TC-PLT01-015-S01, TC-PLT01-015-S02, TC-PLT01-015-S03, TC-PLT01-015-S04, TC-PLT01-015-S05, TC-PLT01-015-S06, TC-PLT01-015-S07) from the Given / When / Then of the criterion. Then the cards below, each starting with its own tests.

| Order | Sub-task | Tests to write first | Then the code |
|---|---|---|---|
| 1 | ST-PLT01-015-IN-02 | TC-PLT01-015-S01 | `.gitleaks.toml`: SecretScanRules |
| 2 | ST-PLT01-015-IN-03 | TC-PLT01-015-S01 | `.dockerignore`: ImageIgnoreRules |
| 3 | ST-PLT01-015-IN-04 | TC-PLT01-015-S02 | `dependency-audit.cjs`: DependencyAudit |
| 4 | ST-PLT01-015-IN-05 | TC-PLT01-015-S02 | `accepted-findings.json`: AcceptedFindings |
| 5 | ST-PLT01-015-IN-06 | TC-PLT01-015-S03, TC-PLT01-015-S05 | `.npmrc`: RegistryPolicy |
| 6 | ST-PLT01-015-IN-07 | TC-PLT01-015-S05 | `verify-lock-hashes.cjs`: LockHashCheck |
| 7 | ST-PLT01-015-IN-08 | TC-PLT01-015-S04 | `sbom.cjs`: SbomWriter |
| 8 | ST-PLT01-015-IN-09 | TC-PLT01-015-S06, TC-PLT01-015-S07 | `verify-branch-rules.cjs`: BranchRulesCheck |
| 9 | ST-PLT01-015-IN-01 | TC-PLT01-015-S01, TC-PLT01-015-S02, TC-PLT01-015-S07 | `Jenkinsfile`: PipelineGates |
| 10 | ST-PLT01-015-IN-10 | TC-PLT01-015-S03 | `update-schedule.md`: UpdateSchedule |

## 5. The sub-tasks

### ST-PLT01-015-IN-01 · PipelineGates

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `Jenkinsfile` (new file) |
| Classes and methods | PipelineGates: secretScan, dependencyAudit, branchRules · story US-PLT01-015 · contract none (platform) |
| What to do | secretScan: 1) Make the control true (A02 AC-SEC-PLT-09): Secret scan of repository, images, fixtures and logs in the build<br>dependencyAudit: 1) Install from the lock file and the approved registry only (npm ci). 2) Run the audit. 3) Fail on critical or high with a fix; write the others with a reason to AcceptedFindings. 4) Fail when a hash or signature differs.<br>branchRules: 1) Read the repository settings and fail when the main line is not protected, a change has no second reviewer, or the release image was not built by the pipeline. |
| Depends on | ST-PLT01-015-IN-04 (DependencyAudit.run); ST-PLT01-015-IN-07 (LockHashCheck.run); ST-PLT01-015-IN-09 (BranchRulesCheck.run) |
| Test first | `TC-PLT01-015-S01`, `TC-PLT01-015-S02`, `TC-PLT01-015-S07`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/Jenkinsfile` |
| OWASP | A02 · AC-SEC-PLT-09 · Secret scan of repository, images, fixtures and logs in the build<br>A06 · AC-SEC-PLT-34 · Dependency audit stops the build on critical and high with a fix<br>A08 · AC-SEC-PLT-48 · Reviewed change; release image built by the pipeline |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-09; `S` test of AC-SEC-PLT-34; `S` test of AC-SEC-PLT-48), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-015-IN-02 · SecretScanRules

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `.gitleaks.toml` (new file) |
| Classes and methods | SecretScanRules: (rules) · story US-PLT01-015 · contract none (platform) |
| What to do | (settings,: 1) Make AC-SEC-PLT-09 true: Given the repository, the build images, the test fixtures and the logs, when they are scanned, then no secret, key, token or password is found. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-015-S01`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/.gitleaks.toml` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-015-IN-03 · ImageIgnoreRules

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `.dockerignore` (new file) |
| Classes and methods | ImageIgnoreRules: (rules) · story US-PLT01-015 · contract none (platform) |
| What to do | (settings,: 1) Make AC-SEC-PLT-09 true: Given the repository, the build images, the test fixtures and the logs, when they are scanned, then no secret, key, token or password is found. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-015-S01`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/.dockerignore` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-015-IN-04 · DependencyAudit

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `scripts/security-gates/dependency-audit.cjs` (new file) |
| Classes and methods | DependencyAudit: run · story US-PLT01-015 · contract none (platform) |
| What to do | run: 1) Make AC-SEC-PLT-34 true: Given a build, when the dependency audit runs, then known critical and high findings that have a fix stop the build; findings without a fix are logged with a reason. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-015-S02`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/dependency-audit.cjs` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-015-IN-05 · AcceptedFindings

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `scripts/security-gates/accepted-findings.json` (new file) |
| Classes and methods | AcceptedFindings: (list with reason) · story US-PLT01-015 · contract none (platform) |
| What to do | (settings,: 1) Make AC-SEC-PLT-34 true: Given a build, when the dependency audit runs, then known critical and high findings that have a fix stop the build; findings without a fix are logged with a reason. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-015-S02`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/accepted-findings.json` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-015-IN-06 · RegistryPolicy

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `.npmrc` (new file) |
| Classes and methods | RegistryPolicy: lock file) · story US-PLT01-015 · contract none (platform) |
| What to do | lock: 1) Do what the LLD slice 15 says for RegistryPolicy.lock file).<br>installFrom: 1) Make the control true (A06 AC-SEC-PLT-35): Versions locked; updates on a schedule 2) Make the control true (A06 AC-SEC-PLT-37): Install only from the approved registry and lock file; hash mismatch stops the build |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-015-S03`, `TC-PLT01-015-S05`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/.npmrc` |
| OWASP | A06 · AC-SEC-PLT-35 · Versions locked; updates on a schedule<br>A06 · AC-SEC-PLT-37 · Install only from the approved registry and lock file; hash mismatch stops the build |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-35; `S` test of AC-SEC-PLT-37), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-015-IN-07 · LockHashCheck

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `scripts/security-gates/verify-lock-hashes.cjs` (new file) |
| Classes and methods | LockHashCheck: run · story US-PLT01-015 · contract none (platform) |
| What to do | run: 1) Make AC-SEC-PLT-37 true: Given a build, when dependencies are installed, then they come only from the approved registry, are installed from the lock file, and a package whose hash or signature does not match stops the build. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-015-S05`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/verify-lock-hashes.cjs` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-015-IN-08 · SbomWriter

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `scripts/security-gates/sbom.cjs` (new file) |
| Classes and methods | SbomWriter: write · story US-PLT01-015 · contract none (platform) |
| What to do | write: 1) Make the control true (A06 AC-SEC-PLT-36): Component list available for each release |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-015-S04`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/sbom.cjs` |
| OWASP | A06 · AC-SEC-PLT-36 · Component list available for each release |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-36), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-015-IN-09 · BranchRulesCheck

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `scripts/security-gates/verify-branch-rules.cjs` (new file) |
| Classes and methods | BranchRulesCheck: run · story US-PLT01-015 · contract none (platform) |
| What to do | run: 1) Make the control true (A06 AC-SEC-PLT-38): Protected main line, second reviewer, isolated runners, secrets in the secret service |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-015-S06`, `TC-PLT01-015-S07`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/verify-branch-rules.cjs` |
| OWASP | A06 · AC-SEC-PLT-38 · Protected main line, second reviewer, isolated runners, secrets in the secret service |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-38), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-015-IN-10 · UpdateSchedule

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `scripts/security-gates/update-schedule.md` (new file) |
| Classes and methods | UpdateSchedule: (schedule) · story US-PLT01-015 · contract none (platform) |
| What to do | (document): 1) Make AC-SEC-PLT-35 true: Given the dependency files, when they are read, then versions are locked and updates are done on a schedule. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-015-S03`; evidence is the pipeline or configuration check named in the story test plan, saved as a report; this card also writes the placeholders of all security tests of the story first |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/update-schedule.md` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-015-S01, TC-PLT01-015-S02, TC-PLT01-015-S03, TC-PLT01-015-S04, TC-PLT01-015-S05, TC-PLT01-015-S06, TC-PLT01-015-S07) are real and saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/`. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT01-015-IN-01 | AC-US-PLT01-015-01, AC-US-PLT01-015-02, AC-US-PLT01-015-07 (AC-SEC-PLT-09, AC-SEC-PLT-34, AC-SEC-PLT-48) | TC-PLT01-015-S01, TC-PLT01-015-S02, TC-PLT01-015-S07 | `Jenkinsfile` | EPIC-PLT-01 section 6, slice 15, section 7a |
| ST-PLT01-015-IN-02 | AC-US-PLT01-015-01 (AC-SEC-PLT-09) | TC-PLT01-015-S01 | `.gitleaks.toml` | EPIC-PLT-01 section 6, slice 15 |
| ST-PLT01-015-IN-03 | AC-US-PLT01-015-01 (AC-SEC-PLT-09) | TC-PLT01-015-S01 | `.dockerignore` | EPIC-PLT-01 section 6, slice 15 |
| ST-PLT01-015-IN-04 | AC-US-PLT01-015-02 (AC-SEC-PLT-34) | TC-PLT01-015-S02 | `scripts/security-gates/dependency-audit.cjs` | EPIC-PLT-01 section 6, slice 15 |
| ST-PLT01-015-IN-05 | AC-US-PLT01-015-02 (AC-SEC-PLT-34) | TC-PLT01-015-S02 | `scripts/security-gates/accepted-findings.json` | EPIC-PLT-01 section 6, slice 15 |
| ST-PLT01-015-IN-06 | AC-US-PLT01-015-03, AC-US-PLT01-015-05 (AC-SEC-PLT-35, AC-SEC-PLT-37) | TC-PLT01-015-S03, TC-PLT01-015-S05 | `.npmrc` | EPIC-PLT-01 section 6, slice 15, section 7a |
| ST-PLT01-015-IN-07 | AC-US-PLT01-015-05 (AC-SEC-PLT-37) | TC-PLT01-015-S05 | `scripts/security-gates/verify-lock-hashes.cjs` | EPIC-PLT-01 section 6, slice 15 |
| ST-PLT01-015-IN-08 | AC-US-PLT01-015-04 (AC-SEC-PLT-36) | TC-PLT01-015-S04 | `scripts/security-gates/sbom.cjs` | EPIC-PLT-01 section 6, slice 15, section 7a |
| ST-PLT01-015-IN-09 | AC-US-PLT01-015-06, AC-US-PLT01-015-07 (AC-SEC-PLT-38, AC-SEC-PLT-48) | TC-PLT01-015-S06, TC-PLT01-015-S07 | `scripts/security-gates/verify-branch-rules.cjs` | EPIC-PLT-01 section 6, slice 15, section 7a |
| ST-PLT01-015-IN-10 | AC-US-PLT01-015-03 (AC-SEC-PLT-35) | TC-PLT01-015-S03 | `scripts/security-gates/update-schedule.md` | EPIC-PLT-01 section 6, slice 15 |

## 7. Rules for the developer

1. Start from the copied pseudo-code (`/prd` copies it into the source folder one story at a time; never overwrite an existing file).
2. Write the test first and see it fail for the right reason. A test not yet written is `it.todo`.
3. Keep each class within 250 lines and each method within 30 lines.
4. Update the LLD and the pseudo-code in the same piece of work as the code; raise the LLD version; the old version goes to `archive/`.
5. `@status` goes `pseudo`, then `elaborated`, then `built` (tested and merged). A control class is not `built` before its security test passes.
6. No secret, token, password or personal value in a log line, a test file or a message.
7. Call a platform class instead of writing the check again; settings come from `config/` only.

## 8. Open points

| Point | Suggested answer | Decision made |
|---|---|---|
| The LLD reserves no separate test-pack sub-task for this story | {blue}ST-PLT01-015-IN-10 closes the story tests: it writes the security test placeholders first and saves the results{/blue} | |
| Relative sizes are a first view | {blue}Check sizes at sprint planning; hours come from the estimate allowance, never from this document{/blue} | |
| Pipeline, infrastructure and rule files are placed by the later step create-ci-cd | {blue}Keep the paths of the LLD until that step confirms them{/blue} | |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft from LLD v0.1 and the pseudo-code |
