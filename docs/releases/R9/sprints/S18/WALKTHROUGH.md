# Walkthrough · Sprint S18 · Release R9

28 Dec 2026. What was built, how to see it, and what is left for the owner.

## What was built

| Story | What a user gets |
|---|---|
| US-CUS03-011 | The stage-complete screen (CUS-08): what was seen, the three stages with their state, and one button to the next step. After the quiz stage it shows the result instead. |
| US-CUS04-001 | Server side of opening the assistant window (`POST /api/customer/v1/assistant/window`): character, welcome, suggested questions. |
| US-CUS04-002 | Server side of listing and matching questions (`GET /api/customer/v1/assistant/questions`). |

The chat screen and the chat service are another code base and are not part of this sprint.

## How it fits together

- **Back end.** New library `libs/assistant` (ports, services, limits) and two controllers in `apps/customer-api`. The stores behind the ports are not bound yet: the tests use in-memory stand-ins.
- **Front end.** `features/programme/components/StageCompletePage` reads API-PRG-06 and draws the page from two small parts (the completion mark and the stage row). Route: `/learn/[stage]/complete`.
- **Coming soon.** The quiz is a later release. Its buttons and `/assessment` open `/coming-soon?feature=quiz`. Register: `docs/modules/CUS/HF-MAP.md`.

## Checks

See `test-results/summary.md`. In short: all tests pass twice, 14 of 14 screen states are within 0.5 % of their mock-ups, no new security finding.

## To confirm (decisions taken as suggestions)

Listed with reasons in `DECISIONS-LOG.md`. The ones that matter most:

1. The quiz result of API-PRG-06 gained an optional field `total`.
2. The review note drawn on the Assessment mock-up is left out of the screen comparison.
3. The guide sentences are fixed front-end text; they should become tenant content.
4. A request without sign-in (401) writes no security-log entry (platform rule), while AC-SEC-CUS-10-01 asks for one.
5. API-AST-02 has no language field.
6. The assistant limits, permission name and rate limits are suggested values.

## Known gaps

- DEF-CUS-033: the header logo letter differs from the mock-ups (S4).
- DEF-CUS-034: front-end lint errors in older files, so `scripts/check.sh` fails (S4).
- Stories were built in Storybook but not compared with the mock-ups one by one.
