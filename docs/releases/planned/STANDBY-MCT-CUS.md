# STANDBY MCT-CUS: Module completion testing of CUS (Customer journey)

## Trigger

- Module CUS is in state Built (every story built, last release gate Go).
- The owner says go ahead; `/prd` turns this file into a release with its sprint numbers.

## Scope

- Epics: EPIC-CUS-01, EPIC-CUS-02, EPIC-CUS-03, EPIC-CUS-04, EPIC-CUS-05, EPIC-CUS-06, EPIC-CUS-07.
- Functional re-run from the RTM: 303 RTM rows in 7 files (`docs/modules/CUS/rtm/RTM-EPIC-CUS-01.csv`, `docs/modules/CUS/rtm/RTM-EPIC-CUS-02.csv`, `docs/modules/CUS/rtm/RTM-EPIC-CUS-03.csv`, `docs/modules/CUS/rtm/RTM-EPIC-CUS-04.csv`, `docs/modules/CUS/rtm/RTM-EPIC-CUS-05.csv`, `docs/modules/CUS/rtm/RTM-EPIC-CUS-06.csv`, `docs/modules/CUS/rtm/RTM-EPIC-CUS-07.csv`).
- Functional test files: `docs/modules/CUS/testcases/EPIC-CUS-01/FUNCTIONAL-EPIC-CUS-01-v0.1.md`, `docs/modules/CUS/testcases/EPIC-CUS-02/FUNCTIONAL-EPIC-CUS-02-v0.1.md`, `docs/modules/CUS/testcases/EPIC-CUS-03/FUNCTIONAL-EPIC-CUS-03-v0.1.md`, `docs/modules/CUS/testcases/EPIC-CUS-04/FUNCTIONAL-EPIC-CUS-04-v0.1.md`, `docs/modules/CUS/testcases/EPIC-CUS-05/FUNCTIONAL-EPIC-CUS-05-v0.1.md`, `docs/modules/CUS/testcases/EPIC-CUS-06/FUNCTIONAL-EPIC-CUS-06-v0.1.md`, `docs/modules/CUS/testcases/EPIC-CUS-07/FUNCTIONAL-EPIC-CUS-07-v0.1.md`.
- Workflow journeys owned by this module (one browser journey per workflow, from `docs/workflow-tests/WORKFLOW-JOURNEYS-v0.1.md`): W5 (TC-CUS01-001-W01), W6 (TC-CUS03-008-W01), W7 (TC-CUS04-001-W01), W8 (TC-CUS06-001-W01), W16 (TC-CUS07-012-W01).
- Integration journeys with modules that already exist (PLT): none issued yet. Journeys with later modules wait for their dependency rows: DEP-03, DEP-14, DEP-18, DEP-24.
- Outside-system IT journeys (against stand-ins): IT-W5-I01-01, IT-W7-I05-01, IT-W8-I02-01. Outside-system hand-overs of this module in the matrix: 49.
- Access pack: every role and demo account of the test-data index against every API route and screen of the module (allowed and refused), with tenant isolation checks.
- Security: every S case of the module (243 cases in 7 files: EPIC-CUS-01 37 (`docs/modules/CUS/testcases/EPIC-CUS-01/SECURITY-EPIC-CUS-01-v0.1.md`), EPIC-CUS-02 29 (`docs/modules/CUS/testcases/EPIC-CUS-02/SECURITY-EPIC-CUS-02-v0.1.md`), EPIC-CUS-03 38 (`docs/modules/CUS/testcases/EPIC-CUS-03/SECURITY-EPIC-CUS-03-v0.1.md`), EPIC-CUS-04 34 (`docs/modules/CUS/testcases/EPIC-CUS-04/SECURITY-EPIC-CUS-04-v0.1.md`), EPIC-CUS-05 22 (`docs/modules/CUS/testcases/EPIC-CUS-05/SECURITY-EPIC-CUS-05-v0.1.md`), EPIC-CUS-06 41 (`docs/modules/CUS/testcases/EPIC-CUS-06/SECURITY-EPIC-CUS-06-v0.1.md`), EPIC-CUS-07 42 (`docs/modules/CUS/testcases/EPIC-CUS-07/SECURITY-EPIC-CUS-07-v0.1.md`)); the OWASP web probes of `docs/security-tests/OWASP-WEB-PROBES-v0.1.md` for the routes of this module; static analysis and dependency audit (`run-tests`, mode `mct`).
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
