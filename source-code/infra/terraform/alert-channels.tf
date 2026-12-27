# @file    alert-channels.tf
# @module  Infra
# @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
# @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/alert-channels.tf
# @lld-synced   v0.1
# @status       pseudo
# @subtask ST-PLT01-013-IN-03
# @story   US-PLT01-013
# @contract none
# @author  Platform team
# @version 0.1.0
# @since   2026-12-27
#
# AlertChannels: (two channels). Alerts, one log store, incident plan. In plain words: Helps the platform keep this promise: Given repeated failures, when the stated threshold is passed, then an alert is raised to the named owner.

# class AlertChannels
# AlertChannels: (two channels). Alerts, one log store, incident plan.
# In plain words: one alert topic with two channels, the owner e-mail contact and a chat web hook. The contact is an open point of the epic (TBD-PLT01-03), so both are variables.
#
# @rtm      epic EPIC-PLT-01 | story US-PLT01-013 | workflow none | frd FR-009.4 | contract none | subtask ST-PLT01-013-IN-03
# @story    US-PLT01-013
# @subtask  ST-PLT01-013-IN-03
# @contract none
# @ac       AC-US-PLT01-013-01
# @dependencies log-store.tf (key variable)

variable "alert_owner_email" {
  description = "E-mail contact of the named alert owner (delivery team operations; open point TBD-PLT01-03)."
  type        = string

  validation {
    condition     = length(var.alert_owner_email) > 0
    error_message = "The alert owner contact must be given."
  }
}

variable "alert_webhook_url" {
  description = "Chat web hook that receives the same alert. Secret: set outside the repository."
  type        = string
  sensitive   = true
}

# method (settings, rules or document)
# AlertChannels: Make AC-SEC-PLT-57 true: Given repeated failures, when the stated threshold is passed, then an alert is raised to the named owner.
# In plain words: the alarm publishes to this topic; both channels receive it.
#
# @story    US-PLT01-013
# @subtask  ST-PLT01-013-IN-03
# @contract none
# @ac       AC-US-PLT01-013-01
resource "aws_sns_topic" "security_alerts" {
  name              = "dealer-lms-${var.environment}-security-alerts"
  kms_master_key_id = var.log_kms_key_arn
}

resource "aws_sns_topic_subscription" "owner_email" {
  topic_arn = aws_sns_topic.security_alerts.arn
  protocol  = "email"
  endpoint  = var.alert_owner_email
}

resource "aws_sns_topic_subscription" "chat_webhook" {
  topic_arn = aws_sns_topic.security_alerts.arn
  protocol  = "https"
  endpoint  = var.alert_webhook_url
}
