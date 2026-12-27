# STANDBY REG-04: Regression release after module TNT (Tenants)

## Trigger

- Module TNT becomes Completion-tested (after STANDBY-MCT-TNT). `trigger_check.py` shows REG-04 as DUE.
- A regression release is never skipped and never merged into a feature release.

## Scope

- Whole suites of every earlier module: PLT, CUS, CNT, TEN (unit, API, access, S security cases, journeys, W and IT journeys). S cases in these modules: 502.
- Journeys that cross module TNT and the earlier modules (3 dependency rows: DEP-06, DEP-07, DEP-08); IT ids: IT-TEN01-TNT02-01.
- Security: the S cases of the earlier modules and the OWASP web probes of `docs/security-tests/OWASP-WEB-PROBES-v0.1.md` against the current build.
- UX suite of all screens built so far.
- Open-defect gate: no open S1 or S2 in any earlier module; a security control that regresses is a defect of S1 or S2.
- Performance smoke in staging when a staging environment exists. No performance suite exists yet; full run deferred to step S43.
- No new feature. The first run fixes the baseline.

## Work

1. Task 0: tag the build under test and record the baseline of the suites.
2. Run the automated suites listed in Scope on the current build.
3. Triage every failure as a defect with a severity; S1 and S2 block the client UAT of TNT.
4. Fix in a defect sprint if needed; re-run the failed suites.
5. RTM and checklist updated; release gate.

## Exit

- All suites of PLT, CUS, CNT, TEN pass on the build that contains TNT.
- No open S1 or S2 in those modules; every open S3 has a plan.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
