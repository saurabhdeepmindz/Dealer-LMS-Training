# STANDBY DEP-24: Hand-overs between INT (Integrations: public API, connectors) and CUS (Customer journey)

Standby sprint plan. It is a plan, not a release: no release or sprint number is given until `/prd` makes it.

## Trigger

- Module INT and module CUS are both in state Built (release gate Go for the last story of each).
- `trigger_check.py` shows the row DEP-24 as READY. The owner says go ahead; the status becomes `triggered`.

## Scope

- Modules: INT (needs, built later) and CUS (gives, built earlier). Hand-overs of both directions are listed.
- Hand-overs: 3 (0 with a named IT journey, 2 gap, 1 waiting for a later phase or an unwritten epic, 0 platform controls proved by security tests). Source: `docs/coverage/INTEGRATION-MATRIX-v0.1.md`.
- IT journeys (ids issued in the matrix; none is invented here): none issued yet.
- Epics touched: EPIC-CUS-01, EPIC-CUS-04, EPIC-INT-02.

Hand-overs:

| Hand-over | From | To | Interface | Status | IT journey or test state |
|---|---|---|---|---|---|
| HO-005 | IBW1 step s6: W14 | W5 | Hand-over of the result of W14 to W5 | INTERNAL-CONFIRMED | later phase or other side not built |
| HO-179 | EPIC-INT-02 | EPIC-CUS-01 | Customer registration and one-time code (the text message connector is used here; customers register themselves in the MVP, FR-011) | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-180 | EPIC-INT-02 | EPIC-CUS-04 | Speech and answer connector used by the assistant window | INTERNAL-CONFIRMED | GAP (no IT id yet) |

Stand-ins to remove:

- HO-005 (W5): the side not yet built is replaced by a stub or fixture in the journeys of the module built first; switch it off and run the real call. Matrix reason: A later-phase workflow is on one side; the journey is Coming soon.

Gaps to close here (2 hand-overs with no IT id): HO-179, HO-180. Each needs an IT journey or a recorded reason; the id is issued by re-issuing the integration matrix, not in this file.

## Work

1. Task 0 baseline: the whole suites of INT and CUS run green before any change (unit, API, access, S security, journeys).
2. Tests first: write the IT journeys named above and the journeys for the gap hand-overs; they fail for the right reason.
3. Build the missing glue (interface calls, events, screen links) for the listed hand-overs and remove the stand-ins above.
4. Closing regression: both module suites again, plus the W journeys that cross this pair.
5. RTM: record the IT results in both RTM files (`maintain-rtm`); update the integration matrix.
6. Release gate: defect gate (no open S1 or S2 in either module).

## Exit

- Every IT journey above passes in the test environment; no stand-in of the list is left on.
- Every gap hand-over has an IT journey that passes or an owner-accepted reason with a date.
- No open S1 or S2 defect in INT or CUS.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
