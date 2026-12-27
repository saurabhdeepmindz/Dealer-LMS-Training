/**
 * @file    index.ts
 * @module  Identity
 *
 * @description
 * Public exports of the identity library. In plain words: the only file other code imports from.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  skeleton
 */
export { Credential } from './models/credential.model.js';
export type { CredentialAlgorithm, CredentialKind, CredentialRow } from './models/credential.model.js';
export { CredentialRepository, DatabaseCredentialRepository, InMemoryCredentialRepository } from './repositories/credential/index.js';
export { SessionExpiredException } from './errors/session-expired.exception.js';
export { RefreshReuseException } from './errors/refresh-reuse.exception.js';
export { Session } from './models/session.model.js';
export type { SessionLimits, SessionRow, SessionStatus } from './models/session.model.js';
export { SessionRepository, DatabaseSessionRepository, InMemorySessionRepository } from './repositories/session/index.js';
export { SessionService } from './services/session.service.js';
export type { AccessTokenIssuer, IssuedSession, RefreshTokenMaker, SessionEndTarget, SessionEnder, SessionIssueInput } from './services/session.service.js';
export { RefreshRotation } from './services/refresh-rotation.service.js';
export type { RefreshTokenHasher, RotationTransaction } from './services/refresh-rotation.service.js';
