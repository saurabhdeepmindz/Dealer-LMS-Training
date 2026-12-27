# Sub-tasks · US-CUS04-014 Reviewer opens the review pages of every window state and of how the lists grow

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS04-014** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS04-014 Reviewer opens the review pages of every window state and of how the lists grow |
| Epic | EPIC-CUS-04 (Avatar card and conversation window) |
| Layer | Front end |
| Story size | Low |
| Built from | LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, slice 14; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 7 (0 security) |
| Contracts | none (internal story) |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS04-014-01 | AC-CUS-47-01 | Given the review page opens, when it shows, then it presents one card for each of the 25 states of the avatar window, with what the customer sees and hears, including nine for wrong input: nothing heard, another language, typed question too long, spoken question too long, spoken question outside the guardrails, outside questions again and again, rude wording, needs a person, and no microphone. | TC-CUS04-014-J01 | TC-CUS04-014-E01 | ST-CUS04-014-FE-01 |
| AC-US-CUS04-014-02 | AC-CUS-47-02 | Given the review page is open, when the reviewer opens 'Try the window' or the back arrow, then the working window (CUS-10) opens, where the same states can be reached; until a tenant supplies its own picture the default character 'Mitra' is shown. | TC-CUS04-014-J02 | TC-CUS04-014-E02 | ST-CUS04-014-FE-01 |
| AC-US-CUS04-014-03 | AC-CUS-47-03 | Given the review page lists the states, when the reviewer looks at one card, then each state of CUS-10 appears exactly once as its own card, one card per state. | TC-CUS04-014-J03 | TC-CUS04-014-E03 | ST-CUS04-014-FE-01 |
| AC-US-CUS04-014-04 | AC-CUS-49-01 | Given the review page opens, when it shows, then it states that nothing on it is a real setting and shows two live previews: the suggested questions of the window and the learning stages. | TC-CUS04-014-J04 | TC-CUS04-014-E04 | ST-CUS04-014-FE-01 |
| AC-US-CUS04-014-05 | AC-CUS-49-02 | Given the reviewer chooses 4, 10, 30, 100 or 400 questions and phone or kiosk, when the preview updates, then a few buttons are shown first (4 on a phone, 6 on a kiosk), the rest are under More questions with a search box, topics (a drop-down when there are many) and 'Show 8 more', and there is no sideways scroll. | TC-CUS04-014-J05 | TC-CUS04-014-E05 | ST-CUS04-014-FE-01 |
| AC-US-CUS04-014-06 | AC-CUS-49-03 | Given the reviewer chooses 4 questions, when the preview updates, then no More questions button is needed. | TC-CUS04-014-J06 | TC-CUS04-014-E06 | ST-CUS04-014-FE-01 |
| AC-US-CUS04-014-07 | AC-CUS-49-04 | Given the reviewer chooses 3, 6, 10 or 15 stages, when the preview updates, then the stage list on the home screen is shown as described for the stage feature (FR-022, EPIC-CUS-03): up to four as cards, more than four with the current stage in full, finished stages folded and the next three as short rows. This part belongs to EPIC-CUS-03 and is only previewed here; the window itself needs no sideways scroll either. | TC-CUS04-014-J07 | TC-CUS04-014-E07 | ST-CUS04-014-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS04-014-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-47-every-state | CUS-47 every state | HF-CUS-47-avatar-window-every-state.html#every-state |
| UX-CUS-47-one-card-per-state | CUS-47 one card per state | HF-CUS-47-avatar-window-every-state.html#one-card-per-state |
| UX-CUS-49-s-4-10-30-100-and-400-questions | CUS-49 questions 4 to 400 | HF-CUS-49-how-the-screens-grow-more-questions-and-.html#s-4-10-30-100-and-400-questions |
| UX-CUS-49-s-3-6-10-and-15-stages | CUS-49 stages 3 to 15 | HF-CUS-49-how-the-screens-grow-more-questions-and-.html#s-3-6-10-and-15-stages |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| WindowStateMachine | ST-CUS04-010-FE-08 | ST-CUS04-014-FE-03 |
| FaqPicker | ST-CUS04-011-FE-01 | ST-CUS04-014-FE-04 |

