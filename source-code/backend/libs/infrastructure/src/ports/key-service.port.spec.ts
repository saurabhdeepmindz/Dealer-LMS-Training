/**
 * @file    key-service.port.spec.ts
 * @module  Infrastructure
 * @story   US-PLT01-008
 * @subtask ST-PLT01-008-BE-04
 * @tc      TC-PLT01-008-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the bare key-service token is not usable; a missing binding can never look like "a key exists".
 */
import { describe, expect, it } from 'vitest';
import { KeyServicePort } from './key-service.port.js';

describe('KeyServicePort (unbound)', () => {
  const port = new KeyServicePort();

  it('rejects getKey', async () => {
    await expect(port.getKey('token-hash')).rejects.toThrow(/not bound/);
  });

  it('rejects currentKeyId', async () => {
    await expect(port.currentKeyId()).rejects.toThrow(/not bound/);
  });

  it('can be extended: an adapter overrides both calls', async () => {
    class Fixed extends KeyServicePort {
      override async getKey(_name: string): Promise<Buffer> { return Buffer.alloc(32, 9); }
      override async currentKeyId(): Promise<string> { return 'k1'; }
    }
    const fixed = new Fixed();
    expect((await fixed.getKey('x')).length).toBe(32);
    expect(await fixed.currentKeyId()).toBe('k1');
  });
});
