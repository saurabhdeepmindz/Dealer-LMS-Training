/**
 * @file    index.ts
 * @module  Reports
 *
 * @description
 * Public exports of the reports library. In plain words: the only file other code imports from.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  built
 */
export { TenantNotReadyException } from './errors/tenant-not-ready.exception.js';
export { MinimumSetPolicy } from './policies/minimum-set.policy.js';
export type { MinimumLimits, MinimumSetItem } from './policies/minimum-set.policy.js';
export { isTenantFacts } from './ports/tenant-minimum-set-reader.port.js';
export type { TenantEnvironment, TenantFacts, TenantMinimumSetReaderPort } from './ports/tenant-minimum-set-reader.port.js';
export { InMemoryTenantMinimumSetReader } from './ports/tenant-minimum-set-reader.fakes.js';
export { TenantReadiness } from './services/tenant-readiness.service.js';
export type { ReadinessItem, ReadinessReport } from './services/tenant-readiness.service.js';
