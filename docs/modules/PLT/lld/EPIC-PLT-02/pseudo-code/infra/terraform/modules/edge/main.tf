# @lld EPIC-PLT-02 v0.1
# @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/edge/main.tf
# @lld-synced v0.1
# @status pseudo
# @subtask ST-PLT02-004-IN-07
# @story US-PLT02-004
# @contract none (platform)
# @slice 4  @action new  @kind infra

# Class RTM: ST-PLT02-004-IN-07 | US-PLT02-004 | none (platform) | criteria none of its own (platform controls apply)
# @class EdgeRateRules
# @owasp A04 AC-SEC-PLT02-X-11
# Control (A04): It is refused or limited with the standard error and the limit headers [Reuse RateLimitGuard, RequestLimitsPolicy, StandardErrorFilter (LLD-EPIC-PLT-01)]
# In plain words: Infrastructure code, not application code. Sets the firewall limits in front of the application.
# @dependencies RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03)
# Limits: class within 250 lines, each method within 30 lines (LLD section 6).

# TODO: 1 Firewall rules limit body size, page size and request rate before the application; the application applies its own limits and answers with the standard error and limit headers.
