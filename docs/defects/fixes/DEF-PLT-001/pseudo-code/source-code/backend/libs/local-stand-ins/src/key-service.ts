/**
 * @file    key-service.ts
 * @module  LocalStandIns
 * @fix     DEF-PLT-001
 *
 * In plain words: keys for a local run only, made new at each start and never written anywhere. Reach it through localStandIn.
 */
import { randomBytes, randomUUID } from 'node:crypto';
import { KeyServicePort } from '@libs/infrastructure';

export class LocalKeyService extends KeyServicePort {
  private readonly keys = new Map<string, Buffer>();
  private readonly id = `local-${randomUUID()}`;

  override async getKey(name: string): Promise<Buffer> {
    const key = this.keys.get(name) ?? randomBytes(32);
    this.keys.set(name, key);
    return key;
  }

  override async currentKeyId(): Promise<string> {
    return this.id;
  }
}
