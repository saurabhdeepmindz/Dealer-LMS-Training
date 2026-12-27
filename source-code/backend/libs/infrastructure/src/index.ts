/**
 * @file    index.ts
 * @module  Infrastructure
 *
 * @description
 * Public exports of the infrastructure library. In plain words: the only file other code imports from.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  skeleton
 */

export { CachePort } from './ports/cache.port.js';
export { INCREMENT_SCRIPT, RedisCacheAdapter } from './adapters/redis-cache.adapter.js';
export type { RedisLike } from './adapters/redis-cache.adapter.js';
export { FileChecker } from './services/file-checker.service.js';
export type { CheckedFile, FileCheckRules, FileKind } from './services/file-checker.service.js';
export { ChecksumGuard } from './services/checksum-guard.service.js';
export { FileStore } from './services/file-store.service.js';
export type { FileCaller, FileEvent, FileEventSink, StoredFileIndex, StoredFileRow } from './services/file-store.service.js';
export { FileStoragePort } from './ports/file-storage.port.js';
export { S3FileStorageAdapter } from './adapters/s3-file-storage.adapter.js';
export type { S3Like } from './adapters/s3-file-storage.adapter.js';
export { InMemoryFileStorage } from './ports/file-storage.fakes.js';
export { FileRefusedException } from './errors/file-refused.exception.js';
export type { FileRefusalDetail, FileRefusalReason } from './errors/file-refused.exception.js';
export { KeyServicePort } from './ports/key-service.port.js';
export { KmsKeyServiceAdapter } from './adapters/kms-key-service.adapter.js';
export type { KmsLike } from './adapters/kms-key-service.adapter.js';
export { FieldCipher } from './services/field-cipher.service.js';
