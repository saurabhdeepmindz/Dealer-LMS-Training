# @lld EPIC-PLT-02 v0.1
# @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/main.tf
# @lld-synced v0.1
# @status pseudo
# @subtask ST-PLT02-004-IN-01
# @story US-PLT02-004
# @contract none (platform)
# @slice 4  @action new  @kind infra

# Class RTM: ST-PLT02-004-IN-01 | US-PLT02-004 | none (platform) | criteria none of its own (platform controls apply)
# @class InfrastructureModules
# In plain words: Infrastructure code, not application code. Holds the shared building blocks of the three environments: network, services, data, storage, queue, cache and key service.
# @dependencies EnvironmentStacks (ST-PLT02-004-IN-02)
# Limits: class within 250 lines, each method within 30 lines (LLD section 6).

# TODO: 1 Declare one module per block (network, services, data, storage, queue, cache, key service); each takes the environment name and tenant group as inputs.
# TODO: 2 No block holds an environment value; the values come from EnvironmentStacks, so dev, UAT and production differ only by input.
