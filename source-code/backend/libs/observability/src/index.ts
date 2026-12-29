/**
 * @file    index.ts
 * @module  Observability
 *
 * @description
 * Public exports of the observability library. In plain words: the only file other code imports from.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  skeleton
 */
export { MaskedLogger } from './services/masked-logger.service.js';
export type { LogLevel, LogSink } from './services/masked-logger.service.js';
export { SECURITY_EVENT_MARKER, SecurityEventEmitter } from './services/security-event-emitter.service.js';
export type { SecurityEventDetail } from './services/security-event-emitter.service.js';
export { mountHealth } from './health.js';
export type { HealthServer } from './health.js';
export { frameworkLogger } from './services/framework-logger.js';
export { currentRequestId, runInRequestScope } from './services/request-scope.js';
