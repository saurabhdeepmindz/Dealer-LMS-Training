# @lld EPIC-CUS-01 v0.1
# @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
# @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/infra/monitoring/sms-dead-letter-alarm.tf
# @lld-synced v0.1
# @status pseudo
# @subtask ST-CUS01-011-IN-01
# @story US-CUS01-011
# @contract none
# @slice 11  @action new  @kind infra

# Class RTM: ST-CUS01-011-IN-01 | US-CUS01-011 | none | criteria none of its own (platform controls apply)
# @class SmsDeadLetterAlarm
# In plain words: Raises an alarm when text messages reach the dead-letter queue, so that nobody has to look for the fault.
# @dependencies none beyond the platform base
# Limits: class within 250 lines, each method within 30 lines (LLD section 6).

# TODO: 1 Alarm when one or more entries of effect sms.send-code are in the dead-letter state (threshold suggested: 1 in 5 minutes).
# TODO: 2 The alarm names the tenant and the count only; no number and no code.
