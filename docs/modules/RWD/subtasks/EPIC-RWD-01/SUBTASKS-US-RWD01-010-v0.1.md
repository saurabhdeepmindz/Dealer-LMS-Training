# Sub-tasks · US-RWD01-010 Loyalty connector port with a first adapter and a signed callback

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-RWD01-010** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-RWD01-010 Loyalty connector port with a first adapter and a signed callback |
| Epic | EPIC-RWD-01 (Rewards, coupons and points) |
| Layer | Integration (back-end classes) |
| Story size | High |
| Built from | LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, slice 10; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 12 |
| Acceptance criteria | 5 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-RWD01-16 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-RWD01-010-01 | AC-RWD01-X-44 | Given the connector port, when a second connector is added for another tenant, then the platform code that grants tiers and credits points does not change; the connector is chosen per tenant. | - | TC-RWD01-010-P01 | ST-RWD01-010-BE-07, ST-RWD01-010-BE-09 |
| AC-US-RWD01-010-02 | AC-RWD01-X-45 | Given the tenant's loyalty connector, when a credit is sent, then the call carries the customer's loyalty identifier, the points and a unique credit key. | - | TC-RWD01-010-P02 | ST-RWD01-010-BE-07, ST-RWD01-010-BE-09 |
| AC-US-RWD01-010-03 | AC-RWD01-X-50 | Given the contract between the platform and the loyalty system is undecided (service or file), when the connector is built, then the platform side is the same port; only the adapter changes (Q-005, P-3). | - | TC-RWD01-010-P03 | ST-RWD01-010-BE-07, ST-RWD01-010-BE-09 |
| AC-US-RWD01-010-04 | AC-SEC-RWD01-X-15 | Given the loyalty connector address and keys, when the platform calls out, then only the address the Tenant Administrator or the platform provider configured is used and a user-typed address is never fetched; the keys are held outside the code and never appear in responses or logs. | TC-RWD01-010-S01 (security) | - | ST-RWD01-010-BE-04 |
| AC-US-RWD01-010-05 | AC-SEC-RWD01-X-16 | Given the loyalty system calls back to confirm a credit, when the call arrives without a valid signature or repeats an old one, then it is refused. | TC-RWD01-010-S02 (security) | - | ST-RWD01-010-BE-07 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-RWD01-16 | TC-RWD01-010-C16 | ST-RWD01-010-BE-07 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AddressAllowList | ST-PLT01-016-BE-02 | ST-RWD01-010-BE-02, ST-RWD01-010-BE-04, ST-RWD01-010-BE-11 |
| BadSignatureException | ST-PLT01-017-BE-04 | ST-RWD01-010-BE-07 |
| CircuitBreaker | ST-PLT01-016-BE-05 | ST-RWD01-010-BE-02 |
| HmacSigner | ST-PLT01-004-BE-06 | ST-RWD01-010-BE-02 |
| KeyServicePort | ST-PLT01-008-BE-04 | ST-RWD01-010-BE-02, ST-RWD01-010-BE-04 |
| MaskedLogger | ST-PLT01-011-BE-03 | ST-RWD01-010-BE-02 |
| OutsideCallClient | ST-PLT01-016-BE-01 | ST-RWD01-010-BE-02, ST-RWD01-010-BE-04 |
| ReplayGuard | ST-PLT01-017-BE-02 | ST-RWD01-010-BE-07, ST-RWD01-010-BE-09 |
| RouteInventory | ST-PLT01-001-BE-16 | ST-RWD01-010-BE-10 |
| SignatureGuard | ST-PLT01-017-BE-03 | ST-RWD01-010-BE-07, ST-RWD01-010-BE-08, ST-RWD01-010-BE-10 |
| SignatureVerifier | ST-PLT01-017-BE-01 | ST-RWD01-010-BE-07 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ConnectorSettingsReaderPort | ST-RWD01-008-BE-05 | ST-RWD01-010-BE-02, ST-RWD01-010-BE-03 |
| LoyaltySettings | ST-RWD01-009-BE-03 | ST-RWD01-010-BE-02 |

