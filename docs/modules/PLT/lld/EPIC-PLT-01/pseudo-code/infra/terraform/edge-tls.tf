# @file    edge-tls.tf
# @module  Infra
# @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
# @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/edge-tls.tf
# @lld-synced   v0.1
# @status       pseudo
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
# TODO: 1 Make AC-SEC-PLT-06 true: Given any request over plain HTTP, when it reaches the entry point, then it is redirected or refused; secure transport settings are on for the database, cache and outside calls.
