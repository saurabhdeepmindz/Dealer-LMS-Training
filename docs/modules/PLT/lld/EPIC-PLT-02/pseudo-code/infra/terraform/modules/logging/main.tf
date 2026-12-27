# @lld EPIC-PLT-02 v0.1
# @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/logging/main.tf
# @lld-synced v0.1
# @status pseudo
# @subtask ST-PLT02-010-IN-01
# @story US-PLT02-010
# @contract none (platform)
# @slice 10  @action new  @kind infra

# Class RTM: ST-PLT02-010-IN-01 | US-PLT02-010 | none (platform) | criteria none of its own (platform controls apply)
# @class EnvironmentLogStore
# @owasp A09 AC-SEC-PLT02-X-08
# Control (A09): They go to one store, cannot be changed by the services that write them, and are kept for the stated time (90 days) [New: applies the PLT-01 log store rule per environment]
# In plain words: Infrastructure code, not application code. Sets up the log store: append-only writing, 90 days kept, separate read role.
# @dependencies PLT-01 slice 13 LogStoreConfig (other epic or framework)
# Limits: class within 250 lines, each method within 30 lines (LLD section 6).

# TODO: 1 All services write to one log store; the writing role can only add lines; lines are kept 90 days; a separate role reads. This applies LogStoreConfig of PLT-01 slice 13 to the environments of slice 4.