## 4. Work order (test first)

Start with card ST-RWD01-010-BE-07: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-RWD01-010-BE-07 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-RWD01-010-BE-10 | supporting unit test | PublicRoutes: (one line added: POST /api/public/v1/rewards/credits/callback, signed) |
| 2 | ST-RWD01-010-BE-11 | supporting unit test | OutsideAddresses: (loyalty target name per tenant, set by the Tenant Administrator or the platform provider only) |
| 3 | ST-RWD01-010-BE-06 | supporting unit test | ConnectorNotConfiguredException: toBody |
| 4 | ST-RWD01-010-BE-01 | supporting unit test | LoyaltyPort: credit, statusOf |
| 5 | ST-RWD01-010-BE-05 | supporting unit test | InMemoryLoyalty: credit, statusOf, failNext, answerLate |
| 6 | ST-RWD01-010-BE-02 | supporting unit test | HttpLoyaltyAdapter: credit, statusOf |
| 7 | ST-RWD01-010-BE-03 | supporting unit test | LoyaltyAdapterFactory: forTenant |
| 8 | ST-RWD01-010-BE-04 | TC-RWD01-010-S01 | LoyaltyTargetResolver: targetFor |
| 9 | ST-RWD01-010-BE-09 | supporting unit test | CreditCallbackService: accept |
| 10 | ST-RWD01-010-BE-08 | supporting unit test | CreditCallbackDto: rules |
| 11 | ST-RWD01-010-BE-07 | TC-RWD01-010-E01, TC-RWD01-010-P01, TC-RWD01-010-E02, TC-RWD01-010-P02, TC-RWD01-010-E03, TC-RWD01-010-P03, TC-RWD01-010-S02, TC-RWD01-010-C16 | CreditCallbackController: receive |
| 12 | ST-RWD01-010-BE-12 | supporting unit test | LoyaltyCallbackSpec: assertUnsignedRefused, assertOldRefused, assertReplayRefused, assertUserAddressNeverFetched |

## 5. The sub-tasks

