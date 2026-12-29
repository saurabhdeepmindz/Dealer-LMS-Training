# PRD · Sprint S20.2 · Release R10.5 · The back end starts

29 Dec 2026. A defect sprint (`/prd DEFECTS`, skill `prd-from-lld` v1.15). **Task list approved by the owner on 29 Dec 2026, with the changes below. Tasks 0 to 7 first; building stops at task 7.**

[TOC]

## 1. Overview

The database works, but no back-end app starts. This sprint makes every app start, wires the real repositories into the apps and sets the tenant for each request. The back-end libraries of the HLD moved to sprint S20.6.

## 2. Goals

- Each of the 7 apps starts and answers its health check (`/health/live`, `/health/ready`, already in the public contract).
- Register and sign in work through the customer API against PostgreSQL.
- Every request that reads data has a tenant; public sign-in routes work.
- The pipeline secret scan names a rules file that exists (DEF-PLT-007).
- The outbox repository writes through ObjectionJS and Knex (DEF-PLT-009).
- Jobs run one tenant at a time, and the audit chain check includes the platform chain.

## 3. Defects

| Defect | Severity | In this sprint |
|---|---|---|
| DEF-PLT-001 No back-end app can start | S1 | fixed and retested |
| DEF-PLT-005 Tenant interceptor not registered; public sign-in routes | S1 | fixed and retested |
| DEF-PLT-007 The pipeline secret scan names a missing rules file | S2 | fixed; the security test change is shown at the gate first |
| DEF-PLT-009 Outbox repository takes the `SqlRunner` handle | S3 | fixed; the contract change is shown at the gate first |
| DEF-PLT-010 The sign-in cookies do not work | S1 | added at the task 7 gate; fixed and retested |

DEF-PLT-003 (libraries) is planned in sprint S20.6 and is retested there.

## 4. What is there today

| Area | State |
|---|---|
| `main.ts` of the 7 apps | empty |
| Module files | `customer-api` imports some libraries; most app and library modules are empty |
| Outside dependencies | many ports have only test stand-ins, among them the tenant resolver, dealer token, tenant settings, text message and file storage |
| Key service, cache | real adapters for AWS KMS and Redis; neither runs locally today |
| Tenant data | there is no tenant table |

**This sprint is larger than the release plan suggests.** See question 7.

## 5. Out of scope

The libraries of DEF-PLT-003 (S20.6), the front end (S20.3 to S20.5; the one exception is in section 8), any new feature, AWS, the real text message, speech and chat providers, the tenant registry of EPIC-TEN.

## 6. Tests carried forward

| Set | Count that must stay green |
|---|---|
| Back-end unit | 3,725 |
| Integration on PostgreSQL | 230 |
| Back-end end-to-end | 1 |
| Front-end unit, browser checks | 1,329, 55 |

## 7. Owner's decisions (29 Dec 2026)

| # | Decision |
|---|---|
| 1 | DEF-PLT-005 agreed |
| 2 | Tenant and dealer of a local run come from a stand-in read from settings, refused outside `local` |
| 3 | Any contract change for the consent notice and token refresh is brought in the tenant proposal |
| 4 | Redis in a container; a local key stand-in refused outside `local` |
| 5 | The starter app and its end-to-end test are removed only after the new start-up tests pass |
| 6 | DEF-PLT-007 and the outbox handle (DEF-PLT-009) are in this sprint; both changes are shown at the gate before they are built |
| 7 | The libraries move to S20.6, with their own review gate, before S20.3 |

Every stand-in is listed at the gate with the test that proves it is refused outside `local`.

## 8. Decisions at the task 7 gate (29 Dec 2026)

Proposals A, B, C and E accepted, with the security test change, the outbox contract change, the consent notice contract change, the refresh value change with its new public route, and DEF-PLT-010. Conditions:

| # | Condition |
|---|---|
| 1 | The tenant part of the refresh value is untrusted until a session row is found. Tested on PostgreSQL: changed, badly formed or reserved platform tenant id gets 401 and writes nothing; reuse still ends the session family |
| 2 | A state-changing request signed in by cookie is refused from an origin that is not allowed, another subdomain included. Tested on a started app. A contract or security test change is shown first |
| 3 | The front end change of `consent.service`, with its tests, is part of this sprint |
| 4 | Semgrep and the dependency audit before any merge; stop at the close |
