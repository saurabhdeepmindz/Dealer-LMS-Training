# @lld EPIC-PLT-02 v0.1
# @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/transport-encryption/main.tf
# @lld-synced v0.1
# @status pseudo
# @subtask ST-PLT02-004-IN-05
# @story US-PLT02-004
# @contract none (platform)
# @slice 4  @action new  @kind infra

# Class RTM: ST-PLT02-004-IN-05 | US-PLT02-004 | none (platform) | criteria none of its own (platform controls apply)
# @class TransportAndEncryption
# @owasp A02 AC-SEC-PLT02-X-05
# Control (A02): It is redirected or refused; storage, database and backups are encrypted at rest [New: applies the PLT-01 baselines to the AWS resources of the environments]
# In plain words: Infrastructure code, not application code. Forces https and encryption at rest in every environment.
# @dependencies PLT-01 slice 14 baselines (other epic or framework)
# Limits: class within 250 lines, each method within 30 lines (LLD section 6).

# TODO: 1 Plain HTTP is redirected or refused at the load balancer and the delivery network; storage, database and backups are encrypted at rest with a key from the key service. Applies the baselines of PLT-01 slice 14 (TlsBaseline, EncryptionBaseline) to these resources.
