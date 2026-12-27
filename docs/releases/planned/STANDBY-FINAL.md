# STANDBY FINAL: Whole-system release before go-live

## Trigger

- Every module is Complete (no `waiting`, `ready` or `triggered` dependency row) and the last regression release is done.

## Scope

- All W journeys (16: W1, W2, W3, W4, W5, W6, W7, W8, W16, W9, W10, W11, W12, W13, W14, W15) and the business workflow chains, from `docs/workflow-tests/WORKFLOW-JOURNEYS-v0.1.md`.
- All IT journeys issued in the integration matrix (46): IT-CNT01-CNT02-01, IT-CNT01-CUS03-01, IT-CNT02-CNT01-01, IT-CNT03-CNT04-01, IT-CNT03-CUS04-01, IT-CNT03-CUS05-01, IT-CNT04-CNT01-01, IT-CNT04-CNT03-01, IT-CNT04-CUS04-01, IT-CNT04-CUS05-01, IT-CUS01-CUS02-01, IT-CUS02-CUS01-01, IT-CUS03-CUS01-01, IT-CUS03-CUS02-01, IT-CUS04-CUS01-01, IT-CUS04-CUS02-01, IT-CUS04-CUS03-01, IT-CUS04-CUS05-01, IT-CUS05-CUS01-01, IT-CUS05-CUS04-01, IT-CUS06-CUS01-01, IT-CUS06-CUS02-01, IT-CUS06-CUS03-01, IT-CUS06-CUS07-01, IT-CUS07-CUS04-01, IT-CUS07-CUS06-01, IT-STF01-TEN01-01, IT-STF01-TNT01-01, IT-TEN01-STF01-01, IT-TEN01-TNT02-01, IT-TEN02-STF01-01, IT-TEN02-TEN01-01, IT-TEN02-TEN03-01, IT-TEN03-STF01-01, IT-TEN03-TEN01-01, IT-TEN03-TEN02-01, IT-TNT01-STF01-01, IT-TNT01-STF01-02, IT-TNT01-TNT02-01, IT-TNT02-STF01-01, IT-TNT02-TNT01-01, IT-W12-I02-01, IT-W3-I05-01, IT-W5-I01-01, IT-W7-I05-01, IT-W8-I02-01.
- The whole security suite: every S case of all modules (744 cases) and the whole OWASP web probe suite (`docs/security-tests/OWASP-WEB-PROBES-v0.1.md`).
- Static analysis and dependency audit of the whole code base.
- Full performance run in staging (workload, thresholds and profiles of the performance test skill): no performance suite exists yet, so the full run is deferred to step S43. Staging smaller than production makes results indicative.
- Go-live defect gate: 0 open S1 and S2; every open S3 listed and accepted by the owner.
- The list of CR-baseline work (`maintain-rtm`) is attached to the release notes.

## Work

1. Task 0: freeze the release candidate; baseline of all suites.
2. Run all W and IT journeys, the security and OWASP suites, static analysis and dependency audit.
3. Run the performance run in staging when the suite exists.
4. Triage, fix, re-run; RTM complete; checklist shows every module Complete.
5. Release gate and owner sign-off for go-live.

## Exit

- All journeys and suites pass; defect gate as above; owner accepts the open S3 list.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
