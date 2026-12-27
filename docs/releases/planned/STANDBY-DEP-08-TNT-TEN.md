# STANDBY DEP-08: Hand-overs between TNT (Tenants) and TEN (Tenant administration)

Standby sprint plan. It is a plan, not a release: no release or sprint number is given until `/prd` makes it.

## Trigger

- Module TNT and module TEN are both in state Built (release gate Go for the last story of each).
- `trigger_check.py` shows the row DEP-08 as READY. The owner says go ahead; the status becomes `triggered`.

## Scope

- Modules: TNT (needs, built later) and TEN (gives, built earlier). Hand-overs of both directions are listed.
- Hand-overs: 7 (1 with a named IT journey, 6 gap, 0 waiting for a later phase or an unwritten epic, 0 platform controls proved by security tests). Source: `docs/coverage/INTEGRATION-MATRIX-v0.1.md`.
- IT journeys (ids issued in the matrix; none is invented here): IT-TEN01-TNT02-01.
- Epics touched: EPIC-TEN-01, EPIC-TEN-02, EPIC-TNT-01, EPIC-TNT-02.

Hand-overs:

| Hand-over | From | To | Interface | Status | IT journey or test state |
|---|---|---|---|---|---|
| HO-002 | IBW1 step s3: W3 | W4 | Hand-over of the result of W3 to W4 | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-013 | IBW4 step s2: W2 | W12 | Hand-over of the result of W2 to W12 | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-014 | IBW4 step s3: W12 | W2 | Hand-over of the result of W12 to W2 | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-234 | EPIC-TEN-01 | EPIC-TNT-01 | Tenant and its first administrator | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-238 | EPIC-TEN-01 | EPIC-TNT-02 | Voice conversation length default and the fallback limit | INTERNAL-CONFIRMED | IT-TEN01-TNT02-01 |
| HO-246 | EPIC-TEN-02 | EPIC-TNT-01 | The tenant record the dealers belong to | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-280 | EPIC-TNT-02 | EPIC-TEN-01 | Tenant sets the voice conversation length and the fallback switch in its programme settings | INTERNAL-CONFIRMED | GAP (no IT id yet) |

Stand-ins to remove:

- None named in the matrix; the Task 0 check below confirms it.

Gaps to close here (6 hand-overs with no IT id): HO-002, HO-013, HO-014, HO-234, HO-246, HO-280. Each needs an IT journey or a recorded reason; the id is issued by re-issuing the integration matrix, not in this file.

## Work

1. Task 0 baseline: the whole suites of TNT and TEN run green before any change (unit, API, access, S security, journeys).
2. Tests first: write the IT journeys named above and the journeys for the gap hand-overs; they fail for the right reason.
3. Build the missing glue (interface calls, events, screen links) for the listed hand-overs and remove the stand-ins above.
4. Closing regression: both module suites again, plus the W journeys that cross this pair.
5. RTM: record the IT results in both RTM files (`maintain-rtm`); update the integration matrix.
6. Release gate: defect gate (no open S1 or S2 in either module).

## Exit

- Every IT journey above passes in the test environment; no stand-in of the list is left on.
- Every gap hand-over has an IT journey that passes or an owner-accepted reason with a date.
- No open S1 or S2 defect in TNT or TEN.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
