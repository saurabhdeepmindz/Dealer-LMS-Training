# Security test coverage - project level (v0.1)

[TOC]

## 1. Purpose

One page that shows, for the security cases of every epic, how many cases carry each internal OWASP tag, which controls have no case (must be none except N/A), which cases need the real environment and who owns the skip. The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

Totals: 744 security cases in 23 epics.

## 2. OWASP tag by epic (cases)

A number is the count of cases with that tag; `N/A` means the LLD marks the code not applicable for the epic (reason in the epic document); `-` means the LLD claims no row for the code.

| Epic | A01 | A02 | A03 | A04 | A05 | A06 | A07 | A08 | A09 | A10 | Cases |
|---|---|---|---|---|---|---|---|---|---|---|---|
| EPIC-CNT-01 | 6 | N/A | 5 | 6 | 1 | N/A | N/A | 2 | 4 | N/A | 24 |
| EPIC-CNT-02 | 10 | N/A | 5 | 8 | N/A | N/A | N/A | 4 | 4 | N/A | 31 |
| EPIC-CNT-03 | 7 | 1 | 7 | 4 | N/A | N/A | N/A | 1 | 4 | N/A | 24 |
| EPIC-CNT-04 | 7 | N/A | 4 | 6 | N/A | N/A | N/A | 3 | 3 | N/A | 23 |
| EPIC-CUS-01 | 6 | 4 | 8 | 7 | 2 | N/A | 6 | N/A | 3 | 1 | 37 |
| EPIC-CUS-02 | 6 | 6 | 1 | 4 | 2 | N/A | 7 | N/A | 3 | N/A | 29 |
| EPIC-CUS-03 | 11 | 7 | 6 | 10 | 1 | N/A | 1 | 1 | 1 | N/A | 38 |
| EPIC-CUS-04 | 8 | 6 | 6 | 7 | 3 | N/A | 2 | N/A | 1 | 1 | 34 |
| EPIC-CUS-05 | 7 | 4 | 2 | 4 | 1 | N/A | N/A | N/A | 2 | 2 | 22 |
| EPIC-CUS-06 | 15 | 3 | 3 | 16 | 1 | N/A | 2 | N/A | 1 | N/A | 41 |
| EPIC-CUS-07 | 9 | 4 | 5 | 14 | 2 | N/A | 1 | 3 | 4 | N/A | 42 |
| EPIC-DLR-01 | 15 | 2 | 3 | 6 | N/A | N/A | N/A | N/A | 1 | N/A | 27 |
| EPIC-INT-01 | 5 | 4 | 4 | 4 | 4 | N/A | 2 | 3 | 5 | 3 | 34 |
| EPIC-INT-02 | 7 | 6 | 6 | 12 | N/A | N/A | 1 | 2 | 7 | 4 | 45 |
| EPIC-PLT-01 | 5 | 7 | 7 | 7 | 7 | 5 | 9 | 7 | 5 | 3 | 62 |
| EPIC-PLT-02 | 2 | 1 | N/A | 2 | 4 | 1 | N/A | 1 | 3 | 1 | 15 |
| EPIC-RWD-01 | 15 | 2 | 4 | 7 | N/A | N/A | 1 | 2 | 1 | 2 | 34 |
| EPIC-STF-01 | 9 | 4 | 3 | 3 | N/A | N/A | 11 | N/A | 5 | N/A | 35 |
| EPIC-TEN-01 | 8 | 2 | 7 | 4 | N/A | N/A | N/A | N/A | 2 | N/A | 23 |
| EPIC-TEN-02 | 10 | 1 | 6 | 4 | N/A | N/A | N/A | 1 | 3 | N/A | 25 |
| EPIC-TEN-03 | 12 | 5 | 6 | 4 | N/A | N/A | N/A | 1 | 3 | 1 | 32 |
| EPIC-TNT-01 | 10 | 2 | 6 | 9 | N/A | N/A | 4 | 1 | 5 | N/A | 37 |
| EPIC-TNT-02 | 11 | 2 | 7 | 6 | N/A | N/A | N/A | N/A | 4 | N/A | 30 |
| Total | 201 | 73 | 111 | 154 | 28 | 6 | 47 | 32 | 74 | 18 | 744 |

