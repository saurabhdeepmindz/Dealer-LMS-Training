# @file    log-store.tf
# @module  Infra
# @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
# @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/log-store.tf
# @lld-synced   v0.1
# @status       built
# @subtask ST-PLT01-013-IN-01
# @story   US-PLT01-013
# @contract none
# @author  Platform team
# @version 0.1.0
# @since   2026-12-27
#
# LogStoreConfig: (settings). Alerts, one log store, incident plan. In plain words: All logs to one store, write-only for services, kept for the stated days.

# class LogStoreConfig
# LogStoreConfig: (settings). Alerts, one log store, incident plan.
# In plain words: All logs to one store, write-only for services, kept for the stated days.
#
# @rtm      epic EPIC-PLT-01 | story US-PLT01-013 | workflow none | frd FR-009.4 | contract none | subtask ST-PLT01-013-IN-01
# @story    US-PLT01-013
# @subtask  ST-PLT01-013-IN-01
# @contract none
# @ac       AC-US-PLT01-013-02
# @owasp A09 AC-SEC-PLT-58
# @dependencies none (framework only)

variable "environment" {
  description = "Name of the environment (dev, test, prod); part of the log group name."
  type        = string
}

variable "log_retention_days" {
  description = "Days the logs are kept (story business rule BR-PLT01-013-02: 90). Never below 90."
  type        = number
  default     = 90

  validation {
    condition     = var.log_retention_days >= 90
    error_message = "Logs must be kept for at least 90 days."
  }
}

variable "log_kms_key_arn" {
  description = "Key from the key service that encrypts the log store."
  type        = string
}

# method applyRetention
# LogStoreConfig.applyRetention: All logs to one store, write-only for services, kept for the stated days
# In plain words: one log group for every service, encrypted, kept for log_retention_days.
#
# @story    US-PLT01-013
# @subtask  ST-PLT01-013-IN-01
# @contract none
# @ac       AC-US-PLT01-013-02
resource "aws_cloudwatch_log_group" "platform" {
  name              = "/dealer-lms/${var.environment}/platform"
  retention_in_days = var.log_retention_days
  kms_key_id        = var.log_kms_key_arn
}

# In plain words: the only rights a writing service gets are to add log lines to this one group;
# the deny statement removes every right to delete, shorten, re-key or open the store.
data "aws_iam_policy_document" "log_writer" {
  statement {
    sid       = "AddLogLinesOnly"
    effect    = "Allow"
    actions   = ["logs:CreateLogStream", "logs:PutLogEvents"]
    resources = [aws_cloudwatch_log_group.platform.arn, "${aws_cloudwatch_log_group.platform.arn}:log-stream:${var.environment}-*"]
  }

  statement {
    sid    = "NeverChangeTheStore"
    effect = "Deny"
    actions = [
      "logs:DeleteLogGroup",
      "logs:DeleteLogStream",
      "logs:DeleteRetentionPolicy",
      "logs:PutRetentionPolicy",
      "logs:AssociateKmsKey",
      "logs:DisassociateKmsKey",
      "logs:PutResourcePolicy",
    ]
    resources = [aws_cloudwatch_log_group.platform.arn, "${aws_cloudwatch_log_group.platform.arn}:log-stream:${var.environment}-*"]
  }
}

resource "aws_iam_policy" "log_writer" {
  name   = "dealer-lms-${var.environment}-log-writer"
  policy = data.aws_iam_policy_document.log_writer.json
}

output "log_group_name" {
  value = aws_cloudwatch_log_group.platform.name
}

output "log_writer_policy_arn" {
  value = aws_iam_policy.log_writer.arn
}
