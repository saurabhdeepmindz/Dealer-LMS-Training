# PRD · Sprint S20.2 · Release R10.5 · The back end starts

29 Dec 2026. A defect sprint (`/prd DEFECTS`, skill `prd-from-lld` v1.15). **Not started: the task list waits for the owner.**

[TOC]

## 1. Overview

The database works, but no back-end app starts. This sprint makes every app start, wires the real repositories into the apps, sets the tenant for each request and brings in the back-end libraries of the HLD.

## 2. Goals

- Each of the 7 apps starts and answers its health check (`/health/live`, `/health/ready`, already in the public contract).
- Register and sign in work through the customer API against PostgreSQL.
- Every request that reads data has a tenant; public sign-in routes work.
- The libraries of the HLD are used for validation, password hashing, tokens, logging and API documentation.
- Jobs run one tenant at a time, and the audit chain check includes the platform chain.

## 3. Defects

| Defect | Severity | Register status | In this sprint |
|---|---|---|---|
| DEF-PLT-001 No back-end app can start | S1 | Agreed | fixed and retested |
| DEF-PLT-003 HLD back-end libraries not used | S2 | Agreed | fixed and retested |
| DEF-PLT-005 Tenant interceptor not registered; public sign-in routes | S1 | **Open: needs your agreement before it is planned** | fixed and retested |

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

The front end (S20.3 to S20.5), any new feature, AWS, the real text message, speech and chat providers, the tenant registry of EPIC-TEN.

## 6. Tests carried forward

| Set | Count that must stay green |
|---|---|
| Back-end unit | 3,725 |
| Integration on PostgreSQL | 230 |
| Back-end end-to-end | 1 |
| Front-end unit, browser checks | 1,329, 55 |

## 7. Questions for the owner

| # | Question | Suggested answer |
|---|---|---|
| 1 | Do you agree DEF-PLT-005, so that it can be planned? | Yes |
| 2 | There is no tenant table. Where do the tenant and dealer come from in a local run? | A stand-in read from settings, refused outside `local`; the real registry stays with EPIC-TEN |
| 3 | The consent notice (public) has nothing that names a tenant, and token refresh takes its tenant from a caller the contract does not ask for. Both may need a contract change. | I bring the change as part of proposal C, for your decision |
| 4 | What stands in for the key service and the cache locally? | Redis in a container; a local key stand-in refused outside `local` |
| 5 | Removing the starter app in `backend/src` removes the only end-to-end test, which tests the starter. | Remove both once the app start tests of task 1 are green |
| 6 | Include two small open items: DEF-PLT-007 (pipeline secret scan; needs a security test change) and the outbox repository's `SqlRunner` handle (needs a contract change)? | Include both |
| 7 | Split the sprint? | Yes: S20.2 = apps start, wiring and tenant (tasks 1 to 14); a new S20.6 = the libraries of DEF-PLT-003 (tasks 15 to 17), run before S20.3 |
