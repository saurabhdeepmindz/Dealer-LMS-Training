# PRD · Sprint S18 · Release R9

**Version 0.1** · 28 Dec 2026 · Draft for sprint planning · Dates: to be set at sprint planning
Made by `/prd` (prd-from-lld) from the stories, the LLD and the sub-task documents.

[TOC]

## 1. Overview

Sprint S18 is the second and last sprint of release R9. It builds the screen where the customer sees a stage complete and moves to the next one (US-CUS03-011, CUS-08, API-PRG-06, built in S14), and the platform side of the assistant's conversation window: opening it with the assistant's face, welcome and suggested questions (US-CUS04-001, API-AST-01) and listing more and matching questions (US-CUS04-002, API-AST-02). The chat itself is another code base and is not built here. No window screen is built in this sprint.

| Item | Value |
|---|---|
| Release | R9 (S17, S17.5, S18); S18 closes it |
| Stories | US-CUS04-001 (13 cards), US-CUS04-002 (6), US-CUS03-011 (8) |
| Tasks | 32 |
| New test cases | 51 |
| Screens | CUS-08 (three states) |

## 2. Goals and acceptance criteria

### US-CUS04-001 · Platform opens the conversation window with the assistant's face, welcome and suggested questions

| Criterion | Meaning |
|---|---|
| AC-US-CUS04-001-01 | Given a signed-in customer taps the Ask button, when the window is opened (API-AST-01), then the answer holds the assistant's name, picture and label, the welcome message in the customer's language, the suggested questions and the limits. |
| AC-US-CUS04-001-02 | Given the window is open, when it shows, then the avatar frame shows the tenant's assistant name, picture and the label 'AI assistant'; when the tenant has supplied no picture, the default friendly character (Mitra) is shown. |
| AC-US-CUS04-001-03 | Given a tenant has chosen a look and voice from the catalogue, when the window opens, then that avatar is shown; Phase 1 uses an illustrated character. |
| AC-US-CUS04-001-04 | Given the tenant setting for the number of suggested questions (3 to 8, default 6), when the window is opened, then the answer carries only that many buttons and tells how many more there are. |
| AC-US-CUS04-001-05 | Given the avatar was swapped, when the window opens, then it works the same way and the content, scores and records are not changed (see also the platform criterion on swapping). |
| AC-US-CUS04-001-06 | Given a tenant changes its avatar (look or voice) in the catalogue, when customers use the window, then the content, scores and records are unchanged. |
| AC-US-CUS04-001-07 | Given a caller without a signed-in customer session, when they call any assistant operation (API-AST-01 to API-AST-06), then the server refuses with the standard error and writes a security-log entry. |
| AC-US-CUS04-001-08 | Given a signed-in customer of one tenant, when they change an id in an assistant request (suggested question, answer id for the video address), then another tenant's question or video address is not returned. |
| AC-US-CUS04-001-09 | Given any failure of an assistant operation, when the server answers, then the body is the standard failure body without stack, provider name or path. |

### US-CUS04-002 · Platform lists more questions and matching questions a few at a time

| Criterion | Meaning |
|---|---|
| AC-US-CUS04-002-01 | Given more questions are published than the buttons show, when the list is requested (API-AST-02), then a page of the other published questions that have an answer video is returned with search and topics, a few at a time, for 30 or 400 questions. |
| AC-US-CUS04-002-02 | Given the customer types or an answer ends, when matching or related questions are requested, then at most three matching and two related questions of the same topic are returned. |
| AC-US-CUS04-002-03 | Given a signed-in customer of one tenant, when they change an id in an assistant request (suggested question, answer id for the video address), then another tenant's question or video address is not returned. |
| AC-US-CUS04-002-04 | Given any failure of an assistant operation, when the server answers, then the body is the standard failure body without stack, provider name or path. |

### US-CUS03-011 · Customer sees the stage complete and moves to the next stage

