# STANDBY MCT-PLT: Module completion testing of PLT (Platform)

## Trigger

- Module PLT is in state Built (every story built, last release gate Go).
- The owner says go ahead; `/prd` turns this file into a release with its sprint numbers.

## Scope

- Epics: EPIC-PLT-01, EPIC-PLT-02.
- Functional re-run from the RTM: 34 RTM rows in 2 files (`docs/modules/PLT/rtm/RTM-EPIC-PLT-01.csv`, `docs/modules/PLT/rtm/RTM-EPIC-PLT-02.csv`).
- Functional test files: `docs/modules/PLT/testcases/EPIC-PLT-01/FUNCTIONAL-EPIC-PLT-01-v0.1.md`, `docs/modules/PLT/testcases/EPIC-PLT-02/FUNCTIONAL-EPIC-PLT-02-v0.1.md`.
- Workflow journeys owned by this module (one browser journey per workflow, from `docs/workflow-tests/WORKFLOW-JOURNEYS-v0.1.md`): none owned; the module is exercised by journeys of other modules.
- Integration journeys with modules that already exist (none: first module): none issued yet. Journeys with later modules wait for their dependency rows: DEP-01, DEP-02, DEP-04, DEP-06, DEP-09, DEP-13, DEP-17, DEP-23.
- Outside-system IT journeys (against stand-ins): none. Outside-system hand-overs of this module in the matrix: 11.
- Access pack: every role and demo account of the test-data index against every API route and screen of the module (allowed and refused), with tenant isolation checks.
- Security: every S case of the module (77 cases in 2 files: EPIC-PLT-01 62 (`docs/modules/PLT/testcases/EPIC-PLT-01/SECURITY-EPIC-PLT-01-v0.1.md`), EPIC-PLT-02 15 (`docs/modules/PLT/testcases/EPIC-PLT-02/SECURITY-EPIC-PLT-02-v0.1.md`)); the OWASP web probes of `docs/security-tests/OWASP-WEB-PROBES-v0.1.md` for the routes of this module; static analysis and dependency audit (`run-tests`, mode `mct`).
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
