/**
 * @file    platform-tenant.ts
 * @module  Database
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @status  built
 * @story   US-PLT01-006
 * @since   2026-12-29
 * @fix     DEF-PLT-006
 *
 * In plain words: a deployment or an environment change belongs to no dealer. Its audit entries are kept under this one
 * reserved id. It is not a version 4 UUID, so a generated tenant id can never equal it; the resolver never gives it out
 * and every tenant table except the audit trail refuses it.
 */
export const PLATFORM_TENANT_ID = '00000000-0000-0000-0000-000000000001';
