# Sub-tasks · US-CNT03-009 Platform applies the assistant settings rules that the settings page needs (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT03-009** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT03-009 Platform applies the assistant settings rules that the settings page needs (phase 1) |
| Epic | EPIC-CNT-03 (Assistant knowledge) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, slice 9; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 2 |
| Acceptance criteria | 8 (4 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CNT03-06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT03-009-01 | AC-CNT03-31-15 | Given the language-model switch is turned off (API-SET-06 (US-TEN01-006)), when it is saved, then the switch state is stored, the monthly limit is kept but not applied, and the chat adapter reports the fallback as off; the page shows the limit field and usage bar greyed out. | TC-CNT03-009-J01 | TC-CNT03-009-P01 | ST-CNT03-009-BE-01 |
| AC-US-CNT03-009-02 | AC-CNT03-31-16 | Given the switch is on and the monthly usage equals the limit, when the page loads, then it shows 'Monthly limit reached' with the reset date and the chat adapter reports that the fallback is not available until the reset. | TC-CNT03-009-J02 | TC-CNT03-009-P02 | ST-CNT03-009-BE-01 |
| AC-US-CNT03-009-03 | AC-CNT03-31-17 | Given the two labels (approved answers and language-model answers), when they are the same text, then the save is refused with the message that the two labels must be different. | TC-CNT03-009-J03 | TC-CNT03-009-P03 | ST-CNT03-009-BE-01 |
| {blue}AC-US-CNT03-009-04{/blue} | AC-CNT03-31-18 | {blue}Given the monthly usage limit field, when a value outside 100 to 100,000 or not a whole number is saved, then the API refuses it; the limit may not go above the limit that the Platform Administrator set for the tenant (API-PLT-11 (US-TNT02-003)).{/blue} | TC-CNT03-009-J04 | TC-CNT03-009-P04 | ST-CNT03-009-BE-01 |
| {blue}AC-US-CNT03-009-05{/blue} | AC-SEC-CNT03-31-04 | {blue}Given a wrong type, length or range in any field (name over 20 characters, limit not a number), when it is sent, then the API refuses it with the standard error.{/blue} | TC-CNT03-009-S01 (security) | - |  |
| AC-US-CNT03-009-06 | AC-SEC-CNT03-31-05 | Given a picture that is the wrong type by content, too large or damaged, when it is uploaded for the assistant, then it is refused (API-FIL-01 (US-CNT01-005), API-FIL-02 (US-CNT01-005)). | TC-CNT03-009-S02 (security) | - | ST-CNT03-009-BE-01 |
| AC-US-CNT03-009-07 | AC-SEC-CNT03-31-07 | Given a save sent twice by a double click, when the second arrives, then it has no second effect. | TC-CNT03-009-S03 (security) | - | ST-CNT03-009-BE-02 |
| AC-US-CNT03-009-08 | AC-SEC-CNT03-31-08 | Given any change to an answer, a label, the switch, the limit or a waiting message, when it is saved, then the audit log records who, what, when and the old and new value; no secret is in the entry. | TC-CNT03-009-S04 (security) | - | ST-CNT03-009-BE-02 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CNT03-009-BE-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT03-009-BE-02 |

## 4. Work order (test first)

Start with card ST-CNT03-009-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT03-009-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT03-009-BE-01 | TC-CNT03-009-J01, TC-CNT03-009-P01, TC-CNT03-009-J02, TC-CNT03-009-P02, TC-CNT03-009-J03, TC-CNT03-009-P03, TC-CNT03-009-J04, TC-CNT03-009-P04, TC-CNT03-009-S02 | AssistantPictureRules: assertAccepted |
| 2 | ST-CNT03-009-BE-02 | TC-CNT03-009-S03, TC-CNT03-009-S04 | AssistantSettingsChangedHandler: handle |

## 5. The sub-tasks

### ST-CNT03-009-BE-01 AssistantPictureRules

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/policies/assistant-picture-rules.policy.ts` (new). Test file: `backend/libs/content/src/policies/assistant-picture-rules.policy.spec.ts`. |
| Classes and methods | AssistantPictureRules: assertAccepted |
| What to do | **Call FileChecker.check** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01) for control A03; do not rebuild it.<br>`assertAccepted`: StoredFileLinkChecker.assertOwnedAccepted with purpose assistantPicture: type by content, size and damage were checked by ContentFileService.completeUpload; a refused file never gets a link (refused picture).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | StoredFileLinkChecker.assertOwnedAccepted (owner epic or framework; use the stand-in port until it exists) |
| Test first | Cases TC-CNT03-009-J01, TC-CNT03-009-J02, TC-CNT03-009-J03, TC-CNT03-009-J04, TC-CNT03-009-P01, TC-CNT03-009-P02, TC-CNT03-009-P03, TC-CNT03-009-P04, TC-CNT03-009-S02. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/policies/assistant-picture-rules.policy.ts` |
| OWASP | A03, A04, A09 · AC-SEC-CNT03-31-04; AC-SEC-CNT03-31-05; AC-SEC-CNT03-31-07; AC-SEC-CNT03-31-08 · An assistant picture of the wrong type by content, too large or damaged is refused; Also proved here, built in another card: AC-SEC-CNT03-31-04 A wrong type, length or range in any field is refused with the standard error (answers here; name and limit in the settings save of LLD-EPIC-TEN-01) (built in ST-CNT03-002-BE-06, Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01); settings fields by AssistantSettingsService.save (LLD-EPIC-TEN-01)); AC-SEC-CNT03-31-07 A save sent twice by a double click has no second effect (built in ST-CNT03-002-BE-06, Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01)); AC-SEC-CNT03-31-08 Every change to an answer, label, switch, limit or waiting message is audited with who, what, when and the old and new value (built in ST-CNT03-002-BE-01, Reuse AuditWriter.record (LLD-EPIC-PLT-01)) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-009-J01, TC-CNT03-009-J02, TC-CNT03-009-J03, TC-CNT03-009-J04, TC-CNT03-009-P01, TC-CNT03-009-P02, TC-CNT03-009-P03, TC-CNT03-009-P04, TC-CNT03-009-S02). The security test TC-CNT03-009-S02 of AC-SEC-CNT03-31-05 passes, and `@owasp A03 AC-SEC-CNT03-31-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-009-BE-02 AssistantSettingsChangedHandler

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/background-worker/src/processors/assistant-settings-changed.handler.ts` (new). Test file: `backend/apps/background-worker/src/processors/assistant-settings-changed.handler.spec.ts`. |
| Classes and methods | AssistantSettingsChangedHandler: handle |
| What to do | `handle`: Point P-6. Registered with JobConsumer for message assistant-settings.changed; MessageDedupe.claim drops a repeat (no second effect); inside TenantContext.run(tenant) call AssistantSettingsProvider.applyChange (EPIC-CUS-05) with the switch and limit state; AuditWriter.record the application. The save itself, its field checks, the limit rules and its audit entry are in AssistantSettingsService.save of LLD-EPIC-TEN-01. |
| Depends on | MessageDedupe.claim (owner epic or framework; use the stand-in port until it exists); TenantContext.run (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); AssistantSettingsProvider.applyChange (owner epic or framework; use the stand-in port until it exists); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) |
| Test first | Cases TC-CNT03-009-S03, TC-CNT03-009-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/background-worker/src/processors/assistant-settings-changed.handler.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-009-S03, TC-CNT03-009-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT03-009-BE-01 | AC-US-CNT03-009-01, AC-US-CNT03-009-02, AC-US-CNT03-009-03, {blue}AC-US-CNT03-009-04, AC-US-CNT03-009-06 | TC-CNT03-009-J01, TC-CNT03-009-P01, TC-CNT03-009-J02, TC-CNT03-009-P02, TC-CNT03-009-J03, TC-CNT03-009-P03, TC-CNT03-009-J04, TC-CNT03-009-P04, TC-CNT03-009-S02 | `backend/libs/content/src/policies/assistant-picture-rules.policy.ts` | section 6, slice 9 |
| ST-CNT03-009-BE-02 | AC-US-CNT03-009-07, AC-US-CNT03-009-08 | TC-CNT03-009-S03, TC-CNT03-009-S04 | `backend/apps/background-worker/src/processors/assistant-settings-changed.handler.ts` | section 6, slice 9 |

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
| P-6 | AssistantSettingsService (EPIC-TEN-01) cannot call the assistant library (lower layer) to tell it of a changed switch or limit | {blue}Suggested: TEN-01 writes message assistant-settings.changed with OutboxWriter.add; AssistantSettingsChangedHandler here applies it with AssistantSettingsProvider.applyChange{/blue} | open |
| P-7 | Who writes the check of the assistant picture when TEN-01 saves settings | {blue}File refusal happens at API-FIL-02 (purpose assistantPicture added to StorageConfig); AssistantPictureRules is available to the save; TEN-01 owner confirms how it is called{/blue} | open |
| TBD-CNT03-06 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, the story and the pseudo-code. |
