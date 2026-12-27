# Sub-tasks · US-CUS04-011 Customer taps a suggested question, searches More questions and sees matching ones

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS04-011** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS04-011 Customer taps a suggested question, searches More questions and sees matching ones |
| Epic | EPIC-CUS-04 (Avatar card and conversation window) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, slice 11; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 4 (0 security) |
| Contracts | API-AST-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS04-011-01 | AC-CUS-10-08 | Given the tenant has chosen its suggested questions from approved answers that have a video, when the window opens, then those questions are shown as buttons that wrap onto new lines; when the customer taps one, then it is sent as the customer's question. | TC-CUS04-011-J01 | TC-CUS04-011-E01 | ST-CUS04-011-FE-01 |
| AC-US-CUS04-011-02 | AC-CUS-10-09 | Given the tenant setting for the number of suggested questions (3 to 8, default 6), when the window shows, then only that many are buttons (a phone shows the first 4) and no sideways scroll is needed to reach any question. | TC-CUS04-011-J02 | TC-CUS04-011-E02 | ST-CUS04-011-FE-01 |
| AC-US-CUS04-011-03 | AC-CUS-10-10 | Given more questions are published than the buttons show, when the customer taps More questions, then a list of every other published question that has an answer video opens with a search box and topics (API-AST-02), shows a few at a time, and works for 30 or 400 questions; tapping a question asks it. | TC-CUS04-011-J03 | TC-CUS04-011-E03 | ST-CUS04-011-FE-01 |
| {blue}AC-US-CUS04-011-04{/blue} | AC-CUS-10-11 | {blue}{blue}Given the customer types in the text box, when characters match approved questions, then up to three matching questions are offered under the box; after a video answer, up to two related questions on the same topic are offered.{/blue} | TC-CUS04-011-J04 | TC-CUS04-011-E04 | ST-CUS04-011-FE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-AST-02 | TC-CUS04-011-C02 | ST-CUS04-011-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS04-011-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-10-suggested-buttons | CUS-10 suggested buttons | HF-CUS-10-avatar-conversation-window.html#suggested-buttons |
| UX-CUS-10-outside-questions-again-and-again | CUS-10 More questions list | HF-CUS-10-avatar-conversation-window.html#outside-questions-again-and-again |
| UX-CUS-10-matching-under-the-box | CUS-10 matching under the box | HF-CUS-10-avatar-conversation-window.html#matching-under-the-box |
| UX-CUS-10-thinking-after-about-3-seconds | CUS-10 related after an answer | HF-CUS-10-avatar-conversation-window.html#thinking-after-about-3-seconds |
| UX-CUS-49-grows-4-to-400 | CUS-49 grows 4 to 400 | HF-CUS-49-how-the-screens-grow-more-questions-and-.html#grows-4-to-400 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS04-011-FE-01, ST-CUS04-011-FE-02 |

## 4. Work order (test first)

Start with card ST-CUS04-011-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS04-011-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS04-011-IN-01 | supporting unit test | FaqPickerUxSpec: run |
| 2 | ST-CUS04-011-FE-05 | supporting unit test | QuestionsText: (text, both languages) |
| 3 | ST-CUS04-011-FE-04 | supporting unit test | FaqClient: listQuestions |
| 4 | ST-CUS04-011-FE-03 | supporting unit test | useFaqSearch: useFaqSearch |
| 5 | ST-CUS04-011-FE-01 | TC-CUS04-011-E01, TC-CUS04-011-J01, TC-CUS04-011-E02, TC-CUS04-011-J02, TC-CUS04-011-E03, TC-CUS04-011-J03, TC-CUS04-011-E04, TC-CUS04-011-J04, TC-CUS04-011-C02 | FaqPicker: render, onPick, onSearch |
| 6 | ST-CUS04-011-FE-02 | supporting unit test | RelatedQuestions: render |

## 5. The sub-tasks

