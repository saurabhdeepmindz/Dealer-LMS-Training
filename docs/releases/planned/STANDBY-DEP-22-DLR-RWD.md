# STANDBY DEP-22: Hand-overs between DLR (Dealer dashboard) and RWD (Rewards)

Standby sprint plan. It is a plan, not a release: no release or sprint number is given until `/prd` makes it.

## Trigger

- Module DLR and module RWD are both in state Built (release gate Go for the last story of each).
- `trigger_check.py` shows the row DEP-22 as READY. The owner says go ahead; the status becomes `triggered`.

## Scope

- Modules: DLR (needs, built later) and RWD (gives, built earlier). Hand-overs of both directions are listed.
- Hand-overs: 4 (0 with a named IT journey, 0 gap, 4 waiting for a later phase or an unwritten epic, 0 platform controls proved by security tests). Source: `docs/coverage/INTEGRATION-MATRIX-v0.1.md`.
- IT journeys (ids issued in the matrix; none is invented here): none issued yet.
- Epics touched: EPIC-DLR-01, EPIC-RWD-01.

Hand-overs:

| Hand-over | From | To | Interface | Status | IT journey or test state |
|---|---|---|---|---|---|
| HO-009 | IBW2 step s5: W9 | W10 | Hand-over of the result of W9 to W10 | INTERNAL-CONFIRMED | later phase or other side not built |
| HO-158 | EPIC-DLR-01 | EPIC-RWD-01 | Coupons and redemptions | INTERNAL-TBD-Future | later phase or other side not built |
| HO-160 | EPIC-DLR-01 | Coupons and redemptions (EPIC-RWD-01) | Source of coupon states, values, redeemer and date. | INTERNAL-TBD-Future | later phase or other side not built |
| HO-219 | EPIC-RWD-01 | EPIC-DLR-01 | Dealer dashboard, coupon tracking and the dealer console that hosts redemption | INTERNAL-TBD-Future | later phase or other side not built |

Stand-ins to remove:

- HO-009 (W10): the side not yet built is replaced by a stub or fixture in the journeys of the module built first; switch it off and run the real call. Matrix reason: A later-phase workflow is on one side; the journey is Coming soon.
- HO-158 (EPIC-RWD-01): the side not yet built is replaced by a stub or fixture in the journeys of the module built first; switch it off and run the real call. Matrix reason: TBD-Future: other side not built; assumed interface and trigger are in the epic.
- HO-160 (Coupons and redemptions (EPIC-RWD-01)): the side not yet built is replaced by a stub or fixture in the journeys of the module built first; switch it off and run the real call. Matrix reason: TBD-Future: other side not built; assumed interface and trigger are in the epic.
- HO-219 (EPIC-DLR-01): the side not yet built is replaced by a stub or fixture in the journeys of the module built first; switch it off and run the real call. Matrix reason: TBD-Future: other side not built; assumed interface and trigger are in the epic.

## Work

1. Task 0 baseline: the whole suites of DLR and RWD run green before any change (unit, API, access, S security, journeys).
2. Tests first: write the IT journeys named above and the journeys for the gap hand-overs; they fail for the right reason.
3. Build the missing glue (interface calls, events, screen links) for the listed hand-overs and remove the stand-ins above.
4. Closing regression: both module suites again, plus the W journeys that cross this pair.
5. RTM: record the IT results in both RTM files (`maintain-rtm`); update the integration matrix.
6. Release gate: defect gate (no open S1 or S2 in either module).

## Exit

- Every IT journey above passes in the test environment; no stand-in of the list is left on.
- Every gap hand-over has an IT journey that passes or an owner-accepted reason with a date.
- No open S1 or S2 defect in DLR or RWD.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
