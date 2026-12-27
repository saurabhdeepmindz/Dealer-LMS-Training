/**
 * @file    index.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the public door of the sign-in attempt state repository folder.
 */
export { SignInAttemptStateRepository } from './contract.js';
export type { FailureInput } from './contract.js';
export { DatabaseSignInAttemptStateRepository } from './database.js';
export { InMemorySignInAttemptStateRepository } from './in-memory.fakes.js';
