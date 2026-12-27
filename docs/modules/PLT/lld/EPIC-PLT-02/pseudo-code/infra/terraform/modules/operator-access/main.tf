# @lld EPIC-PLT-02 v0.1
# @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/operator-access/main.tf
# @lld-synced v0.1
# @status pseudo
# @subtask ST-PLT02-005-IN-06
# @story US-PLT02-005
# @contract none (platform)
# @slice 5  @action new  @kind infra

# Class RTM: ST-PLT02-005-IN-06 | US-PLT02-005 | none (platform) | criteria none of its own (platform controls apply)
# @class OperatorAccess
# @owasp A01 AC-SEC-PLT02-X-01
# Control (A01): Only platform operators change an environment, deploy or read production logs; other attempts are refused and logged [New: access rules of the cloud account, not application code]
# In plain words: Infrastructure code, not application code. Limits who may change an environment, deploy or read production logs.
# @dependencies PlatformPermissions (API side) (other epic or framework)
# Limits: class within 250 lines, each method within 30 lines (LLD section 6).

# TODO: 1 Only the platform operator group may change an environment, deploy or read production logs; every other attempt is refused by the cloud access rules and logged by the cloud's access trail.
