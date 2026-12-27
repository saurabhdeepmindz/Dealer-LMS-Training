# Baseline run, Sprint S03 (release R2), 27 Dec 2026

Run in `source-code/backend` before any S03 code was written.

| Command | Result | Tests |
|---|---|---|
| `npx vitest run --exclude tests/api/route-inventory.spec.ts` (same as `npm test`) | pass, exit 0 | 59 files, 502 tests passed, 0 skipped |
| `npm run test:e2e` | pass, exit 0 | 1 file, 1 test passed |
| `npm run lint:structure` | pass, exit 0 | 0 violations, 5 listed in `structure-allowlist.json` (see below) |

This equals the release gate of R1 (502 tests, 59 files). Includes the 25 security (`S`) tests of S01 and S02.

Two things come from the pseudo-code that `/prd` copied for S03 (decisions in `DECISIONS-LOG.md`):
- `tests/api/route-inventory.spec.ts` is pseudo-code of card ST-PLT01-001-BE-16 with no test suite, so it is excluded by name from the baseline run. Plain `npm test` reports it as "No test suite found" until that card is built.
- The five repository folders (idempotency-record, outbox-entry, credential, session, audit-entry) hold only `contract.ts`; the structure check (B5) wants `database.ts` and `index.ts` too. Each is listed in `structure-allowlist.json` with the card that builds it; the card's task removes the entry. An empty `.gitkeep` in `apps/scheduler-job/src/services` was deleted (G5).
Logs: `npm-test.log`, `npm-test-e2e.log`, `lint-structure.log` in this folder.
