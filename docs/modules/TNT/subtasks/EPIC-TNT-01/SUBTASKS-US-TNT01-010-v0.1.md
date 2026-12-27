# Sub-tasks · US-TNT01-010 Platform administrator creates a tenant in four steps (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT01-010** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT01-010 Platform administrator creates a tenant in four steps (phase 2) |
| Epic | EPIC-TNT-01 (Tenant onboarding and lifecycle) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, slice 10; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 8 (0 security) |
| Contracts | API-PLT-02 |
| Items decided later (TBD) | TBD-TNT01-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT01-010-01 | AC-TNT01-43-01 | Given the page, when it opens, then it shows the step indicator Company, Programme, First administrator, Review, and the buttons Next and Cancel; Next checks the step before moving on. | TC-TNT01-010-J01 | TC-TNT01-010-E01 | ST-TNT01-010-FE-01 |
| AC-US-TNT01-010-02 | AC-TNT01-43-02 | Given step 1, when the person fills it, then Company name, Short code (3 to 6 letters), Region (India, the only value now) and Default language (English and Hindi) are asked, with the hint that the short code is used in reports and links. | TC-TNT01-010-J02 | TC-TNT01-010-E02 | ST-TNT01-010-FE-01 |
| AC-US-TNT01-010-03 | AC-TNT01-43-04 | Given step 2, when the person fills it, then Programme name (the name customers see) is required, and the page says logo and colours are set later by the tenant. | TC-TNT01-010-J03 | TC-TNT01-010-E03 | ST-TNT01-010-FE-01 |
| AC-US-TNT01-010-04 | AC-TNT01-43-05 | Given step 3, when the person fills it, then the first administrator's name and e-mail are asked, and the page says this person receives the invitation to set a password. | TC-TNT01-010-J04 | TC-TNT01-010-E04 | ST-TNT01-010-FE-01 |
| AC-US-TNT01-010-05 | AC-TNT01-43-06 | Given step 4, when it opens, then it shows every value entered and says the tenant starts Active, with the buttons 'Create tenant and send invitation' and Back. | TC-TNT01-010-J05 | TC-TNT01-010-E05 | ST-TNT01-010-FE-01 |
| AC-US-TNT01-010-06 | AC-TNT01-43-08 | Given a tenant that was created, when the page shows the result, then it says what happens next (the invitation was sent), offers Open the tenant and Back to tenants, and the new tenant appears in the list. | TC-TNT01-010-J06 | TC-TNT01-010-E06 | ST-TNT01-010-FE-01 |
| AC-US-TNT01-010-07 | AC-TNT01-43-10 | Given the duplicate error, when the page shows it, then it shows 'This short code is already used' with the name of the tenant that has it, the short code field is marked in error and the person can change it and go on. | TC-TNT01-010-J07 | TC-TNT01-010-E07 | ST-TNT01-010-FE-01 |
| AC-US-TNT01-010-08 | AC-TNT01-43-12 | Given the invitation failure, when the page shows it, then it says the tenant was created, the invitation was not sent, and offers Send again. | TC-TNT01-010-J08 | TC-TNT01-010-E08 | ST-TNT01-010-FE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-PLT-02 | TC-TNT01-010-C02 | ST-TNT01-010-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-TNT01-010-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-PLT-43-main | PLT-43 main view | HF-PLT-43-create-a-tenant.html |
| UX-PLT-43-invitation-e-mail-could-not-be-sent | PLT-43 invitation e-mail could not be sent | HF-PLT-43-create-a-tenant.html#invitation-e-mail-could-not-be-sent |
| UX-PLT-43-duplicate-short-code | PLT-43 duplicate short code | HF-PLT-43-create-a-tenant.html#duplicate-short-code |
| UX-PLT-43-created | PLT-43 tenant created | HF-PLT-43-create-a-tenant.html#created |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-TNT01-010-FE-05 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| TenantsApi | ST-TNT01-009-FE-08 | ST-TNT01-010-FE-07 |

## 4. Work order (test first)

