# STANDBY DEP-18: Hand-overs between DLR (Dealer dashboard) and CUS (Customer journey)

Standby sprint plan. It is a plan, not a release: no release or sprint number is given until `/prd` makes it.

## Trigger

- Module DLR and module CUS are both in state Built (release gate Go for the last story of each).
- `trigger_check.py` shows the row DEP-18 as READY. The owner says go ahead; the status becomes `triggered`.

## Scope

- Modules: DLR (needs, built later) and CUS (gives, built earlier). Hand-overs of both directions are listed.
- Hand-overs: 3 (0 with a named IT journey, 3 gap, 0 waiting for a later phase or an unwritten epic, 0 platform controls proved by security tests). Source: `docs/coverage/INTEGRATION-MATRIX-v0.1.md`.
- IT journeys (ids issued in the matrix; none is invented here): none issued yet.
- Epics touched: EPIC-CUS-03, EPIC-CUS-06, EPIC-DLR-01.

Hand-overs:

| Hand-over | From | To | Interface | Status | IT journey or test state |
|---|---|---|---|---|---|
| HO-155 | EPIC-DLR-01 | EPIC-CUS-03 | Progress data for the funnel | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-156 | EPIC-DLR-01 | EPIC-CUS-06 | Assessment data for the funnel and the score | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-159 | EPIC-DLR-01 | Programme progress and assessment data (EPIC-CUS-03, EPIC-CUS-06) | Source of sign-ins, started, completed and assessed counts. | INTERNAL-CONFIRMED | GAP (no IT id yet) |

Stand-ins to remove:

- None named in the matrix; the Task 0 check below confirms it.

Gaps to close here (3 hand-overs with no IT id): HO-155, HO-156, HO-159. Each needs an IT journey or a recorded reason; the id is issued by re-issuing the integration matrix, not in this file.

## Work

1. Task 0 baseline: the whole suites of DLR and CUS run green before any change (unit, API, access, S security, journeys).
2. Tests first: write the IT journeys named above and the journeys for the gap hand-overs; they fail for the right reason.
3. Build the missing glue (interface calls, events, screen links) for the listed hand-overs and remove the stand-ins above.
4. Closing regression: both module suites again, plus the W journeys that cross this pair.
5. RTM: record the IT results in both RTM files (`maintain-rtm`); update the integration matrix.
6. Release gate: defect gate (no open S1 or S2 in either module).

## Exit

- Every IT journey above passes in the test environment; no stand-in of the list is left on.
- Every gap hand-over has an IT journey that passes or an owner-accepted reason with a date.
- No open S1 or S2 defect in DLR or CUS.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
