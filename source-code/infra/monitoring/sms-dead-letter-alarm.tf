# @file    sms-dead-letter-alarm.tf
# @module  Infra
# @lld          LLD-EPIC-CUS-01-registration-signin-v0.1.md v0.1
# @lld-file     docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
# @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/infra/monitoring/sms-dead-letter-alarm.tf
# @lld-synced   v0.1
# @status       built
# @subtask ST-CUS01-011-IN-01
# @story   US-CUS01-011
# @contract none
# @since   2026-12-27
#
# SmsDeadLetterAlarm: alarmOnThreshold. Raises an alarm when text messages reach the dead-letter state, so that nobody has to look for the fault.
#
# @rtm      epic EPIC-CUS-01 | story US-CUS01-011 | workflow none | frd FR-009.2 | contract none | subtask ST-CUS01-011-IN-01
# @ac       AC-US-CUS01-011-01
# @dependencies log-store.tf (log group), alert-channels.tf (alert topic), alarms.tf (variable environment)
#
# In plain words: SmsSendJob.onDeadLetter writes one security event line of kind sms_send_dead_letter, with the tenant, after the third
# failed try. Two filters count those lines: one for the alarm (all tenants together) and one with the tenant as a dimension, so the
# person who gets the alert can see which tenant is affected and how many messages. The alarm raises at one or more in five minutes.
# The line holds the kind and the tenant only: no number, no code and no provider text ever reach the log store.
# terraform validate and plan are not run in this sprint (no Terraform binary in the build image).

variable "sms_dead_letter_threshold" {
  description = "Number of given-up text messages in one window that raises the alarm (suggested: 1)."
  type        = number
  default     = 1

  validation {
    condition     = var.sms_dead_letter_threshold >= 1
    error_message = "The threshold must be at least 1 so the alarm cannot be switched off by a setting."
  }
}

variable "sms_dead_letter_window_seconds" {
  description = "Length of the counting window in seconds (suggested: 300)."
  type        = number
  default     = 300
}

resource "aws_cloudwatch_log_metric_filter" "sms_dead_letter" {
  name           = "dealer-lms-${var.environment}-sms-dead-letter"
  log_group_name = aws_cloudwatch_log_group.platform.name
  pattern        = "{ ($.message = \"security_event\") && ($.kind = \"sms_send_dead_letter\") }"

  metric_transformation {
    name          = "SmsDeadLetter"
    namespace     = "DealerLms/Messaging"
    value         = "1"
    default_value = "0"
  }
}

resource "aws_cloudwatch_log_metric_filter" "sms_dead_letter_by_tenant" {
  name           = "dealer-lms-${var.environment}-sms-dead-letter-by-tenant"
  log_group_name = aws_cloudwatch_log_group.platform.name
  pattern        = "{ ($.message = \"security_event\") && ($.kind = \"sms_send_dead_letter\") }"

  metric_transformation {
    name      = "SmsDeadLetterByTenant"
    namespace = "DealerLms/Messaging"
    value     = "1"
    dimensions = {
      tenant = "$.tenant"
    }
  }
}

resource "aws_cloudwatch_metric_alarm" "sms_dead_letter" {
  alarm_name          = "dealer-lms-${var.environment}-sms-dead-letter"
  alarm_description   = "One-time code text messages were given up after the last try. Open the metric SmsDeadLetterByTenant for the tenant and the count. No number or code is in the log."
  namespace           = "DealerLms/Messaging"
  metric_name         = "SmsDeadLetter"
  statistic           = "Sum"
  period              = var.sms_dead_letter_window_seconds
  evaluation_periods  = 1
  threshold           = var.sms_dead_letter_threshold - 1
  comparison_operator = "GreaterThanThreshold"
  treat_missing_data  = "notBreaching"
  alarm_actions       = [aws_sns_topic.security_alerts.arn]
  depends_on          = [aws_cloudwatch_log_metric_filter.sms_dead_letter]
}
