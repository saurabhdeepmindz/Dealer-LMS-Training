# Sprint S20.2 · decisions taken while building

| Date | Decision | Why |
|---|---|---|
| 29 Dec 2026 | Run the built apps with a small resolve hook for `@libs/*`, not a new dependency | tried; the back end compiles and loads as it is |
| 29 Dec 2026 | Health routes are plain server routes | no guard change and no change of the public route list for them |
| 29 Dec 2026 | Stand-ins are in one library behind one function | one place to refuse them outside `local`, one test over every name |
| 29 Dec 2026 | The sign-in cookie fault is a new defect, DEF-PLT-010, left **Open** | found while preparing proposal C; it was not in the approved list, so the owner decides at the gate |
| 29 Dec 2026 | Each application is composed in one typed wiring file (`apps/<app>/src/wiring/`), not by providers inside the libraries as proposal B worded it | the compiler then checks every dependency, and no library service changes |
| 29 Dec 2026 | Added `ioredis` 6.2.0 (exact version) as the cache client | S01 left the choice to the start-up wiring |
| 29 Dec 2026 | Local keys are derived from a secret seed (`LOCAL_KEY_SEED`) | the applications of one machine must read what another wrote |
| 29 Dec 2026 | The consent notice takes its tenant through an interceptor of the customer API | the controller's security test stays unchanged |
| 29 Dec 2026 | The refresh route no longer asks for a permission | the access token has expired by then; the session row is the proof |
| 29 Dec 2026 | A cookie change with no `Origin` header is refused; a POST without cookies is not covered by the origin rule | fail closed; sign-in by code needs the dealer token and the code |
| 29 Dec 2026 | The customer API registers the idle guard and then the plain session guard, as one guard | the idle guard alone does not put the session on the request, so the session read answered 404 |
| 29 Dec 2026 | The assessment library hands out ready-wired storage; its repositories stay private | the library's public door test forbids exporting them |
| 29 Dec 2026 | Local stand-ins added beyond the gate list: reply store, certificate file store, customer rights | the applications cannot start without them; each is refused outside `local` by the same test |
| 29 Dec 2026 | A local customer gets every permission the customer routes name, for the local tenant only | a customer id is new at each registration and no rights table exists yet |
| 29 Dec 2026 | The `test:e2e` step now boots an application through the shared host | the only test it ran belonged to the removed starter |
| 29 Dec 2026 | `tests/integration/refresh.int.ts` was written after its code | it passed on its first run, so it has no saved red run |
