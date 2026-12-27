# STANDBY DEP-20: Hand-overs between DLR (Dealer dashboard) and TEN (Tenant administration)

Standby sprint plan. It is a plan, not a release: no release or sprint number is given until `/prd` makes it.

## Trigger

- Module DLR and module TEN are both in state Built (release gate Go for the last story of each).
- `trigger_check.py` shows the row DEP-20 as READY. The owner says go ahead; the status becomes `triggered`.

## Scope

- Modules: DLR (needs, built later) and TEN (gives, built earlier). Hand-overs of both directions are listed.
- Hand-overs: 3 (0 with a named IT journey, 2 gap, 1 waiting for a later phase or an unwritten epic, 0 platform controls proved by security tests). Source: `docs/coverage/INTEGRATION-MATRIX-v0.1.md`.
- IT journeys (ids issued in the matrix; none is invented here): none issued yet.
- Epics touched: EPIC-DLR-01, EPIC-TEN-02, EPIC-TEN-03.

Hand-overs:

| Hand-over | From | To | Interface | Status | IT journey or test state |
|---|---|---|---|---|---|
| HO-010 | IBW3 step s2: W11 | W12 | Hand-over of the result of W11 to W12 | INTERNAL-CONFIRMED | later phase or other side not built |
| HO-153 | EPIC-DLR-01 | EPIC-TEN-02 | Dealers and the dealer link of each customer (QR code entry) | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-154 | EPIC-DLR-01 | EPIC-TEN-03 | Tenant-wide results that the dealer figures must add up to | INTERNAL-CONFIRMED | GAP (no IT id yet) |

Stand-ins to remove:

- HO-010 (W12): the side not yet built is replaced by a stub or fixture in the journeys of the module built first; switch it off and run the real call. Matrix reason: A later-phase workflow is on one side; the journey is Coming soon.

Gaps to close here (2 hand-overs with no IT id): HO-153, HO-154. Each needs an IT journey or a recorded reason; the id is issued by re-issuing the integration matrix, not in this file.

## Work

1. Task 0 baseline: the whole suites of DLR and TEN run green before any change (unit, API, access, S security, journeys).
2. Tests first: write the IT journeys named above and the journeys for the gap hand-overs; they fail for the right reason.
3. Build the missing glue (interface calls, events, screen links) for the listed hand-overs and remove the stand-ins above.
4. Closing regression: both module suites again, plus the W journeys that cross this pair.
5. RTM: record the IT results in both RTM files (`maintain-rtm`); update the integration matrix.
6. Release gate: defect gate (no open S1 or S2 in either module).

## Exit

- Every IT journey above passes in the test environment; no stand-in of the list is left on.
- Every gap hand-over has an IT journey that passes or an owner-accepted reason with a date.
- No open S1 or S2 defect in DLR or TEN.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