Tag names: A01 Broken access control; A02 Cryptographic failures and sensitive data; A03 Injection and untrusted input; A04 Insecure design; A05 Security misconfiguration; A06 Vulnerable and outdated components; A07 Identification and authentication failures; A08 Software and data integrity failures; A09 Logging and monitoring failures; A10 Server-side request forgery.

## 3. Controls without a case

LLD control rows with no case (must be zero): **0**. OWASP codes claimed by an LLD with no case and no N/A: **0**. Rows marked N/A (no case, reason in the epic document): 72 in the LLDs and 1 in the baseline.

## 4. Baseline controls and their cases

Each control of the secure-coding baseline, the criterion it carries and the case that proves it. A control marked N/A has no case.

| Control | Code | Applies | Criterion | Test kind | Cases |
|---|---|---|---|---|---|
| SC-A01-01 | A01 | Yes | AC-SEC-PLT-01 | API | TC-PLT01-001-S01 |
| SC-A01-02 | A01 | Yes | AC-SEC-PLT-02 | API | TC-PLT01-001-S02 |
| SC-A01-03 | A01 | Yes | AC-SEC-PLT-03 | API | TC-PLT01-001-S03 |
| SC-A01-04 | A01 | Yes | AC-SEC-PLT-04 | API | TC-PLT01-001-S04 |
| SC-A01-05 | A01 | Yes | AC-SEC-PLT-05 | API | TC-PLT01-001-S05 |
| SC-A02-01 | A02 | Yes | AC-SEC-PLT-06 | Config | TC-PLT01-014-S01 |
| SC-A02-02 | A02 | Yes | AC-SEC-PLT-07 | Config | TC-PLT01-014-S02 |
| SC-A02-03 | A02 | Yes | AC-SEC-PLT-08 | API | TC-PLT01-008-S01 |
| SC-A02-04 | A02 | Yes | AC-SEC-PLT-09 | Static | TC-PLT01-015-S01 |
| SC-A02-05 | A02 | Yes | AC-SEC-PLT-10 | API | TC-PLT01-011-S01 |
| SC-A02-06 | A02 | Yes | AC-SEC-PLT-11 | API | TC-PLT01-011-S02 |
| SC-A02-07 | A02 | Yes | AC-SEC-PLT-12 | Static | TC-PLT01-008-S02 |
| SC-A03-01 | A03 | Yes | AC-SEC-PLT-13 | API | TC-PLT01-002-S01 |
| SC-A03-02 | A03 | Yes | AC-SEC-PLT-14 | API | TC-PLT01-002-S02 |
| SC-A03-03 | A03 | Yes | AC-SEC-PLT-15 | Browser | TC-PLT01-003-S01 |
| SC-A03-04 | A03 | Yes | AC-SEC-PLT-16 | API | TC-PLT01-004-S01 |
| SC-A03-05 | A03 | Yes | AC-SEC-PLT-17 | API | TC-PLT01-002-S03 |
| SC-A03-06 | A03 | Yes | AC-SEC-PLT-18 | API | TC-PLT01-002-S04 |
| SC-A03-07 | A03 | Yes | AC-SEC-PLT-19 | Static | TC-PLT01-002-S05 |
| SC-A04-01 | A04 | Yes | AC-SEC-PLT-20 | API | TC-PLT01-005-S01 |
| SC-A04-02 | A04 | Yes | AC-SEC-PLT-21 | API | TC-PLT01-005-S02 |
| SC-A04-03 | A04 | Yes | AC-SEC-PLT-22 | API | TC-PLT01-007-S01 |
| SC-A04-04 | A04 | Yes | AC-SEC-PLT-23 | Process | TC-PLT01-005-S03 |
| SC-A04-05 | A04 | Yes | AC-SEC-PLT-24 | API | TC-PLT01-007-S02 |
| SC-A04-06 | A04 | Yes | AC-SEC-PLT-25 | API | TC-PLT01-006-S01 |
| SC-A04-07 | A04 | Yes | AC-SEC-PLT-26 | API | TC-PLT01-006-S02 |
| SC-A05-01 | A05 | Yes | AC-SEC-PLT-27 | API | TC-PLT01-003-S02 |
| SC-A05-02 | A05 | Yes | AC-SEC-PLT-28 | API | TC-PLT01-003-S03 |
| SC-A05-03 | A05 | Yes | AC-SEC-PLT-29 | Config | TC-PLT01-014-S03 |
| SC-A05-04 | A05 | Yes | AC-SEC-PLT-30 | API | TC-PLT01-011-S03 |
| SC-A05-05 | A05 | Yes | AC-SEC-PLT-31 | Static | TC-PLT01-014-S04 |
| SC-A05-06 | A05 | Yes | AC-SEC-PLT-32 | Config | TC-PLT01-014-S05 |
| SC-A05-07 | A05 | Yes | AC-SEC-PLT-33 | Config | TC-PLT01-014-S06 |
| SC-A06-01 | A06 | Yes | AC-SEC-PLT-34 | Static | TC-PLT01-015-S02 |
| SC-A06-02 | A06 | Yes | AC-SEC-PLT-35 | Static | TC-PLT01-015-S03 |
| SC-A06-03 | A06 | Yes | AC-SEC-PLT-36 | Static | TC-PLT01-015-S04 |
| SC-A06-04 | A06 | Yes | AC-SEC-PLT-37 | Static | TC-PLT01-015-S05 |
| SC-A06-05 | A06 | Yes | AC-SEC-PLT-38 | Config | TC-PLT01-015-S06 |
| SC-A07-01 | A07 | Yes | AC-SEC-PLT-39 | API | TC-PLT01-009-S01 |
| SC-A07-02 | A07 | Yes | AC-SEC-PLT-40 | API | TC-PLT01-009-S02 |
| SC-A07-03 | A07 | Yes | AC-SEC-PLT-41 | API | TC-PLT01-010-S01 |
| SC-A07-04 | A07 | Yes | AC-SEC-PLT-42 | API | TC-PLT01-009-S03 |
| SC-A07-05 | A07 | N/A | - | API | none (N/A) |
| SC-A07-06 | A07 | Yes | AC-SEC-PLT-43 | API | TC-PLT01-010-S02 |
| SC-A07-07 | A07 | Yes | AC-SEC-PLT-44 | API | TC-PLT01-009-S04 |
| SC-A07-08 | A07 | Yes | AC-SEC-PLT-45 | API | TC-PLT01-009-S05 |
| SC-A07-09 | A07 | Yes | AC-SEC-PLT-46 | API | TC-PLT01-010-S03 |
| SC-A07-10 | A07 | Yes | AC-SEC-PLT-47 | API | TC-PLT01-010-S04 |
| SC-A08-01 | A08 | Yes | AC-SEC-PLT-48 | Process | TC-PLT01-015-S07 |
| SC-A08-02 | A08 | Yes | AC-SEC-PLT-49 | API | TC-PLT01-004-S02 |
| SC-A08-03 | A08 | Yes | AC-SEC-PLT-50 | API | TC-PLT01-012-S01 |
| SC-A08-04 | A08 | Yes | AC-SEC-PLT-51 | API | TC-PLT01-004-S03 |
| SC-A08-05 | A08 | Yes | AC-SEC-PLT-52 | Browser | TC-PLT01-003-S04 |
| SC-A08-06 | A08 | Yes | AC-SEC-PLT-53 | Static | TC-PLT01-002-S06 |
| SC-A08-07 | A08 | Yes | AC-SEC-PLT-54 | API | TC-PLT01-017-S01 |
| SC-A09-01 | A09 | Yes | AC-SEC-PLT-55 | API | TC-PLT01-012-S02 |
| SC-A09-02 | A09 | Yes | AC-SEC-PLT-56 | Static | TC-PLT01-011-S04 |
| SC-A09-03 | A09 | Yes | AC-SEC-PLT-57 | Config | TC-PLT01-013-S01 |
| SC-A09-04 | A09 | Yes | AC-SEC-PLT-58 | Config | TC-PLT01-013-S02 |
| SC-A09-05 | A09 | Yes | AC-SEC-PLT-59 | Process | TC-PLT01-013-S03 |
| SC-A10-01 | A10 | Yes | AC-SEC-PLT-60 | API | TC-PLT01-016-S01 |
| SC-A10-02 | A10 | Yes | AC-SEC-PLT-61 | API | TC-PLT01-016-S02 |
| SC-A10-03 | A10 | Yes | AC-SEC-PLT-62 | API | TC-PLT01-016-S03 |

