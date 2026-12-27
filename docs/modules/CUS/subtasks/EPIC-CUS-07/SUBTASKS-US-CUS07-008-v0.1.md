# Sub-tasks · US-CUS07-008 Customer shares the certificate through the phone's share options

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS07-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS07-008 Customer shares the certificate through the phone's share options |
| Epic | EPIC-CUS-07 (Safety Ready certificate, sharing and public check page) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-07-certificate-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 10 (1 security) |
| Contracts | API-CRT-01, API-CRT-02, API-CRT-03 |
| Items decided later (TBD) | TBD-CUS07-04, TBD-CUS07-07, TBD-CUS07-08, TBD-CUS07-09 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS07-008-01 | AC-CUS-18-01 | Given a customer who earned the certificate, when CUS-18 opens, then a preview of what will be shared is shown (API-CRT-03 returns share text, picture and check link). | TC-CUS07-008-J01 | TC-CUS07-008-E01 | ST-CUS07-008-FE-02 |
| AC-US-CUS07-008-02 | AC-CUS-18-02 | Given CUS-18 is open, when the customer chooses a share option, then the phone's own share sheet opens with the share text, the picture and the public check link. | TC-CUS07-008-J02 | TC-CUS07-008-E02 | ST-CUS07-008-FE-02 |
| AC-US-CUS07-008-03 | AC-CUS-18-03 | Given the certificate is shown on screen, when the customer shows the QR code to another person, then scanning it opens the public check page (CUS-24). | TC-CUS07-008-J03 | TC-CUS07-008-E03 | ST-CUS07-008-FE-02 |
| AC-US-CUS07-008-04 | AC-CUS-18-04 | Given the shared link, when anyone opens it, then the public check page opens and shows whether the certificate is genuine (link Open the check page). | TC-CUS07-008-J04 | TC-CUS07-008-E04 | ST-CUS07-008-FE-02 |
| AC-US-CUS07-008-05 | AC-CUS-18-05 | Given the customer taps Close or Back, when the tap is made, then CUS-16 opens. | TC-CUS07-008-J05 | TC-CUS07-008-E05 | ST-CUS07-008-FE-02 |
| AC-US-CUS07-008-06 | AC-CUS-18-06 | Given the customer closes the phone's share sheet without choosing, when the sheet closes, then "Sharing cancelled." is shown and the customer can share again or close. | TC-CUS07-008-J06 | TC-CUS07-008-E06 | ST-CUS07-008-FE-02 |
| {blue}AC-US-CUS07-008-07{/blue} | AC-CUS-18-07 | {blue}Given the phone has no app to share with, when the customer taps a share option, then "No app to share with." is shown and a download of the PDF is offered instead.{/blue} | TC-CUS07-008-J07 | TC-CUS07-008-E07 | ST-CUS07-008-FE-02 |
| AC-US-CUS07-008-08 | AC-CUS-18-08 | Given a share attempt fails for any other reason, when the failure is shown, then the customer is offered a download of the PDF instead. | TC-CUS07-008-J08 | TC-CUS07-008-E08 | ST-CUS07-008-FE-02 |
| AC-US-CUS07-008-09 | AC-CUS-18-09 | Given the customer's WhatsApp consent is not given or the tenant's channel is not connected, when CUS-18 opens, then no option to send through the tenant's WhatsApp channel is shown. Sending through that channel is later (FR-031.2) and needs consent (FR-015). | TC-CUS07-008-J09 | TC-CUS07-008-E09 | ST-CUS07-008-FE-02 |
| AC-US-CUS07-008-10 | AC-SEC-CUS-18-03 | Given the share call is sent twice with the same idempotency key, when the second arrives, then the same answer is returned and nothing new is created. | TC-CUS07-008-S01 (security) | - | ST-CUS07-008-FE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-CRT-01 | TC-CUS07-008-C01 | ST-CUS07-008-FE-02 |
| API-CRT-02 | TC-CUS07-008-C02 | ST-CUS07-008-FE-02 |
| API-CRT-03 | TC-CUS07-008-C03 | ST-CUS07-008-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS07-008-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-18-main | CUS-18 main view | HF-CUS-18-share-the-certificate.html |
| UX-CUS-18-no-app-to-share-with | CUS-18 No app to share with | HF-CUS-18-share-the-certificate.html#no-app-to-share-with |
| UX-CUS-18-sharing-cancelled | CUS-18 Sharing cancelled | HF-CUS-18-share-the-certificate.html#sharing-cancelled |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| certificateService | ST-CUS07-006-FE-07 | ST-CUS07-008-FE-04 |

