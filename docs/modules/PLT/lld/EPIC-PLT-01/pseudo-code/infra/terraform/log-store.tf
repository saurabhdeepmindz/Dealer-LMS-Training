# @file    log-store.tf
# @module  Infra
# @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
# @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/log-store.tf
# @lld-synced   v0.1
# @status       pseudo
# @subtask ST-PLT01-013-IN-01
# @story   US-PLT01-013
# @contract none
# @author  Platform team
# @version 0.1.0
# @since   2026-12-27
#
# LogStoreConfig: (settings). Alerts, one log store, incident plan. In plain words: All logs to one store, write-only for services, kept for the stated days.

# class LogStoreConfig
# LogStoreConfig: (settings). Alerts, one log store, incident plan.
# In plain words: All logs to one store, write-only for services, kept for the stated days.
#
# @rtm      epic EPIC-PLT-01 | story US-PLT01-013 | workflow none | frd FR-009.4 | contract none | subtask ST-PLT01-013-IN-01
# @story    US-PLT01-013
# @subtask  ST-PLT01-013-IN-01
# @contract none
# @ac       AC-US-PLT01-013-02
# @owasp A09 AC-SEC-PLT-58
# @dependencies none (framework only)

# method applyRetention
# LogStoreConfig.applyRetention: All logs to one store, write-only for services, kept for the stated days
# In plain words: All logs to one store, write-only for services, kept for the stated days
#
# @story    US-PLT01-013
# @subtask  ST-PLT01-013-IN-01
# @contract none
# @ac       AC-US-PLT01-013-02
# TODO: 1 Make the control true (A09 AC-SEC-PLT-58): All logs to one store, write-only for services, kept for the stated days
