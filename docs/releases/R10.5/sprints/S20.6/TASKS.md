# TASKS · Sprint S20.6 · Release R10.5 (back-end libraries)

29 Dec 2026. **Closed and merged.** Tasks 0 to 9 done; the owner approved the merge. Proposal D accepted (argon2, decorated DTO classes), and the `await` changes in five test files approved, 29 Dec 2026. Results: `WALKTHROUGH.md`. The full product image was not built (not checked). One review gate (task 4). No screen, so no S31 task.

[TOC]

## Tasks

- [x] Task 0: Baseline: run every test and save the run (P0)
  - Result: `check.sh` PASS (back-end unit 4,120; integration 252; front-end unit 1,333), UI 55, end-to-end 2. Run: `test-results/regression/2026-12-29_S20.6_baseline/`
- [x] Task 1: Failing tests of DEF-PLT-003 (P0)
  - Result: `backend-libraries.spec.ts` 12 failing (`test-results/unit/DEF-PLT-003-red.log`); 15 guard tests of unchanged behaviour pass today
- [x] Task 2: Proposal D: the libraries of the HLD (P0)
  - Acceptance: per library, what it replaces, which contracts and security tests are touched; no security check gets weaker.
  - Result: `docs/defects/fixes/DEF-PLT-003/PROPOSAL.html`
- [x] Task 3: LLD sections and pseudo-code copies for proposal D (P0)
- [x] Task 4: REVIEW GATE: the owner reviews proposal D (P0)
  - Acceptance: the proposal states the five points of PRD section 6. Accepted or Changes needed. **Building stops here until the owner answers.**
- [x] Task 5: Validation and API documentation: class-validator, class-transformer, @nestjs/swagger (P1)
- [x] Task 6: Password hashing and tokens: argon2, @nestjs/jwt (P1)
- [x] Task 7: Logging: nestjs-pino, with the same masking (P1)
- [x] Task 8: Retest DEF-PLT-003 (P0)
- [x] Task 9: Closing regression run twice, `check.sh`, `check_stack.py --manifests`, walkthrough, delivery status (P0)
  - Acceptance: stop for the owner's review.
