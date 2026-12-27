# Sub-tasks · US-CUS03-002 Platform works out each stage's state, the next step and the unlock order

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS03-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS03-002 Platform works out each stage's state, the next step and the unlock order |
| Epic | EPIC-CUS-03 (Learning: home, stages and lesson tips) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CUS-03-learning-stages-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 10 |
| Acceptance criteria | 16 (4 security) |
| Contracts | API-PRG-03 |
| Items decided later (TBD) | TBD-CUS03-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS03-002-01 | AC-CUS-05-03 | Given Awareness is open and Education and Assessment are locked, when the home screen opens, then the Awareness card is highlighted and the other two cards show a lock. | TC-CUS03-002-J01 | TC-CUS03-002-P01 | ST-CUS03-002-BE-01 |
| AC-US-CUS03-002-02 | AC-CUS-05-04 | Given the tenant keeps the default unlock order, when the customer taps a locked stage card, then the stage does not open and the customer stays on CUS-05. | TC-CUS03-002-J02 | TC-CUS03-002-P02 | ST-CUS03-002-BE-01 |
| AC-US-CUS03-002-03 | AC-CUS-05-05 | Given the tenant has turned unlock order off, when CUS-05 opens, then no stage shows a lock and every stage card can be opened. | TC-CUS03-002-J03 | TC-CUS03-002-P03 | ST-CUS03-002-BE-01 |
| AC-US-CUS03-002-04 | AC-CUS-05-06 | Given the customer has progress, when CUS-05 opens, then the primary button at the bottom names the next step (for example 'Continue: Safety tips') and opens the next lesson. | TC-CUS03-002-J04 | TC-CUS03-002-P04 | ST-CUS03-002-BE-01 |
| AC-US-CUS03-002-05 | AC-CUS-05-07 | Given a stage with skipped tips, when the customer looks at its card, then the stage is not shown as done. | TC-CUS03-002-J05 | TC-CUS03-002-P05 | ST-CUS03-002-BE-01 |
| AC-US-CUS03-002-06 | AC-CUS-05-12 | Given a customer with no progress, when the progress is read, then only the first stage is open and the next step is 'Start' followed by the first lesson's name taken from the tenant data. | TC-CUS03-002-J06 | TC-CUS03-002-P06 | ST-CUS03-002-BE-01 |
| AC-US-CUS03-002-07 | AC-CUS-05-14 | Given every stage is done and the quiz is passed, when the progress is read, then every stage is done and the next step is the certificate. | TC-CUS03-002-J07 | TC-CUS03-002-P07 | ST-CUS03-002-BE-01 |
| AC-US-CUS03-002-08 | AC-CUS-05-15 | Given all stages are done, when the next step is read, then it is the certificate, and 'take the quiz again' is offered as a second action (retakes unlimited by default, K-D21). | TC-CUS03-002-J08 | TC-CUS03-002-P08 | ST-CUS03-002-BE-01 |
| AC-US-CUS03-002-09 | AC-CUS-05-16 | Given a finished stage, when it is opened for review, then its progress does not change. | TC-CUS03-002-J09 | TC-CUS03-002-P09 | ST-CUS03-002-BE-01 |
| AC-US-CUS03-002-10 | AC-CUS-03-X-19 | Given a customer's progress, when it is saved from one device, then it is shown the same on another device (API-PRG-04 (US-CUS02-005), API-PRG-02 (US-CUS02-004)). | TC-CUS03-002-J10 | TC-CUS03-002-P10 | ST-CUS03-002-BE-01 |
| AC-US-CUS03-002-11 | AC-CUS-03-X-20 | Given a lesson changes (a tip is seen or skipped), when it is saved, then the stage status and percent are recalculated on the server, not typed in content. | TC-CUS03-002-J11 | TC-CUS03-002-P11 | ST-CUS03-002-BE-01 |
| AC-US-CUS03-002-12 | AC-CUS-08-13 | Given the stage list in Education includes a module that is not switched on for the tenant, when completion is worked out, then that module is not counted and does not hold the stage open. | TC-CUS03-002-J12 | TC-CUS03-002-P12 | ST-CUS03-002-BE-01 |
| AC-US-CUS03-002-13 | AC-SEC-CUS-05-03 | Given a stage that is locked for this customer, when the customer's app calls the stage or its lessons directly on the API, then the server refuses it, because the lock is not only a screen rule. | TC-CUS03-002-S01 (security) | - | ST-CUS03-002-BE-02 |
| AC-US-CUS03-002-14 | AC-SEC-CUS-05-05 | Given the progress response, when it is read, then it carries no mobile number and no other personal field, and the response tells browsers and proxies not to store it. | TC-CUS03-002-S02 (security) | - | ST-CUS03-002-BE-01 |
| AC-US-CUS03-002-15 | AC-SEC-CUS-05-06 | Given the permission or tenant-setting lookup fails inside the server, when the home screen data is requested, then the request is refused and no stage is shown as open by default. | TC-CUS03-002-S03 (security) | - | ST-CUS03-002-BE-02 |
| AC-US-CUS03-002-16 | AC-SEC-CUS-05-07 | Given a customer idle for 90 seconds, when the 20-second notice passes, then the session ends and the next request is refused. {blue}{/blue} | TC-CUS03-002-S04 (security) | - | ST-CUS03-002-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AccessDeniedException | ST-PLT01-001-BE-15 | ST-CUS03-002-BE-02 |
| AuditWriter | ST-PLT01-012-BE-01 | ST-CUS03-002-BE-02 |
| BaseModel | ST-PLT01-001-BE-10 | ST-CUS03-002-BE-06 |
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-CUS03-002-BE-02 |
| NoStoreInterceptor | ST-PLT01-011-BE-05 | ST-CUS03-002-BE-01 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-CUS03-002-BE-01 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CUS03-002-BE-09 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CUS03-002-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ProgrammeSourcePort | ST-CUS03-001-BE-08 | ST-CUS03-002-BE-01 |
| ProgrammeSettingsPort | ST-CUS03-001-BE-11 | ST-CUS03-002-BE-02 |
| TipStateRepository | ST-CUS03-004-BE-04 | ST-CUS03-002-BE-01 |

