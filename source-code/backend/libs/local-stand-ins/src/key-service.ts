/**
 * @file    key-service.ts
 * @module  LocalStandIns
 * @fix     DEF-PLT-001
 *
 * In plain words: keys for a local run only, each made from the local seed and the key name. All local applications get the
 * same key, so what one encrypted another can read. Reach it through localStandIn.
 */
import { createHash, createHmac } from 'node:crypto';
import { KeyServicePort } from '@libs/infrastructure';

const MIN_SEED = 32;

export class LocalKeyService extends KeyServicePort {
  constructor(private readonly seed: string) {
    super();
    if (typeof seed !== 'string' || seed.length < MIN_SEED) throw new Error('LocalKeyService: the key seed must be at least 32 characters');
  }

  override async getKey(name: string): Promise<Buffer> {
    return createHmac('sha256', this.seed).update(name, 'utf8').digest();
  }

  override async currentKeyId(): Promise<string> {
    return `local-${createHash('sha256').update(this.seed).digest('hex').slice(0, 12)}`;
  }
}
