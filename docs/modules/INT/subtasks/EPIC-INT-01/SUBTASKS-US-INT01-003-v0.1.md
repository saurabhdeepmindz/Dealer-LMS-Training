# Sub-tasks · US-INT01-003 Breaking changes only in a new version, with a support time and a notice (Phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT01-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT01-003 Breaking changes only in a new version, with a support time and a notice (Phase 1) |
| Epic | EPIC-INT-01 (Public API, API keys and webhooks) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 6 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT01-C01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT01-003-01 | AC-INT01-X-11 | Given a change that would break a user of the API (a removed or renamed field, a new required field, a changed meaning), when it is planned, then it is made only in a new version (a new base path such as /api/customer/v2) and the old version keeps working. | TC-INT01-003-J01 | TC-INT01-003-P01 | ST-INT01-003-IN-01 |
| AC-US-INT01-003-02 | AC-INT01-X-12 | Given a change that does not break users (a new optional field, a new operation), when it is made, then it is added to the current version and the contract file is updated. | TC-INT01-003-J02 | TC-INT01-003-P02 | ST-INT01-003-IN-01 |
| {blue}AC-US-INT01-003-03{/blue} | AC-INT01-X-13 | {blue}Given a new version is published, when the old version is called within its support time (12 months), then it works as before; when called after that time, then it is refused with an error that names the new version.{/blue} | TC-INT01-003-J03 | TC-INT01-003-P03 | ST-INT01-003-IN-01 |
| {blue}AC-US-INT01-003-04{/blue} | AC-INT01-X-14 | {blue}Given a version is to be retired, when the announcement is made, then the end date is stated in the contract file and the reference page at least 6 months before the date (to confirm, P-3).{/blue} | TC-INT01-003-J04 | TC-INT01-003-P04 | ST-INT01-003-IN-01 |
| AC-US-INT01-003-05 | AC-INT01-X-15 | Given the build, when the contract check compares the new contract file with the last published one, then a removed or changed field or a changed required rule inside the same version stops the build. | TC-INT01-003-J05 | TC-INT01-003-P05 | ST-INT01-003-IN-01 |
| AC-US-INT01-003-06 | AC-SEC-INT01-X-20 | Given the build, when the contract check runs, then a change that removes or renames a field in a published version stops the build. | TC-INT01-003-S01 (security) | - | ST-INT01-003-IN-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-INT01-003-BE-03 |

## 4. Work order (test first)

Start with card ST-INT01-003-IN-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT01-003-IN-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT01-003-BE-01 | supporting unit test | ApiVersions: list |
| 2 | ST-INT01-003-BE-02 | supporting unit test | ApiVersionPolicy: assertSupported, endDateOf |
| 3 | ST-INT01-003-BE-03 | supporting unit test | ApiVersionGuard: canActivate |
| 4 | ST-INT01-003-IN-02 | supporting unit test | SupportEndField: declare |
| 5 | ST-INT01-003-IN-01 | TC-INT01-003-J01, TC-INT01-003-P01, TC-INT01-003-J02, TC-INT01-003-P02, TC-INT01-003-J03, TC-INT01-003-P03, TC-INT01-003-J04, TC-INT01-003-P04, TC-INT01-003-J05, TC-INT01-003-P05, TC-INT01-003-S01 | BreakingChangeCheck: run, diffFields, checkEndDate |

## 5. The sub-tasks

