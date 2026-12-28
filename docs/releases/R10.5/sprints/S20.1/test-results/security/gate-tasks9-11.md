# Security gate · S20.1 tasks 9 to 11 (proposals, one note)

29 Dec 2026. No product code on main changed.

| Check | Result |
|---|---|
| Trial of the proposed change (throwaway worktree, removed) | integration 31 of 31; unit 3815 of 3826, the 11 failures are cases of the old session repository spec; runtime audit 0 |
| Semgrep on the proposal files | see `semgrep-tasks9-11.log` |
| Secrets | no password in the proposal files |

**Found while proposing** (questions Q1, Q2, Q4 of the fix header): cross-tenant jobs see no rows under forced row-level security; one security test builds a repository on a fake SQL runner; a foreign key is not tenant-scoped.