| Criterion | Meaning |
|---|---|
| AC-US-CUS03-011-01 | Given the customer has seen every tip in a stage, when CUS-08 opens (API-PRG-06), then a heading 'Stage n complete' with a tick shows. |
| AC-US-CUS03-011-02 | Given the stage is complete, when CUS-08 shows, then a summary reads how many tips were seen in the stage (for example 'all 5 of 5 tips'); skipped tips are not counted as seen. |
| AC-US-CUS03-011-03 | Given CUS-08 shows, when the three stages list is read, then each stage shows its state: done, open now or locked. |
| AC-US-CUS03-011-04 | Given the tenant keeps the unlock order, when a stage is completed, then the next stage opens and the primary button names it. |
| AC-US-CUS03-011-05 | Given CUS-08 shows, when the customer taps 'Back to home', then CUS-05 opens. |
| AC-US-CUS03-011-06 | Given the MVP, when CUS-08 shows, then no points or badges are shown. |
| AC-US-CUS03-011-07 | Given Awareness is complete, when CUS-08 shows, then it reads 'Stage 1 complete', Awareness is done, Education is open now, Assessment is locked, and the primary button reads 'Next: Education'. |
| AC-US-CUS03-011-08 | Given 'Next: Education' is tapped, when the button is tapped, then the first Education tip (CUS-07) opens. |
| AC-US-CUS03-011-09 | Given Awareness still has skipped tips, when the customer reaches CUS-08, then it is not shown and Awareness is offered to be completed first. |
| AC-US-CUS03-011-10 | Given Education is complete, when CUS-08 shows, then it reads 'Stage 2 complete', Awareness and Education are done, Assessment is open now, and the primary button leads to the quiz. |
| AC-US-CUS03-011-11 | Given the stage list in Education includes a module that is not switched on for the tenant, when completion is worked out, then that module is not counted and does not hold the stage open. |
| AC-US-CUS03-011-12 | Given the Assessment stage is finished, when the customer comes to the end, then the quiz result is shown straight away instead of this summary (CQ-13, K-D14), with the score, the pass mark and a 'See my result' button, and the three stages show done. |
| AC-US-CUS03-011-13 | Given the customer has not passed the quiz, when the result is shown, then the Assessment stage is not shown as done and retakes remain open (K-D21). |
| AC-US-CUS03-011-14 | Given the customer's name on the stage-complete screen, when it is shown, then it appears only in the assistant message and is shown as text. |

## 3. Architecture

The design is in `docs/modules/CUS/lld/EPIC-CUS-04/` (slices 1 and 2) and `docs/modules/CUS/lld/EPIC-CUS-03/` (slice 11); it is linked, not redrawn. Back end: controllers in `apps/customer-api/src/controllers/assistant/`, services, ports and stand-ins in `libs/assistant`. Front end: `features/programme` and the route `/learn/[stage]/complete`.

## 4. Out of scope

- The conversation window screens (US-CUS04-008 to 014) and the typed or spoken question (US-CUS04-003, 004).
- The chat component and the language model.
- The quiz screens (US-CUS06-010 onwards); CUS-08 shows a "Coming soon" placeholder where it leads to them.

## 5. Dependencies and stand-ins

Built and reused: the platform classes of S01 to S04 (guards, pipe, error filter, idempotency, response mapper, tenant context, security events, output encoder), `GuideCardSlot` (S15), stage completion API-PRG-06 (S14).

| Port | Stand-in | Real owner |
|---|---|---|
| AssistantSettingsPort | InMemoryAssistantSettings | EPIC-TEN-01 (tenant settings) |
| ApprovedQuestionSourcePort | InMemoryApprovedQuestions | EPIC-CNT-03 and CNT-04 (answers and videos) |

Because of these stand-ins, the two assistant operations cannot show real content until those epics are built.

## 6. Tests carried forward

Every test of S01 to S17 and of S17.5 must stay green. Reference counts from the S17.5 closing run: back end 479 files and 3639 tests, 1 e2e, front end 117 files and 1292 tests, 48 browser checks. The case IDs per sprint are in `docs/modules/CUS/test-results-index/INDEX.md` and the earlier `RELEASE.md` files. The release gate of R9 re-runs all of them.

## 7. Open points for the owner

| No. | Point | Suggested - to confirm |
|---|---|---|
| O-1 | CUS-08 leads to the quiz, whose screens come later | Coming soon placeholder (in the tasks) |
| O-2 | Assessment complete state shows the quiz result on CUS-08; the card reads only API-PRG-06 | Use what API-PRG-06 returns; if the score is missing, read API-ASM-06 and record it in the LLD |
| O-3 | TBD-CUS03-06 and TBD-CUS04-03 | Keep the port or sample text named on the card |
| O-4 | Permission names, rate limits and answer shapes of API-AST-01 and 02 | Keep the suggested shapes of the cards until the contract is final |
| O-5 | S17 open items (quiz routes, `assessment.take`, limits, shapes) | Confirm before the R9 go / no-go |

## 8. Related documents

- `TASKS.md`, `DECISIONS-LOG.md` in this folder
- `docs/releases/R9/RELEASE.md`, `docs/releases/RELEASE-PLAN-v0.2.md`