Start with card ST-TNT01-010-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT01-010-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT01-010-FE-08 | supporting unit test | createTenantSchema: parse |
| 2 | ST-TNT01-010-FE-07 | supporting unit test | useCreateTenant: create, resendInvitation |
| 3 | ST-TNT01-010-FE-01 | TC-TNT01-010-E01, TC-TNT01-010-J01, TC-TNT01-010-E02, TC-TNT01-010-J02, TC-TNT01-010-E03, TC-TNT01-010-J03, TC-TNT01-010-E04, TC-TNT01-010-J04, TC-TNT01-010-E05, TC-TNT01-010-J05, TC-TNT01-010-E06, TC-TNT01-010-J06, TC-TNT01-010-E07, TC-TNT01-010-J07, TC-TNT01-010-E08, TC-TNT01-010-J08, TC-TNT01-010-C02 | CreateTenantWizard: render, next, submit |
| 4 | ST-TNT01-010-FE-02 | supporting unit test | CompanyStep: render |
| 5 | ST-TNT01-010-FE-03 | supporting unit test | ProgrammeStep: render |
| 6 | ST-TNT01-010-FE-04 | supporting unit test | FirstAdminStep: render |
| 7 | ST-TNT01-010-FE-05 | supporting unit test | ReviewStep: render |
| 8 | ST-TNT01-010-FE-06 | supporting unit test | CreateResultNotice: render |
| 9 | ST-TNT01-010-FE-09 | supporting unit test | CreateTenantRoute: default export |

## 5. The sub-tasks

