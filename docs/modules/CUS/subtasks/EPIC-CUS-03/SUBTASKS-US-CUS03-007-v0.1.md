# Sub-tasks · US-CUS03-007 Platform keeps later-phase modules switched off in the MVP and ready for later

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS03-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS03-007 Platform keeps later-phase modules switched off in the MVP and ready for later |
| Epic | EPIC-CUS-03 (Learning: home, stages and lesson tips) |
| Layer | Back end |
| Story size | Low |
| Built from | LLD-EPIC-CUS-03-learning-stages-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 9 (1 security) |
| Contracts | API-PRG-01, API-PRG-03 |
| Items decided later (TBD) | TBD-CUS03-08, TBD-CUS03-09 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS03-007-01 | AC-CUS-03-X-11 | Later phase (hazard scenarios): Given the tenant has switched hazard scenarios on, when a clip plays, then it pauses for a choice and then shows the result with a short explanation. | TC-CUS03-007-J01 | TC-CUS03-007-P01 | ST-CUS03-007-BE-01 |
| AC-US-CUS03-007-02 | AC-CUS-03-X-12 | Later phase (hazard scenarios): Given scenario clips and answers, when they are loaded, then they are supplied or approved by the tenant (FR-045). | TC-CUS03-007-J02 | TC-CUS03-007-P02 | ST-CUS03-007-BE-01 |
| AC-US-CUS03-007-03 | AC-CUS-03-X-13 | Later phase (hazard scenarios): Given a customer completes the scenarios, when completion is recorded, then it counts towards the second reward (reward tiers later, FR-033). | TC-CUS03-007-J03 | TC-CUS03-007-P03 | ST-CUS03-007-BE-01 |
| AC-US-CUS03-007-04 | AC-CUS-03-X-14 | Given the MVP, when the stage list is shown, then hazard scenarios are not offered; they are a later feature. | TC-CUS03-007-J04 | TC-CUS03-007-P04 | ST-CUS03-007-BE-01 |
| AC-US-CUS03-007-05 | AC-CUS-03-X-15 | Later phase (reaction time): Given the customer opens the tap test, when a signal appears at a random moment and the customer taps, then the reaction time is measured and the reaction distance and stopping distance are shown at the speed chosen on the slider. | TC-CUS03-007-J05 | TC-CUS03-007-P05 | ST-CUS03-007-BE-01 |
| AC-US-CUS03-007-06 | AC-CUS-03-X-16 | Later phase (reaction time): Given the result is shown, when it is explained, then the words are plain and the result is never used to pass or fail the customer. | TC-CUS03-007-J06 | TC-CUS03-007-P06 | ST-CUS03-007-BE-01 |
| {blue}AC-US-CUS03-007-07{/blue} | AC-CUS-03-X-17 | {blue}Later phase (reaction time): Given the session ends, when the reaction time is not asked to be kept by the tenant, then it is not stored after the session. {blue}{/blue} | TC-CUS03-007-J07 | TC-CUS03-007-P07 | ST-CUS03-007-BE-01 |
| AC-US-CUS03-007-08 | AC-CUS-03-X-18 | Given the MVP, when the stage list is shown, then the reaction-time module is not offered; it is a later feature. | TC-CUS03-007-J08 | TC-CUS03-007-P08 | ST-CUS03-007-BE-01 |
| AC-US-CUS03-007-09 | AC-SEC-CUS-03-X-05 | Given the family story and the reaction-time test, when they run, then no child data and no reaction time is written to any log. | TC-CUS03-007-S01 (security) | - | ST-CUS03-007-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| MaskedLogger | ST-PLT01-011-BE-03 | ST-CUS03-007-BE-01 |
| SensitiveFieldList | ST-PLT01-011-BE-01 | ST-CUS03-007-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ProgrammeSettingsPort | ST-CUS03-001-BE-11 | ST-CUS03-007-BE-01 |

## 4. Work order (test first)

Start with card ST-CUS03-007-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS03-007-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS03-007-BE-03 | supporting unit test | ModuleSwitchedOffException: (404 standard error) |
| 2 | ST-CUS03-007-BE-01 | TC-CUS03-007-J01, TC-CUS03-007-P01, TC-CUS03-007-J02, TC-CUS03-007-P02, TC-CUS03-007-J03, TC-CUS03-007-P03, TC-CUS03-007-J04, TC-CUS03-007-P04, TC-CUS03-007-J05, TC-CUS03-007-P05, TC-CUS03-007-J06, TC-CUS03-007-P06, TC-CUS03-007-J07, TC-CUS03-007-P07, TC-CUS03-007-J08, TC-CUS03-007-P08, TC-CUS03-007-S01 | ModuleSwitchPolicy: isOn, filterOn |
| 3 | ST-CUS03-007-BE-02 | supporting unit test | LaterModule: (interface: kind, switch, clip address, answers) assumed |
| 4 | ST-CUS03-007-IN-01 | supporting unit test | ModuleSwitchApiSpec: run |

## 5. The sub-tasks

