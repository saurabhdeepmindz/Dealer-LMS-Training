/**
 * @file    index.ts
 * @module  Tenants
 *
 * @description
 * Public exports of the tenants library. In plain words: the only file other code imports from.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  built
 */
export * from './ports/index.js';
export { TenantResolverService } from './services/tenant-resolver.service.js';
export type { ResolverCache, ResolverOptions } from './services/tenant-resolver.service.js';
