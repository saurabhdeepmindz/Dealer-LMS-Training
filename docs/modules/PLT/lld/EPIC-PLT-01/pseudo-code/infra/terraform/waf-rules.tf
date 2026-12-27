# @file    waf-rules.tf
# @module  Infra
# @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
# @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/waf-rules.tf
# @lld-synced   v0.1
# @status       pseudo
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
# In plain words: Helps the platform keep this promise: Given a request beyond the stated size, page size or rate, when it is sent, then it is refused or limited with the standard error.
#
# @rtm      epic EPIC-PLT-01 | story US-PLT01-007 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-007-IN-01
# @story    US-PLT01-007
# @subtask  ST-PLT01-007-IN-01
# @contract none
# @ac       AC-US-PLT01-007-01
# @dependencies none (framework only)

# method (settings, rules or document)
# WafRules: Helps the platform keep this promise: Given a request beyond the stated size, page size or rate, when it is ...
# In plain words: Helps the platform keep this promise: Given a request beyond the stated size, page size or rate, when it is sent, then it is refused or limited with the standard error.
#
# @story    US-PLT01-007
# @subtask  ST-PLT01-007-IN-01
# @contract none
# @ac       AC-US-PLT01-007-01
# TODO: 1 Make AC-SEC-PLT-22 true: Given a request beyond the stated size, page size or rate, when it is sent, then it is refused or limited with the standard error.
