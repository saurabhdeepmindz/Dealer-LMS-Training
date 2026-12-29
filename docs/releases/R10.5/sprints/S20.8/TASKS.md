# TASKS · Sprint S20.8 · Release R10.5 (schema corrections)

29 Dec 2026. **Built, approved by the owner, merged into `main` and closed on 30 Dec 2026.** Started when S20.6 was closed and merged. One review gate (task 2). No screen, so no S31 task.

Migration files get real timestamp names, later than the last one in the project, in task order.

[TOC]

## Tasks

- [x] Task 0: Baseline: run every test and save the run (P0)
  - Acceptance: green, saved to `test-results/regression/<date>_S20.8_baseline/`; if not, stop and report.
  - Result 29 Dec 2026: `check.sh` PASS (back-end unit 4,201; integration 252; front-end unit 1,333), screen tests 55, end-to-end 2. The gate's secret scan read 0 commits in the worktree (DEF-PLT-015), so it was run again on the main repository: 822 commits, no leaks. Run: `test-results/regression/2026-12-29_S20.8_baseline/`
- [x] Task 1: Failing tests of DEF-PLT-013 (P0)
  - Files: `source-code/backend/tests/integration/def-plt-013-schema.int.ts`
  - Acceptance: one or more cases per correction, each failing for the stated reason; red run saved.
  - Result 29 Dec 2026: 51 cases, 50 failing for the stated reason, 1 guard of unchanged behaviour passing. Red run: `test-results/unit/DEF-PLT-013-red.log`
- [x] Task 2: REVIEW GATE: the owner reviews `docs/defects/fixes/DEF-PLT-013/PROPOSAL.md` (P0)
  - Acceptance: the three points of section 3 are decided. **Building stops here until the owner answers.**
  - Result 30 Dec 2026: passed. The owner approved A for all three questions, including no request hash on the speech upload, and recorded the 24-hour removal as their decision.
- [x] Task 3: Record times on changeable tables (P1)  [ST-PLT01-001-BE-19]
  - Defect: DEF-PLT-013 · S2 · Design. Tests first: the cases of this item in `source-code/backend/tests/integration/def-plt-013-schema.int.ts`
  - Files: `source-code/backend/migrations/`
  - Pseudo-code: `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_record_timestamps.ts`
  - Acceptance: up and down run; an update changes `updated_at`.
- [x] Task 4: Consent history (P1)  [ST-CUS01-002-BE-16]
  - Defect: DEF-PLT-013 · S2 · Design. Tests first: the cases of this item in `source-code/backend/tests/integration/def-plt-013-schema.int.ts`
  - Files: `source-code/backend/migrations/`, `source-code/backend/libs/identity/src/` (consent-event model and repository with fake, consent-record repository, consent service)
  - Pseudo-code: `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_consent_event.ts` and the consent files beside it
  - Acceptance: giving, changing and withdrawing each add a row; the application role cannot update or delete; the tenant guard covers the table.
- [x] Task 5: Foreign keys between built tables, and test data brought up to date (P1)  [ST-PLT01-001-BE-20]
  - Defect: DEF-PLT-013 · S2 · Design. Tests first: the cases of this item in `source-code/backend/tests/integration/def-plt-013-schema.int.ts`
  - Files: `source-code/backend/migrations/`, test data under `source-code/backend/tests/`
  - Pseudo-code: `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_tenant_foreign_keys.ts`
  - Acceptance: a row with no parent or with another tenant's parent is refused; no test is weakened to pass.
- [x] Task 6: Request hash on repeat protection (P1)  [ST-PLT01-005-BE-08]
  - Defect: DEF-PLT-013 · S2 · Design. Tests first: the cases of this item in `source-code/backend/tests/integration/def-plt-013-schema.int.ts`
  - Files: `source-code/backend/migrations/`, `source-code/backend/libs/core/src/` (interceptor, model, repository)
  - Pseudo-code: `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_request_hash.ts`
  - Acceptance: same key and same request returns the first result; same key and another request is refused and runs nothing.