Baseline controls (applicable) with no case: **0**.

## 5. Real-environment skips and owners

| Skip name | Needs | Owner | Cases | Epics |
|---|---|---|---|---|
| `needs-alarms-log-store-and-retention` | Alarms, log store and retention | Delivery lead | 5 | EPIC-CUS-02, EPIC-CUS-03, EPIC-CUS-07, EPIC-INT-01, EPIC-PLT-01 |
| `needs-storage-encryption-backups-and-key-service` | Storage encryption, backups and key service | Delivery lead | 8 | EPIC-CUS-04, EPIC-CUS-07, EPIC-INT-02, EPIC-PLT-01, EPIC-TNT-01 |
| `needs-pipeline-and-repository-settings` | Pipeline and repository settings | Platform developer | 10 | EPIC-PLT-01 |
| `needs-environment-configuration-check` | Environment configuration check | Delivery lead | 4 | EPIC-PLT-01 |
| `needs-transport-security-and-headers-behind-the-load-balancer` | Transport security and headers behind the load balancer | Delivery lead | 2 | EPIC-PLT-01, EPIC-PLT-02 |
| `needs-container-user-and-service-permissions` | Container user and service permissions | Delivery lead | 1 | EPIC-PLT-01 |

## 6. Layers

| Epic | Configuration check | Jest unit | Pipeline scan | Playwright | Review record | Vitest component | pytest API |
|---|---|---|---|---|---|---|---|
| EPIC-CNT-01 | 0 | 1 | 0 | 0 | 0 | 0 | 23 |
| EPIC-CNT-02 | 0 | 1 | 0 | 0 | 0 | 0 | 30 |
| EPIC-CNT-03 | 0 | 1 | 0 | 0 | 0 | 0 | 23 |
| EPIC-CNT-04 | 0 | 1 | 0 | 0 | 0 | 0 | 22 |
| EPIC-CUS-01 | 0 | 3 | 0 | 6 | 0 | 0 | 28 |
| EPIC-CUS-02 | 0 | 2 | 0 | 9 | 0 | 0 | 18 |
| EPIC-CUS-03 | 0 | 2 | 0 | 9 | 0 | 0 | 27 |
| EPIC-CUS-04 | 0 | 1 | 0 | 9 | 0 | 0 | 24 |
| EPIC-CUS-05 | 0 | 3 | 0 | 0 | 0 | 0 | 19 |
| EPIC-CUS-06 | 0 | 0 | 0 | 3 | 0 | 2 | 36 |
| EPIC-CUS-07 | 0 | 2 | 0 | 3 | 0 | 3 | 34 |
| EPIC-DLR-01 | 0 | 0 | 0 | 0 | 0 | 0 | 27 |
| EPIC-INT-01 | 0 | 3 | 0 | 0 | 0 | 0 | 31 |
| EPIC-INT-02 | 0 | 3 | 0 | 0 | 0 | 0 | 42 |
| EPIC-PLT-01 | 8 | 4 | 10 | 2 | 3 | 0 | 35 |
| EPIC-PLT-02 | 0 | 0 | 0 | 0 | 0 | 0 | 15 |
| EPIC-RWD-01 | 0 | 4 | 0 | 0 | 0 | 0 | 30 |
| EPIC-STF-01 | 0 | 3 | 0 | 2 | 0 | 0 | 30 |
| EPIC-TEN-01 | 0 | 0 | 0 | 2 | 0 | 0 | 21 |
| EPIC-TEN-02 | 0 | 0 | 0 | 2 | 0 | 0 | 23 |
| EPIC-TEN-03 | 0 | 2 | 0 | 2 | 0 | 0 | 28 |
| EPIC-TNT-01 | 0 | 1 | 0 | 0 | 0 | 0 | 36 |
| EPIC-TNT-02 | 0 | 0 | 0 | 3 | 0 | 0 | 27 |

