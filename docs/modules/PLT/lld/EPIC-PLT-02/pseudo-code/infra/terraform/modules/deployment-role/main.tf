# @lld EPIC-PLT-02 v0.1
# @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/deployment-role/main.tf
# @lld-synced v0.1
# @status pseudo
# @subtask ST-PLT02-004-IN-06
# @story US-PLT02-004
# @contract none (platform)
# @slice 4  @action new  @kind infra

# Class RTM: ST-PLT02-004-IN-06 | US-PLT02-004 | none (platform) | criteria none of its own (platform controls apply)
# @class DeploymentRole
# @owasp A05 AC-SEC-PLT02-X-07
# Control (A05): It can change only the resources of the platform in the customer's account and not other parts of the account [New: cloud access role of the pipeline]
# In plain words: Infrastructure code, not application code. Limits what the pipeline's cloud role can change.
# @dependencies CostTags.tag (ST-PLT02-004-IN-08)
# Limits: class within 250 lines, each method within 30 lines (LLD section 6).

# TODO: 1 The role the pipeline assumes can change only resources tagged for this platform in the customer account, nothing else in the account.