### ST-RWD01-010-BE-01 LoyaltyPort

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/loyalty/src/ports/loyalty.port.ts` (new). Test file: `libs/loyalty/src/ports/loyalty.port.spec.ts`. |
| Classes and methods | LoyaltyPort: credit, statusOf |
| What to do | 1. Input: a request with loyalty identifier, points and credit key. Answer: applied, pending or failed, with a safe reason.<br>2. The same credit key sent again must have no second effect at the programme; a timeout is pending, never failed.<br>`credit`:<br>1. Input: a credit key. Answer: applied, pending or unknown.<br>2. Used by the retry when a callback was not received. |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-RWD01-010. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/loyalty/src/ports/loyalty.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-010-BE-02 HttpLoyaltyAdapter

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/loyalty/src/adapters/http-loyalty.adapter.ts` (new). Test file: `libs/loyalty/src/adapters/http-loyalty.adapter.spec.ts`. |
| Classes and methods | HttpLoyaltyAdapter: credit, statusOf |
| What to do | `credit`:<br>1. Read the address and key name of the tenant from ConnectorSettingsReaderPort.read; the address is only the saved one, never a request value (AddressAllowList.assertAllowed).<br>2. Read the key with KeyServicePort.getKey; build the body: loyalty identifier, points and credit key; sign it with HmacSigner.sign.<br>3. Call OutsideCallClient.call with CircuitBreaker and LoyaltySettings.callTimeout; map the answer to applied, pending or failed.<br>4. Never write the key, the identifier or the signature to a log (MaskedLogger).<br>`statusOf`:<br>1. Read the saved address and key as in credit; ask the programme for the state of the credit key through OutsideCallClient.call.<br>2. Map the answer to applied, pending or unknown; an error or a timeout is pending, never applied. |
| Depends on | ConnectorSettingsReaderPort.read (ST-RWD01-008-BE-05); AddressAllowList.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); CircuitBreaker (LLD-EPIC-PLT-01, ST-PLT01-016-BE-05); LoyaltySettings.callTimeout (ST-RWD01-009-BE-03); MaskedLogger (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-RWD01-010. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/loyalty/src/adapters/http-loyalty.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-010-BE-03 LoyaltyAdapterFactory

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/loyalty/src/services/loyalty-adapter-factory.service.ts` (new). Test file: `libs/loyalty/src/services/loyalty-adapter-factory.service.spec.ts`. |
| Classes and methods | LoyaltyAdapterFactory: forTenant |
| What to do | `forTenant`: Choose the adapter by the tenant's connector setting (rule T3); no connector: ConnectorNotConfiguredException, the credit stays pending. The adapter follows the connector framework of the integrations epic (FR-052) once it exists; until then this factory is the registry. |
| Depends on | ConnectorSettingsReaderPort.read (ST-RWD01-008-BE-05); ConnectorNotConfiguredException (ST-RWD01-010-BE-06) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-RWD01-010. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/loyalty/src/services/loyalty-adapter-factory.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-010-BE-04 LoyaltyTargetResolver

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/loyalty/src/services/loyalty-target-resolver.service.ts` (new). Test file: `libs/loyalty/src/services/loyalty-target-resolver.service.spec.ts`. |
| Classes and methods | LoyaltyTargetResolver: targetFor |
| What to do | **Call OutsideCallClient, AddressAllowList, KeyServicePort** (LLD-EPIC-PLT-01) for control A10; do not rebuild it.<br>`targetFor`: Return the target name for the tenant from the configured settings only; OutsideCallClient.call receives the target name, never an address typed by a user; AddressAllowList.assertAllowed checks the configured address; the key comes from KeyServicePort.getKey (per tenant, never in code, answers or logs). |
| Depends on | AddressAllowList.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01) |
| Test first | Cases TC-RWD01-010-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/loyalty/src/services/loyalty-target-resolver.service.ts` |
| OWASP | A10 · AC-SEC-RWD01-X-15 · Only the address the Tenant Administrator or the platform provider configured is used and a user-typed address is never fetched; the keys are held outside the code and never appear in responses or logs |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-010-S01). The security test TC-RWD01-010-S01 of AC-SEC-RWD01-X-15 passes, and `@owasp A10 AC-SEC-RWD01-X-15` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-010-BE-05 InMemoryLoyalty

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/loyalty/src/ports/loyalty.fakes.ts` (new). Test file: `libs/loyalty/src/ports/loyalty.fakes.spec.ts`. |
| Classes and methods | InMemoryLoyalty: credit, statusOf, failNext, answerLate |
| What to do | `credit`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once.<br>`statusOf`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once.<br>`failNext`: Make the next credit call fail once (an error, not a refusal) so that the retry and failed paths can run.<br>`answerLate`: Make the next call apply the credit but answer after the time limit, so that the lost-answer case can run: the retry with the same key must change nothing. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-RWD01-010. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/loyalty/src/ports/loyalty.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-010-BE-06 ConnectorNotConfiguredException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/loyalty/src/errors/connector-not-configured.exception.ts` (new). Test file: `libs/loyalty/src/errors/connector-not-configured.exception.spec.ts`. |
| Classes and methods | ConnectorNotConfiguredException: toBody |
| What to do | `toBody`:<br>1. Raised when: No connector for the tenant. What the caller gets: Credit stays pending, tell the Tenant Administrator.<br>2. Carry a stable error code and a safe message; no name, number or code value in the message (the platform error filter builds the body). |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-RWD01-010. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/loyalty/src/errors/connector-not-configured.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-010-BE-07 CreditCallbackController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/public-api/src/controllers/rewards/credit-callback.controller.ts` (new). Test file: `apps/public-api/src/controllers/rewards/credit-callback.controller.spec.ts`. |
| Classes and methods | CreditCallbackController: receive |
| What to do | **Call SignatureGuard, ReplayGuard, SignatureVerifier** (LLD-EPIC-PLT-01) for control A08; do not rebuild it.<br>`receive`:<br>1. Route is public but carries SignatureGuard: signature, timestamp and replay record are checked before the body is read (SignatureGuard, ReplayGuard.checkAndRemember); unsigned, old or repeated calls are refused (BadSignatureException, 401, nothing changes).<br>2. The tenant comes from the key id of the signature (TenantResolverPort.resolveFromKeyId), not from the body.<br>3. CreditCallbackService.accept finds the credit by key and marks it done or failed.<br>4. Never log the key, the identifier or the signature.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | SignatureGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-017-BE-03); ReplayGuard.checkAndRemember (LLD-EPIC-PLT-01, ST-PLT01-017-BE-02); SignatureVerifier.verify (LLD-EPIC-PLT-01, ST-PLT01-017-BE-01); TenantResolverPort.resolveFromKeyId (LLD-EPIC-PLT-02) (owner epic or framework; use the stand-in port until it exists); CreditCallbackService.accept (ST-RWD01-010-BE-09); BadSignatureException (LLD-EPIC-PLT-01, ST-PLT01-017-BE-04); CreditCallbackDto (ST-RWD01-010-BE-08) |
| Test first | Cases TC-RWD01-010-C16, TC-RWD01-010-E01, TC-RWD01-010-E02, TC-RWD01-010-E03, TC-RWD01-010-P01, TC-RWD01-010-P02, TC-RWD01-010-P03, TC-RWD01-010-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/public-api/src/controllers/rewards/credit-callback.controller.ts` |
| OWASP | A08 · AC-SEC-RWD01-X-16 · It is refused |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-010-C16, TC-RWD01-010-E01, TC-RWD01-010-E02, TC-RWD01-010-E03, TC-RWD01-010-P01, TC-RWD01-010-P02, TC-RWD01-010-P03, TC-RWD01-010-S02). The security test TC-RWD01-010-S02 of AC-SEC-RWD01-X-16 passes, and `@owasp A08 AC-SEC-RWD01-X-16` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-010-BE-08 CreditCallbackDto

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/public-api/src/dtos/rewards/credit-callback.dto.ts` (new). Test file: `apps/public-api/src/dtos/rewards/credit-callback.dto.spec.ts`. |
| Classes and methods | CreditCallbackDto: rules |
| What to do | `rules`:<br>1. key: the credit key (text, fixed length); status: applied or failed; timestamp: a time not older than 5 minutes (suggested window).<br>2. The signature is read from the header by SignatureGuard, not from the body; unknown fields are refused. |
| Depends on | SignatureGuard (LLD-EPIC-PLT-01, ST-PLT01-017-BE-03) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-RWD01-010. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/public-api/src/dtos/rewards/credit-callback.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-010-BE-09 CreditCallbackService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/services/credit-callback.service.ts` (new). Test file: `libs/rewards/src/services/credit-callback.service.spec.ts`. |
| Classes and methods | CreditCallbackService: accept |
| What to do | `accept`:<br>1. Find the credit by key for the tenant resolved from the key id (TenantResolverPort.resolveFromKeyId); not found: stop with no change.<br>2. ReplayGuard.checkAndRemember(key, timestamp): a repeat is refused with no change.<br>3. Status applied: markDone (conditional update, state still pending); failed: record the try and leave the retry job to decide.<br>4. Write the audit entry; the answer carries no personal data. |
| Depends on | ReplayGuard.checkAndRemember (LLD-EPIC-PLT-01, ST-PLT01-017-BE-02) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-RWD01-010. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/services/credit-callback.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-010-BE-10 PublicRoutes

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `config/public-routes.ts` (extend). Test file: `config/public-routes.spec.ts`. |
| Classes and methods | PublicRoutes: (one line added: POST /api/public/v1/rewards/credits/callback, signed) |
| What to do | 1. Named in the LLD: one line added: POST /api/public/v1/rewards/credits/callback, signed<br>2. Add POST /api/public/v1/rewards/credits/callback to the public route manifest with the note 'signed, no session'.<br>3. RouteInventory.assertGuardedOrPublic then accepts the route only because SignatureGuard is on it. |
| Depends on | RouteInventory.assertGuardedOrPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-16); SignatureGuard (LLD-EPIC-PLT-01, ST-PLT01-017-BE-03) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-RWD01-010. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/config/public-routes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-010-BE-11 OutsideAddresses

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `config/outside-addresses.ts` (extend). Test file: `config/outside-addresses.spec.ts`. |
| Classes and methods | OutsideAddresses: (loyalty target name per tenant, set by the Tenant Administrator or the platform provider only) |
| What to do | 1. Named in the LLD: loyalty target name per tenant, set by the Tenant Administrator or the platform provider only<br>2. Add the name 'loyalty' to the outside address names; the address itself is the tenant's connector setting, written only by the Tenant Administrator or the platform provider.<br>3. A value typed in a request is never an address (AddressAllowList). |
| Depends on | AddressAllowList (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-RWD01-010. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/config/outside-addresses.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-010-BE-12 LoyaltyCallbackSpec

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `tests/api/loyalty-callback.spec.ts` (new). Test file: `tests/api/loyalty-callback.spec.spec.ts`. |
| Classes and methods | LoyaltyCallbackSpec: assertUnsignedRefused, assertOldRefused, assertReplayRefused, assertUserAddressNeverFetched |
| What to do | `assertUnsignedRefused`:<br>1. Send the callback with no signature and with a wrong one.<br>2. Expect 401 and no change to the credit.<br>`assertOldRefused`:<br>1. Send a validly signed callback with a timestamp 10 minutes old.<br>2. Expect 401 and no change.<br>`assertReplayRefused`:<br>1. Send the same signed callback twice.<br>2. Expect the first accepted and the second refused, the credit marked once.<br>`assertUserAddressNeverFetched`:<br>1. Put an address into the callback body and the query.<br>2. Expect the outside-call stand-in to record no call to it. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-RWD01-010. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/api/loyalty-callback.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-RWD01-010-BE-01 | - | - | `libs/loyalty/src/ports/loyalty.port.ts` | section 6, slice 10 |
| ST-RWD01-010-BE-02 | - | - | `libs/loyalty/src/adapters/http-loyalty.adapter.ts` | section 6, slice 10 |
| ST-RWD01-010-BE-03 | - | - | `libs/loyalty/src/services/loyalty-adapter-factory.service.ts` | section 6, slice 10 |
| ST-RWD01-010-BE-04 | AC-US-RWD01-010-04 | TC-RWD01-010-S01 | `libs/loyalty/src/services/loyalty-target-resolver.service.ts` | section 6, slice 10 |
| ST-RWD01-010-BE-05 | - | - | `libs/loyalty/src/ports/loyalty.fakes.ts` | section 6, slice 10 |
| ST-RWD01-010-BE-06 | - | - | `libs/loyalty/src/errors/connector-not-configured.exception.ts` | section 6, slice 10 |
| ST-RWD01-010-BE-07 | AC-US-RWD01-010-01, AC-US-RWD01-010-02, AC-US-RWD01-010-03, AC-US-RWD01-010-05 | TC-RWD01-010-E01, TC-RWD01-010-P01, TC-RWD01-010-E02, TC-RWD01-010-P02, TC-RWD01-010-E03, TC-RWD01-010-P03, TC-RWD01-010-S02, TC-RWD01-010-C16 | `apps/public-api/src/controllers/rewards/credit-callback.controller.ts` | section 6, slice 10 |
| ST-RWD01-010-BE-08 | - | - | `apps/public-api/src/dtos/rewards/credit-callback.dto.ts` | section 6, slice 10 |
| ST-RWD01-010-BE-09 | AC-US-RWD01-010-01, AC-US-RWD01-010-02, AC-US-RWD01-010-03 | - | `libs/rewards/src/services/credit-callback.service.ts` | section 6, slice 10 |
| ST-RWD01-010-BE-10 | - | - | `config/public-routes.ts` | section 6, slice 10 |
| ST-RWD01-010-BE-11 | - | - | `config/outside-addresses.ts` | section 6, slice 10 |
| ST-RWD01-010-BE-12 | - | - | `tests/api/loyalty-callback.spec.ts` | section 6, slice 10 |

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
| TBD-RWD01-16 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, the story and the pseudo-code. |
