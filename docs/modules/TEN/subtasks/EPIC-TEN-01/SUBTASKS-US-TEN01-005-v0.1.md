# Sub-tasks · US-TEN01-005 Platform administrator loads settings, branding and content from a template (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN01-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN01-005 Platform administrator loads settings, branding and content from a template (phase 1) |
| Epic | EPIC-TEN-01 (Branding and programme settings) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 2 |
| Acceptance criteria | 2 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-TEN01-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN01-005-01 | AC-TEN01-X-01 | Given a new tenant before the screens exist, when the settings template supplied by the platform team is loaded, then the settings, branding and content are written to that tenant's data with the same checks as the screens, and a row with an error is reported and not loaded. | TC-TEN01-005-J01 | TC-TEN01-005-P01 | ST-TEN01-005-BE-01 |
| AC-US-TEN01-005-02 | AC-SEC-TEN01-X-01 | Given the template load, when a file or row has a wrong type, size or content, then it is refused or reported and no partial load is saved. | TC-TEN01-005-S01 (security) | - | ST-TEN01-005-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-TEN01-005-BE-02 |
| PermissionResolver | ST-PLT01-001-BE-04 | ST-TEN01-005-BE-02 |
| PlainDataReader | ST-PLT01-002-BE-04 | ST-TEN01-005-BE-01 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-TEN01-005-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| SettingsSaveService | ST-TEN01-001-BE-06 | ST-TEN01-005-BE-02 |
| ContrastPolicy | ST-TEN01-002-BE-06 | ST-TEN01-005-BE-01 |
| CertificateWordingPolicy | ST-TEN01-002-BE-07 | ST-TEN01-005-BE-01 |
| ProgrammeSettingsPolicy | ST-TEN01-003-BE-07 | ST-TEN01-005-BE-01 |
| AvatarMessagePolicy | ST-TEN01-004-BE-05 | ST-TEN01-005-BE-01 |

## 4. Work order (test first)

Start with card ST-TEN01-005-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN01-005-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN01-005-BE-01 | TC-TEN01-005-J01, TC-TEN01-005-P01, TC-TEN01-005-S01 | SettingsTemplateRowPolicy: checkRows |
| 2 | ST-TEN01-005-BE-02 | supporting unit test | SettingsTemplatePartLoader: part, load |

## 5. The sub-tasks

### ST-TEN01-005-BE-01 SettingsTemplateRowPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/policies/settings-template-row.policy.ts` (new). Test file: `backend/libs/tenants/src/policies/settings-template-row.policy.spec.ts`. |
| Classes and methods | SettingsTemplateRowPolicy: checkRows |
| What to do | **Call PlainDataReader.parse** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04) for control A03; do not rebuild it.<br>`checkRows`: A row of the wrong type, size or content is refused or reported: apply the same field rules as the screens to every row (ContrastPolicy.assertReadable, CertificateWordingPolicy.assertPlaceholders, ProgrammeSettingsPolicy.assertValid, AvatarMessagePolicy.assertMessage); the rows arrive as plain data with a schema (ContentTemplatePort.read uses PlainDataReader.parse; the file checks and size limits are in the content loader); collect every wrong row and stop before any write<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ContrastPolicy.assertReadable (ST-TEN01-002-BE-06); CertificateWordingPolicy.assertPlaceholders (ST-TEN01-002-BE-07); ProgrammeSettingsPolicy.assertValid (ST-TEN01-003-BE-07); AvatarMessagePolicy.assertMessage (ST-TEN01-004-BE-05); PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04) |
| Test first | Cases TC-TEN01-005-J01, TC-TEN01-005-P01, TC-TEN01-005-S01. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/policies/settings-template-row.policy.ts` |
| OWASP | A03 · AC-SEC-TEN01-X-01 · A template row of the wrong type, size or content is refused or reported and no partial load is saved (the file checks and the single transaction are those of the content load) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-005-J01, TC-TEN01-005-P01, TC-TEN01-005-S01). The security test TC-TEN01-005-S01 of AC-SEC-TEN01-X-01 passes, and `@owasp A03 AC-SEC-TEN01-X-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-005-BE-02 SettingsTemplatePartLoader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/control-panel/src/services/settings-template-part.service.ts` (new). Test file: `backend/apps/control-panel/src/services/settings-template-part.service.spec.ts`. |
| Classes and methods | SettingsTemplatePartLoader: part, load |
| What to do | `part`: Returns the part name settings; the content loader of CNT-01 calls load for every part inside its one transaction<br>`load`:<br>1. Check the role of the operator (PermissionResolver.resolve: platform administrator only, run by the command of CNT-01).<br>2. Check all settings rows (SettingsTemplateRowPolicy.checkRows).<br>3. Write the good rows as first versions of branding, programme settings and messages through SettingsSaveService.save (first version has no earlier version to conflict with) inside the one transaction opened by ContentImportLoader.load; if any step of any part fails, everything is undone and no partial load is saved (TransactionHelper.run joins the open transaction, point P-12).<br>4. Return counts and the refused rows; the audit entry is the one the content loader writes, plus one per area from SettingsSaveService |
| Depends on | ContentImportLoader.load (LLD-EPIC-CNT-01) (owner epic or framework; use the stand-in port until it exists); PermissionResolver.resolve (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04); SettingsTemplateRowPolicy.checkRows (ST-TEN01-005-BE-01); SettingsSaveService.save (ST-TEN01-001-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN01-005. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/control-panel/src/services/settings-template-part.service.ts` |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-TEN01-005. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN01-005-BE-01 | AC-US-TEN01-005-01, AC-US-TEN01-005-02 | TC-TEN01-005-J01, TC-TEN01-005-P01, TC-TEN01-005-S01 | `backend/libs/tenants/src/policies/settings-template-row.policy.ts` | section 6, slice 5 |
| ST-TEN01-005-BE-02 | - | - | `backend/apps/control-panel/src/services/settings-template-part.service.ts` | section 6, slice 5 |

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
| P-12 | SettingsTemplatePartLoader.load runs inside the transaction opened by ContentImportLoader.load: TransactionHelper.run must join an open transaction | {blue}Ask the platform owner to confirm the join (nested call) behaviour of TransactionHelper.run{/blue} | open |
| TBD-TEN01-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md, the story and the pseudo-code. |
