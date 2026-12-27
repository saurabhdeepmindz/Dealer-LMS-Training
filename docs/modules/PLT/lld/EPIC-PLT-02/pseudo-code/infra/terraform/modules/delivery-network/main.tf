# @lld EPIC-PLT-02 v0.1
# @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/delivery-network/main.tf
# @lld-synced v0.1
# @status pseudo
# @subtask ST-PLT02-007-IN-01
# @story US-PLT02-007
# @contract none (platform)
# @slice 7  @action new  @kind infra

# Class RTM: ST-PLT02-007-IN-01 | US-PLT02-007 | none (platform) | criteria none of its own (platform controls apply)
# @class DeliveryNetworkSettings
# In plain words: Infrastructure code, not application code. Configures the content delivery network in front of the video and file storage (the choice of provider is open, D-03).
# @dependencies TransportAndEncryption (ST-PLT02-004-IN-05)
# Limits: class within 250 lines, each method within 30 lines (LLD section 6).

# TODO: 1 Declare the origin as the storage bucket; the bucket is not public and only the network may read it.
# TODO: 2 Cache videos and files by path with a time stated in the settings; redirect or refuse plain HTTP (TransportAndEncryption).
# TODO: 3 A file address that expired answers with the standard error (FileAddressExpiredException of LLD-EPIC-CNT-01); this module only forwards.
