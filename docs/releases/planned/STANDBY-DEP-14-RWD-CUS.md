# STANDBY DEP-14: Hand-overs between RWD (Rewards) and CUS (Customer journey)

Standby sprint plan. It is a plan, not a release: no release or sprint number is given until `/prd` makes it.

## Trigger

- Module RWD and module CUS are both in state Built (release gate Go for the last story of each).
- `trigger_check.py` shows the row DEP-14 as READY. The owner says go ahead; the status becomes `triggered`.

## Scope

- Modules: RWD (needs, built later) and CUS (gives, built earlier). Hand-overs of both directions are listed.
- Hand-overs: 5 (0 with a named IT journey, 4 gap, 1 waiting for a later phase or an unwritten epic, 0 platform controls proved by security tests). Source: `docs/coverage/INTEGRATION-MATRIX-v0.1.md`.
- IT journeys (ids issued in the matrix; none is invented here): none issued yet.
- Epics touched: EPIC-CUS-03, EPIC-CUS-06, EPIC-CUS-07, EPIC-RWD-01.

Hand-overs:

| Hand-over | From | To | Interface | Status | IT journey or test state |
|---|---|---|---|---|---|
| HO-008 | IBW2 step s4: W8 | W9 | Hand-over of the result of W8 to W9 | INTERNAL-CONFIRMED | later phase or other side not built |
| HO-214 | EPIC-RWD-01 | EPIC-CUS-03 | Stage completion that earns a tier | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-215 | EPIC-RWD-01 | EPIC-CUS-06 | Assessment pass that earns Tier 3 | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-216 | EPIC-RWD-01 | EPIC-CUS-07 | Certificate with child-helmet offer for Tier 3 (Hero proposal); signing function reused | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-222 | EPIC-RWD-01 | Programme stage completion (EPIC-CUS-03, API-PRG-06) | The event that earns a tier. | INTERNAL-CONFIRMED | GAP (no IT id yet) |

Stand-ins to remove:

- HO-008 (W9): the side not yet built is replaced by a stub or fixture in the journeys of the module built first; switch it off and run the real call. Matrix reason: A later-phase workflow is on one side; the journey is Coming soon.

Gaps to close here (4 hand-overs with no IT id): HO-214, HO-215, HO-216, HO-222. Each needs an IT journey or a recorded reason; the id is issued by re-issuing the integration matrix, not in this file.

## Work

1. Task 0 baseline: the whole suites of RWD and CUS run green before any change (unit, API, access, S security, journeys).
2. Tests first: write the IT journeys named above and the journeys for the gap hand-overs; they fail for the right reason.
3. Build the missing glue (interface calls, events, screen links) for the listed hand-overs and remove the stand-ins above.
4. Closing regression: both module suites again, plus the W journeys that cross this pair.
5. RTM: record the IT results in both RTM files (`maintain-rtm`); update the integration matrix.
6. Release gate: defect gate (no open S1 or S2 in either module).

## Exit

- Every IT journey above passes in the test environment; no stand-in of the list is left on.
- Every gap hand-over has an IT journey that passes or an owner-accepted reason with a date.
- No open S1 or S2 defect in RWD or CUS.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
