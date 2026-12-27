# Sub-tasks · US-DLR01-007 Tenant Administrator sets the score formula and reads all dealers' scores

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-DLR01-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-DLR01-007 Tenant Administrator sets the score formula and reads all dealers' scores |
| Epic | EPIC-DLR-01 (Dealer dashboard and performance (dealer console)) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 12 |
| Acceptance criteria | 4 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-DLR01-11 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-DLR01-007-01{/blue} | AC-DLR01-X-31 | {blue}Given a Tenant Administrator, when they save a formula with the measures and weights, then it is stored for their tenant only; weights that do not add to 100 or a measure not on the list are refused.{/blue} | TC-DLR01-007-J01 | TC-DLR01-007-P01 | ST-DLR01-007-BE-01, ST-DLR01-007-BE-06 |
| AC-US-DLR01-007-02 | AC-DLR01-X-35 | Given recognition (for example a list of top dealers) is wanted by the tenant, when the Tenant Administrator reads dealer scores, then they see every dealer's score; how recognition works is not built until the tenant decides (Q-017, P-4). | TC-DLR01-007-J02 | TC-DLR01-007-P02 | ST-DLR01-007-BE-01, ST-DLR01-007-BE-06 |
| AC-US-DLR01-007-03 | AC-SEC-DLR01-X-01 | Given a caller without the Tenant Administrator role, when they call the formula or all-scores route, then it is refused and a security-log entry is written. | TC-DLR01-007-S01 (security) | - | ST-DLR01-007-BE-01 |
| AC-US-DLR01-007-04 | AC-SEC-DLR01-X-04 | Given a Tenant Administrator or Content Owner, when they call a dealer-console route meant for dealer users, then they are refused unless the contract names that role for the route; tenant-wide reports stay on the tenant report routes. | TC-DLR01-007-S02 (security) | - | ST-DLR01-007-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-DLR01-10 | TC-DLR01-007-C10 | ST-DLR01-007-BE-01 |
| TBD-DLR01-11 | TC-DLR01-007-C11 | ST-DLR01-007-BE-01 |
| TBD-DLR01-12 | TC-DLR01-007-C12 | ST-DLR01-007-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-DLR01-007-BE-09 |
| RequirePermission | ST-PLT01-001-BE-06 | ST-DLR01-007-BE-01, ST-DLR01-007-BE-02 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-DLR01-007-BE-06 |
| TenantContext | ST-PLT01-001-BE-09 | ST-DLR01-007-BE-09 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-DLR01-007-BE-11 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| DealerScoreRepository | ST-DLR01-006-BE-09 | ST-DLR01-007-BE-06 |
| DealerConsoleAudit | ST-DLR01-010-BE-01 | ST-DLR01-007-BE-06 |

## 4. Work order (test first)

Start with card ST-DLR01-007-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-DLR01-007-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-DLR01-007-BE-11 | supporting unit test | CreateScoreFormulaMigration: up, down |
| 2 | ST-DLR01-007-BE-08 | supporting unit test | ScoreFormulaModel: (table score_formula, extends BaseModel) |
| 3 | ST-DLR01-007-BE-10 | supporting unit test | WeightsInvalidException: toBody |
| 4 | ST-DLR01-007-BE-07 | supporting unit test | ScoreFormulaPolicy: assertValid |
| 5 | ST-DLR01-007-BE-09 | supporting unit test | ScoreFormulaRepository: latest, insertVersion |
| 6 | ST-DLR01-007-BE-06 | TC-DLR01-007-J01, TC-DLR01-007-J02 | ScoreFormulaSetting: read, save, scoresOfMonth |
| 7 | ST-DLR01-007-BE-03 | supporting unit test | SaveScoreFormulaDto: rules |
| 8 | ST-DLR01-007-BE-04 | supporting unit test | ScoresQueryDto: rules |
| 9 | ST-DLR01-007-BE-05 | supporting unit test | ScoreFormulaTransformer: toBody |
| 10 | ST-DLR01-007-BE-01 | TC-DLR01-007-P01, TC-DLR01-007-P02, TC-DLR01-007-S01, TC-DLR01-007-S02, TC-DLR01-007-C10, TC-DLR01-007-C11, TC-DLR01-007-C12 | ScoreFormulaController: get, save |
| 11 | ST-DLR01-007-BE-02 | supporting unit test | DealerScoresController: list |
| 12 | ST-DLR01-007-BE-12 | supporting unit test | ScoreFormulaSpec: assertWeightsMustAddTo100, assertDealerRolesRefused, assertNewVersionUsedNextRun |