## 7. Sweep and scope manifest

| Epic | HTTP routes in the sweep | Routes with an identifier in the path | Authentication matrix |
|---|---|---|---|
| EPIC-CNT-01 | 14 | 9 | no |
| EPIC-CNT-02 | 10 | 6 | no |
| EPIC-CNT-03 | 7 | 4 | no |
| EPIC-CNT-04 | 5 | 2 | no |
| EPIC-CUS-01 | 7 | 0 | yes |
| EPIC-CUS-02 | 5 | 1 | yes |
| EPIC-CUS-03 | 4 | 2 | no |
| EPIC-CUS-04 | 6 | 1 | no |
| EPIC-CUS-05 | 0 | 0 | no |
| EPIC-CUS-06 | 6 | 4 | no |
| EPIC-CUS-07 | 4 | 3 | no |
| EPIC-DLR-01 | 12 | 4 | no |
| EPIC-INT-01 | 9 | 4 | no |
| EPIC-INT-02 | 9 | 3 | no |
| EPIC-PLT-01 | 0 | 0 | no |
| EPIC-PLT-02 | 5 | 1 | no |
| EPIC-RWD-01 | 12 | 3 | no |
| EPIC-STF-01 | 15 | 4 | yes |
| EPIC-TEN-01 | 8 | 0 | no |
| EPIC-TEN-02 | 7 | 4 | no |
| EPIC-TEN-03 | 7 | 3 | no |
| EPIC-TNT-01 | 6 | 4 | no |
| EPIC-TNT-02 | 7 | 2 | no |