- [x] Task 7: Last error on the outbox (P1)  [ST-PLT01-006-BE-09]
  - Defect: DEF-PLT-013 · S2 · Design. Tests first: the cases of this item in `source-code/backend/tests/integration/def-plt-013-schema.int.ts`
  - Files: `source-code/backend/migrations/`, `source-code/backend/libs/database/`, `source-code/backend/libs/messaging/src/services/outbox-dispatcher.service.ts`
  - Pseudo-code: `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_outbox_last_error.ts`
  - Acceptance: a failed try keeps a masked reason; the jobs role can write it.
- [x] Task 8: Session end time and removal of old sessions (P1)  [ST-PLT01-010-BE-13]
  - Defect: DEF-PLT-013 · S2 · Design. Tests first: the cases of this item in `source-code/backend/tests/integration/def-plt-013-schema.int.ts`
  - Files: `source-code/backend/migrations/`, `source-code/backend/libs/core/src/services/session-end.service.ts`, `source-code/backend/apps/scheduler-job/src/services/session-cleanup.service.ts`
  - Pseudo-code: `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_session_ended_at.ts`
  - Acceptance: every way of ending sets `ended_at`; sessions older than 30 days after ending are removed, newer ones stay.
- [x] Task 9: Removal of old codes and unfinished registrations (P1)  [ST-CUS01-004-BE-13]
  - Defect: DEF-PLT-013 · S2 · Design. Tests first: the cases of this item in `source-code/backend/tests/integration/def-plt-013-schema.int.ts`
  - Files: `source-code/backend/migrations/`, `source-code/backend/apps/scheduler-job/src/services/code-cleanup.service.ts`
  - Pseudo-code: `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_code_cleanup_access.ts`
  - Acceptance: old rows go, live ones stay; the request role gains no new right.
- [x] Task 10: Lesson completion time (P1)  [ST-CUS02-004-BE-14]
  - Defect: DEF-PLT-013 · S2 · Design. Tests first: the cases of this item in `source-code/backend/tests/integration/def-plt-013-schema.int.ts`
  - Files: `source-code/backend/migrations/`, `source-code/backend/libs/learning/src/`
  - Pseudo-code: `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_progress_completed_at.ts`
  - Acceptance: set the first time a lesson is done and never changed.
- [x] Task 11: Dealer on a quiz attempt (P1)  [ST-CUS06-007-BE-21 and BE-22]
  - Defect: DEF-PLT-013 · S2 · Design. Tests first: the cases of this item in `source-code/backend/tests/integration/def-plt-013-schema.int.ts`
  - Files: `source-code/backend/migrations/`, `source-code/backend/libs/assessment/src/`, adapter in `source-code/backend/libs/identity/`
  - Pseudo-code: `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_quiz_attempt_dealer.ts`, `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/customer-dealer.port.ts`
  - Acceptance: a new attempt holds the customer's dealer; the assessment library reaches it through the port only.
- [x] Task 12: Unique signed code on certificates (P1)  [ST-CUS07-001-BE-18]
  - Defect: DEF-PLT-013 · S2 · Design. Tests first: the cases of this item in `source-code/backend/tests/integration/def-plt-013-schema.int.ts`
  - Files: `source-code/backend/migrations/`
  - Pseudo-code: `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_certificate_code_index.ts`
  - Acceptance: a second row with the same code in a tenant is refused.
- [x] Task 13: Retest DEF-PLT-013 (P0)
  - Files: `source-code/backend/tests/integration/def-plt-013-schema.int.ts`
  - Acceptance: all cases pass; migrations run up and down on an empty database and on the seeded one; register set to Verified or Reopened.
- [x] Task 14: Closing regression, `check.sh`, `check_stack.py --manifests`, walkthrough, delivery status (P0)
  - Acceptance: no earlier case fails or is newly skipped; `test-results/summary.md` written; stop for the owner's review.
