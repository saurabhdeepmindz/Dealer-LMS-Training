# Sprint S20.2 · decisions taken while building

| Date | Decision | Why |
|---|---|---|
| 29 Dec 2026 | Run the built apps with a small resolve hook for `@libs/*`, not a new dependency | tried; the back end compiles and loads as it is |
| 29 Dec 2026 | Health routes are plain server routes | no guard change and no change of the public route list for them |
| 29 Dec 2026 | Stand-ins are in one library behind one function | one place to refuse them outside `local`, one test over every name |
| 29 Dec 2026 | The sign-in cookie fault is a new defect, DEF-PLT-010, left **Open** | found while preparing proposal C; it was not in the approved list, so the owner decides at the gate |
