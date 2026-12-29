/**
 * @file    index.ts
 * @module  Identity
 * @story   US-CUS01-002
 * @fix     DEF-PLT-013
 *
 * In plain words: the public door of the consent history repository folder.
 */
export { ConsentEventRepository } from './contract.js';
export { DatabaseConsentEventRepository } from './database.js';
export { InMemoryConsentEventRepository } from './in-memory.fakes.js';
