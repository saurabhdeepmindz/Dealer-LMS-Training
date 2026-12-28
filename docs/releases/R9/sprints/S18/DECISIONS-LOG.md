# Decisions log · Sprint S18

| Task | Decision | Why |
|---|---|---|
| 0 (PRD) | D1: pseudo-code copied with `--target source-code --layout nested`, controllers in module `assistant`: 13 + 6 + 8 = 27 files. The two language files were placed in `frontend/src/resources/{en,hi}/` (the copy made a folder named `{en,hi}`, which was removed). `index.ts` added to the three new component folders. | Project layout |
| 0 (PRD) | D2: the copied `app/(customer)/learn/[stage]/complete/page.tsx` skeleton was removed; its task creates it with the screen comparison entry. | Rule F20 failed (page with no screen comparison) and a page with no default export breaks `next build`. |
| 0 (PRD) | D3: test cases are written in the task of the card that owns each behaviour, not all in the first card. | Same as S17; the suite stays green between tasks. |
| 0 (PRD) | D4: front-end unit tests go to `frontend/tests/unit/cus03/*.spec.ts(x)`, not `*.test.tsx` beside the class as the cards say. | `vitest.config.mts` runs only `tests/unit/**/*.spec.ts(x)`; the card paths would never run. |
