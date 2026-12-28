<!--
  @lld EPIC-CUS-04 v0.1
  @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
  @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/docs/foundation/threat-notes/THREAT-NOTE-assistant.md
  @lld-synced v0.1
  @status pseudo
  @subtask ST-CUS04-015-IN-01
  @story US-CUS04-015
  @contract none (document)
  @slice 15  @action new  @kind doc
-->

<!--
  Class RTM: ST-CUS04-015-IN-01 | US-CUS04-015 | none (document) | criteria none of its own (platform controls apply)
  @class AssistantThreatNote
  @owasp A04 AC-SEC-CUS-04-X-01
  Control (A04): A threat note for the assistant exists with the control for each abuse case [Reuse ThreatNoteTemplate (LLD-EPIC-PLT-01)]
  In plain words: A short document the build and the review use.
  @dependencies ThreatNoteTemplate (LLD-EPIC-PLT-01, ST-PLT01-005-IN-01)
  Limits: class within 250 lines, each method within 30 lines (LLD section 6).
-->

TODO 1: One short note from ThreatNoteTemplate for the assistant: abuse cases (prompt injection, flooding, personal data in questions) and the control that answers each (guardrails on typed and spoken input, rate limit, masking, fail-closed hand-off).
