# Decisions log, Sprint S03 (made during /dev, smallest sensible choice)

| Task | Choice | Why |
|---|---|---|
| 0 (PRD) | The copy script was run with `--only backend/` once per story (64 files, all "needs review 0"); the three cards that are not TypeScript (005-IN-01 threat note template, 005-IN-02 threat note check, 008-IN-01 Semgrep random rules) are written by their tasks from the pseudo-code path | Same as S01 and S02: the script copies only code files |
| 0 (PRD) | The cards are put in one build order across the six stories (a card after every card it calls; the closing card of each story after all other cards of its story); each story's placeholder task sits just before its first card | The six stories call each other's cards (release plan, S03 row), so story by story is not possible |
| 0 (baseline) | The baseline excludes the copied pseudo-code spec `tests/api/route-inventory.spec.ts` by name | It is pseudo-code of card ST-PLT01-001-BE-16 with no test suite yet, so vitest reports "No test suite found"; it is not an earlier test |
| 0 (baseline) | The five repository folders copied with only `contract.ts` are listed in `structure-allowlist.json` (rule B5, owner = the card that builds `database.ts` and `index.ts`); each card's task removes its entry. The `.gitkeep` of `apps/scheduler-job/src/services` was deleted | The structure check must pass at the baseline; the folders become complete when their cards are built. G5 forbids `.gitkeep` next to files (as in S02) |
