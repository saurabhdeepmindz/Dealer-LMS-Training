/**
 * @file    index.ts
 * @module  Security
 *
 * @description
 * Public exports of the security library. In plain words: the only file other code imports from.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  built
 */
export { NoStoreInterceptor, NoStore } from './interceptors/no-store.interceptor.js';
export { SecurityHeadersInterceptor } from './interceptors/security-headers.interceptor.js';
export type { SecurityHeadersOptions } from './interceptors/security-headers.interceptor.js';
export { RateLimit, RateLimitGuard } from './guards/rate-limit.guard.js';
export type { RateLimitChecker, RateLimitRule } from './guards/rate-limit.guard.js';
export { RequestLimitsPolicy } from './policies/request-limits.policy.js';
export type { RequestLimits } from './policies/request-limits.policy.js';
export { FailClosedRunner } from './services/fail-closed-runner.service.js';
export type { CheckOutcome, FailClosedOptions, FailureReporter } from './services/fail-closed-runner.service.js';
export { RateLimitedException } from './errors/rate-limited.exception.js';
export type { RateLimitedDetail } from './errors/rate-limited.exception.js';
export { RateLimiter } from './services/rate-limiter.service.js';
export { CheckFailedException } from './errors/check-failed.exception.js';
export { CorsAllowList } from './services/cors-allow-list.service.js';
export type { CorsAllowOptions, CorsOptions } from './services/cors-allow-list.service.js';
export { PublicRouteList } from './services/public-route-list.service.js';
export type { PublicRoute } from './services/public-route-list.service.js';
export { PermissionResolver } from './services/permission-resolver.service.js';
export type { CallerIdentity, PermissionReader } from './services/permission-resolver.service.js';
export { RequirePermission } from './decorators/require-permission.decorator.js';
export { PermissionChangeRecorder } from './services/permission-change-recorder.service.js';
export type { PermissionChange, PermissionChangeKind, PrivilegeAuditSink } from './services/permission-change-recorder.service.js';
export { AccessDeniedException } from './errors/access-denied.exception.js';
export { TenantContextInterceptor } from './interceptors/tenant-context.interceptor.js';
export type { TenantScopeRunner } from './interceptors/tenant-context.interceptor.js';
export { RolePermissionReaderPort } from './ports/role-permission-reader.port.js';
export { InMemoryRolePermissionReader } from './ports/role-permission-reader.fakes.js';
export { SessionCookieWriter } from './services/session-cookie.service.js';
export type { CookieFlags, CookieOptions, CookieResponse } from './services/session-cookie.service.js';
export { SessionGuard } from './guards/session.guard.js';
export type { PublicRouteChecker, SessionValidator, TokenVerifier } from './guards/session.guard.js';
export { RouteGuard } from './guards/route.guard.js';
export type { CallerTokenVerifier, RefusalRecorder } from './guards/route.guard.js';
export { HolderPolicy } from './policies/holder.policy.js';
export type { HeldItem, HolderRefusalRecorder, HolderStep, HolderTransitions } from './policies/holder.policy.js';
export { TenantOpenGuard } from './guards/tenant-open.guard.js';
export type { RightsReader, TenantReader, TenantSessionEnder, TenantStatusReader } from './guards/tenant-open.guard.js';
// @fix DEF-PLT-010
export { ACCESS_COOKIE_NAME, readAccessToken } from './services/access-token-reader.js';
