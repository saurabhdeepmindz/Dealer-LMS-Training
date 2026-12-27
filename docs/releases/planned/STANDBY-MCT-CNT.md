# STANDBY MCT-CNT: Module completion testing of CNT (Content)

## Trigger

- Module CNT is in state Built (every story built, last release gate Go).
- The owner says go ahead; `/prd` turns this file into a release with its sprint numbers.

## Scope

- Epics: EPIC-CNT-01, EPIC-CNT-02, EPIC-CNT-03, EPIC-CNT-04.
- Functional re-run from the RTM: 137 RTM rows in 4 files (`docs/modules/CNT/rtm/RTM-EPIC-CNT-01.csv`, `docs/modules/CNT/rtm/RTM-EPIC-CNT-02.csv`, `docs/modules/CNT/rtm/RTM-EPIC-CNT-03.csv`, `docs/modules/CNT/rtm/RTM-EPIC-CNT-04.csv`).
- Functional test files: `docs/modules/CNT/testcases/EPIC-CNT-01/FUNCTIONAL-EPIC-CNT-01-v0.1.md`, `docs/modules/CNT/testcases/EPIC-CNT-02/FUNCTIONAL-EPIC-CNT-02-v0.1.md`, `docs/modules/CNT/testcases/EPIC-CNT-03/FUNCTIONAL-EPIC-CNT-03-v0.1.md`, `docs/modules/CNT/testcases/EPIC-CNT-04/FUNCTIONAL-EPIC-CNT-04-v0.1.md`.
- Workflow journeys owned by this module (one browser journey per workflow, from `docs/workflow-tests/WORKFLOW-JOURNEYS-v0.1.md`): W13 (TC-CNT01-001-W01).
- Integration journeys with modules that already exist (PLT, CUS): IT-CNT01-CUS03-01, IT-CNT03-CUS04-01, IT-CNT03-CUS05-01, IT-CNT04-CUS04-01, IT-CNT04-CUS05-01. Journeys with later modules wait for their dependency rows: DEP-05, DEP-07, DEP-10, DEP-19, DEP-25.
- Outside-system IT journeys (against stand-ins): none. Outside-system hand-overs of this module in the matrix: 17.
- Access pack: every role and demo account of the test-data index against every API route and screen of the module (allowed and refused), with tenant isolation checks.
- Security: every S case of the module (102 cases in 4 files: EPIC-CNT-01 24 (`docs/modules/CNT/testcases/EPIC-CNT-01/SECURITY-EPIC-CNT-01-v0.1.md`), EPIC-CNT-02 31 (`docs/modules/CNT/testcases/EPIC-CNT-02/SECURITY-EPIC-CNT-02-v0.1.md`), EPIC-CNT-03 24 (`docs/modules/CNT/testcases/EPIC-CNT-03/SECURITY-EPIC-CNT-03-v0.1.md`), EPIC-CNT-04 23 (`docs/modules/CNT/testcases/EPIC-CNT-04/SECURITY-EPIC-CNT-04-v0.1.md`)); the OWASP web probes of `docs/security-tests/OWASP-WEB-PROBES-v0.1.md` for the routes of this module; static analysis and dependency audit (`run-tests`, mode `mct`).
- UX suite of all screens built so far (`check-hf-fidelity`): a failing test, or an accepted difference without a recorded decision, blocks.
- Coming soon register of the module: open lines counted; a line pointing at a module not yet built keeps the module at Completion-tested at best.
- Defect gate: no open S1 or S2 of the module; every open S3 has a release and sprint in the register; no S3 raised by a security or workflow test.
- Performance smoke of the heaviest scenarios in staging when a staging environment exists (results indicative while staging is smaller than production). No performance suite exists yet: only the smoke is planned here; the full run is deferred to step S43.

## Work

1. Task 0 baseline: freeze the build, record the suite results of the module.
2. Re-run the functional tests from the RTM; log every failure as a defect with a severity.
3. Run the workflow and integration journeys and the access pack.
4. Run the S cases, the OWASP probes, static analysis and dependency audit.
5. Run the UX suite and the performance smoke.
6. RTM check (`maintain-rtm --require-security`), coverage check, defect gate.
7. Release gate; run `trigger_check.py --defects`; set the module to Completion-tested; revisit the checklist.

## Exit

- Functional, workflow, integration, access, UX and security tests pass; RTM and coverage checks pass.
- No open S1 or S2 defect; every open S3 planned.
- State Completion-tested recorded in the checklist; the regression release of this module is triggered where it applies.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
