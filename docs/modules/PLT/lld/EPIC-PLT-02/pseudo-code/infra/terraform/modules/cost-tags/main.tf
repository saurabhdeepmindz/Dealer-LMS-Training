# @lld EPIC-PLT-02 v0.1
# @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/cost-tags/main.tf
# @lld-synced v0.1
# @status pseudo
# @subtask ST-PLT02-004-IN-08
# @story US-PLT02-004
# @contract none (platform)
# @slice 4  @action new  @kind infra

# Class RTM: ST-PLT02-004-IN-08 | US-PLT02-004 | none (platform) | criteria none of its own (platform controls apply)
# @class CostTags
# In plain words: Infrastructure code, not application code. Tags every resource with environment, tenant group and service so that cost can be read per tenant group.
# @dependencies DeploymentRole (ST-PLT02-004-IN-06)
# Limits: class within 250 lines, each method within 30 lines (LLD section 6).

# TODO: 1 Set default tags environment, tenantGroup and service at the provider level so that no resource is left untagged.
# TODO: 2 DeploymentRole limits the pipeline to resources that carry the platform tag, so these tags are also a safety rule.
