# Sub-tasks · US-TNT01-008 First administrator of a new tenant receives the invitation (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT01-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT01-008 First administrator of a new tenant receives the invitation (phase 1) |
| Epic | EPIC-TNT-01 (Tenant onboarding and lifecycle) |
| Layer | Integration (back-end classes) |
| Story size | Medium |
| Built from | LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 1 |
| Acceptance criteria | 2 (0 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-TNT01-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT01-008-01 | AC-TNT01-43-11 | Given a tenant created but the invitation e-mail could not be sent, when the hand-off fails, then the tenant is kept, the failure is returned, and the invitation can be sent again (API-ACC-03 (US-STF01-005)). | - | TC-TNT01-008-P01 | ST-TNT01-008-BE-01 |
| AC-US-TNT01-008-02 | AC-TNT01-43-07 | Given a valid create request, when the tenant is committed, then the first tenant administrator is invited and receives an e-mail with a link to set a password. | - | TC-TNT01-008-P02 | ST-TNT01-008-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutsideCallClient | ST-PLT01-016-BE-01 | ST-TNT01-008-BE-01 |
| RetryPolicy | ST-PLT01-016-BE-04 | ST-TNT01-008-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CreateTenantService | ST-TNT01-002-BE-04 | ST-TNT01-008-BE-01 |

## 4. Work order (test first)

Start with card ST-TNT01-008-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT01-008-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT01-008-BE-01 | TC-TNT01-008-E01, TC-TNT01-008-P01, TC-TNT01-008-E02, TC-TNT01-008-P02 | FirstAdministratorHandoff: send |

## 5. The sub-tasks

### ST-TNT01-008-BE-01 FirstAdministratorHandoff

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/services/first-administrator-handoff.service.ts` (new). Test file: `backend/apps/admin-api/src/services/first-administrator-handoff.service.spec.ts`. |
| Classes and methods | FirstAdministratorHandoff: send |
| What to do | `send`:<br>1. Called by CreateTenantService after the commit with the InvitationTicket.<br>2. StaffMailSender.sendInvitation(ticket) (time-out, retry with growing waits and breaker through OutsideCallClient, all in LLD-EPIC-STF-01 and the platform).<br>3. Return invitationSent true or false; the invitation stays, so resend (API-ACC-03 of EPIC-STF-01) works when the mail failed.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | StaffMailSender.sendInvitation (owner epic or framework; use the stand-in port until it exists); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); RetryPolicy.nextDelay (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04); CreateTenantService (ST-TNT01-002-BE-04) |
| Test first | Cases TC-TNT01-008-E01, TC-TNT01-008-E02, TC-TNT01-008-P01, TC-TNT01-008-P02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/services/first-administrator-handoff.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-008-E01, TC-TNT01-008-E02, TC-TNT01-008-P01, TC-TNT01-008-P02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT01-008-BE-01 | AC-US-TNT01-008-01, AC-US-TNT01-008-02 | TC-TNT01-008-E01, TC-TNT01-008-P01, TC-TNT01-008-E02, TC-TNT01-008-P02 | `backend/apps/admin-api/src/services/first-administrator-handoff.service.ts` | section 6, slice 8 |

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
| TBD-TNT01-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, the story and the pseudo-code. |
