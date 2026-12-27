/**
 * @file    file-address.fakes.ts
 * @module  Certificates
 * @story   US-CUS07-003
 * @subtask ST-CUS07-003-BE-04
 * @status  built
 * @since   2026-12-28
 *
 * In-memory stand-ins for `file-address.port.ts`: the address names the file, the customer and the seconds; the bytes are what a test puts in with `put`.
 */
import type { FileAddressPort, FileBytesPort } from './file-address.port.js';

export class InMemoryFileAddress implements FileAddressPort {
  readonly calls: { fileRef: string; customerId: string; seconds: number }[] = [];
  async addressFor(fileRef: string, customerId: string, seconds: number): Promise<string> {
    this.calls.push({ fileRef, customerId, seconds });
    return `https://files.example.com/${encodeURIComponent(fileRef)}?for=${encodeURIComponent(customerId)}&seconds=${seconds}`;
  }
}

export class InMemoryFileBytes implements FileBytesPort {
  private readonly held = new Map<string, Uint8Array>();
  put(fileRef: string, bytes: Uint8Array): void {
    this.held.set(fileRef, bytes);
  }
  async read(fileRef: string): Promise<Uint8Array> {
    const b = this.held.get(fileRef);
    if (!b) throw new Error('InMemoryFileBytes: no such file');
    return b;
  }
}