## 4. Work order (test first)

Start with card ST-CUS04-014-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS04-014-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS04-014-IN-01 | supporting unit test | ReviewPagesUxSpec: run |
| 2 | ST-CUS04-014-FE-03 | supporting unit test | WindowStateCards: render |
| 3 | ST-CUS04-014-FE-04 | supporting unit test | GrowthPreview: render |
| 4 | ST-CUS04-014-FE-01 | TC-CUS04-014-E01, TC-CUS04-014-J01, TC-CUS04-014-E02, TC-CUS04-014-J02, TC-CUS04-014-E03, TC-CUS04-014-J03, TC-CUS04-014-E04, TC-CUS04-014-J04, TC-CUS04-014-E05, TC-CUS04-014-J05, TC-CUS04-014-E06, TC-CUS04-014-J06, TC-CUS04-014-E07, TC-CUS04-014-J07 | WindowStatesRoute: default |
| 5 | ST-CUS04-014-FE-02 | supporting unit test | GrowthRoute: default |

## 5. The sub-tasks

### ST-CUS04-014-FE-01 WindowStatesRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(review)/review/window-states/page.tsx` (new). |
| Classes and methods | WindowStatesRoute: default |
| What to do | `default`: Render WindowStateCards. The route exists in the review build only (suggested: a build flag keeps it out of the customer build).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | WindowStateCards (ST-CUS04-014-FE-03) |
| Test first | Cases TC-CUS04-014-E01, TC-CUS04-014-E02, TC-CUS04-014-E03, TC-CUS04-014-E04, TC-CUS04-014-E05, TC-CUS04-014-E06, TC-CUS04-014-E07, TC-CUS04-014-J01, TC-CUS04-014-J02, TC-CUS04-014-J03, TC-CUS04-014-J04, TC-CUS04-014-J05, TC-CUS04-014-J06, TC-CUS04-014-J07. Component test: the route renders its feature component inside the shell and holds no logic. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/app/(review)/review/window-states/page.tsx` |
| HF reference | HF-CUS-47-avatar-window-every-state.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; states every-state, one-card-per-state, s-4-10-30-100-and-400-questions, s-3-6-10-and-15-stages; blocks the whole screen; UX cases UX-CUS-47-every-state, UX-CUS-47-one-card-per-state, UX-CUS-49-s-4-10-30-100-and-400-questions, UX-CUS-49-s-3-6-10-and-15-stages |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-014-E01, TC-CUS04-014-E02, TC-CUS04-014-E03, TC-CUS04-014-E04, TC-CUS04-014-E05, TC-CUS04-014-E06, TC-CUS04-014-E07, TC-CUS04-014-J01, TC-CUS04-014-J02, TC-CUS04-014-J03, TC-CUS04-014-J04, TC-CUS04-014-J05, TC-CUS04-014-J06, TC-CUS04-014-J07). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-014-FE-02 GrowthRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(review)/review/how-screens-grow/page.tsx` (new). |
| Classes and methods | GrowthRoute: default |
| What to do | `default`: Render GrowthPreview. The route exists in the review build only; sample content only. |
| Depends on | GrowthPreview (ST-CUS04-014-FE-04) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS04-014. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/app/(review)/review/how-screens-grow/page.tsx` |
| HF reference | HF-CUS-47-avatar-window-every-state.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; states every-state, one-card-per-state, s-4-10-30-100-and-400-questions, s-3-6-10-and-15-stages; blocks the whole screen; UX cases UX-CUS-47-every-state, UX-CUS-47-one-card-per-state, UX-CUS-49-s-4-10-30-100-and-400-questions, UX-CUS-49-s-3-6-10-and-15-stages |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-014-FE-03 WindowStateCards

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/components/WindowStateCards/WindowStateCards.tsx` (new). Test file: `frontend/src/features/assistant/components/WindowStateCards/WindowStateCards.test.tsx`. |
| Classes and methods | WindowStateCards: render |
| What to do | `render`: Draw each of the 25 states from the same WindowStateMachine.stateLabel list as the window, with fixed sample content and no customer data; the cards equal the 25 states, each once. The routes exist only in the review build. |
| Depends on | WindowStateMachine.stateLabel (ST-CUS04-010-FE-08) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS04-014. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/WindowStateCards/WindowStateCards.tsx` |
| HF reference | HF-CUS-47-avatar-window-every-state.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; states every-state, one-card-per-state, s-4-10-30-100-and-400-questions, s-3-6-10-and-15-stages; blocks CUS-47 every state; CUS-47 one card per state; UX cases UX-CUS-47-every-state, UX-CUS-47-one-card-per-state, UX-CUS-49-s-4-10-30-100-and-400-questions, UX-CUS-49-s-3-6-10-and-15-stages |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-014-FE-04 GrowthPreview

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/components/GrowthPreview/GrowthPreview.tsx` (new). Test file: `frontend/src/features/assistant/components/GrowthPreview/GrowthPreview.test.tsx`. |
| Classes and methods | GrowthPreview: render |
| What to do | `render`: Draw FaqPicker and StageList (EPIC-CUS-03) with fixed sample content and no customer data; the list never scrolls sideways and never shows everything at once. |
| Depends on | FaqPicker (ST-CUS04-011-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS04-014. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/GrowthPreview/GrowthPreview.tsx` |
| HF reference | HF-CUS-47-avatar-window-every-state.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; states every-state, one-card-per-state, s-4-10-30-100-and-400-questions, s-3-6-10-and-15-stages; blocks CUS-49 questions 4 to 400; CUS-49 stages 3 to 15; UX cases UX-CUS-47-every-state, UX-CUS-47-one-card-per-state, UX-CUS-49-s-4-10-30-100-and-400-questions, UX-CUS-49-s-3-6-10-and-15-stages |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-014-IN-01 ReviewPagesUxSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/tests/ux/review-pages.ux.spec.ts` (new). Test file: `frontend/tests/ux/review-pages.ux.spec.test.ts`. |
| Classes and methods | ReviewPagesUxSpec: run |
| What to do | `run`:<br>1. The window-states page shows 25 cards, each state once; the growth page shows 4 to 400 questions and 3 to 15 stages; both show sample content only.<br>2. One case per state drawn on the HF page (UX-CUS-nn-state ids of the sub-task document), at 390 px and 1440 px, in English and Hindi, with an axe check and no overlap of boxes. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-014. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/tests/ux/review-pages.ux.spec.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-47-avatar-window-every-state.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; UX-CUS-47-every-state, UX-CUS-47-one-card-per-state, UX-CUS-49-s-4-10-30-100-and-400-questions, UX-CUS-49-s-3-6-10-and-15-stages) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS04-014-FE-01 | AC-US-CUS04-014-01, AC-US-CUS04-014-02, AC-US-CUS04-014-03, AC-US-CUS04-014-04, AC-US-CUS04-014-05, AC-US-CUS04-014-06, AC-US-CUS04-014-07 | TC-CUS04-014-E01, TC-CUS04-014-J01, TC-CUS04-014-E02, TC-CUS04-014-J02, TC-CUS04-014-E03, TC-CUS04-014-J03, TC-CUS04-014-E04, TC-CUS04-014-J04, TC-CUS04-014-E05, TC-CUS04-014-J05, TC-CUS04-014-E06, TC-CUS04-014-J06, TC-CUS04-014-E07, TC-CUS04-014-J07 | `frontend/src/app/(review)/review/window-states/page.tsx` | section 6, slice 14 |
| ST-CUS04-014-FE-02 | - | - | `frontend/src/app/(review)/review/how-screens-grow/page.tsx` | section 6, slice 14 |
| ST-CUS04-014-FE-03 | - | - | `frontend/src/features/assistant/components/WindowStateCards/WindowStateCards.tsx` | section 6, slice 14 |
| ST-CUS04-014-FE-04 | - | - | `frontend/src/features/assistant/components/GrowthPreview/GrowthPreview.tsx` | section 6, slice 14 |
| ST-CUS04-014-IN-01 | - | - | `frontend/tests/ux/review-pages.ux.spec.ts` | section 6, slice 14 |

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
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, the story and the pseudo-code. |
