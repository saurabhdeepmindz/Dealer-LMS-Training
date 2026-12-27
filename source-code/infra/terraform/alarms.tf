# @file    alarms.tf
# @module  Infra
# @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
# @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/alarms.tf
# @lld-synced   v0.1
# @status       built
# @subtask ST-PLT01-013-IN-02
# @story   US-PLT01-013
# @contract none
# @author  Platform team
# @version 0.1.0
# @since   2026-12-27
#
# AlarmRules: (alarms). Alerts, one log store, incident plan. In plain words: Helps the platform keep this promise: Given repeated failures, when the stated threshold is passed, then an alert is raised to the named owner.

# class AlarmRules
# AlarmRules: (alarms). Alerts, one log store, incident plan.
# In plain words: counts the security event lines that SecurityEventEmitter writes and raises an alert when the count passes the threshold.
#
# @rtm      epic EPIC-PLT-01 | story US-PLT01-013 | workflow none | frd FR-009.4 | contract none | subtask ST-PLT01-013-IN-02
# @story    US-PLT01-013
# @subtask  ST-PLT01-013-IN-02
# @contract none
# @ac       AC-US-PLT01-013-01
# @dependencies log-store.tf (log group), alert-channels.tf (alert topic)

variable "security_event_threshold" {
  description = "Security events in one window that raise the alert (suggested value of the baseline: 10)."
  type        = number
  default     = 10

  validation {
    condition     = var.security_event_threshold >= 1
    error_message = "The threshold must be at least 1."
  }
}

variable "security_event_window_seconds" {
  description = "Length of the counting window in seconds (suggested: 300)."
  type        = number
  default     = 300
}

# method (settings, rules or document)
# AlarmRules: Make AC-SEC-PLT-57 true: Given repeated failures, when the stated threshold is passed, then an alert is raised to the named owner.
# In plain words: the filter counts every line whose message is the marker written by SecurityEventEmitter.
#
# @story    US-PLT01-013
# @subtask  ST-PLT01-013-IN-02
# @contract none
# @ac       AC-US-PLT01-013-01
resource "aws_cloudwatch_log_metric_filter" "security_events" {
  name           = "dealer-lms-${var.environment}-security-events"
  log_group_name = aws_cloudwatch_log_group.platform.name
  pattern        = "{ $.message = \"security_event\" }"

  metric_transformation {
    name          = "SecurityEvents"
    namespace     = "DealerLms/Security"
    value         = "1"
    default_value = "0"
  }
}

resource "aws_cloudwatch_metric_alarm" "repeated_failures" {
  alarm_name          = "dealer-lms-${var.environment}-repeated-security-failures"
  alarm_description   = "Security events passed the threshold in one window. Follow docs/runbook/INCIDENT-PLAN-v0.1.md."
  namespace           = "DealerLms/Security"
  metric_name         = "SecurityEvents"
  statistic           = "Sum"
  period              = var.security_event_window_seconds
  evaluation_periods  = 1
  threshold           = var.security_event_threshold
  comparison_operator = "GreaterThanThreshold"
  treat_missing_data  = "notBreaching"
  alarm_actions       = [aws_sns_topic.security_alerts.arn]
  depends_on          = [aws_cloudwatch_log_metric_filter.security_events]
}
