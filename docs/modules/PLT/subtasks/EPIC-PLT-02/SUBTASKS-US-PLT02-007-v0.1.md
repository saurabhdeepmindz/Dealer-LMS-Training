# Sub-tasks · US-PLT02-007 Customers' videos and files arrive through the content delivery network

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-PLT02-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-PLT02-007 Customers' videos and files arrive through the content delivery network |
| Epic | EPIC-PLT-02 (Platform foundation, rollout and monitoring) |
| Layer | Integration (back-end classes) |
| Story size | Medium |
| Built from | LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 3 |
| Acceptance criteria | 3 (0 security) |
| Contracts | API-FIL-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT02-007-01 | AC-PLT02-X-22 | Given a video or a static file (picture, script, style), when it is requested by a kiosk or phone, then it is delivered through the content delivery network and not from the application service; a repeat request is served from the network's copy. | - | TC-PLT02-007-P01 | ST-PLT02-007-IN-01 |
| {blue}AC-US-PLT02-007-02{/blue} | AC-PLT02-X-23 | {blue}Given a video, when the whole small rendition (about 1 MB) is loaded on a 2 Mbps line, then it is ready in under 5 seconds (HLD v3 section 15), tested on a throttled phone and the kiosk network.{/blue} | - | TC-PLT02-007-P02 | ST-PLT02-007-IN-01 |
| AC-US-PLT02-007-03 | AC-PLT02-X-24 | Given a private file such as a certificate or an export, when it is requested, then it is delivered by a short-lived address for that tenant only and is never cached for other users (API-FIL-03 (US-CNT01-005)). | - | TC-PLT02-007-P03 | ST-PLT02-007-IN-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| TransportAndEncryption | ST-PLT02-004-IN-05 | ST-PLT02-007-IN-01 |

## 4. Work order (test first)

Start with card ST-PLT02-007-IN-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-PLT02-007-IN-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-PLT02-007-BE-01 | supporting unit test | CacheHeaderPolicy: forStaticFile, forPrivateFile |
| 2 | ST-PLT02-007-IN-01 | TC-PLT02-007-E01, TC-PLT02-007-P01, TC-PLT02-007-E02, TC-PLT02-007-P02, TC-PLT02-007-E03, TC-PLT02-007-P03 | DeliveryNetworkSettings: configure |
| 3 | ST-PLT02-007-BE-02 | supporting unit test | VideoStartSpec: measureOnThrottledLine |

## 5. The sub-tasks

### ST-PLT02-007-IN-01 DeliveryNetworkSettings

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `infra/terraform/modules/delivery-network/main.tf` (new). |
| Classes and methods | DeliveryNetworkSettings: configure |
| What to do | 1. Declare the origin as the storage bucket; the bucket is not public and only the network may read it.<br>2. Cache videos and files by path with a time stated in the settings; redirect or refuse plain HTTP (TransportAndEncryption).<br>3. A file address that expired answers with the standard error (FileAddressExpiredException of LLD-EPIC-CNT-01); this module only forwards.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TransportAndEncryption (ST-PLT02-004-IN-05) |
| Test first | Cases TC-PLT02-007-E01, TC-PLT02-007-E02, TC-PLT02-007-E03, TC-PLT02-007-P01, TC-PLT02-007-P02, TC-PLT02-007-P03. Plan check and a test fire of the alarm in the test environment. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/delivery-network/main.tf` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-007-E01, TC-PLT02-007-E02, TC-PLT02-007-E03, TC-PLT02-007-P01, TC-PLT02-007-P02, TC-PLT02-007-P03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-007-BE-01 CacheHeaderPolicy

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/infrastructure/src/policies/cache-header.policy.ts` (new). Test file: `libs/infrastructure/src/policies/cache-header.policy.spec.ts`. |
| Classes and methods | CacheHeaderPolicy: forStaticFile, forPrivateFile |
| What to do | `forStaticFile`: forStaticFile of CacheHeaderPolicy for the story (customers' videos and files arrive through the content delivery network): follow the LLD slice 7; keep the method within 30 lines.<br>`forPrivateFile`: Return headers that forbid shared caching (private, no store) and an expiry equal to the address life; forStaticFile returns a long cache life for versioned files only. |
| Depends on | NoStoreInterceptor (same rule for API answers) (owner epic or framework; use the stand-in port until it exists) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-PLT02-007. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/infrastructure/src/policies/cache-header.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-007-BE-02 VideoStartSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `tests/performance/video-start.spec.ts` (new). Test file: `tests/performance/video-start.spec.spec.ts`. |
| Classes and methods | VideoStartSpec: measureOnThrottledLine |
| What to do | `measureOnThrottledLine`: measureOnThrottledLine of VideoStartSpec for the story (customers' videos and files arrive through the content delivery network): follow the LLD slice 7; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-007. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/tests/performance/video-start.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT02-007-IN-01 | AC-US-PLT02-007-01, {blue}AC-US-PLT02-007-02, AC-US-PLT02-007-03 | TC-PLT02-007-E01, TC-PLT02-007-P01, TC-PLT02-007-E02, TC-PLT02-007-P02, TC-PLT02-007-E03, TC-PLT02-007-P03 | `infra/terraform/modules/delivery-network/main.tf` | section 6, slice 7 |
| ST-PLT02-007-BE-01 | - | - | `libs/infrastructure/src/policies/cache-header.policy.ts` | section 6, slice 7 |
| ST-PLT02-007-BE-02 | - | - | `tests/performance/video-start.spec.ts` | section 6, slice 7 |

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
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, the story and the pseudo-code. |
