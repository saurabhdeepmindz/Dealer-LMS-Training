# @lld EPIC-PLT-02 v0.1
# @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/service-task/main.tf
# @lld-synced v0.1
# @status pseudo
# @subtask ST-PLT02-004-IN-03
# @story US-PLT02-004
# @contract none (platform)
# @slice 4  @action new  @kind infra

# Class RTM: ST-PLT02-004-IN-03 | US-PLT02-004 | none (platform) | criteria none of its own (platform controls apply)
# @class ServiceTaskSettings
# @owasp A05 AC-SEC-PLT02-X-03
# Control (A05): It does not run as the administrator user, holds only the cloud permissions it needs, and production has no debug or documentation endpoint and no default password [Reuse StartupCheck, SecureBootstrap (LLD-EPIC-PLT-01)]
# In plain words: Infrastructure code, not application code. Sets the least rights of every service task.
# @dependencies StartupCheck.run (LLD-EPIC-PLT-01, ST-PLT01-014-BE-04); SecureBootstrap.apply (LLD-EPIC-PLT-01, ST-PLT01-014-BE-05)
# Limits: class within 250 lines, each method within 30 lines (LLD section 6).

# TODO: 1 Each service runs as a non-administrator task role that holds only the cloud permissions it needs; production switches off debug and documentation routes and has no default password. The application side is checked at start by StartupCheck.run.
