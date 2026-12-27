# STANDBY REG-05: Regression release after module STF (Staff access)

## Trigger

- Module STF becomes Completion-tested (after STANDBY-MCT-STF). `trigger_check.py` shows REG-05 as DUE.
- A regression release is never skipped and never merged into a feature release.

## Scope

- Whole suites of every earlier module: PLT, CUS, CNT, TEN, TNT (unit, API, access, S security cases, journeys, W and IT journeys). S cases in these modules: 569.
- Journeys that cross module STF and the earlier modules (4 dependency rows: DEP-09, DEP-10, DEP-11, DEP-12); IT ids: IT-STF01-TEN01-01, IT-STF01-TNT01-01, IT-TEN01-STF01-01, IT-TEN02-STF01-01, IT-TEN03-STF01-01, IT-TNT01-STF01-01, IT-TNT01-STF01-02, IT-TNT02-STF01-01.
- Security: the S cases of the earlier modules and the OWASP web probes of `docs/security-tests/OWASP-WEB-PROBES-v0.1.md` against the current build.
- UX suite of all screens built so far.
- Open-defect gate: no open S1 or S2 in any earlier module; a security control that regresses is a defect of S1 or S2.
- Performance smoke in staging when a staging environment exists. No performance suite exists yet; full run deferred to step S43.
- No new feature. The first run fixes the baseline.

## Work

1. Task 0: tag the build under test and record the baseline of the suites.
2. Run the automated suites listed in Scope on the current build.
3. Triage every failure as a defect with a severity; S1 and S2 block the client UAT of STF.
4. Fix in a defect sprint if needed; re-run the failed suites.
5. RTM and checklist updated; release gate.

## Exit

- All suites of PLT, CUS, CNT, TEN, TNT pass on the build that contains STF.
- No open S1 or S2 in those modules; every open S3 has a plan.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
