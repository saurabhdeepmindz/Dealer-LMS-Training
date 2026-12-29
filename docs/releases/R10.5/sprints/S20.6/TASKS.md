# TASKS · Sprint S20.6 · Release R10.5 (back-end libraries)

29 Dec 2026. **Task list approved by the owner; not started.** It starts after DEF-PLT-011 is merged. One review gate (task 4). No screen, so no S31 task.

[TOC]

## Tasks

- [ ] Task 0: Baseline: run every test and save the run (P0)
- [ ] Task 1: Failing tests of DEF-PLT-003 (P0)
- [ ] Task 2: Proposal D: the libraries of the HLD (P0)
  - Acceptance: per library, what it replaces, which contracts and security tests are touched; no security check gets weaker.
- [ ] Task 3: LLD sections and pseudo-code copies for proposal D (P0)
- [ ] Task 4: REVIEW GATE: the owner reviews proposal D (P0)
  - Acceptance: the proposal states the five points of PRD section 6. Accepted or Changes needed. **Building stops here until the owner answers.**
- [ ] Task 5: Validation and API documentation: class-validator, class-transformer, @nestjs/swagger (P1)
- [ ] Task 6: Password hashing and tokens: argon2, @nestjs/jwt (P1)
- [ ] Task 7: Logging: nestjs-pino, with the same masking (P1)
- [ ] Task 8: Retest DEF-PLT-003 (P0)
- [ ] Task 9: Closing regression run twice, `check.sh`, `check_stack.py --manifests`, walkthrough, delivery status (P0)
  - Acceptance: stop for the owner's review.
