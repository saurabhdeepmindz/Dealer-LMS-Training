# Sub-tasks · US-CUS03-012 Platform gives the assistant guide card its session, language and tip text

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS03-012** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS03-012 Platform gives the assistant guide card its session, language and tip text |
| Epic | EPIC-CUS-03 (Learning: home, stages and lesson tips) |
| Layer | Integration (back-end classes) |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-03-learning-stages-v0.1.md, slice 12; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 5 (0 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CUS03-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS03-012-01 | AC-CUS-06-13 | Given the guide card, when the customer taps its sound switch, then the tip is read aloud or muted, and subtitles are always on. | - | TC-CUS03-012-P01 | ST-CUS03-012-FE-01 |
| AC-US-CUS03-012-02 | AC-CUS-06-14 | Given the customer taps the expand control on the guide card, when it is tapped, then the guide and transcript open, and closing them returns to the same tip. | - | TC-CUS03-012-P02 | ST-CUS03-012-FE-01 |
| AC-US-CUS03-012-03 | AC-CUS-05-12 | Given the first visit, when the home screen opens, then the guide card slot is given the customer's first name and the language so that the welcome message appears. | - | TC-CUS03-012-P03 | ST-CUS03-012-FE-01 |
| AC-US-CUS03-012-04 | AC-CUS-05-14 | Given every stage is done, when the home screen opens, then the guide card is given the state so that it says the certificate is ready. | - | TC-CUS03-012-P04 | ST-CUS03-012-FE-01 |
| AC-US-CUS03-012-05 | AC-CUS-08-03 | Given the stage is complete, when CUS-08 shows, then the guide card congratulates the customer by name and says what is next. | - | TC-CUS03-012-P05 | ST-CUS03-012-FE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS03-012-FE-02 |

## 4. Work order (test first)

Start with card ST-CUS03-012-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS03-012-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS03-012-IN-02 | supporting unit test | GuideCardSlotUxSpec: run |
| 2 | ST-CUS03-012-FE-02 | supporting unit test | GuideCardContext: build |
| 3 | ST-CUS03-012-IN-01 | supporting unit test | GuideCardSlotStories: (story: empty, hosted, expanded, muted) |
| 4 | ST-CUS03-012-FE-03 | supporting unit test | GuideCardStore: setSound, setExpanded |
| 5 | ST-CUS03-012-FE-01 | TC-CUS03-012-E01, TC-CUS03-012-P01, TC-CUS03-012-E02, TC-CUS03-012-P02, TC-CUS03-012-E03, TC-CUS03-012-P03, TC-CUS03-012-E04, TC-CUS03-012-P04, TC-CUS03-012-E05, TC-CUS03-012-P05 | GuideCardSlot: render, hostCard, onCardEvent |

## 5. The sub-tasks

### ST-CUS03-012-FE-01 GuideCardSlot

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/components/shared/GuideCardSlot/GuideCardSlot.tsx` (new). Test file: `frontend/src/components/shared/GuideCardSlot/GuideCardSlot.test.tsx`. |
| Classes and methods | GuideCardSlot: render, hostCard, onCardEvent |
| What to do | `render`:<br>1. Render the slot with the message and context passed in; the card itself is another code base.<br>2. Pass the sound and expand state from GuideCardStore; show nothing when the card is off.<br>`hostCard`:<br>1. Build the slot data with GuideCardContext.build (session, language, first name, tip text).<br>2. Pass it to the chat card when it is loaded.<br>3. Receive the sound, expand and Ask events: act on sound and expand through GuideCardStore; the Ask event opens the window of EPIC-CUS-04.<br>4. When the card is not loaded leave the slot empty; the screen works without it.<br>`onCardEvent`: Accept only the events sound-changed and expanded-changed; store them in GuideCardStore; ignore any other event.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | GuideCardContext.build (ST-CUS03-012-FE-02); GuideCardStore.setSound (ST-CUS03-012-FE-03) |
| Test first | Cases TC-CUS03-012-E01, TC-CUS03-012-E02, TC-CUS03-012-E03, TC-CUS03-012-E04, TC-CUS03-012-E05, TC-CUS03-012-P01, TC-CUS03-012-P02, TC-CUS03-012-P03, TC-CUS03-012-P04, TC-CUS03-012-P05. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/components/shared/GuideCardSlot/GuideCardSlot.tsx` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-012-E01, TC-CUS03-012-E02, TC-CUS03-012-E03, TC-CUS03-012-E04, TC-CUS03-012-E05, TC-CUS03-012-P01, TC-CUS03-012-P02, TC-CUS03-012-P03, TC-CUS03-012-P04, TC-CUS03-012-P05). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-012-FE-02 GuideCardContext

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/lib/guide-card/guide-card-context.ts` (new). Test file: `frontend/src/lib/guide-card/guide-card-context.spec.ts`. |
| Classes and methods | GuideCardContext: build |
| What to do | `build`: Pass the first name as plain text; the card shows it as text. Subtitles are always on. |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CUS03-012. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/lib/guide-card/guide-card-context.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-012-FE-03 GuideCardStore

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/store/guide-card.store.ts` (new). Test file: `frontend/src/store/guide-card.store.spec.ts`. |
| Classes and methods | GuideCardStore: setSound, setExpanded |
| What to do | `setSound`: Set the sound flag in the client store; it is kept for this session only.<br>`setExpanded`: Set the expanded flag in the client store; it is kept for this session only. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): set, read, clear; nothing is kept after clear. No case id of its own: it carries US-CUS03-012. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/store/guide-card.store.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-012-IN-01 GuideCardSlotStories

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/stories/shared/GuideCardSlot.stories.tsx` (new). Test file: `frontend/stories/shared/GuideCardSlot.stories.test.tsx`. |
| Classes and methods | GuideCardSlotStories: (story: empty, hosted, expanded, muted) |
| What to do | 1. LLD says: (story: empty, hosted, expanded, muted)<br>2. Per the LLD slice 12: (story: empty, hosted, expanded, muted) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CUS03-012. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/stories/shared/GuideCardSlot.stories.tsx` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-012-IN-02 GuideCardSlotUxSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/tests/ux/guide-card-slot.ux.spec.ts` (new). Test file: `frontend/tests/ux/guide-card-slot.ux.spec.spec.ts`. |
| Classes and methods | GuideCardSlotUxSpec: run |
| What to do | `run`:<br>1. Open the screen in each state of the UX ids of the story; compare with the HF page (texts, order, colours, buttons).<br>2. Check the language switch to Hindi, the narrow phone width and keyboard use; check locked items are not links. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS03-012. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/tests/ux/guide-card-slot.ux.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS03-012-FE-01 | AC-US-CUS03-012-01, AC-US-CUS03-012-02, AC-US-CUS03-012-03, AC-US-CUS03-012-04, AC-US-CUS03-012-05 | TC-CUS03-012-E01, TC-CUS03-012-P01, TC-CUS03-012-E02, TC-CUS03-012-P02, TC-CUS03-012-E03, TC-CUS03-012-P03, TC-CUS03-012-E04, TC-CUS03-012-P04, TC-CUS03-012-E05, TC-CUS03-012-P05 | `frontend/src/components/shared/GuideCardSlot/GuideCardSlot.tsx` | section 6, slice 12 |
| ST-CUS03-012-FE-02 | - | - | `frontend/src/lib/guide-card/guide-card-context.ts` | section 6, slice 12 |
| ST-CUS03-012-FE-03 | - | - | `frontend/src/store/guide-card.store.ts` | section 6, slice 12 |
| ST-CUS03-012-IN-01 | - | - | `frontend/stories/shared/GuideCardSlot.stories.tsx` | section 6, slice 12 |
| ST-CUS03-012-IN-02 | - | - | `frontend/tests/ux/guide-card-slot.ux.spec.ts` | section 6, slice 12 |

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
| TBD-CUS03-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-03-learning-stages-v0.1.md, the story and the pseudo-code. |
