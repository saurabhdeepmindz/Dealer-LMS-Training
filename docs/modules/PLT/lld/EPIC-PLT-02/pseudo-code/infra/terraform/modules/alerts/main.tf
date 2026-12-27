# @lld EPIC-PLT-02 v0.1
# @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/alerts/main.tf
# @lld-synced v0.1
# @status pseudo
# @subtask ST-PLT02-011-IN-02
# @story US-PLT02-011
# @contract none (platform)
# @slice 11  @action new  @kind infra

# Class RTM: ST-PLT02-011-IN-02 | US-PLT02-011 | none (platform) | criteria none of its own (platform controls apply)
# @class AlertRouting
# @owasp A09 AC-SEC-PLT02-X-09
# Control (A09): An alert goes to the named owner in operations [Reuse SecurityEventEmitter (LLD-EPIC-PLT-01)]
# In plain words: An infrastructure item that raises an alarm so that nobody has to look for the fault. Others use it: Delivery team operations e-mail first; customer contacts later (TBD-PLT02-07)
# @dependencies PLT-01 slice 13 AlertChannels (other epic or framework); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01)
# Limits: class within 250 lines, each method within 30 lines (LLD section 6).

# TODO: 1 On a threshold passed or a dead-letter message, send to the named owner in operations (e-mail and messaging channel); repeated failures escalate to the next owner; if one channel fails the second is used. Uses AlertChannels of PLT-01 slice 13.
