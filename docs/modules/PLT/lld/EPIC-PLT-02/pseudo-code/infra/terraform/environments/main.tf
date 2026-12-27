# @lld EPIC-PLT-02 v0.1
# @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/environments/main.tf
# @lld-synced v0.1
# @status pseudo
# @subtask ST-PLT02-004-IN-02
# @story US-PLT02-004
# @contract none (platform)
# @slice 4  @action new  @kind infra

# Class RTM: ST-PLT02-004-IN-02 | US-PLT02-004 | none (platform) | criteria none of its own (platform controls apply)
# @class EnvironmentStacks
# In plain words: Infrastructure code, not application code. Composes the modules into dev, UAT and production, each with its own services and data.
# @dependencies InfrastructureModules.provision (ST-PLT02-004-IN-01); CostTags.tag (ST-PLT02-004-IN-08)
# Limits: class within 250 lines, each method within 30 lines (LLD section 6).

# TODO: 1 For each of dev, uat and production, call InfrastructureModules.provision with that environment's inputs; no service or database is shared between environments.
# TODO: 2 Keep one state file per environment; a change is planned with PlanCheck.run before it is applied.
