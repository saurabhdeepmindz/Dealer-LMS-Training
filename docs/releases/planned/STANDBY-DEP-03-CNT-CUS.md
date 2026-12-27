# STANDBY DEP-03: Hand-overs between CNT (Content) and CUS (Customer journey)

Standby sprint plan. It is a plan, not a release: no release or sprint number is given until `/prd` makes it.

## Trigger

- Module CNT and module CUS are both in state Built (release gate Go for the last story of each).
- `trigger_check.py` shows the row DEP-03 as READY. The owner says go ahead; the status becomes `triggered`.

## Scope

- Modules: CNT (needs, built later) and CUS (gives, built earlier). Hand-overs of both directions are listed.
- Hand-overs: 7 (5 with a named IT journey, 2 gap, 0 waiting for a later phase or an unwritten epic, 0 platform controls proved by security tests). Source: `docs/coverage/INTEGRATION-MATRIX-v0.1.md`.
- IT journeys (ids issued in the matrix; none is invented here): IT-CNT01-CUS03-01, IT-CNT03-CUS04-01, IT-CNT03-CUS05-01, IT-CNT04-CUS04-01, IT-CNT04-CUS05-01.
- Epics touched: EPIC-CNT-01, EPIC-CNT-02, EPIC-CNT-03, EPIC-CNT-04, EPIC-CUS-03, EPIC-CUS-04, EPIC-CUS-05.

Hand-overs:

| Hand-over | From | To | Interface | Status | IT journey or test state |
|---|---|---|---|---|---|
| HO-012 | IBW3 step s4: W13 | W7 | Hand-over of the result of W13 to W7 | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-033 | EPIC-CNT-01 | EPIC-CUS-03 | The customer app that shows the Published lessons | INTERNAL-CONFIRMED | IT-CNT01-CUS03-01 |
| HO-044 | EPIC-CNT-02 | EPIC-CUS-05 | The customer quiz that draws the questions | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-052 | EPIC-CNT-03 | EPIC-CUS-04 | Customer chat interface that reads this content | INTERNAL-CONFIRMED | IT-CNT03-CUS04-01 |
| HO-053 | EPIC-CNT-03 | EPIC-CUS-05 | Customer chat interface that reads this content | INTERNAL-CONFIRMED | IT-CNT03-CUS05-01 |
| HO-064 | EPIC-CNT-04 | EPIC-CUS-04 | Customer chat that plays the videos | INTERNAL-CONFIRMED | IT-CNT04-CUS04-01 |
| HO-065 | EPIC-CNT-04 | EPIC-CUS-05 | Customer chat that plays the videos | INTERNAL-CONFIRMED | IT-CNT04-CUS05-01 |

Stand-ins to remove:

- None named in the matrix; the Task 0 check below confirms it.

Gaps to close here (2 hand-overs with no IT id): HO-012, HO-044. Each needs an IT journey or a recorded reason; the id is issued by re-issuing the integration matrix, not in this file.

## Work

1. Task 0 baseline: the whole suites of CNT and CUS run green before any change (unit, API, access, S security, journeys).
2. Tests first: write the IT journeys named above and the journeys for the gap hand-overs; they fail for the right reason.
3. Build the missing glue (interface calls, events, screen links) for the listed hand-overs and remove the stand-ins above.
4. Closing regression: both module suites again, plus the W journeys that cross this pair.
5. RTM: record the IT results in both RTM files (`maintain-rtm`); update the integration matrix.
6. Release gate: defect gate (no open S1 or S2 in either module).

## Exit

- Every IT journey above passes in the test environment; no stand-in of the list is left on.
- Every gap hand-over has an IT journey that passes or an owner-accepted reason with a date.
- No open S1 or S2 defect in CNT or CUS.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