### ST-CUS04-011-FE-01 FaqPicker

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/assistant/components/FaqPicker/FaqPicker.tsx` (new). Test file: `frontend/src/features/assistant/components/FaqPicker/FaqPicker.test.tsx`. |
| Classes and methods | FaqPicker: render, onPick, onSearch |
| What to do | `render`:<br>1. Show the first buttons from API-AST-01; More questions opens a paged list through useFaqSearch (limit at most 100, search at most 50 characters, as the server allows).<br>2. Show every question through OutputEncoder.render as text, never markup.<br>3. A failed list shows the tenant's try-again message.<br>`onPick`: Send the picked question through useAsk as typed text; close the list.<br>`onSearch`: Pass the typed text (at most 50 characters) to useFaqSearch; show the matching questions under the box and a paged list in More questions.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useFaqSearch (ST-CUS04-011-FE-03); FaqClient.listQuestions (ST-CUS04-011-FE-04); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-CUS04-011-C02, TC-CUS04-011-E01, TC-CUS04-011-E02, TC-CUS04-011-E03, TC-CUS04-011-E04, TC-CUS04-011-J01, TC-CUS04-011-J02, TC-CUS04-011-J03, TC-CUS04-011-J04. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/FaqPicker/FaqPicker.tsx` |
| HF reference | HF-CUS-10-avatar-conversation-window.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; states suggested-buttons, outside-questions-again-and-again, matching-under-the-box, thinking-after-about-3-seconds, grows-4-to-400; blocks CUS-10 suggested buttons; CUS-10 More questions list; CUS-10 matching under the box; CUS-49 grows 4 to 400; UX cases UX-CUS-10-suggested-buttons, UX-CUS-10-outside-questions-again-and-again, UX-CUS-10-matching-under-the-box, UX-CUS-10-thinking-after-about-3-seconds, UX-CUS-49-grows-4-to-400 |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-011-C02, TC-CUS04-011-E01, TC-CUS04-011-E02, TC-CUS04-011-E03, TC-CUS04-011-E04, TC-CUS04-011-J01, TC-CUS04-011-J02, TC-CUS04-011-J03, TC-CUS04-011-J04). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-011-FE-02 RelatedQuestions

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/components/RelatedQuestions/RelatedQuestions.tsx` (new). Test file: `frontend/src/features/assistant/components/RelatedQuestions/RelatedQuestions.test.tsx`. |
| Classes and methods | RelatedQuestions: render |
| What to do | `render`: Show the questions from the answer's topic as buttons through OutputEncoder.render; picking one asks it. |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS04-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/RelatedQuestions/RelatedQuestions.tsx` |
| HF reference | HF-CUS-10-avatar-conversation-window.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; states suggested-buttons, outside-questions-again-and-again, matching-under-the-box, thinking-after-about-3-seconds, grows-4-to-400; blocks CUS-10 related after an answer; UX cases UX-CUS-10-suggested-buttons, UX-CUS-10-outside-questions-again-and-again, UX-CUS-10-matching-under-the-box, UX-CUS-10-thinking-after-about-3-seconds, UX-CUS-49-grows-4-to-400 |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-011-FE-03 useFaqSearch

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/hooks/useFaqSearch.ts` (new). Test file: `frontend/src/features/assistant/hooks/useFaqSearch.test.ts`. |
| Classes and methods | useFaqSearch: useFaqSearch |
| What to do | `useFaqSearch`:<br>1. Call FaqClient.listQuestions; keep the search text of at most 50 characters; ask for the next page with the cursor.<br>2. Wait a short time after typing before asking (suggested); expose loading, ready and failed states. |
| Depends on | FaqClient.listQuestions (ST-CUS04-011-FE-04) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS04-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/hooks/useFaqSearch.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-10-avatar-conversation-window.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; UX-CUS-10-suggested-buttons, UX-CUS-10-outside-questions-again-and-again, UX-CUS-10-matching-under-the-box, UX-CUS-10-thinking-after-about-3-seconds, UX-CUS-49-grows-4-to-400) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-011-FE-04 FaqClient

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/services/faq.service.ts` (new). Test file: `frontend/src/features/assistant/services/faq.service.test.ts`. |
| Classes and methods | FaqClient: listQuestions |
| What to do | `listQuestions`: GET through ApiClient with limit (at most 100), cursor, search (at most 50 characters) and topic; return the page, the next cursor, the total and the topics. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS04-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/services/faq.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-10-avatar-conversation-window.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; UX-CUS-10-suggested-buttons, UX-CUS-10-outside-questions-again-and-again, UX-CUS-10-matching-under-the-box, UX-CUS-10-thinking-after-about-3-seconds, UX-CUS-49-grows-4-to-400) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-011-FE-05 QuestionsText

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/resources/{en,hi}/assistant-questions.ts` (new). |
| Classes and methods | QuestionsText: (text, both languages) |
| What to do | 1. LLD says: (text, both languages)<br>2. Per the LLD slice 11: (text, both languages) |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-CUS04-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/resources/{en,hi}/assistant-questions.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-10-avatar-conversation-window.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; UX-CUS-10-suggested-buttons, UX-CUS-10-outside-questions-again-and-again, UX-CUS-10-matching-under-the-box, UX-CUS-10-thinking-after-about-3-seconds, UX-CUS-49-grows-4-to-400) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-011-IN-01 FaqPickerUxSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/tests/ux/faq-picker.ux.spec.ts` (new). Test file: `frontend/tests/ux/faq-picker.ux.spec.test.ts`. |
| Classes and methods | FaqPickerUxSpec: run |
| What to do | `run`:<br>1. Suggested buttons, the More questions list, matching under the box and related after an answer; 4 to 400 questions never scroll sideways.<br>2. One case per state drawn on the HF page (UX-CUS-nn-state ids of the sub-task document), at 390 px and 1440 px, in English and Hindi, with an axe check and no overlap of boxes. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/tests/ux/faq-picker.ux.spec.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-10-avatar-conversation-window.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html; UX-CUS-10-suggested-buttons, UX-CUS-10-outside-questions-again-and-again, UX-CUS-10-matching-under-the-box, UX-CUS-10-thinking-after-about-3-seconds, UX-CUS-49-grows-4-to-400) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS04-011-FE-01 | AC-US-CUS04-011-01, AC-US-CUS04-011-02, AC-US-CUS04-011-03, {blue}AC-US-CUS04-011-04 | TC-CUS04-011-E01, TC-CUS04-011-J01, TC-CUS04-011-E02, TC-CUS04-011-J02, TC-CUS04-011-E03, TC-CUS04-011-J03, TC-CUS04-011-E04, TC-CUS04-011-J04, TC-CUS04-011-C02 | `frontend/src/features/assistant/components/FaqPicker/FaqPicker.tsx` | section 6, slice 11 |
| ST-CUS04-011-FE-02 | - | - | `frontend/src/features/assistant/components/RelatedQuestions/RelatedQuestions.tsx` | section 6, slice 11 |
| ST-CUS04-011-FE-03 | - | - | `frontend/src/features/assistant/hooks/useFaqSearch.ts` | section 6, slice 11 |
| ST-CUS04-011-FE-04 | - | - | `frontend/src/features/assistant/services/faq.service.ts` | section 6, slice 11 |
| ST-CUS04-011-FE-05 | - | - | `frontend/resources/{en,hi}/assistant-questions.ts` | section 6, slice 11 |
| ST-CUS04-011-IN-01 | - | - | `frontend/tests/ux/faq-picker.ux.spec.ts` | section 6, slice 11 |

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
