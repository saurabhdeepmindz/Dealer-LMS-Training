# Sub-tasks · US-CUS06-009 Platform keeps the five awareness questions asked before, after and 30 days after (later phase)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS06-009** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS06-009 Platform keeps the five awareness questions asked before, after and 30 days after (later phase) |
| Epic | EPIC-CUS-06 (Assessment: quiz, hazard check, scoring and awareness check) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-06-assessment-v0.1.md, slice 9; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 3 |
| Acceptance criteria | 3 (0 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CUS06-08 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS06-009-01 | AC-CUS-06-X-13 | Given FR-032 is released in a later phase, when the customer starts the programme, after it, and 30 days after it, then the same five awareness questions are asked at each moment and the answers are kept for reports. Later phase, no drawn screen. | TC-CUS06-009-J01 | TC-CUS06-009-P01 | ST-CUS06-009-BE-01 |
| AC-US-CUS06-009-02 | AC-CUS-06-X-15 | Given the awareness answers are stored, when the manufacturer reads the report, then results are given per dealer and, for comparison, against the control dealers (FR-043). | TC-CUS06-009-J02 | TC-CUS06-009-P02 | ST-CUS06-009-BE-01 |
| {blue}AC-US-CUS06-009-03{/blue} | AC-CUS-06-X-16 | {blue}Given FR-032 is not in the team's feature list, when scope is confirmed, then the analyst's addition is accepted or removed by the customer.{/blue} | TC-CUS06-009-J03 | TC-CUS06-009-P03 | ST-CUS06-009-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

Nothing outside this story.

## 4. Work order (test first)

Start with card ST-CUS06-009-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS06-009-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS06-009-BE-03 | supporting unit test | AwarenessMomentInvalidException: toBody |
| 2 | ST-CUS06-009-BE-02 | supporting unit test | AwarenessQuestionReaderPort: five |
| 3 | ST-CUS06-009-BE-01 | TC-CUS06-009-J01, TC-CUS06-009-P01, TC-CUS06-009-J02, TC-CUS06-009-P02, TC-CUS06-009-J03, TC-CUS06-009-P03 | AwarenessCheckService: dueMoment, questions, record, figures |

## 5. The sub-tasks

### ST-CUS06-009-BE-01 AwarenessCheckService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assessment/src/services/awareness-check.service.ts` (new). Test file: `backend/libs/assessment/src/services/awareness-check.service.spec.ts`. |
| Classes and methods | AwarenessCheckService: dueMoment, questions, record, figures |
| What to do | `dueMoment`:<br>1. Work out the due moment (before the programme, after it, 30 days after) from the customer's dates.<br>2. AwarenessQuestionReaderPort.five.<br>3. Store the answers with the moment (AwarenessMomentInvalidException for a moment that is not due).<br>4. figures: counts per moment for the reports epic. FR-032 is not in the team's feature list; the customer must accept or remove it.<br>`questions`:<br>1. Return the same five questions for every moment (before, after, 30 days after) through AwarenessQuestionReaderPort.five.<br>2. Later phase (TBD-CUS06-08): no screen and no route exist yet.<br>`record`:<br>1. Work out the due moment (before the programme, after it, 30 days after) from the customer's dates.<br>2. AwarenessQuestionReaderPort.five.<br>3. Store the answers with the moment (AwarenessMomentInvalidException for a moment that is not due).<br>4. figures: counts per moment for the reports epic. FR-032 is not in the team's feature list; the customer must accept or remove it.<br>`figures`:<br>1. Count the stored answers per moment, per dealer and for control dealers; the report screens belong to the reports epic (FR-043).<br>2. FR-032 is not in the team's feature list; the customer must accept or remove it (P-3).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | AwarenessQuestionReaderPort.five (ST-CUS06-009-BE-02); AwarenessMomentInvalidException (ST-CUS06-009-BE-03) |
| Test first | Cases TC-CUS06-009-J01, TC-CUS06-009-J02, TC-CUS06-009-J03, TC-CUS06-009-P01, TC-CUS06-009-P02, TC-CUS06-009-P03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/awareness-check.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-009-J01, TC-CUS06-009-J02, TC-CUS06-009-J03, TC-CUS06-009-P01, TC-CUS06-009-P02, TC-CUS06-009-P03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-009-BE-02 AwarenessQuestionReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/ports/awareness-question-reader.port.ts` (new). Test file: `backend/libs/assessment/src/ports/awareness-question-reader.port.spec.ts`. |
| Classes and methods | AwarenessQuestionReaderPort: five |
| What to do | Contract of five: input, answer and refusals as in the register of LLD section 3 (owner epic). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS06-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/awareness-question-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-009-BE-03 AwarenessMomentInvalidException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/errors/awareness-moment-invalid.exception.ts` (new). Test file: `backend/libs/assessment/src/errors/awareness-moment-invalid.exception.spec.ts`. |
| Classes and methods | AwarenessMomentInvalidException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS06-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/errors/awareness-moment-invalid.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS06-009-BE-01 | AC-US-CUS06-009-01, AC-US-CUS06-009-02, {blue}AC-US-CUS06-009-03 | TC-CUS06-009-J01, TC-CUS06-009-P01, TC-CUS06-009-J02, TC-CUS06-009-P02, TC-CUS06-009-J03, TC-CUS06-009-P03 | `backend/libs/assessment/src/services/awareness-check.service.ts` | section 6, slice 9 |
| ST-CUS06-009-BE-02 | - | - | `backend/libs/assessment/src/ports/awareness-question-reader.port.ts` | section 6, slice 9 |
| ST-CUS06-009-BE-03 | - | - | `backend/libs/assessment/src/errors/awareness-moment-invalid.exception.ts` | section 6, slice 9 |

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
| TBD-CUS06-08 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-06-assessment-v0.1.md, the story and the pseudo-code. |