### ST-INT01-003-IN-01 BreakingChangeCheck

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `scripts/contract/breaking-change-check.cjs` (-). Test file: `scripts/contract/breaking-change-check.spec.ts`. |
| Classes and methods | BreakingChangeCheck: run, diffFields, checkEndDate |
| What to do | **New control A08, built here:** A change that removes or renames a field of a published version stops the build.<br>`run`:<br>1. Load the last published contract file and the new one.<br>2. diffFields lists removed, renamed or newly required fields and changed rules.<br>3. If any is found inside the same version, stop the build.<br>4. checkEndDate: for a new version the end date of the old one is stated and at least 6 months ahead.<br>`diffFields`:<br>1. Load the last published contract file and the new one for the same version.<br>2. List every removed or renamed field, every new required field, every changed type or meaning, and every changed required rule.<br>3. Return the list; an empty list means the change is safe inside the version.<br>`checkEndDate`:<br>1. For a new version find the old version's end date in the contract file; it must be stated.<br>2. Check that the end date is at least 6 months (suggested notice) after the publish day and the support time is at least 12 months (suggested) from the new version's start.<br>3. Otherwise stop the publish naming the version and the date.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ApiVersions.list (ST-INT01-003-BE-01) |
| Test first | Cases TC-INT01-003-J01, TC-INT01-003-J02, TC-INT01-003-J03, TC-INT01-003-J04, TC-INT01-003-J05, TC-INT01-003-P01, TC-INT01-003-P02, TC-INT01-003-P03, TC-INT01-003-P04, TC-INT01-003-P05, TC-INT01-003-S01. Unit test beside the file. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/scripts/contract/breaking-change-check.cjs` |
| OWASP | A08 · AC-SEC-INT01-X-20 · A change that removes or renames a field of a published version stops the build |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-003-J01, TC-INT01-003-J02, TC-INT01-003-J03, TC-INT01-003-J04, TC-INT01-003-J05, TC-INT01-003-P01, TC-INT01-003-P02, TC-INT01-003-P03, TC-INT01-003-P04, TC-INT01-003-P05, TC-INT01-003-S01). The security test TC-INT01-003-S01 of AC-SEC-INT01-X-20 passes, and `@owasp A08 AC-SEC-INT01-X-20` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-003-BE-01 ApiVersions

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `config/api-versions.ts` (SecurityConfig). Test file: `config/api-versions.spec.ts`. |
| Classes and methods | ApiVersions: list |
| What to do | `list`:<br>1. Return one row for each version: base path, version name, start date and end date (empty while supported).<br>2. The end date is the one written in the contract file; the list does not invent a date. |
| Depends on | none (can start at once) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-INT01-003. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/config/api-versions.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-003-BE-02 ApiVersionPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/security/src/policies/api-version.policy.ts` (-). Test file: `libs/security/src/policies/api-version.policy.spec.ts`. |
| Classes and methods | ApiVersionPolicy: assertSupported, endDateOf |
| What to do | `assertSupported`:<br>1. Read the version from the base path of the call.<br>2. Refuse an unknown version with 404; refuse a version whose end date has passed with VersionRetiredException naming the new version.<br>`endDateOf`: Return the end date of the version from ApiVersions, or nothing while the version is current. |
| Depends on | ApiVersions (ST-INT01-003-BE-01) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-INT01-003. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/security/src/policies/api-version.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-003-BE-03 ApiVersionGuard

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/security/src/guards/api-version.guard.ts` (FailClosedRunner). Test file: `libs/security/src/guards/api-version.guard.spec.ts`. |
| Classes and methods | ApiVersionGuard: canActivate |
| What to do | `canActivate`:<br>1. Read the version of the path.<br>2. ApiVersionPolicy.assertSupported(basePath, version).<br>3. A retired version is refused with the standard error that names the new version; the check runs inside FailClosedRunner.run. |
| Depends on | ApiVersionPolicy.assertSupported (ST-INT01-003-BE-02); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT01-003. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/security/src/guards/api-version.guard.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-003-IN-02 SupportEndField

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `docs/openapi/support-end-field.md` (-). |
| Classes and methods | SupportEndField: declare |
| What to do | 1. Name the field supportEndDate in the info block of each contract file; value is a date or empty.<br>2. Say that the reference page prints it, and that the break check reads it. |
| Depends on | none (can start at once) |
| Test first | Review: the reviewer signs the document once; no test code. No case id of its own: it carries US-INT01-003. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/docs/openapi/support-end-field.md` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT01-003-IN-01 | AC-US-INT01-003-01, AC-US-INT01-003-02, {blue}AC-US-INT01-003-03, {blue}AC-US-INT01-003-04, AC-US-INT01-003-05, AC-US-INT01-003-06 | TC-INT01-003-J01, TC-INT01-003-P01, TC-INT01-003-J02, TC-INT01-003-P02, TC-INT01-003-J03, TC-INT01-003-P03, TC-INT01-003-J04, TC-INT01-003-P04, TC-INT01-003-J05, TC-INT01-003-P05, TC-INT01-003-S01 | `scripts/contract/breaking-change-check.cjs` | section 6, slice 3 |
| ST-INT01-003-BE-01 | - | - | `config/api-versions.ts` | section 6, slice 3 |
| ST-INT01-003-BE-02 | - | - | `libs/security/src/policies/api-version.policy.ts` | section 6, slice 3 |
| ST-INT01-003-BE-03 | - | - | `libs/security/src/guards/api-version.guard.ts` | section 6, slice 3 |
| ST-INT01-003-IN-02 | - | - | `docs/openapi/support-end-field.md` | section 6, slice 3 |

## 7. Rules for the developer

- Start from the copied pseudo-code of the card (the path is on the card). `/prd` copies it into the source folder, one story at a time; this document never copies it.
- Write the card's tests first, from the test pack. Run them and see them fail; then write the code.
- Keep each class within 250 lines and each method within 30 lines. Split before you pass the limit and add the new class to the LLD first.
- When the code differs from the LLD, update the LLD and its pseudo-code in the same piece of work and raise the version; the old version goes to `archive/`.
- Status values in the class block: `pseudo` then `elaborated` then `built`. A control class is not `built` until its security test passes.
- No secret, name, mobile number or code in a log line, error body or test output. Use the platform masking.
- Call the platform classes named on the cards. Do not write a second copy of a guard, pipe, filter, interceptor, session class or audit writer.
- Dates and times: use the shared day helper, never the machine clock directly; test at 23:00 local time.

## 8. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer | Decision made |
|---|---|---|---|
| TBD-INT01-C01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, the story and the pseudo-code. |
