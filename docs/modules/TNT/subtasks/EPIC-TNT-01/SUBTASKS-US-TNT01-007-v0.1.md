# Sub-tasks · US-TNT01-007 Platform keeps every tenant apart and holds tenant specifics only as tenant data (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT01-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT01-007 Platform keeps every tenant apart and holds tenant specifics only as tenant data (phase 1) |
| Epic | EPIC-TNT-01 (Tenant onboarding and lifecycle) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 3 |
| Acceptance criteria | 7 (3 security) |
| Contracts | none (internal story) |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT01-007-01 | AC-TNT01-42-13 | Given the first tenant, when the platform is read, then its programme name, branding, safety line, vehicle models and reward values are found only in tenant configuration and content, not in shared code or shared tables. | TC-TNT01-007-J01 | TC-TNT01-007-P01 | ST-TNT01-007-BE-01 |
| AC-US-TNT01-007-02 | AC-TNT01-43-13 | Given the new tenant, when its data is stored, then every tenant-owned record carries the tenant id and cannot be read from another tenant. | TC-TNT01-007-J02 | TC-TNT01-007-P02 | ST-TNT01-007-BE-01 |
| AC-US-TNT01-007-03 | AC-TNT01-43-14 | Given any request, when it is handled, then the tenant is taken from the token or the API key and never from a value in the request body, path or query. | TC-TNT01-007-J03 | TC-TNT01-007-P03 | ST-TNT01-007-BE-01 |
| AC-US-TNT01-007-04 | AC-TNT01-43-15 | Given the platform, when the levels are read, then they are platform owner, tenant, dealer and customer, and one installation serves many tenants. | TC-TNT01-007-J04 | TC-TNT01-007-P04 | ST-TNT01-007-BE-01 |
| AC-US-TNT01-007-05 | AC-SEC-TNT01-43-08 | Given tenant 1 data, when a user of tenant 2 asks for it by changing an id, then nothing is returned. | TC-TNT01-007-S01 (security) | - | ST-TNT01-007-BE-01 |
| AC-US-TNT01-007-06 | AC-SEC-TNT01-X-01 | Given an error inside the tenant or permission check, when the request is handled, then it is refused, never allowed. | TC-TNT01-007-S02 (security) | - |  |
| AC-US-TNT01-007-07 | AC-SEC-TNT01-X-02 | Given tenant filters, when a query runs without the tenant filter, then the database refuses to return rows of another tenant. | TC-TNT01-007-S03 (security) | - | ST-TNT01-007-IN-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| RlsSession | ST-PLT01-001-BE-11 | ST-TNT01-007-IN-01 |
| TenancyProbe | ST-PLT01-001-BE-18 | ST-TNT01-007-BE-01 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TNT01-007-IN-01 |

## 4. Work order (test first)

Start with card ST-TNT01-007-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT01-007-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT01-007-BE-01 | TC-TNT01-007-J01, TC-TNT01-007-P01, TC-TNT01-007-J02, TC-TNT01-007-P02, TC-TNT01-007-J03, TC-TNT01-007-P03, TC-TNT01-007-J04, TC-TNT01-007-P04, TC-TNT01-007-S01 | TenantIsolationSuite: run |
| 2 | ST-TNT01-007-IN-01 | TC-TNT01-007-S03 | TenantTableCheck: run |
| 3 | ST-TNT01-007-IN-02 | supporting unit test | TenantSpecificsCheck: run |

## 5. The sub-tasks

