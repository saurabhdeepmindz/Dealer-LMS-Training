# STANDBY REG-07: Regression release after module DLR (Dealer dashboard)

## Trigger

- Module DLR becomes Completion-tested (after STANDBY-MCT-DLR). `trigger_check.py` shows REG-07 as DUE.
- A regression release is never skipped and never merged into a feature release.

## Scope

- Whole suites of every earlier module: PLT, CUS, CNT, TEN, TNT, STF, RWD (unit, API, access, S security cases, journeys, W and IT journeys). S cases in these modules: 638.
- Journeys that cross module DLR and the earlier modules (6 dependency rows: DEP-17, DEP-18, DEP-19, DEP-20, DEP-21, DEP-22); IT ids: none issued yet.
- Security: the S cases of the earlier modules and the OWASP web probes of `docs/security-tests/OWASP-WEB-PROBES-v0.1.md` against the current build.
- UX suite of all screens built so far.
- Open-defect gate: no open S1 or S2 in any earlier module; a security control that regresses is a defect of S1 or S2.
- Performance smoke in staging when a staging environment exists. No performance suite exists yet; full run deferred to step S43.
- No new feature. The first run fixes the baseline.

## Work

1. Task 0: tag the build under test and record the baseline of the suites.
2. Run the automated suites listed in Scope on the current build.
3. Triage every failure as a defect with a severity; S1 and S2 block the client UAT of DLR.
4. Fix in a defect sprint if needed; re-run the failed suites.
5. RTM and checklist updated; release gate.

## Exit

- All suites of PLT, CUS, CNT, TEN, TNT, STF, RWD pass on the build that contains DLR.
- No open S1 or S2 in those modules; every open S3 has a plan.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