### ST-CUS03-007-BE-01 ModuleSwitchPolicy

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/learning/src/policies/module-switch.policy.ts` (new). Test file: `backend/libs/learning/src/policies/module-switch.policy.spec.ts`. |
| Classes and methods | ModuleSwitchPolicy: isOn, filterOn |
| What to do | **Call SensitiveFieldList, MaskedLogger** (LLD-EPIC-PLT-01) for control A02; do not rebuild it.<br>`isOn`:<br>1. Read the module switches of the tenant through ProgrammeSettingsPort.read.<br>2. Return true only when the switch is on; a missing switch is off (fail closed).<br>`filterOn`:<br>1. Read the modules the tenant has switched on (ProgrammeSettingsPort.read); an unreadable switch is treated as off.<br>2. Keep and count only those; later-phase modules are left out.<br>3. Log only counts; no reaction time and no child data reach a log line (names added to SensitiveFieldList: reactionTime, childName).<br>4. A request for a switched-off module raises ModuleSwitchedOffException (404).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ProgrammeSettingsPort.read (ST-CUS03-001-BE-11); SensitiveFieldList (LLD-EPIC-PLT-01, ST-PLT01-011-BE-01); MaskedLogger.log (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03); ModuleSwitchedOffException (ST-CUS03-007-BE-03) |
| Test first | Cases TC-CUS03-007-J01, TC-CUS03-007-J02, TC-CUS03-007-J03, TC-CUS03-007-J04, TC-CUS03-007-J05, TC-CUS03-007-J06, TC-CUS03-007-J07, TC-CUS03-007-J08, TC-CUS03-007-P01, TC-CUS03-007-P02, TC-CUS03-007-P03, TC-CUS03-007-P04, TC-CUS03-007-P05, TC-CUS03-007-P06, TC-CUS03-007-P07, TC-CUS03-007-P08, TC-CUS03-007-S01. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/policies/module-switch.policy.ts` |
| OWASP | A02 · AC-SEC-CUS-03-X-05 · No child data and no reaction time reach a log |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-007-J01, TC-CUS03-007-J02, TC-CUS03-007-J03, TC-CUS03-007-J04, TC-CUS03-007-J05, TC-CUS03-007-J06, TC-CUS03-007-J07, TC-CUS03-007-J08, TC-CUS03-007-P01, TC-CUS03-007-P02, TC-CUS03-007-P03, TC-CUS03-007-P04, TC-CUS03-007-P05, TC-CUS03-007-P06, TC-CUS03-007-P07, TC-CUS03-007-P08, TC-CUS03-007-S01). The security test TC-CUS03-007-S01 of AC-SEC-CUS-03-X-05 passes, and `@owasp A02 AC-SEC-CUS-03-X-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-007-BE-02 LaterModule

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/interfaces/later-module.interface.ts` (new). Test file: `backend/libs/learning/src/interfaces/later-module.interface.spec.ts`. |
| Classes and methods | LaterModule: (interface: kind, switch, clip address, answers) assumed |
| What to do | 1. LLD says: (interface: kind, switch, clip address, answers) assumed<br>2. Per the LLD slice 7: (interface: kind, switch, clip address, answers) assumed |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS03-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/interfaces/later-module.interface.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-007-BE-03 ModuleSwitchedOffException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/errors/module-switched-off.exception.ts` (new). Test file: `backend/libs/learning/src/errors/module-switched-off.exception.spec.ts`. |
| Classes and methods | ModuleSwitchedOffException: (404 standard error) |
| What to do | 1. LLD says: (404 standard error)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS03-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/module-switched-off.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-007-IN-01 ModuleSwitchApiSpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/api/module-switch.api.spec.ts` (new). Test file: `backend/tests/api/module-switch.api.spec.spec.ts`. |
| Classes and methods | ModuleSwitchApiSpec: run |
| What to do | `run`:<br>1. Send the happy case of API-PRG-01 and API-PRG-03 and check status, body shape and headers against the contract.<br>2. Send each refusal case of the criteria (no token 401, other tenant 404, bad input 422, locked 403 or not complete 409) and check the standard error body.<br>3. Check no mobile number, name or internal id appears in any answer. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS03-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/module-switch.api.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS03-007-BE-01 | AC-US-CUS03-007-01, AC-US-CUS03-007-02, AC-US-CUS03-007-03, AC-US-CUS03-007-04, AC-US-CUS03-007-05, AC-US-CUS03-007-06, {blue}AC-US-CUS03-007-07, AC-US-CUS03-007-08, AC-US-CUS03-007-09 | TC-CUS03-007-J01, TC-CUS03-007-P01, TC-CUS03-007-J02, TC-CUS03-007-P02, TC-CUS03-007-J03, TC-CUS03-007-P03, TC-CUS03-007-J04, TC-CUS03-007-P04, TC-CUS03-007-J05, TC-CUS03-007-P05, TC-CUS03-007-J06, TC-CUS03-007-P06, TC-CUS03-007-J07, TC-CUS03-007-P07, TC-CUS03-007-J08, TC-CUS03-007-P08, TC-CUS03-007-S01 | `backend/libs/learning/src/policies/module-switch.policy.ts` | section 6, slice 7 |
| ST-CUS03-007-BE-02 | - | - | `backend/libs/learning/src/interfaces/later-module.interface.ts` | section 6, slice 7 |
| ST-CUS03-007-BE-03 | - | - | `backend/libs/learning/src/errors/module-switched-off.exception.ts` | section 6, slice 7 |
| ST-CUS03-007-IN-01 | - | - | `backend/tests/api/module-switch.api.spec.ts` | section 6, slice 7 |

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
| TBD-CUS03-08/TBD-CUS03-09 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-03-learning-stages-v0.1.md, the story and the pseudo-code. |
