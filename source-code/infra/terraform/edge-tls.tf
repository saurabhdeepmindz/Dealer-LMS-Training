# @file    edge-tls.tf
# @module  Infra
# @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
# @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/edge-tls.tf
# @lld-synced   v0.1
# @status       built
# @subtask ST-PLT01-014-IN-01
# @story   US-PLT01-014
# @contract none
# @author  Platform team
# @version 0.1.0
# @since   2026-12-27
#
# TlsBaseline: redirect). Secure settings, transport, encryption, least rights. In plain words: Helps the platform keep this promise: Given any request over plain HTTP, when it reaches the entry point, then it is redirected or refused; secure transport settings are on for the database, cache and outside calls.

# class TlsBaseline
# TlsBaseline: redirect). Secure settings, transport, encryption, least rights.
# In plain words: Helps the platform keep this promise: Given any request over plain HTTP, when it reaches the entry point, then it is redirected or refused; secure transport settings are on for the database, cache and outside calls.
#
# @rtm      epic EPIC-PLT-01 | story US-PLT01-014 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-014-IN-01
# @story    US-PLT01-014
# @subtask  ST-PLT01-014-IN-01
# @contract none
# @ac       AC-US-PLT01-014-01
# @dependencies none (framework only)

# method redirect)
# TlsBaseline.redirect): redirect) of TlsBaseline.
# In plain words: redirect) of TlsBaseline.
#
# @story    US-PLT01-014
# @subtask  ST-PLT01-014-IN-01
# @contract none
# @ac       AC-US-PLT01-014-01

variable "edge_tls_policy" {
  description = "The load balancer security policy of the HTTPS listener. Only policies whose lowest version is TLS 1.2 are accepted."
  type        = string
  default     = "ELBSecurityPolicy-TLS13-1-2-2021-06"

  validation {
    condition     = contains(["ELBSecurityPolicy-TLS13-1-2-2021-06", "ELBSecurityPolicy-TLS13-1-2-Res-2021-06", "ELBSecurityPolicy-TLS13-1-3-2021-06"], var.edge_tls_policy)
    error_message = "Use a policy with TLS 1.2 or higher as the lowest version."
  }
}

variable "edge_certificate_arn" {
  description = "The certificate of the public address. Set by the environment, never written in the file."
  type        = string
}

variable "edge_target_group_arn" {
  description = "The target group that receives the secure requests. Set by the environment, never written in the file."
  type        = string
}

# In plain words: port 80 only redirects (permanent); port 443 uses the policy above. The load balancer itself
# (variable edge_load_balancer_arn) is declared in waf-rules.tf and reused here.
resource "aws_lb_listener" "http_redirect" {
  load_balancer_arn = var.edge_load_balancer_arn
  port              = 80
  protocol          = "HTTP"

  default_action {
    type = "redirect"

    redirect {
      port        = "443"
      protocol    = "HTTPS"
      status_code = "HTTP_301"
    }
  }
}

resource "aws_lb_listener" "https" {
  load_balancer_arn = var.edge_load_balancer_arn
  port              = 443
  protocol          = "HTTPS"
  ssl_policy        = var.edge_tls_policy
  certificate_arn   = var.edge_certificate_arn

  default_action {
    type             = "forward"
    target_group_arn = var.edge_target_group_arn
  }
}
