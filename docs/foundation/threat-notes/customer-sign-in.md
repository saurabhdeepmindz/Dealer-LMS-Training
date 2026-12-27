<!--
  @lld EPIC-CUS-01 v0.1
  @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
  @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/docs/foundation/threat-notes/customer-sign-in.md
  @lld-synced v0.1
  @status pseudo
  @subtask ST-CUS01-004-IN-01
  @story US-CUS01-004
  @contract none
  @slice 4  @action new  @kind doc
-->

<!--
  Class RTM: ST-CUS01-004-IN-01 | US-CUS01-004 | none | criteria AC-SEC-CUS-01-X-03
  @class CustomerSignInThreatNote
  @owasp A04 AC-SEC-CUS-01-X-03
  Control (A04): A threat note lists code guessing, number harvesting and text message pumping with the control for each [Reuse ThreatNoteTemplate.copyFor (LLD-EPIC-PLT-01)]
  In plain words: A short document the build and the review use.
  @dependencies ThreatNoteTemplate.copyFor (LLD-EPIC-PLT-01, ST-PLT01-005-IN-01)
  Limits: class within 250 lines, each method within 30 lines (LLD section 6).
-->

TODO 1: Copy the platform threat note template and fill the three abuse cases: code guessing (5 tries, lock, 5 minute life), number harvesting (neutral answer, same time), text message pumping (30 second wait, 5 an hour, address limit). Reviewer signs once.