## 4. Work order (test first)

Start with card ST-CUS03-002-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS03-002-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS03-002-BE-09 | supporting unit test | CreateStageStateMigration: up, down |
| 2 | ST-CUS03-002-BE-05 | supporting unit test | StageState: (model) |
| 3 | ST-CUS03-002-BE-07 | supporting unit test | StageLockedException: (403 standard error) |
| 4 | ST-CUS03-002-BE-08 | supporting unit test | PolicyLookupException: (refusal, fail closed) |
| 5 | ST-CUS03-002-BE-02 | TC-CUS03-002-S01, TC-CUS03-002-S03 | StageUnlockPolicy: isOpen, assertOpen, openStages |
| 6 | ST-CUS03-002-BE-04 | supporting unit test | StageTransitionTable: (table: locked to open, open to done) |
| 7 | ST-CUS03-002-BE-06 | supporting unit test | StageStateRepository: find, listByCustomer, upsert |
| 8 | ST-CUS03-002-BE-01 | TC-CUS03-002-J01, TC-CUS03-002-P01, TC-CUS03-002-J02, TC-CUS03-002-P02, TC-CUS03-002-J03, TC-CUS03-002-P03, TC-CUS03-002-J04, TC-CUS03-002-P04, TC-CUS03-002-J05, TC-CUS03-002-P05, TC-CUS03-002-J06, TC-CUS03-002-P06, TC-CUS03-002-J07, TC-CUS03-002-P07, TC-CUS03-002-J08, TC-CUS03-002-P08, TC-CUS03-002-J09, TC-CUS03-002-P09, TC-CUS03-002-J10, TC-CUS03-002-P10, TC-CUS03-002-J11, TC-CUS03-002-P11, TC-CUS03-002-J12, TC-CUS03-002-P12, TC-CUS03-002-S02, TC-CUS03-002-S04 | StageProgressService: statesFor, refresh, assertUnlocked |
| 9 | ST-CUS03-002-BE-03 | supporting unit test | NextStepPicker: pick |
| 10 | ST-CUS03-002-IN-01 | supporting unit test | StageLockApiSpec: run |

## 5. The sub-tasks