## 8. Weak spots and decisions for the team

Weak spots found by the build:

- Cases whose LLD row was matched by criterion only: 105. Cases with no sub-task card in the LLD: 0.
- Routes with an identifier in the path and no case that proves the tenant limit: 10 (EPIC-CNT-01 API-CNT-07, EPIC-CNT-01 API-CNT-09, EPIC-CNT-01 API-CNT-10, EPIC-CNT-01 API-CNT-11, EPIC-DLR-01 TBD-DLR01-04, EPIC-DLR-01 TBD-DLR01-06, EPIC-DLR-01 TBD-DLR01-07, EPIC-DLR-01 TBD-DLR01-08, EPIC-INT-01 TBD-INT01-C05, EPIC-INT-02 TBD-INT02-C03).
- Abuse steps and expected answers are built from the wording of the criterion and the LLD control; a tester reads them with the story. Status codes the story does not name are the project defaults of the contract files.
- No test account exists yet for a Dealer Administrator or Dealer Staff (open point 5 of the test-data index); the dealer-scope cases use a Tenant Administrator token with the dealer scope set in the test.

Decisions for the team:

| Id | Decision | Suggested answer |
|---|---|---|
| D-1 | Does a lock or deactivation end sessions already open (refresh and who-am-I answers)? | Yes: end all sessions at lock and at deactivation |
| D-2 | Does a password reset clear the lock and the failed-try count? | No: the lock stays until it ends; the status matrix makes the side effect a visible cell |
| D-3 | Is a customer number registered in another tenant a new customer in this tenant? | Yes: separate per tenant; the platform Customer ID stays per tenant |
| D-4 | Does the five-wrong-codes lock of a number also stop an open customer session? | No: the lock stops new sign-in only |
| D-5 | Names of the owners of the real-environment skips | The roles are Delivery lead (environment), Platform developer (pipeline), QA engineer (test run); the team names the persons |
| D-6 | Dealer test accounts for the dealer-scope cases | Add a Dealer Administrator and a Dealer Staff to data set D3 |

## 9. Sources

The 23 security documents SECURITY-<EPIC>-v0.1 beside each trace, the secure-coding baseline, the test-data index, the contract files and the project settings file of the build script. Built by the generic script build_security_cases.py; run it again after any change to a story, an LLD table or the trace.
