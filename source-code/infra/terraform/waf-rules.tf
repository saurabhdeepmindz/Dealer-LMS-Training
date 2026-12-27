# @file    waf-rules.tf
# @module  Infra
# @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
# @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/waf-rules.tf
# @lld-synced   v0.1
# @status       built
# @subtask ST-PLT01-007-IN-01
# @story   US-PLT01-007
# @contract none
# @author  Platform team
# @version 0.1.0
# @since   2026-12-27
#
# WafRules: (edge rate rules). Limits and fail-closed checks. In plain words: Helps the platform keep this promise: Given a request beyond the stated size, page size or rate, when it is sent, then it is refused or limited with the standard error.

# class WafRules
# WafRules: (edge rate rules). Limits and fail-closed checks.
# In plain words: the edge blocks a caller address that sends more requests than the stated limit in the window, before the request reaches the application. The application limits (RateLimitGuard, RequestLimitsPolicy) still apply behind it.
#
# @rtm      epic EPIC-PLT-01 | story US-PLT01-007 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-007-IN-01
# @story    US-PLT01-007
# @subtask  ST-PLT01-007-IN-01
# @contract none
# @ac       AC-US-PLT01-007-01
# @dependencies log-store.tf (environment variable)

variable "waf_rate_limit" {
  description = "Requests one caller address may send in the window before the edge blocks it (suggested: 2000 in 5 minutes)."
  type        = number
  default     = 2000

  validation {
    condition     = var.waf_rate_limit >= 100
    error_message = "The edge rate limit must be at least 100 (the lowest the service accepts)."
  }
}

variable "waf_rate_window_seconds" {
  description = "Length of the counting window in seconds (the service accepts 60, 120, 300 or 600)."
  type        = number
  default     = 300

  validation {
    condition     = contains([60, 120, 300, 600], var.waf_rate_window_seconds)
    error_message = "The window must be 60, 120, 300 or 600 seconds."
  }
}

variable "edge_load_balancer_arn" {
  description = "The load balancer the web ACL protects. Set by the environment, never written in the file."
  type        = string
}

# method (settings, rules or document)
# WafRules: Make AC-SEC-PLT-22 true: Given a request beyond the stated size, page size or rate, when it is sent, then it is refused or limited with the standard error.
# In plain words: allow by default; block the address that passes the rate limit; count blocks in CloudWatch.
#
# @story    US-PLT01-007
# @subtask  ST-PLT01-007-IN-01
# @contract none
# @ac       AC-US-PLT01-007-01
resource "aws_wafv2_web_acl" "edge" {
  name        = "dealer-lms-${var.environment}-edge"
  description = "Edge rate limit of the platform (US-PLT01-007)."
  scope       = "REGIONAL"

  default_action {
    allow {}
  }

  rule {
    name     = "rate-limit-per-address"
    priority = 1

    action {
      block {}
    }

    statement {
      rate_based_statement {
        limit                 = var.waf_rate_limit
        aggregate_key_type    = "IP"
        evaluation_window_sec = var.waf_rate_window_seconds
      }
    }

    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "dealer-lms-${var.environment}-edge-rate-limit"
      sampled_requests_enabled   = true
    }
  }

  visibility_config {
    cloudwatch_metrics_enabled = true
    metric_name                = "dealer-lms-${var.environment}-edge"
    sampled_requests_enabled   = true
  }
}

resource "aws_wafv2_web_acl_association" "edge" {
  resource_arn = var.edge_load_balancer_arn
  web_acl_arn  = aws_wafv2_web_acl.edge.arn
}
