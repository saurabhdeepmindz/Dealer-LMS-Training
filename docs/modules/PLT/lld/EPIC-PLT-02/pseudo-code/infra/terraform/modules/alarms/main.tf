# @lld EPIC-PLT-02 v0.1
# @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/alarms/main.tf
# @lld-synced v0.1
# @status pseudo
# @subtask ST-PLT02-011-IN-01
# @story US-PLT02-011
# @contract none (platform)
# @slice 11  @action new  @kind infra

# Class RTM: ST-PLT02-011-IN-01 | US-PLT02-011 | none (platform) | criteria none of its own (platform controls apply)
# @class PlatformAlarmRules
# In plain words: An infrastructure item that raises an alarm so that nobody has to look for the fault.
# @dependencies AlarmConditionList.names (ST-PLT02-011-BE-01); MetricsPublisher.count (ST-PLT02-010-BE-02)
# Limits: class within 250 lines, each method within 30 lines (LLD section 6).

# TODO: 1 One alarm per named condition: high rate of server errors, slow 95th percentile, repeated task restarts, a message in a dead-letter queue, database load or storage near its limit, failed certificate jobs, failed code sends, language-model errors, delivery-network errors. Each has a threshold and a metric name from AlarmConditionList.