## 5. The sub-tasks

### ST-DLR01-007-BE-01 ScoreFormulaController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/controllers/dealer-console/score-formula.controller.ts` (new). Test file: `apps/admin-api/src/controllers/dealer-console/score-formula.controller.spec.ts`. |
| Classes and methods | ScoreFormulaController: get, save |
| What to do | `get`:<br>1. Route needs dealer.console.formula (RequirePermission); only the Tenant Administrator passes.<br>2. Call ScoreFormulaSetting.read; return the latest version, or 'not set', through ScoreFormulaTransformer.<br>`save`:<br>1. Same permission; validate the body with SaveScoreFormulaDto; take the Idempotency-Key.<br>2. Call ScoreFormulaSetting.save; answer with the new version through the transformer.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); ScoreFormulaSetting.read (ST-DLR01-007-BE-06); ScoreFormulaTransformer (ST-DLR01-007-BE-05); SaveScoreFormulaDto (ST-DLR01-007-BE-03); ScoresQueryDto (ST-DLR01-007-BE-04) |
| Test first | Cases TC-DLR01-007-C10, TC-DLR01-007-C11, TC-DLR01-007-C12, TC-DLR01-007-P01, TC-DLR01-007-P02, TC-DLR01-007-S01, TC-DLR01-007-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/controllers/dealer-console/score-formula.controller.ts` |
| OWASP | A01 · AC-SEC-DLR01-X-01; AC-SEC-DLR01-X-04 · It is refused and a security-log entry is written; Dealer Staff cannot read the coupon list, score or formula; They are refused unless the contract names that role for the route; tenant-wide reports stay on the tenant report routes |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-007-C10, TC-DLR01-007-C11, TC-DLR01-007-C12, TC-DLR01-007-P01, TC-DLR01-007-P02, TC-DLR01-007-S01, TC-DLR01-007-S02). The security test TC-DLR01-007-S01 of AC-SEC-DLR01-X-01 passes, and `@owasp A01 AC-SEC-DLR01-X-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-DLR01-007-S02 of AC-SEC-DLR01-X-04 passes, and `@owasp A01 AC-SEC-DLR01-X-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-007-BE-02 DealerScoresController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/controllers/dealer-console/dealer-scores.controller.ts` (new). Test file: `apps/admin-api/src/controllers/dealer-console/dealer-scores.controller.spec.ts`. |
| Classes and methods | DealerScoresController: list |
| What to do | `list`:<br>1. Route needs dealer.console.scores.all (RequirePermission); only the Tenant Administrator passes; a Dealer Administrator, Dealer Staff or Content Owner is refused and logged.<br>2. Validate the query with ScoresQueryDto; call ScoreFormulaSetting.scoresOfMonth; return the scores and the tenant average. |
| Depends on | RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); ScoresQueryDto (ST-DLR01-007-BE-04); ScoreFormulaSetting.scoresOfMonth (ST-DLR01-007-BE-06); SaveScoreFormulaDto (ST-DLR01-007-BE-03); ScoreFormulaTransformer (ST-DLR01-007-BE-05) |
| Test first | API test (P cases): the route answers as the contract says for a good call and for each refusal it names. No case id of its own: it carries US-DLR01-007. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/controllers/dealer-console/dealer-scores.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-007-BE-03 SaveScoreFormulaDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/dtos/dealer-console/save-score-formula.dto.ts` (new). Test file: `apps/admin-api/src/dtos/dealer-console/save-score-formula.dto.spec.ts`. |
| Classes and methods | SaveScoreFormulaDto: rules |
| What to do | `rules`:<br>1. measures: a list of keys from the allowed three: used, finished, assessed; each at most once.<br>2. weights: one whole number from 0 to 100 for each measure; the sum is checked by ScoreFormulaPolicy.<br>3. Unknown fields are refused. |
| Depends on | ScoreFormulaPolicy (ST-DLR01-007-BE-07) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-DLR01-007. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/dtos/dealer-console/save-score-formula.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-007-BE-04 ScoresQueryDto

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/dtos/dealer-console/scores-query.dto.ts` (new). Test file: `apps/admin-api/src/dtos/dealer-console/scores-query.dto.spec.ts`. |
| Classes and methods | ScoresQueryDto: rules |
| What to do | `rules`:<br>1. month: YYYY-MM, not in the future; default is the last closed month.<br>2. page and pageSize: whole numbers within the limit. |
| Depends on | none (can start at once) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-DLR01-007. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/dtos/dealer-console/scores-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-007-BE-05 ScoreFormulaTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/transformer/score-formula.transformer.ts` (new). Test file: `apps/admin-api/src/transformer/score-formula.transformer.spec.ts`. |
| Classes and methods | ScoreFormulaTransformer: toBody |
| What to do | `toBody`:<br>1. Return version, measures with weights, createdBy (name) and createdAt; when no formula exists return status not set.<br>2. No internal ids other than the version. |
| Depends on | none (can start at once) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-DLR01-007. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/transformer/score-formula.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-007-BE-06 ScoreFormulaSetting

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/reports/src/services/score-formula-setting.service.ts` (new). Test file: `libs/reports/src/services/score-formula-setting.service.spec.ts`. |
| Classes and methods | ScoreFormulaSetting: read, save, scoresOfMonth |
| What to do | `read`:<br>1. Read the latest formula of the tenant from ScoreFormulaRepository.latest.<br>2. Return it with its version, or the status not set when there is none; the platform never supplies a formula.<br>`save`:<br>1. Permission dealer.console.formula only for the Tenant Administrator; a Dealer Administrator or Staff member is refused (RouteGuard) and the refusal is written.<br>2. ScoreFormulaPolicy.assertValid: only the three measures of the FRD (used, finished, assessed), weights that add up to 100, else WeightsInvalidException (422 with the field).<br>3. ScoreFormulaRepository.insertVersion (a new version; the platform provider sets no formula).<br>4. Audit 'formula saved'. The next job run uses it.<br>`scoresOfMonth`: Read the stored scores of every dealer for the month and the tenant average (DealerScoreRepository.listForMonth, averageForMonth); no recognition is built (Q-017, P-4). Tenant-wide reports stay on the tenant report routes. |
| Depends on | ScoreFormulaPolicy.assertValid (ST-DLR01-007-BE-07); ScoreFormulaRepository.insertVersion (ST-DLR01-007-BE-09); DealerConsoleAudit.record (ST-DLR01-010-BE-01); DealerScoreRepository.listForMonth (ST-DLR01-006-BE-09); RouteGuard (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); WeightsInvalidException (ST-DLR01-007-BE-10) |
| Test first | Cases TC-DLR01-007-J01, TC-DLR01-007-J02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/services/score-formula-setting.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-007-J01, TC-DLR01-007-J02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-007-BE-07 ScoreFormulaPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/policies/score-formula.policy.ts` (new). Test file: `libs/reports/src/policies/score-formula.policy.spec.ts`. |
| Classes and methods | ScoreFormulaPolicy: assertValid |
| What to do | `assertValid`:<br>1. Check that every measure key is one of used, finished, assessed and appears once.<br>2. Check that the weights are whole numbers from 0 to 100 and add up to exactly 100.<br>3. Otherwise throw WeightsInvalidException naming the field (422). |
| Depends on | WeightsInvalidException (ST-DLR01-007-BE-10) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-DLR01-007. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/policies/score-formula.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-007-BE-08 ScoreFormulaModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/models/score-formula.model.ts` (new). Test file: `libs/reports/src/models/score-formula.model.spec.ts`. |
| Classes and methods | ScoreFormulaModel: (table score_formula, extends BaseModel) |
| What to do | 1. Table score_formula: id, tenant_id, version, measures, weights, created_by, created_at<br>2. Rule: A new row per change; the latest is used |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-DLR01-007. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/models/score-formula.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-007-BE-09 ScoreFormulaRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/repositories/score-formula/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/reports/src/repositories/score-formula/contract.spec.ts`. |
| Classes and methods | ScoreFormulaRepository: latest, insertVersion |
| What to do | `latest`:<br>1. Read table score_formula by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, version, measures, weights, created_by, created_at<br>`insertVersion`:<br>1. Insert the row of table score_formula in one statement; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, version, measures, weights, created_by, created_at |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-DLR01-007. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/repositories/score-formula/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-007-BE-10 WeightsInvalidException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/errors/weights-invalid.exception.ts` (new). Test file: `libs/reports/src/errors/weights-invalid.exception.spec.ts`. |
| Classes and methods | WeightsInvalidException: toBody |
| What to do | `toBody`:<br>1. Raised when: Weights do not add up to 100 or a key is unknown. What the caller gets: 422 with the field named.<br>2. Carry a stable error code and a safe message; no name, number or code value in the message (the platform error filter builds the body). |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-DLR01-007. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/errors/weights-invalid.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-007-BE-11 CreateScoreFormulaMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `migrations/20261231_create_score_formula.ts` (new). |
| Classes and methods | CreateScoreFormulaMigration: up, down |
| What to do | `up`: Create table score_formula_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop score_formula_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-DLR01-007. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/migrations/20261231_create_score_formula.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-007-BE-12 ScoreFormulaSpec

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `tests/api/score-formula.spec.ts` (new). Test file: `tests/api/score-formula.spec.spec.ts`. |
| Classes and methods | ScoreFormulaSpec: assertWeightsMustAddTo100, assertDealerRolesRefused, assertNewVersionUsedNextRun |
| What to do | `assertWeightsMustAddTo100`:<br>1. Save weights 50, 30, 30 and 50, 30, 10.<br>2. Expect 422 for both with the field named and no new version stored.<br>`assertDealerRolesRefused`:<br>1. Call get, save and the scores route as Dealer Administrator, Dealer Staff and Content Owner.<br>2. Expect a refusal each time and a security-log entry.<br>`assertNewVersionUsedNextRun`:<br>1. Save a new formula; run the score job for the month.<br>2. Expect the scores to carry the new formula_version. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-DLR01-007. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/tests/api/score-formula.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-DLR01-007-BE-01 | {blue}AC-US-DLR01-007-01, AC-US-DLR01-007-02, AC-US-DLR01-007-03, AC-US-DLR01-007-04 | TC-DLR01-007-P01, TC-DLR01-007-P02, TC-DLR01-007-S01, TC-DLR01-007-S02, TC-DLR01-007-C10, TC-DLR01-007-C11, TC-DLR01-007-C12 | `apps/admin-api/src/controllers/dealer-console/score-formula.controller.ts` | section 6, slice 7 |
| ST-DLR01-007-BE-02 | - | - | `apps/admin-api/src/controllers/dealer-console/dealer-scores.controller.ts` | section 6, slice 7 |
| ST-DLR01-007-BE-03 | - | - | `apps/admin-api/src/dtos/dealer-console/save-score-formula.dto.ts` | section 6, slice 7 |
| ST-DLR01-007-BE-04 | - | - | `apps/admin-api/src/dtos/dealer-console/scores-query.dto.ts` | section 6, slice 7 |
| ST-DLR01-007-BE-05 | - | - | `apps/admin-api/src/transformer/score-formula.transformer.ts` | section 6, slice 7 |
| ST-DLR01-007-BE-06 | {blue}AC-US-DLR01-007-01, AC-US-DLR01-007-02 | TC-DLR01-007-J01, TC-DLR01-007-J02 | `libs/reports/src/services/score-formula-setting.service.ts` | section 6, slice 7 |
| ST-DLR01-007-BE-07 | - | - | `libs/reports/src/policies/score-formula.policy.ts` | section 6, slice 7 |
| ST-DLR01-007-BE-08 | - | - | `libs/reports/src/models/score-formula.model.ts` | section 6, slice 7 |
| ST-DLR01-007-BE-09 | - | - | `libs/reports/src/repositories/score-formula/contract.ts` | section 6, slice 7 |
| ST-DLR01-007-BE-10 | - | - | `libs/reports/src/errors/weights-invalid.exception.ts` | section 6, slice 7 |
| ST-DLR01-007-BE-11 | - | - | `migrations/20261231_create_score_formula.ts` | section 6, slice 7 |
| ST-DLR01-007-BE-12 | - | - | `tests/api/score-formula.spec.ts` | section 6, slice 7 |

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
| TBD-DLR01-11 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, the story and the pseudo-code. |
