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
 * @description The door of the serial counter repository folder (rule B5): the contract, the database class and the in-memory stand-in.
 * @status  built
 * @since   2026-12-28
 */
export { SerialCounterRepository } from './contract.js';
export { DatabaseSerialCounterRepository } from './database.js';
export { InMemorySerialCounterRepository } from './in-memory.fakes.js';