### ST-TNT01-007-BE-01 TenantIsolationSuite

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/tenancy/tenant-isolation.spec.ts` (new). Test file: `backend/tests/tenancy/tenant-isolation.spec.spec.ts`. |
| Classes and methods | TenantIsolationSuite: run |
| What to do | **Call TenancyProbe** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18) for control A01; do not rebuild it.<br>`run`: For each tenant-owned table of the epics: TenancyProbe.crossTenantRead and crossTenantWrite as tenant 2 on tenant 1's id: nothing is returned or changed.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18) |
| Test first | Cases TC-TNT01-007-J01, TC-TNT01-007-J02, TC-TNT01-007-J03, TC-TNT01-007-J04, TC-TNT01-007-P01, TC-TNT01-007-P02, TC-TNT01-007-P03, TC-TNT01-007-P04, TC-TNT01-007-S01. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/tests/tenancy/tenant-isolation.spec.ts` |
| OWASP | A01, A04 · AC-SEC-TNT01-43-08; AC-SEC-TNT01-X-01 · A user of tenant 2 asking for tenant 1 data by changing an id gets nothing; Also proved here, built in another card: AC-SEC-TNT01-X-01 An error inside the tenant or permission check refuses the request; it never allows (built in ST-TNT01-004-BE-05, Reuse FailClosedRunner (LLD-EPIC-PLT-01); the gate TenantOpenGuard is of LLD-EPIC-PLT-02) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-007-J01, TC-TNT01-007-J02, TC-TNT01-007-J03, TC-TNT01-007-J04, TC-TNT01-007-P01, TC-TNT01-007-P02, TC-TNT01-007-P03, TC-TNT01-007-P04, TC-TNT01-007-S01). The security test TC-TNT01-007-S01 of AC-SEC-TNT01-43-08 passes, and `@owasp A01 AC-SEC-TNT01-43-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-007-IN-01 TenantTableCheck

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `scripts/security-gates/check-tenant-tables.cjs` (new). Test file: `scripts/security-gates/check-tenant-tables.spec.ts`. |
| Classes and methods | TenantTableCheck: run |
| What to do | **Call RlsSession, TenantPolicyBuilder** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`run`: Build gate: every migration that adds a tenant-owned table has tenant_id and calls TenantPolicyBuilder.apply; a query without the filter returns no rows of another tenant because of the row-level policy (RlsSession.bind). Tables of the platform itself are on a short list. |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12); RlsSession.bind (LLD-EPIC-PLT-01, ST-PLT01-001-BE-11) |
| Test first | Cases TC-TNT01-007-S03. Unit test beside the file. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/scripts/security-gates/check-tenant-tables.cjs` |
| OWASP | A01 · AC-SEC-TNT01-X-02 · A query without the tenant filter returns no rows of another tenant because the database refuses |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-007-S03). The security test TC-TNT01-007-S03 of AC-SEC-TNT01-X-02 passes, and `@owasp A01 AC-SEC-TNT01-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-007-IN-02 TenantSpecificsCheck

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `scripts/security-gates/check-tenant-specifics.cjs` (new). Test file: `scripts/security-gates/check-tenant-specifics.spec.ts`. |
| Classes and methods | TenantSpecificsCheck: run |
| What to do | `run`: Build gate (rule T4): no folder, file, class or test is named after a tenant; programme name, pass mark, question count and brand are tenant settings. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-TNT01-007. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/scripts/security-gates/check-tenant-specifics.cjs` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT01-007-BE-01 | AC-US-TNT01-007-01, AC-US-TNT01-007-02, AC-US-TNT01-007-03, AC-US-TNT01-007-04, AC-US-TNT01-007-05 | TC-TNT01-007-J01, TC-TNT01-007-P01, TC-TNT01-007-J02, TC-TNT01-007-P02, TC-TNT01-007-J03, TC-TNT01-007-P03, TC-TNT01-007-J04, TC-TNT01-007-P04, TC-TNT01-007-S01 | `backend/tests/tenancy/tenant-isolation.spec.ts` | section 6, slice 7 |
| ST-TNT01-007-IN-01 | AC-US-TNT01-007-07 | TC-TNT01-007-S03 | `scripts/security-gates/check-tenant-tables.cjs` | section 6, slice 7 |
| ST-TNT01-007-IN-02 | - | - | `scripts/security-gates/check-tenant-specifics.cjs` | section 6, slice 7 |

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
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, the story and the pseudo-code. |
