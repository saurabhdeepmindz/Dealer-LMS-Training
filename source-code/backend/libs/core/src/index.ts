/**
 * @file    index.ts
 * @module  Core
 *
 * @description
 * Public exports of the core library. In plain words: the only file other code imports from.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  skeleton
 */
export { ResponseMapper } from './services/response-mapper.service.js';
export type { ResponseShape } from './services/response-mapper.service.js';
export { StandardErrorFilter } from './filters/standard-error.filter.js';
export { InternalErrorException } from './errors/internal-error.exception.js';
export { ConfigInvalidException } from './errors/config-invalid.exception.js';
export { StartupCheck } from './services/startup-check.service.js';
export type { StartupDependencies, StartupEnv, StartupReport, StartupSecurity, StartupSource } from './services/startup-check.service.js';
export { SecureBootstrap } from './services/secure-bootstrap.service.js';
export type { BootstrapApp, BootstrapOptions, BootstrapSummary, GlobalPieces } from './services/secure-bootstrap.service.js';
export { ValidationFailedException } from './errors/validation-failed.exception.js';
export { SortFilterWhitelist } from './services/sort-filter-whitelist.service.js';
export { StrictValidationPipe } from './pipes/strict-validation.pipe.js';
export { Field } from './decorators/field-rule.decorators.js';
export { PlainDataReader } from './services/plain-data-reader.service.js';
export type { PlainFormat, PlainReadOptions } from './services/plain-data-reader.service.js';
export type { DtoClass, SchemaSource, FieldRule, PipeSchemas, Schema, StringFormat, StringRule, IntegerRule, BooleanRule, EnumRule, ArrayRule, ObjectRule } from './pipes/strict-validation.pipe.js';
export type { SortDirection, SortFilterLists } from './services/sort-filter-whitelist.service.js';
export { IllegalTransitionException } from './errors/illegal-transition.exception.js';
export type { TransitionDetail } from './errors/illegal-transition.exception.js';
export { defineTransitionTable } from './interfaces/transition-table.interface.js';
export type { TransitionTable } from './interfaces/transition-table.interface.js';
export { StatusTransitionPolicy } from './policies/status-transition.policy.js';
export { IdempotencyRecord } from './models/idempotency-record.model.js';
export type { IdempotencyRow } from './models/idempotency-record.model.js';
export { IdempotencyRecordRepository, DatabaseIdempotencyRecordRepository, InMemoryIdempotencyRecordRepository } from './repositories/idempotency-record/index.js';
export { IdempotencyInterceptor } from './interceptors/idempotency.interceptor.js';
export type { IdempotencyOptions, ResultBodyStore } from './interceptors/idempotency.interceptor.js';
export { AccessTokenService } from './services/access-token.service.js';
export type { AccessClaims, AccessTokenInput, AccessTokenSettings, SigningKeyProvider } from './services/access-token.service.js';
export { SessionEnd } from './services/session-end.service.js';
export type { SessionEndAuditSink, SessionEndReason, SessionEndResult, SessionEndTransaction } from './services/session-end.service.js';
// @fix DEF-PLT-001
export { allowedOrigins, assertSameDatabase, openResources, serveApplication } from './services/app-host.js';
export type { AppResources, HostedApp, HostOptions } from './services/app-host.js';
export { openData } from './services/data-access.js';
