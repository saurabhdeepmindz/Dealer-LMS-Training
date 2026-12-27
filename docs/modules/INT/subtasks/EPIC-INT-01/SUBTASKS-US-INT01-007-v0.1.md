# Sub-tasks · US-INT01-007 Keys and webhook secrets are random, stored as hash or in the secrets store, and shown once (Later phase)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT01-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT01-007 Keys and webhook secrets are random, stored as hash or in the secrets store, and shown once (Later phase) |
| Epic | EPIC-INT-01 (Public API, API keys and webhooks) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 6 (4 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT01-C01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT01-007-01 | AC-INT01-X-25 | Given the stored data of a key, when it is read directly, then only a one-way hash is found and the key cannot be read back from it; a lost key cannot be shown again and a new key must be made. | TC-INT01-007-J01 | TC-INT01-007-P01 | ST-INT01-007-BE-01 |
| AC-US-INT01-007-02 | AC-INT01-X-26 | Given a key is created, when it is shown, then the answer is not stored in logs, audit entries or browser history, and tells the browser and proxies not to keep it. | TC-INT01-007-J02 | TC-INT01-007-P02 | ST-INT01-007-BE-01 |
| AC-US-INT01-007-03 | AC-SEC-INT01-X-05 | Given a key or a webhook secret, when it is created, then it comes from the platform's secure random source, is long enough not to be guessed, and is not written to logs, responses after creation or test data. | TC-INT01-007-S01 (security) | - | ST-INT01-007-BE-01 |
| AC-US-INT01-007-04 | AC-SEC-INT01-X-06 | Given the stored form of a key, when it is read, then it is a one-way hash; the signing secret of a webhook is held in the secrets store and shown once only. | TC-INT01-007-S02 (security) | - | ST-INT01-007-BE-02 |
| AC-US-INT01-007-05 | AC-SEC-INT01-X-07 | Given a response that carries a new key or secret, when it is returned, then it tells browsers and proxies not to store it. | TC-INT01-007-S03 (security) | - | ST-INT01-007-BE-03 |
| AC-US-INT01-007-06 | AC-SEC-INT01-X-22 | Given the logs and the event log, when they are scanned, then no key, secret or personal value is present. | TC-INT01-007-S04 (security) | - | ST-INT01-007-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| LogMasker | ST-PLT01-011-BE-02 | ST-INT01-007-BE-04 |
| NoStoreInterceptor | ST-PLT01-011-BE-05 | ST-INT01-007-BE-03 |
| PipelineGates | ST-PLT01-015-IN-01 | ST-INT01-007-BE-04 |
| SecureRandom | ST-PLT01-008-BE-01 | ST-INT01-007-BE-01 |
| TokenFactory | ST-PLT01-008-BE-03 | ST-INT01-007-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| WebhookSigner | ST-INT01-011-BE-05 | ST-INT01-007-BE-02 |

## 4. Work order (test first)

Start with card ST-INT01-007-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT01-007-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT01-007-BE-01 | TC-INT01-007-J01, TC-INT01-007-P01, TC-INT01-007-J02, TC-INT01-007-P02, TC-INT01-007-S01, TC-INT01-007-S04 | KeySecretMaker: makeKey, hashKey, endPart, makeSigningSecret |
| 2 | ST-INT01-007-BE-02 | TC-INT01-007-S02 | WebhookSecretService: create, read, remove |
| 3 | ST-INT01-007-BE-03 | TC-INT01-007-S03 | ShownOnceSpec: assertNoStoreHeader, assertNeverReturnedAgain |
| 4 | ST-INT01-007-BE-04 | supporting unit test | SecretLogScan: run |

## 5. The sub-tasks

### ST-INT01-007-BE-01 KeySecretMaker

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/services/key-secret-maker.service.ts` (SecureRandom, TokenFactory). Test file: `libs/integrations/src/services/key-secret-maker.service.spec.ts`. |
| Classes and methods | KeySecretMaker: makeKey, hashKey, endPart, makeSigningSecret |
| What to do | **Call TokenFactory.create** (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03) for control A02; do not rebuild it.<br>`makeKey`:<br>1. Draw the value from the platform's secure random source (TokenFactory.create over SecureRandom.token); long enough not to be guessed.<br>2. hashKey keeps the one-way hash (TokenFactory.hashForStore) and endPart the last characters.<br>3. Never write the value to a log, a response after creation or test data.<br>`hashKey`:<br>1. Hash the presented or new key one way with TokenFactory.hashForStore (a keyed hash with the server pepper); return the hex text.<br>2. The same input always gives the same hash, so that the lookup by hash works.<br>`endPart`: Return the last 4 characters of the key (suggested length) for the list, so that the Tenant Administrator can tell keys apart; never more.<br>`makeSigningSecret`:<br>1. Draw 32 random bytes (suggested length) from the secure source (SecureRandom.token) and return them as text; this is the secret of one web address.<br>2. The caller writes it to the secrets store and shows it once; this method never logs it.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TokenFactory.create (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); SecureRandom.token (LLD-EPIC-PLT-01, ST-PLT01-008-BE-01) |
| Test first | Cases TC-INT01-007-J01, TC-INT01-007-J02, TC-INT01-007-P01, TC-INT01-007-P02, TC-INT01-007-S01, TC-INT01-007-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/key-secret-maker.service.ts` |
| OWASP | A02, A09 · AC-SEC-INT01-X-05; AC-SEC-INT01-X-22 · Key and secret come from the secure random source and are long enough; No key, secret or personal value in the logs or the event log |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-007-J01, TC-INT01-007-J02, TC-INT01-007-P01, TC-INT01-007-P02, TC-INT01-007-S01, TC-INT01-007-S04). The security test TC-INT01-007-S01 of AC-SEC-INT01-X-05 passes, and `@owasp A02 AC-SEC-INT01-X-05` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT01-007-S04 of AC-SEC-INT01-X-22 passes, and `@owasp A09 AC-SEC-INT01-X-22` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-007-BE-02 WebhookSecretService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/services/webhook-secret.service.ts` (TenantContext, KeyServicePort). Test file: `libs/integrations/src/services/webhook-secret.service.spec.ts`. |
| Classes and methods | WebhookSecretService: create, read, remove |
| What to do | **Call SecretsStorePort.put (LLD-EPIC-TNT-02); key hash by TokenFactory.hashForStore** (LLD-EPIC-PLT-01) for control A02; do not rebuild it.<br>`create`:<br>1. makeSigningSecret draws the signing secret from the same source.<br>2. SecretsStorePort.put writes it under the tenant path /webhooks/ (port and stand-in cited from LLD-EPIC-TNT-02); the database keeps only the path.<br>3. Return the value once, marked not cacheable.<br>`read`:<br>1. Read the signing secret of the subscription from the secrets store with SecretsStorePort.get(<tenant>/webhooks/<id>).<br>2. Return it only to WebhookSigner at sending time; no controller and no log gets it.<br>`remove`:<br>1. Delete the secret under the tenant path with SecretsStorePort.remove when the web address is removed.<br>2. A secret that is already gone is not an error. |
| Depends on | KeySecretMaker.makeSigningSecret (ST-INT01-007-BE-01); SecretsStorePort.put (LLD-EPIC-TNT-02) (owner epic or framework; use the stand-in port until it exists); WebhookSigner (ST-INT01-011-BE-05) |
| Test first | Cases TC-INT01-007-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/webhook-secret.service.ts` |
| OWASP | A02 · AC-SEC-INT01-X-06 · Key stored as a one-way hash; webhook signing secret in the secrets store, shown once |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-007-S02). The security test TC-INT01-007-S02 of AC-SEC-INT01-X-06 passes, and `@owasp A02 AC-SEC-INT01-X-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-007-BE-03 ShownOnceSpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `tests/api/shown-once.spec.ts` (NoStoreInterceptor, ResponseMapper). Test file: `tests/api/shown-once.spec.spec.ts`. |
| Classes and methods | ShownOnceSpec: assertNoStoreHeader, assertNeverReturnedAgain |
| What to do | **Call NoStoreInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05) for control A02; do not rebuild it.<br>`assertNoStoreHeader`:<br>1. Create a key and a webhook.<br>2. Assert the creation answer carries the no-store headers and that a later read or list never returns the value (only the end part).<br>`assertNeverReturnedAgain`:<br>1. Create a key and a web address; read the list, the single key, the usage and the log answers.<br>2. Expect the key and the secret in none of them; only the creation answer carries it. |
| Depends on | NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05) |
| Test first | Cases TC-INT01-007-S03. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/tests/api/shown-once.spec.ts` |
| OWASP | A02 · AC-SEC-INT01-X-07 · Answer that carries a new key or secret tells browsers and proxies not to store it |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-007-S03). The security test TC-INT01-007-S03 of AC-SEC-INT01-X-07 passes, and `@owasp A02 AC-SEC-INT01-X-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-007-BE-04 SecretLogScan

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `tests/api/secret-log-scan.spec.ts` (LogMasker, PipelineGates, MaskedLogger). Test file: `tests/api/secret-log-scan.spec.spec.ts`. |
| Classes and methods | SecretLogScan: run |
| What to do | `run`:<br>1. Create keys and webhooks in a test run.<br>2. Scan the logs, the event log and the test data: no key, secret or personal value is present. |
| Depends on | LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); PipelineGates.secretScan (LLD-EPIC-PLT-01, ST-PLT01-015-IN-01) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-INT01-007. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/tests/api/secret-log-scan.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT01-007-BE-01 | AC-US-INT01-007-01, AC-US-INT01-007-02, AC-US-INT01-007-03, AC-US-INT01-007-06 | TC-INT01-007-J01, TC-INT01-007-P01, TC-INT01-007-J02, TC-INT01-007-P02, TC-INT01-007-S01, TC-INT01-007-S04 | `libs/integrations/src/services/key-secret-maker.service.ts` | section 6, slice 7 |
| ST-INT01-007-BE-02 | AC-US-INT01-007-04 | TC-INT01-007-S02 | `libs/integrations/src/services/webhook-secret.service.ts` | section 6, slice 7 |
| ST-INT01-007-BE-03 | AC-US-INT01-007-05 | TC-INT01-007-S03 | `tests/api/shown-once.spec.ts` | section 6, slice 7 |
| ST-INT01-007-BE-04 | - | - | `tests/api/secret-log-scan.spec.ts` | section 6, slice 7 |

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
| TBD-INT01-C01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, the story and the pseudo-code. |
