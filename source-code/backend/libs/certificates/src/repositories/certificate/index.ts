/**
 * @file    index.ts
 * @module  Certificates
 * @description Skeleton made by /prd so that the structure check passes; the repository card builds it.
 * @status  skeleton
 * @since   2026-12-28
 */
/**
 * @file    index.ts
 * @module  Certificates
 * @description The door of the certificate repository folder (rule B5): the contract, the database class and the in-memory stand-in.
 * @status  built
 * @since   2026-12-28
 */
export { CertificateRepository, DuplicateCertificateError } from './contract.js';
export type { CertificatePage, StatusCounts } from './contract.js';
export { DatabaseCertificateRepository } from './database.js';
export { InMemoryCertificateRepository } from './in-memory.fakes.js';
