# STANDBY DEP-26: Hand-overs between INT (Integrations: public API, connectors) and TEN (Tenant administration)

Standby sprint plan. It is a plan, not a release: no release or sprint number is given until `/prd` makes it.

## Trigger

- Module INT and module TEN are both in state Built (release gate Go for the last story of each).
- `trigger_check.py` shows the row DEP-26 as READY. The owner says go ahead; the status becomes `triggered`.

## Scope

- Modules: INT (needs, built later) and TEN (gives, built earlier). Hand-overs of both directions are listed.
- Hand-overs: 1 (0 with a named IT journey, 1 gap, 0 waiting for a later phase or an unwritten epic, 0 platform controls proved by security tests). Source: `docs/coverage/INTEGRATION-MATRIX-v0.1.md`.
- IT journeys (ids issued in the matrix; none is invented here): none issued yet.
- Epics touched: .

Hand-overs:

| Hand-over | From | To | Interface | Status | IT journey or test state |
|---|---|---|---|---|---|
| HO-015 | IBW5 step s2: W4 | W15 | Hand-over of the result of W4 to W15 | INTERNAL-CONFIRMED | GAP (no IT id yet) |

Stand-ins to remove:

- None named in the matrix; the Task 0 check below confirms it.

Gaps to close here (1 hand-overs with no IT id): HO-015. Each needs an IT journey or a recorded reason; the id is issued by re-issuing the integration matrix, not in this file.

## Work

1. Task 0 baseline: the whole suites of INT and TEN run green before any change (unit, API, access, S security, journeys).
2. Tests first: write the IT journeys named above and the journeys for the gap hand-overs; they fail for the right reason.
3. Build the missing glue (interface calls, events, screen links) for the listed hand-overs and remove the stand-ins above.
4. Closing regression: both module suites again, plus the W journeys that cross this pair.
5. RTM: record the IT results in both RTM files (`maintain-rtm`); update the integration matrix.
6. Release gate: defect gate (no open S1 or S2 in either module).

## Exit

- Every IT journey above passes in the test environment; no stand-in of the list is left on.
- Every gap hand-over has an IT journey that passes or an owner-accepted reason with a date.
- No open S1 or S2 defect in INT or TEN.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
