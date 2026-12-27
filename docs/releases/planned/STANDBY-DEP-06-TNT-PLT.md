# STANDBY DEP-06: Hand-overs between TNT (Tenants) and PLT (Platform)

Standby sprint plan. It is a plan, not a release: no release or sprint number is given until `/prd` makes it.

## Trigger

- Module TNT and module PLT are both in state Built (release gate Go for the last story of each).
- `trigger_check.py` shows the row DEP-06 as READY. The owner says go ahead; the status becomes `triggered`.

## Scope

- Modules: TNT (needs, built later) and PLT (gives, built earlier). Hand-overs of both directions are listed.
- Hand-overs: 8 (0 with a named IT journey, 3 gap, 0 waiting for a later phase or an unwritten epic, 5 platform controls proved by security tests). Source: `docs/coverage/INTEGRATION-MATRIX-v0.1.md`.
- IT journeys (ids issued in the matrix; none is invented here): none issued yet.
- Epics touched: EPIC-PLT-01, EPIC-PLT-02, EPIC-TNT-01, EPIC-TNT-02.

Hand-overs:

| Hand-over | From | To | Interface | Status | IT journey or test state |
|---|---|---|---|---|---|
| HO-201 | EPIC-PLT-02 | EPIC-TNT-01 | Tenant creation and lifecycle used to put a tenant into service by configuration | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-210 | EPIC-PLT-02 | Tenant operations (EPIC-TNT-01) | Tenant creation and settings used for onboarding by configuration. | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-267 | EPIC-TNT-01 | EPIC-PLT-01 | Shared security controls reused (guards, validation, session, audit, error body, headers) | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-268 | EPIC-TNT-01 | EPIC-PLT-01 | Role guards, tenant filter, audit, idempotency, session end | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-273 | EPIC-TNT-01 | Audit log (EPIC-PLT-01) | Every tenant change is recorded. | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-274 | EPIC-TNT-01 | Models and limits (API-PLT-09, API-PLT-11) | Summaries and links on the tenant page; owned by another epic. | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-275 | EPIC-TNT-02 | EPIC-PLT-01 | Shared security controls reused (guards, validation, session, audit, error body, headers) | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-279 | EPIC-TNT-02 | EPIC-PLT-01 | Role guard, tenant isolation, audit log, secrets store, standard error body | INTERNAL-CONFIRMED | platform control, proved by S tests |

Stand-ins to remove:

- None named in the matrix; the Task 0 check below confirms it.

Gaps to close here (3 hand-overs with no IT id): HO-201, HO-210, HO-274. Each needs an IT journey or a recorded reason; the id is issued by re-issuing the integration matrix, not in this file.

## Work

1. Task 0 baseline: the whole suites of TNT and PLT run green before any change (unit, API, access, S security, journeys).
2. Tests first: write the IT journeys named above and the journeys for the gap hand-overs; they fail for the right reason.
3. Build the missing glue (interface calls, events, screen links) for the listed hand-overs and remove the stand-ins above.
4. Closing regression: both module suites again, plus the W journeys that cross this pair.
5. RTM: record the IT results in both RTM files (`maintain-rtm`); update the integration matrix.
6. Release gate: defect gate (no open S1 or S2 in either module).

## Exit

- Every IT journey above passes in the test environment; no stand-in of the list is left on.
- Every gap hand-over has an IT journey that passes or an owner-accepted reason with a date.
- No open S1 or S2 defect in TNT or PLT.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
