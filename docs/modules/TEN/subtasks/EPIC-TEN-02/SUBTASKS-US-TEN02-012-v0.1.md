# Sub-tasks · US-TEN02-012 Customer and tenant use the same screens on kiosk and phone (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN02-012** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN02-012 Customer and tenant use the same screens on kiosk and phone (phase 2) |
| Epic | EPIC-TEN-02 (Dealers, QR codes and access channels) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, slice 12; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 6 (0 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-TEN02-08 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN02-012-01 | AC-TEN02-X-02 | Given a kiosk of 1440 pixels width, when it opens the application, then it shows the same screens as the phone laid out for the large screen with larger buttons. | TC-TEN02-012-J01 | TC-TEN02-012-E01 | ST-TEN02-012-FE-01 |
| AC-US-TEN02-012-02 | AC-TEN02-X-03 | Given a large dealer, when its kiosk starts, then the kiosk application offers big-screen layout, voice and touch. | TC-TEN02-012-J02 | TC-TEN02-012-E02 | ST-TEN02-012-FE-01 |
| AC-US-TEN02-012-03 | AC-TEN02-X-05 | Given the language is English or Hindi, when a screen opens on the kiosk or the phone, then all labels and messages show in the chosen language. | TC-TEN02-012-J03 | TC-TEN02-012-E03 | ST-TEN02-012-FE-01 |
| AC-US-TEN02-012-04 | AC-TEN02-X-06 | Given a certificate is finished, when the customer shares it, then the phone's own sharing options and a QR code are offered, and no WhatsApp delivery is offered in phase 1 (later, FR-031). | TC-TEN02-012-J04 | TC-TEN02-012-E04 | ST-TEN02-012-FE-01 |
| AC-US-TEN02-012-05 | AC-TEN02-X-07 | Given any administration or customer screen, when it is built, then it follows the approved sample screens and the system design (red-and-white colours, Inter type, spacing and components). | TC-TEN02-012-J05 | TC-TEN02-012-E05 | ST-TEN02-012-FE-01 |
| {blue}AC-US-TEN02-012-06{/blue} | AC-TEN02-X-08 | {blue}Given a phone or tablet screen, when a button or link is drawn, then its touch target is at least 48 pixels; on the kiosk at least 72 pixels; and the text is readable in English and Hindi.{/blue} | TC-TEN02-012-J06 | TC-TEN02-012-E06 | ST-TEN02-012-FE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

Nothing outside this story.

## 4. Work order (test first)

Start with card ST-TEN02-012-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN02-012-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN02-012-IN-01 | supporting unit test | KioskPhoneParityCheck: run |
| 2 | ST-TEN02-012-IN-02 | supporting unit test | TextParityCheck: run |
| 3 | ST-TEN02-012-FE-01 | TC-TEN02-012-E01, TC-TEN02-012-J01, TC-TEN02-012-E02, TC-TEN02-012-J02, TC-TEN02-012-E03, TC-TEN02-012-J03, TC-TEN02-012-E04, TC-TEN02-012-J04, TC-TEN02-012-E05, TC-TEN02-012-J05, TC-TEN02-012-E06, TC-TEN02-012-J06 | ViewportClass: classify |
| 4 | ST-TEN02-012-FE-02 | supporting unit test | KioskFrame: render |

## 5. The sub-tasks

### ST-TEN02-012-FE-01 ViewportClass (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/lib/viewport.ts` (new). Test file: `frontend/src/lib/viewport.test.ts`. |
| Classes and methods | ViewportClass: classify |
| What to do | `classify`: Phone is 390 px and one pane; tablet and kiosk are 1440 px and two panes (rule F21); the same components and tokens, no second code path<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | none (can start at once) |
| Test first | Cases TC-TEN02-012-E01, TC-TEN02-012-E02, TC-TEN02-012-E03, TC-TEN02-012-E04, TC-TEN02-012-E05, TC-TEN02-012-E06, TC-TEN02-012-J01, TC-TEN02-012-J02, TC-TEN02-012-J03, TC-TEN02-012-J04, TC-TEN02-012-J05, TC-TEN02-012-J06. Unit test (Vitest): the helper does what its pseudo-code says. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/lib/viewport.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (; ) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-012-E01, TC-TEN02-012-E02, TC-TEN02-012-E03, TC-TEN02-012-E04, TC-TEN02-012-E05, TC-TEN02-012-E06, TC-TEN02-012-J01, TC-TEN02-012-J02, TC-TEN02-012-J03, TC-TEN02-012-J04, TC-TEN02-012-J05, TC-TEN02-012-J06). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-012-FE-02 KioskFrame (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/components/layout/KioskFrame/` (new). Test file: `frontend/src/components/layout/KioskFrame/.test.ts`. |
| Classes and methods | KioskFrame: render |
| What to do | `render`: Two-pane frame for tablet and kiosk; CustomerShell (LLD-EPIC-CUS-01) renders it at kiosk width and the customer pages are placed in it; no tenant name or colour in the code (rule F19) |
| Depends on | ViewportClass.classify (ST-TEN02-012-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN02-012. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/components/layout/KioskFrame/` |
| HF reference | ; states ; blocks Two-pane layout on kiosk and tablet; UX cases  |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-012-IN-01 KioskPhoneParityCheck (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/tests/visual/kiosk-phone-parity.spec.ts` (new). Test file: `frontend/tests/visual/kiosk-phone-parity.spec.test.ts`. |
| Classes and methods | KioskPhoneParityCheck: run |
| What to do | `run`: Open each customer screen at both widths and compare structure, text keys and tokens; a text key present in English and missing in Hindi fails (TextParityCheck) |
| Depends on | KioskFrame (ST-TEN02-012-FE-02); TextParityCheck (ST-TEN02-012-IN-02) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-TEN02-012. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/tests/visual/kiosk-phone-parity.spec.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (; ) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-012-IN-02 TextParityCheck (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/tests/unit/text-parity.spec.ts` (new). Test file: `frontend/tests/unit/text-parity.spec.test.ts`. |
| Classes and methods | TextParityCheck: run |
| What to do | `run`: Read every key of the English resource files and of the Hindi files; a key present in one and missing in the other fails the check and names the key. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-TEN02-012. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/tests/unit/text-parity.spec.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (; ) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN02-012-FE-01 | AC-US-TEN02-012-01, AC-US-TEN02-012-02, AC-US-TEN02-012-03, AC-US-TEN02-012-04, AC-US-TEN02-012-05, {blue}AC-US-TEN02-012-06 | TC-TEN02-012-E01, TC-TEN02-012-J01, TC-TEN02-012-E02, TC-TEN02-012-J02, TC-TEN02-012-E03, TC-TEN02-012-J03, TC-TEN02-012-E04, TC-TEN02-012-J04, TC-TEN02-012-E05, TC-TEN02-012-J05, TC-TEN02-012-E06, TC-TEN02-012-J06 | `frontend/src/lib/viewport.ts` | section 6, slice 12 |
| ST-TEN02-012-FE-02 | - | - | `frontend/src/components/layout/KioskFrame/` | section 6, slice 12 |
| ST-TEN02-012-IN-01 | - | - | `frontend/tests/visual/kiosk-phone-parity.spec.ts` | section 6, slice 12 |
| ST-TEN02-012-IN-02 | - | - | `frontend/tests/unit/text-parity.spec.ts` | section 6, slice 12 |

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
| TBD-TEN02-08 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, the story and the pseudo-code. |