### ST-CUS03-002-BE-01 StageProgressService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/learning/src/services/stage-progress.service.ts` (new). Test file: `backend/libs/learning/src/services/stage-progress.service.spec.ts`. |
| Classes and methods | StageProgressService: statesFor, refresh, assertUnlocked |
| What to do | **Call NoStoreInterceptor** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05) for control A02; do not rebuild it.<br>**Call SessionGuard, SessionEnd** (LLD-EPIC-PLT-01) for control A07; do not rebuild it.<br>`statesFor`:<br>1. Read the tenant's visible stages through ProgrammeSourcePort.<br>2. Read the customer's tip states through TipStateRepository.listByStage (slice 4).<br>3. For each visible stage count the counted tips seen; a stage with a skipped tip is not done.<br>4. Apply StageUnlockPolicy.openStages.<br>5. Return stage ids and states only (no mobile number, no name).<br>6. The route that returns it carries NoStoreInterceptor so that browsers and proxies keep nothing.<br>`refresh`:<br>1. Read the tip states of the stage.<br>2. Count seen tips; skipped never counts.<br>3. Move the stage state by StageTransitionTable through StatusTransitionPolicy.assertAllowed (locked to open, open to done).<br>4. Write stage_state through StageStateRepository.upsert inside the caller's transaction (TransactionHelper of the save).<br>`assertUnlocked`:<br>1. Take the customer and the stage id; read the states with statesFor.<br>2. If StageUnlockPolicy.isOpen is false throw a 403 refusal without naming the reason; otherwise return.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ProgrammeSourcePort.readPublished (ST-CUS03-001-BE-08); TipStateRepository.listByStage (ST-CUS03-004-BE-04); StageUnlockPolicy.openStages (ST-CUS03-002-BE-02); NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); StageStateRepository.upsert (ST-CUS03-002-BE-06); StageTransitionTable (ST-CUS03-002-BE-04); TransactionHelper (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) |
| Test first | Cases TC-CUS03-002-J01, TC-CUS03-002-J02, TC-CUS03-002-J03, TC-CUS03-002-J04, TC-CUS03-002-J05, TC-CUS03-002-J06, TC-CUS03-002-J07, TC-CUS03-002-J08, TC-CUS03-002-J09, TC-CUS03-002-J10, TC-CUS03-002-J11, TC-CUS03-002-J12, TC-CUS03-002-P01, TC-CUS03-002-P02, TC-CUS03-002-P03, TC-CUS03-002-P04, TC-CUS03-002-P05, TC-CUS03-002-P06, TC-CUS03-002-P07, TC-CUS03-002-P08, TC-CUS03-002-P09, TC-CUS03-002-P10, TC-CUS03-002-P11, TC-CUS03-002-P12, TC-CUS03-002-S02, TC-CUS03-002-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/stage-progress.service.ts` |
| OWASP | A02, A07 · AC-SEC-CUS-05-05; AC-SEC-CUS-05-07 · Stage state carries no personal field; browsers store nothing; An idle session ends and the next programme call is refused |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CUS03-002. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-002-J01, TC-CUS03-002-J02, TC-CUS03-002-J03, TC-CUS03-002-J04, TC-CUS03-002-J05, TC-CUS03-002-J06, TC-CUS03-002-J07, TC-CUS03-002-J08, TC-CUS03-002-J09, TC-CUS03-002-J10, TC-CUS03-002-J11, TC-CUS03-002-J12, TC-CUS03-002-P01, TC-CUS03-002-P02, TC-CUS03-002-P03, TC-CUS03-002-P04, TC-CUS03-002-P05, TC-CUS03-002-P06, TC-CUS03-002-P07, TC-CUS03-002-P08, TC-CUS03-002-P09, TC-CUS03-002-P10, TC-CUS03-002-P11, TC-CUS03-002-P12, TC-CUS03-002-S02, TC-CUS03-002-S04). The security test TC-CUS03-002-S02 of AC-SEC-CUS-05-05 passes, and `@owasp A02 AC-SEC-CUS-05-05` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS03-002-S04 of AC-SEC-CUS-05-07 passes, and `@owasp A07 AC-SEC-CUS-05-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-002-BE-02 StageUnlockPolicy

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/learning/src/policies/stage-unlock.policy.ts` (new). Test file: `backend/libs/learning/src/policies/stage-unlock.policy.spec.ts`. |
| Classes and methods | StageUnlockPolicy: isOpen, assertOpen, openStages |
| What to do | **Call FailClosedRunner** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) for control A04; do not rebuild it.<br>**New control A01, built here:** A locked stage is refused on a direct call: the lock is a server rule.<br>`isOpen`:<br>1. Read the unlock switch (ProgrammeSettingsPort.read).<br>2. When the order is off every visible stage is open.<br>3. Otherwise a stage is open when the one before it is done.<br>4. Run inside FailClosedRunner.run: when the setting or the stage lookup fails the answer is closed and PolicyLookupException is raised.<br>`assertOpen`:<br>1. Call isOpen.<br>2. When closed, throw StageLockedException (a 403 built on AccessDeniedException) and write AuditWriter.recordRefusal; the answer does not say whether the stage exists. The lock is a server rule, not only a screen rule.<br>`openStages`:<br>1. Take the visible stages in the tenant order and the stage states.<br>2. The first stage is open; a later stage is open only when the one before it is done.<br>3. Return the open stage ids; a stage with a skipped tip is not done. |
| Depends on | ProgrammeSettingsPort.read (ST-CUS03-001-BE-11); StageStateRepository.listByCustomer (ST-CUS03-002-BE-06); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); AuditWriter.recordRefusal (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15); PolicyLookupException (ST-CUS03-002-BE-08); StageLockedException (ST-CUS03-002-BE-07) |
| Test first | Cases TC-CUS03-002-S01, TC-CUS03-002-S03. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/policies/stage-unlock.policy.ts` |
| OWASP | A01, A04 · AC-SEC-CUS-05-03; AC-SEC-CUS-05-06 · A locked stage is refused on a direct call: the lock is a server rule; A failed setting or permission lookup refuses (fail closed) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-002-S01, TC-CUS03-002-S03). The security test TC-CUS03-002-S01 of AC-SEC-CUS-05-03 passes, and `@owasp A01 AC-SEC-CUS-05-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS03-002-S03 of AC-SEC-CUS-05-06 passes, and `@owasp A04 AC-SEC-CUS-05-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-002-BE-03 NextStepPicker

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/services/next-step-picker.service.ts` (new). Test file: `backend/libs/learning/src/services/next-step-picker.service.spec.ts`. |
| Classes and methods | NextStepPicker: pick |
| What to do | `pick`: Take the first open stage, then its first lesson that has an unseen or skipped tip; when all stages are done return none. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS03-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/next-step-picker.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-002-BE-04 StageTransitionTable

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/policies/stage-transition.table.ts` (new). Test file: `backend/libs/learning/src/policies/stage-transition.table.spec.ts`. |
| Classes and methods | StageTransitionTable: (table: locked to open, open to done) |
| What to do | 1. LLD says: (table: locked to open, open to done)<br>2. Per the LLD slice 2: (table: locked to open, open to done) |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CUS03-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/policies/stage-transition.table.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-002-BE-05 StageState

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/learning/src/models/stage-state.model.ts` (new). Test file: `backend/libs/learning/src/models/stage-state.model.spec.ts`. |
| Classes and methods | StageState: (model) |
| What to do | 1. LLD says: (model)<br>2. Table stage_state: id, tenant_id, customer_id, stage_id, state (locked, open, done), done_at, updated_at<br>3. Rule: One row per customer and stage; written in the same transaction as the tip save and the completion; no personal field |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS03-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/models/stage-state.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-002-BE-06 StageStateRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/learning/src/repositories/stage-state/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/learning/src/repositories/stage-state/contract.spec.ts`. |
| Classes and methods | StageStateRepository: find, listByCustomer, upsert |
| What to do | `find`:<br>1. Read table stage_state by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, stage_id, state (locked, open, done), done_at, updated_at<br>`listByCustomer`:<br>1. Query table stage_state through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, stage_id, state (locked, open, done), done_at, updated_at<br>`upsert`:<br>1. Query table stage_state through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, stage_id, state (locked, open, done), done_at, updated_at |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); StageState (ST-CUS03-002-BE-05) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CUS03-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/repositories/stage-state/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-002-BE-07 StageLockedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/errors/stage-locked.exception.ts` (new). Test file: `backend/libs/learning/src/errors/stage-locked.exception.spec.ts`. |
| Classes and methods | StageLockedException: (403 standard error) |
| What to do | 1. LLD says: (403 standard error)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS03-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/stage-locked.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-002-BE-08 PolicyLookupException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/errors/policy-lookup.exception.ts` (new). Test file: `backend/libs/learning/src/errors/policy-lookup.exception.spec.ts`. |
| Classes and methods | PolicyLookupException: (refusal, fail closed) |
| What to do | 1. LLD says: (refusal, fail closed)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS03-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/policy-lookup.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-002-BE-09 CreateStageStateMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_stage_state.ts` (new). |
| Classes and methods | CreateStageStateMigration: up, down |
| What to do | `up`:<br>1. Create table stage_state with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of stage_state: id, tenant_id, customer_id, stage_id, state (locked, open, done), done_at, updated_at<br>`down`: Drop stage_state in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-CUS03-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_stage_state.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-002-IN-01 StageLockApiSpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/api/stage-lock.api.spec.ts` (new). Test file: `backend/tests/api/stage-lock.api.spec.spec.ts`. |
| Classes and methods | StageLockApiSpec: run |
| What to do | `run`:<br>1. Send the happy case of API-PRG-03 and API-PRG-06 and check status, body shape and headers against the contract.<br>2. Send each refusal case of the criteria (no token 401, other tenant 404, bad input 422, locked 403 or not complete 409) and check the standard error body.<br>3. Check no mobile number, name or internal id appears in any answer. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS03-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/stage-lock.api.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS03-002-BE-01 | AC-US-CUS03-002-01, AC-US-CUS03-002-02, AC-US-CUS03-002-03, AC-US-CUS03-002-04, AC-US-CUS03-002-05, AC-US-CUS03-002-06, AC-US-CUS03-002-07, AC-US-CUS03-002-08, AC-US-CUS03-002-09, AC-US-CUS03-002-10, AC-US-CUS03-002-11, AC-US-CUS03-002-12, AC-US-CUS03-002-14, AC-US-CUS03-002-16 | TC-CUS03-002-J01, TC-CUS03-002-P01, TC-CUS03-002-J02, TC-CUS03-002-P02, TC-CUS03-002-J03, TC-CUS03-002-P03, TC-CUS03-002-J04, TC-CUS03-002-P04, TC-CUS03-002-J05, TC-CUS03-002-P05, TC-CUS03-002-J06, TC-CUS03-002-P06, TC-CUS03-002-J07, TC-CUS03-002-P07, TC-CUS03-002-J08, TC-CUS03-002-P08, TC-CUS03-002-J09, TC-CUS03-002-P09, TC-CUS03-002-J10, TC-CUS03-002-P10, TC-CUS03-002-J11, TC-CUS03-002-P11, TC-CUS03-002-J12, TC-CUS03-002-P12, TC-CUS03-002-S02, TC-CUS03-002-S04 | `backend/libs/learning/src/services/stage-progress.service.ts` | section 6, slice 2 |
| ST-CUS03-002-BE-02 | AC-US-CUS03-002-13, AC-US-CUS03-002-15 | TC-CUS03-002-S01, TC-CUS03-002-S03 | `backend/libs/learning/src/policies/stage-unlock.policy.ts` | section 6, slice 2 |
| ST-CUS03-002-BE-03 | - | - | `backend/libs/learning/src/services/next-step-picker.service.ts` | section 6, slice 2 |
| ST-CUS03-002-BE-04 | - | - | `backend/libs/learning/src/policies/stage-transition.table.ts` | section 6, slice 2 |
| ST-CUS03-002-BE-05 | - | - | `backend/libs/learning/src/models/stage-state.model.ts` | section 6, slice 2 |
| ST-CUS03-002-BE-06 | - | - | `backend/libs/learning/src/repositories/stage-state/contract.ts` | section 6, slice 2 |
| ST-CUS03-002-BE-07 | - | - | `backend/libs/learning/src/errors/stage-locked.exception.ts` | section 6, slice 2 |
| ST-CUS03-002-BE-08 | - | - | `backend/libs/learning/src/errors/policy-lookup.exception.ts` | section 6, slice 2 |
| ST-CUS03-002-BE-09 | - | - | `backend/migrations/YYYYMMDDHHmm_create_stage_state.ts` | section 6, slice 2 |
| ST-CUS03-002-IN-01 | - | - | `backend/tests/api/stage-lock.api.spec.ts` | section 6, slice 2 |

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
| TBD-CUS03-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-03-learning-stages-v0.1.md, the story and the pseudo-code. |