## 4. Work order (test first)

Start with card ST-CUS07-008-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS07-008-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS07-008-FE-05 | supporting unit test | certificateService: share |
| 2 | ST-CUS07-008-FE-04 | TC-CUS07-008-S01 | useShare: mutate |
| 3 | ST-CUS07-008-FE-02 | TC-CUS07-008-E01, TC-CUS07-008-J01, TC-CUS07-008-E02, TC-CUS07-008-J02, TC-CUS07-008-E03, TC-CUS07-008-J03, TC-CUS07-008-E04, TC-CUS07-008-J04, TC-CUS07-008-E05, TC-CUS07-008-J05, TC-CUS07-008-E06, TC-CUS07-008-J06, TC-CUS07-008-E07, TC-CUS07-008-J07, TC-CUS07-008-E08, TC-CUS07-008-J08, TC-CUS07-008-E09, TC-CUS07-008-J09, TC-CUS07-008-C01, TC-CUS07-008-C02, TC-CUS07-008-C03 | SharePage: render |
| 4 | ST-CUS07-008-FE-03 | supporting unit test | ShareFallbackNotice: render |
| 5 | ST-CUS07-008-FE-01 | supporting unit test | ShareRoute: render |

## 5. The sub-tasks

### ST-CUS07-008-FE-01 ShareRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(customer)/certificate/share/page.tsx` (new). |
| Classes and methods | ShareRoute: render |
| What to do | `render`: Return SharePage only (F1). |
| Depends on | SharePage (ST-CUS07-008-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS07-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/app/(customer)/certificate/share/page.tsx` |
| HF reference | HF-CUS-18-share-the-certificate.html; states main, no-app-to-share-with, sharing-cancelled; blocks the whole screen; UX cases UX-CUS-18-main, UX-CUS-18-no-app-to-share-with, UX-CUS-18-sharing-cancelled |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-008-FE-02 SharePage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/certificates/components/SharePage/SharePage.tsx` (new). Test file: `frontend/src/features/certificates/components/SharePage/SharePage.test.tsx`. |
| Classes and methods | SharePage: render |
| What to do | `render`:<br>1. Ask for the share data with certificateService.share (new Idempotency-Key); show a preview card and the heading Share with.<br>2. Open the phone's own share sheet with the text, picture and check link; if it is closed without choosing show Sharing cancelled and let the customer share again.<br>3. If the phone has no share option show ShareFallbackNotice (copy the link); Open the check page opens the public page (CUS-24).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ShareFallbackNotice (ST-CUS07-008-FE-03) |
| Test first | Cases TC-CUS07-008-C01, TC-CUS07-008-C02, TC-CUS07-008-C03, TC-CUS07-008-E01, TC-CUS07-008-E02, TC-CUS07-008-E03, TC-CUS07-008-E04, TC-CUS07-008-E05, TC-CUS07-008-E06, TC-CUS07-008-E07, TC-CUS07-008-E08, TC-CUS07-008-E09, TC-CUS07-008-J01, TC-CUS07-008-J02, TC-CUS07-008-J03, TC-CUS07-008-J04, TC-CUS07-008-J05, TC-CUS07-008-J06, TC-CUS07-008-J07, TC-CUS07-008-J08, TC-CUS07-008-J09. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/components/SharePage/SharePage.tsx` |
| OWASP | A04 · AC-SEC-CUS-18-03 · Also proved here, built in another card: AC-SEC-CUS-18-03 The share call is sent twice with the same idempotency key - when the second arrives : the same answer is returned and nothing new is created. (built in ST-CUS07-004-BE-01, Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01)) |
| HF reference | HF-CUS-18-share-the-certificate.html; states main, no-app-to-share-with, sharing-cancelled; blocks Title and preview card; Share sheet (WhatsApp, Messages, Email, Save image, Copy link, More); Note and Open the check page; UX cases UX-CUS-18-main, UX-CUS-18-no-app-to-share-with, UX-CUS-18-sharing-cancelled |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-008-C01, TC-CUS07-008-C02, TC-CUS07-008-C03, TC-CUS07-008-E01, TC-CUS07-008-E02, TC-CUS07-008-E03, TC-CUS07-008-E04, TC-CUS07-008-E05, TC-CUS07-008-E06, TC-CUS07-008-E07, TC-CUS07-008-E08, TC-CUS07-008-E09, TC-CUS07-008-J01, TC-CUS07-008-J02, TC-CUS07-008-J03, TC-CUS07-008-J04, TC-CUS07-008-J05, TC-CUS07-008-J06, TC-CUS07-008-J07, TC-CUS07-008-J08, TC-CUS07-008-J09). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-008-FE-03 ShareFallbackNotice

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/certificates/components/ShareFallbackNotice/ShareFallbackNotice.tsx` (new). Test file: `frontend/src/features/certificates/components/ShareFallbackNotice/ShareFallbackNotice.test.tsx`. |
| Classes and methods | ShareFallbackNotice: render |
| What to do | `render`:<br>1. Show the message and a Copy link button that copies the check link given by the API; confirm with a short note.<br>2. (suggested) also offer the PDF download, as the epic says; to confirm. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS07-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/components/ShareFallbackNotice/ShareFallbackNotice.tsx` |
| HF reference | HF-CUS-18-share-the-certificate.html; states main, no-app-to-share-with, sharing-cancelled; blocks No app to share with / Sharing cancelled; UX cases UX-CUS-18-main, UX-CUS-18-no-app-to-share-with, UX-CUS-18-sharing-cancelled |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-008-FE-04 useShare

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/certificates/hooks/useShare.ts` (new). Test file: `frontend/src/features/certificates/hooks/useShare.test.ts`. |
| Classes and methods | useShare: mutate |
| What to do | `mutate`: One Idempotency-Key per tap (control), disable the button while the call runs; call certificateService.share; hand the text, picture and link to navigator.share; when it is not available show ShareFallbackNotice. |
| Depends on | certificateService.share (ST-CUS07-006-FE-07); ShareFallbackNotice (ST-CUS07-008-FE-03) |
| Test first | Cases TC-CUS07-008-S01. Unit test (Vitest): loading, success and each error state. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/hooks/useShare.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-18-share-the-certificate.html; UX-CUS-18-main, UX-CUS-18-no-app-to-share-with, UX-CUS-18-sharing-cancelled) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-008-S01). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-008-FE-05 certificateService

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/certificates/services/certificate.service.ts` (extend). Test file: `frontend/src/features/certificates/services/certificate.service.test.ts`. |
| Classes and methods | certificateService: share |
| What to do | `share`: POST API-CRT-03 through the shared api client with a new Idempotency-Key; return text, picture address and check link. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS07-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/services/certificate.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-18-share-the-certificate.html; UX-CUS-18-main, UX-CUS-18-no-app-to-share-with, UX-CUS-18-sharing-cancelled) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS07-008-FE-01 | - | - | `frontend/src/app/(customer)/certificate/share/page.tsx` | section 6, slice 8 |
| ST-CUS07-008-FE-02 | AC-US-CUS07-008-01, AC-US-CUS07-008-02, AC-US-CUS07-008-03, AC-US-CUS07-008-04, AC-US-CUS07-008-05, AC-US-CUS07-008-06, {blue}AC-US-CUS07-008-07, AC-US-CUS07-008-08, AC-US-CUS07-008-09 | TC-CUS07-008-E01, TC-CUS07-008-J01, TC-CUS07-008-E02, TC-CUS07-008-J02, TC-CUS07-008-E03, TC-CUS07-008-J03, TC-CUS07-008-E04, TC-CUS07-008-J04, TC-CUS07-008-E05, TC-CUS07-008-J05, TC-CUS07-008-E06, TC-CUS07-008-J06, TC-CUS07-008-E07, TC-CUS07-008-J07, TC-CUS07-008-E08, TC-CUS07-008-J08, TC-CUS07-008-E09, TC-CUS07-008-J09, TC-CUS07-008-C01, TC-CUS07-008-C02, TC-CUS07-008-C03 | `frontend/src/features/certificates/components/SharePage/SharePage.tsx` | section 6, slice 8 |
| ST-CUS07-008-FE-03 | - | - | `frontend/src/features/certificates/components/ShareFallbackNotice/ShareFallbackNotice.tsx` | section 6, slice 8 |
| ST-CUS07-008-FE-04 | AC-US-CUS07-008-10 | TC-CUS07-008-S01 | `frontend/src/features/certificates/hooks/useShare.ts` | section 6, slice 8 |
| ST-CUS07-008-FE-05 | - | - | `frontend/src/features/certificates/services/certificate.service.ts` | section 6, slice 8 |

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
| TBD-CUS07-04/TBD-CUS07-07/TBD-CUS07-08/TBD-CUS07-09 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-07-certificate-v0.1.md, the story and the pseudo-code. |
