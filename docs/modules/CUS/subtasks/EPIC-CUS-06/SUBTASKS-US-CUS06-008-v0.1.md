# Sub-tasks · US-CUS06-008 Platform scores the hazard perception check by how early the hazard is noticed (later phase)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS06-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS06-008 Platform scores the hazard perception check by how early the hazard is noticed (later phase) |
| Epic | EPIC-CUS-06 (Assessment: quiz, hazard check, scoring and awareness check) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CUS-06-assessment-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 5 (0 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CUS06-07 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-CUS06-008-01{/blue} | AC-CUS-06-X-08 | {blue}Given FR-028 is released in a later phase, when the hazard perception check is built, then it plays several clips and the customer taps when a hazard begins; an earlier tap scores more.{/blue} | TC-CUS06-008-J01 | TC-CUS06-008-P01 | ST-CUS06-008-BE-01 |
| {blue}AC-US-CUS06-008-02{/blue} | AC-CUS-06-X-09 | {blue}Given a hazard clip, when the customer taps before any hazard has begun, then that tap scores nothing.{/blue} | TC-CUS06-008-J02 | TC-CUS06-008-P02 | ST-CUS06-008-BE-01 |
| AC-US-CUS06-008-03 | AC-CUS-06-X-10 | Given the hazard check, when it scores, then the score depends on how early the hazard was noticed and never on the speed of riding. | TC-CUS06-008-J03 | TC-CUS06-008-P03 | ST-CUS06-008-BE-01 |
| AC-US-CUS06-008-04 | AC-CUS-06-X-11 | Given the tenant sets a hazard-check pass mark, when the customer has not reached it, then the Safety Ready certificate is not issued. Later phase. | TC-CUS06-008-J04 | TC-CUS06-008-P04 | ST-CUS06-008-BE-01 |
| AC-US-CUS06-008-05 | AC-CUS-06-X-12 | Given the hazard check is built, when the customer finishes a clip, then the score for that clip is shown after each clip and computed on the server. Later phase. | TC-CUS06-008-J05 | TC-CUS06-008-P05 | ST-CUS06-008-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

Nothing outside this story.

## 4. Work order (test first)

Start with card ST-CUS06-008-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS06-008-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS06-008-BE-04 | supporting unit test | TapInvalidException: toBody |
| 2 | ST-CUS06-008-BE-03 | supporting unit test | HazardClipReaderPort: hazardStartMs |
| 3 | ST-CUS06-008-BE-02 | supporting unit test | HazardScorePolicy: pointsFor |
| 4 | ST-CUS06-008-BE-01 | TC-CUS06-008-J01, TC-CUS06-008-P01, TC-CUS06-008-J02, TC-CUS06-008-P02, TC-CUS06-008-J03, TC-CUS06-008-P03, TC-CUS06-008-J04, TC-CUS06-008-P04, TC-CUS06-008-J05, TC-CUS06-008-P05 | HazardScoringService: scoreTap, scoreClip, total |

## 5. The sub-tasks

### ST-CUS06-008-BE-01 HazardScoringService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assessment/src/services/hazard-scoring.service.ts` (new). Test file: `backend/libs/assessment/src/services/hazard-scoring.service.spec.ts`. |
| Classes and methods | HazardScoringService: scoreTap, scoreClip, total |
| What to do | `scoreTap`:<br>1. HazardClipReaderPort.hazardStartMs(clipId).<br>2. HazardScorePolicy.pointsFor(tapMs, hazardStartMs): zero before the hazard start, higher the earlier the tap Suggested - to confirm: linear from full points at the start to zero at the end of a window.<br>3. Refuse a negative or non-numeric time (TapInvalidException). Scores are computed and stored by the platform (FR-029.1).<br>`scoreClip`:<br>1. Take the taps with their times; for each, HazardScorePolicy.pointsFor; keep the best tap; store the clip score on the server (FR-029.1).<br>2. Return the clip score after the clip.<br>`total`:<br>1. Add the stored clip scores of the attempt; compare with the hazard pass mark if one is set (separate from the quiz pass mark, P-2).<br>2. The hazard score field stays hidden until the feature is released.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | HazardClipReaderPort.hazardStartMs (ST-CUS06-008-BE-03); HazardScorePolicy.pointsFor (ST-CUS06-008-BE-02); TapInvalidException (ST-CUS06-008-BE-04) |
| Test first | Cases TC-CUS06-008-J01, TC-CUS06-008-J02, TC-CUS06-008-J03, TC-CUS06-008-J04, TC-CUS06-008-J05, TC-CUS06-008-P01, TC-CUS06-008-P02, TC-CUS06-008-P03, TC-CUS06-008-P04, TC-CUS06-008-P05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/hazard-scoring.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-008-J01, TC-CUS06-008-J02, TC-CUS06-008-J03, TC-CUS06-008-J04, TC-CUS06-008-J05, TC-CUS06-008-P01, TC-CUS06-008-P02, TC-CUS06-008-P03, TC-CUS06-008-P04, TC-CUS06-008-P05). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-008-BE-02 HazardScorePolicy

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/policies/hazard-score.policy.ts` (new). Test file: `backend/libs/assessment/src/policies/hazard-score.policy.spec.ts`. |
| Classes and methods | HazardScorePolicy: pointsFor |
| What to do | `pointsFor`:<br>1. Take the tap time and the hazard start and end of the clip; a time outside the clip throws TapInvalidException and scores nothing.<br>2. A tap before the hazard starts scores 0; a tap after it starts scores more the earlier it is (the scale is a (suggested) five-step table, to confirm, P-3). |
| Depends on | TapInvalidException (ST-CUS06-008-BE-04) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CUS06-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/policies/hazard-score.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-008-BE-03 HazardClipReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/ports/hazard-clip-reader.port.ts` (new). Test file: `backend/libs/assessment/src/ports/hazard-clip-reader.port.spec.ts`. |
| Classes and methods | HazardClipReaderPort: hazardStartMs |
| What to do | Contract of hazardStartMs: input, answer and refusals as in the register of LLD section 3 (owner epic). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS06-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/hazard-clip-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-008-BE-04 TapInvalidException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/errors/tap-invalid.exception.ts` (new). Test file: `backend/libs/assessment/src/errors/tap-invalid.exception.spec.ts`. |
| Classes and methods | TapInvalidException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS06-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/errors/tap-invalid.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS06-008-BE-01 | {blue}AC-US-CUS06-008-01, {blue}AC-US-CUS06-008-02, AC-US-CUS06-008-03, AC-US-CUS06-008-04, AC-US-CUS06-008-05 | TC-CUS06-008-J01, TC-CUS06-008-P01, TC-CUS06-008-J02, TC-CUS06-008-P02, TC-CUS06-008-J03, TC-CUS06-008-P03, TC-CUS06-008-J04, TC-CUS06-008-P04, TC-CUS06-008-J05, TC-CUS06-008-P05 | `backend/libs/assessment/src/services/hazard-scoring.service.ts` | section 6, slice 8 |
| ST-CUS06-008-BE-02 | - | - | `backend/libs/assessment/src/policies/hazard-score.policy.ts` | section 6, slice 8 |
| ST-CUS06-008-BE-03 | - | - | `backend/libs/assessment/src/ports/hazard-clip-reader.port.ts` | section 6, slice 8 |
| ST-CUS06-008-BE-04 | - | - | `backend/libs/assessment/src/errors/tap-invalid.exception.ts` | section 6, slice 8 |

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
| TBD-CUS06-07 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-06-assessment-v0.1.md, the story and the pseudo-code. |