### ST-TNT01-010-FE-01 CreateTenantWizard

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/platform/components/CreateTenantWizard/CreateTenantWizard.tsx` (new). Test file: `frontend/src/features/platform/components/CreateTenantWizard/CreateTenantWizard.test.tsx`. |
| Classes and methods | CreateTenantWizard: render, next, submit |
| What to do | `render`: Draw the step navigation (Company, Programme, First administrator, Review) and the current step component; step state is local (F9).<br>`next`: Validate the current step with createTenantSchema; when valid go to the next step, else show the field errors; Back keeps the entered values.<br>`submit`:<br>1. createTenantSchema per step (company name, short code 3 to 6 letters, region, language, programme name, administrator name and e-mail).<br>2. useCreateTenant.create with a new Idempotency-Key; the button is disabled while sending (no double create).<br>3. On SHORT_CODE_TAKEN show the 'duplicate short code' state with the owner's name.<br>4. On success show CreateResultNotice: created, or created but the invitation e-mail failed with a Resend button (API-ACC-03 of EPIC-STF-01).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useCreateTenant.create (ST-TNT01-010-FE-07); CreateResultNotice (ST-TNT01-010-FE-06) |
| Test first | Cases TC-TNT01-010-C02, TC-TNT01-010-E01, TC-TNT01-010-E02, TC-TNT01-010-E03, TC-TNT01-010-E04, TC-TNT01-010-E05, TC-TNT01-010-E06, TC-TNT01-010-E07, TC-TNT01-010-E08, TC-TNT01-010-J01, TC-TNT01-010-J02, TC-TNT01-010-J03, TC-TNT01-010-J04, TC-TNT01-010-J05, TC-TNT01-010-J06, TC-TNT01-010-J07, TC-TNT01-010-J08. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/components/CreateTenantWizard/CreateTenantWizard.tsx` |
| HF reference | HF-PLT-43-create-a-tenant.html; states main, invitation-e-mail-could-not-be-sent, duplicate-short-code, created; blocks Step navigation (1 Company, 2 Programme, 3 First administrator, 4 Review); UX cases UX-PLT-43-main, UX-PLT-43-invitation-e-mail-could-not-be-sent, UX-PLT-43-duplicate-short-code, UX-PLT-43-created |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-010-C02, TC-TNT01-010-E01, TC-TNT01-010-E02, TC-TNT01-010-E03, TC-TNT01-010-E04, TC-TNT01-010-E05, TC-TNT01-010-E06, TC-TNT01-010-E07, TC-TNT01-010-E08, TC-TNT01-010-J01, TC-TNT01-010-J02, TC-TNT01-010-J03, TC-TNT01-010-J04, TC-TNT01-010-J05, TC-TNT01-010-J06, TC-TNT01-010-J07, TC-TNT01-010-J08). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-010-FE-02 CompanyStep

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/components/CompanyStep/CompanyStep.tsx` (new). Test file: `frontend/src/features/platform/components/CompanyStep/CompanyStep.test.tsx`. |
| Classes and methods | CompanyStep: render |
| What to do | `render`: Draw company name, short code, region and language; show the error text under the field from createTenantSchema or the server answer; the short code is shown in capitals only for display. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TNT01-010. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/components/CompanyStep/CompanyStep.tsx` |
| HF reference | HF-PLT-43-create-a-tenant.html; states main, invitation-e-mail-could-not-be-sent, duplicate-short-code, created; blocks Company fields and short code; UX cases UX-PLT-43-main, UX-PLT-43-invitation-e-mail-could-not-be-sent, UX-PLT-43-duplicate-short-code, UX-PLT-43-created |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-010-FE-03 ProgrammeStep

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/components/ProgrammeStep/ProgrammeStep.tsx` (new). Test file: `frontend/src/features/platform/components/ProgrammeStep/ProgrammeStep.test.tsx`. |
| Classes and methods | ProgrammeStep: render |
| What to do | `render`: Draw the programme name and the choice 'platform default models'; an own set is picked later (EPIC-TNT-02). |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TNT01-010. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/components/ProgrammeStep/ProgrammeStep.tsx` |
| HF reference | HF-PLT-43-create-a-tenant.html; states main, invitation-e-mail-could-not-be-sent, duplicate-short-code, created; blocks Programme name and default models choice; UX cases UX-PLT-43-main, UX-PLT-43-invitation-e-mail-could-not-be-sent, UX-PLT-43-duplicate-short-code, UX-PLT-43-created |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-010-FE-04 FirstAdminStep

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/components/FirstAdminStep/FirstAdminStep.tsx` (new). Test file: `frontend/src/features/platform/components/FirstAdminStep/FirstAdminStep.test.tsx`. |
| Classes and methods | FirstAdminStep: render |
| What to do | `render`: Draw the administrator name and work e-mail; the e-mail is shown only here and on the review. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TNT01-010. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/components/FirstAdminStep/FirstAdminStep.tsx` |
| HF reference | HF-PLT-43-create-a-tenant.html; states main, invitation-e-mail-could-not-be-sent, duplicate-short-code, created; blocks Administrator name and work e-mail; UX cases UX-PLT-43-main, UX-PLT-43-invitation-e-mail-could-not-be-sent, UX-PLT-43-duplicate-short-code, UX-PLT-43-created |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-010-FE-05 ReviewStep

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/components/ReviewStep/ReviewStep.tsx` (new). Test file: `frontend/src/features/platform/components/ReviewStep/ReviewStep.test.tsx`. |
| Classes and methods | ReviewStep: render |
| What to do | `render`: Show all entered values as text through OutputEncoder with a Create button; the button is disabled while sending. |
| Depends on | OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TNT01-010. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/components/ReviewStep/ReviewStep.tsx` |
| HF reference | HF-PLT-43-create-a-tenant.html; states main, invitation-e-mail-could-not-be-sent, duplicate-short-code, created; blocks Review and Create; UX cases UX-PLT-43-main, UX-PLT-43-invitation-e-mail-could-not-be-sent, UX-PLT-43-duplicate-short-code, UX-PLT-43-created |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-010-FE-06 CreateResultNotice

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/components/CreateResultNotice/CreateResultNotice.tsx` (new). Test file: `frontend/src/features/platform/components/CreateResultNotice/CreateResultNotice.test.tsx`. |
| Classes and methods | CreateResultNotice: render |
| What to do | `render`: Choose the text from the result or the error code (SHORT_CODE_TAKEN shows the owner's name as text); the failed-e-mail state shows a Resend button that calls useCreateTenant.resendInvitation. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TNT01-010. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/components/CreateResultNotice/CreateResultNotice.tsx` |
| HF reference | HF-PLT-43-create-a-tenant.html; states main, invitation-e-mail-could-not-be-sent, duplicate-short-code, created; blocks Alerts: created, failed e-mail, duplicate code; UX cases UX-PLT-43-main, UX-PLT-43-invitation-e-mail-could-not-be-sent, UX-PLT-43-duplicate-short-code, UX-PLT-43-created |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-010-FE-07 useCreateTenant

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/hooks/useCreateTenant.ts` (new). Test file: `frontend/src/features/platform/hooks/useCreateTenant.test.ts`. |
| Classes and methods | useCreateTenant: create, resendInvitation |
| What to do | `create`: Call TenantsApi.create with a new Idempotency-Key; return created or the standard error code (SHORT_CODE_TAKEN); on success refresh useTenants.<br>`resendInvitation`: Call the resend operation API-ACC-03 of EPIC-STF-01 (UsersApi.resend of LLD-EPIC-STF-01) with a new Idempotency-Key. |
| Depends on | TenantsApi.create (ST-TNT01-009-FE-08) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TNT01-010. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/hooks/useCreateTenant.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-43-create-a-tenant.html; UX-PLT-43-main, UX-PLT-43-invitation-e-mail-could-not-be-sent, UX-PLT-43-duplicate-short-code, UX-PLT-43-created) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-010-FE-08 createTenantSchema

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/schemas/createTenantSchema.ts` (new). Test file: `frontend/src/features/platform/schemas/createTenantSchema.test.ts`. |
| Classes and methods | createTenantSchema: parse |
| What to do | `parse`: Company name required; short code letters only, 3 to 6; region and language from the lists; programme name required; administrator name and e-mail shape; return field errors; the server checks again. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-TNT01-010. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/schemas/createTenantSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-43-create-a-tenant.html; UX-PLT-43-main, UX-PLT-43-invitation-e-mail-could-not-be-sent, UX-PLT-43-duplicate-short-code, UX-PLT-43-created) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-010-FE-09 CreateTenantRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(platform)/platform/tenants/new/page.tsx` (new). |
| Classes and methods | CreateTenantRoute: default export |
| What to do | Return CreateTenantWizard only; no logic here (F1). |
| Depends on | CreateTenantWizard (ST-TNT01-010-FE-01) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-TNT01-010. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/app/(platform)/platform/tenants/new/page.tsx` |
| HF reference | HF-PLT-43-create-a-tenant.html; states main, invitation-e-mail-could-not-be-sent, duplicate-short-code, created; blocks the whole screen; UX cases UX-PLT-43-main, UX-PLT-43-invitation-e-mail-could-not-be-sent, UX-PLT-43-duplicate-short-code, UX-PLT-43-created |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT01-010-FE-01 | AC-US-TNT01-010-01, AC-US-TNT01-010-02, AC-US-TNT01-010-03, AC-US-TNT01-010-04, AC-US-TNT01-010-05, AC-US-TNT01-010-06, AC-US-TNT01-010-07, AC-US-TNT01-010-08 | TC-TNT01-010-E01, TC-TNT01-010-J01, TC-TNT01-010-E02, TC-TNT01-010-J02, TC-TNT01-010-E03, TC-TNT01-010-J03, TC-TNT01-010-E04, TC-TNT01-010-J04, TC-TNT01-010-E05, TC-TNT01-010-J05, TC-TNT01-010-E06, TC-TNT01-010-J06, TC-TNT01-010-E07, TC-TNT01-010-J07, TC-TNT01-010-E08, TC-TNT01-010-J08, TC-TNT01-010-C02 | `frontend/src/features/platform/components/CreateTenantWizard/CreateTenantWizard.tsx` | section 6, slice 10 |
| ST-TNT01-010-FE-02 | - | - | `frontend/src/features/platform/components/CompanyStep/CompanyStep.tsx` | section 6, slice 10 |
| ST-TNT01-010-FE-03 | - | - | `frontend/src/features/platform/components/ProgrammeStep/ProgrammeStep.tsx` | section 6, slice 10 |
| ST-TNT01-010-FE-04 | - | - | `frontend/src/features/platform/components/FirstAdminStep/FirstAdminStep.tsx` | section 6, slice 10 |
| ST-TNT01-010-FE-05 | - | - | `frontend/src/features/platform/components/ReviewStep/ReviewStep.tsx` | section 6, slice 10 |
| ST-TNT01-010-FE-06 | - | - | `frontend/src/features/platform/components/CreateResultNotice/CreateResultNotice.tsx` | section 6, slice 10 |
| ST-TNT01-010-FE-07 | - | - | `frontend/src/features/platform/hooks/useCreateTenant.ts` | section 6, slice 10 |
| ST-TNT01-010-FE-08 | - | - | `frontend/src/features/platform/schemas/createTenantSchema.ts` | section 6, slice 10 |
| ST-TNT01-010-FE-09 | - | - | `frontend/src/app/(platform)/platform/tenants/new/page.tsx` | section 6, slice 10 |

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
