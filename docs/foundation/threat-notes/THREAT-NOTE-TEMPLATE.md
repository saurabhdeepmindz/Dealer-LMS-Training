<!-- @file    THREAT-NOTE-TEMPLATE.md
@module  Docs
@lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
@lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
@pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/docs/foundation/threat-notes/THREAT-NOTE-TEMPLATE.md
@lld-synced   v0.1
@status       built
@subtask ST-PLT01-005-IN-01
@story   US-PLT01-005
@contract none
@author  Platform team
@version 0.1.0
@since   2026-12-27

ThreatNoteTemplate: (document). Status steps, repeated actions and threat notes. In plain words: Copy for each sensitive flow of the epic: sign-in, signing, money, reassignment, upload, public check.

@rtm      epic EPIC-PLT-01 | story US-PLT01-005 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-005-IN-01
@ac       AC-US-PLT01-005-03
@owasp A04 AC-SEC-PLT-23
@dependencies none (framework only)
-->

# Threat note: <flow name>

How to use this template: copy it to `docs/foundation/threat-notes/THREAT-NOTE-<flow>.md` (for example `THREAT-NOTE-sign-in.md`) when a sensitive flow is designed, and fill every part. A sensitive flow is one of: sign-in, signing, money, reassignment, upload, public check, or any flow where a wrong or hostile use does harm. The check `scripts/security-gates/check-threat-notes.cjs` reads each copy and refuses a note that has a missing part, no abuse case, no control, an abuse case with no control that answers it, or a control that answers an abuse case that is not written. Keep the note short: one page.

## Flow

| Item | Value |
|---|---|
| Flow | <name of the flow, for example sign-in> |
| Epic and story | <EPIC-... and US-...> |
| Who uses it | <roles> |
| What is protected | <data or action that must not be misused> |

## Abuse cases

One row per way the flow could be misused. Give each a number (A1, A2 ...).

| Abuse case | Who | How |
|---|---|---|
| A1 | <attacker, insider, or a user by mistake> | <what they do, in one sentence> |

## Controls

One row per control. `Answers` lists the abuse cases it stops (A1 ...). Name the criterion (AC-SEC-PLT-nn) and where it is built or tested.

| Control | Answers | Where it is built or tested |
|---|---|---|
| <control, for example the rate limit on the route> | A1 | <AC-SEC-PLT-nn, class or test id> |

## Residual risk

What is left after the controls, and why it is accepted or who will deal with it. Write "none" only if you checked.

## Review

| Item | Value |
|---|---|
| Written by | <name> |
| Reviewed by | <name> |
| Date | <date> |
