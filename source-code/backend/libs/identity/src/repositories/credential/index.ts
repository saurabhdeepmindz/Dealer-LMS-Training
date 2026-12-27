/**
 * @file    index.ts
 * @module  Identity
 * @story   US-PLT01-008
 * @subtask ST-PLT01-008-BE-07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the public door of the credential repository folder.
 */
export { CredentialRepository } from './contract.js';
export { DatabaseCredentialRepository } from './database.js';
export { InMemoryCredentialRepository } from './in-memory.fakes.js';
