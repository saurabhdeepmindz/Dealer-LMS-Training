/**
 * @file    result-body-store.ts
 * @module  LocalStandIns
 * @fix     DEF-PLT-001
 *
 * In plain words: keeps the reply of an idempotent call in memory, so a repeat gets the same reply. A restart forgets it.
 * The store of other environments is not decided. Reach it through localStandIn.
 */
import { randomUUID } from 'node:crypto';

export class LocalResultBodyStore {
  private readonly bodies = new Map<string, unknown>();

  async put(body: unknown): Promise<string> {
    const reference = randomUUID();
    this.bodies.set(reference, body);
    return reference;
  }

  async get(reference: string): Promise<unknown> {
    return this.bodies.get(reference);
  }
}
