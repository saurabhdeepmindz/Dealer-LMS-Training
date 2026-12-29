/**
 * @file    certificate-store.ts
 * @module  LocalStandIns
 * @fix     DEF-PLT-001
 *
 * In plain words: takes the rendered certificate files of a local run and forgets them on a restart. The file service of
 * another epic keeps them in other environments. Reach it through localStandIn.
 */
import { randomUUID } from 'node:crypto';

export class LocalCertificateStore {
  private readonly files = new Map<string, Uint8Array>();

  async put(caller: { readonly tenantId: string }, file: { readonly name: string; readonly bytes: Uint8Array }): Promise<{ id: string }> {
    const id = randomUUID();
    this.files.set(`${caller.tenantId}/${id}/${file.name}`, file.bytes);
    return { id };
  }
}
