<!--
  @lld EPIC-TNT-01 v0.1
  @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
  @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/docs/runbooks/tenant-offboarding-runbook.md
  @lld-synced v0.1
  @status pseudo
  @subtask ST-TNT01-006-IN-01
  @story US-TNT01-006
  @contract none
  @slice 6  @action new  @kind doc
-->

<!--
  Class RTM: ST-TNT01-006-IN-01 | US-TNT01-006 | none | criteria AC-SEC-TNT01-44-06
  @class TenantOffboardingRunbook
  In plain words: Runbook for the deletion of an offboarded tenant's data.
  @dependencies OffboardingDeletionJob (ST-TNT01-006-BE-01)
  Limits: class within 250 lines, each method within 30 lines (LLD section 6).
-->

TODO 1: Write the order of the steps: stop access, wait for the deletion date, run OffboardingDeletionJob, check every erasure step is done.
TODO 2: Write how long backups keep data (set by the platform foundation) and how to prove deletion: the step list, the audit entry and the record that stays.
TODO 3: Mark the retention days as to confirm (TBD-TNT01-05).
