/**
 * @file    question.world.ts
 * @module  Assistant
 * @story   US-CUS04-003
 * @status  built
 * @since   2026-12-29
 *
 * In plain words: test helpers: a cache in memory and two sound clips made of bytes.
 */
export interface MemoryCache {
  readonly held: Map<string, string>;
  incrementWithExpiry(key: string, windowSeconds: number): Promise<number>;
  setIfAbsent(key: string, value: string, ttlSeconds: number): Promise<boolean>;
  get(key: string): Promise<string | null>;
  delete(key: string): Promise<void>;
}

export function memoryCache(): MemoryCache {
  const held = new Map<string, string>();
  return {
    held,
    async incrementWithExpiry(key) { const n = Number(held.get(key) ?? 0) + 1; held.set(key, String(n)); return n; },
    async setIfAbsent(key, value) { if (held.has(key)) return false; held.set(key, value); return true; },
    async get(key) { return held.get(key) ?? null; },
    async delete(key) { held.delete(key); },
  };
}

/** A WAV clip of the given length: 8000 samples a second, one byte each. */
export function wav(seconds: number): Uint8Array {
  const data = seconds * 8000;
  const out = Buffer.alloc(44 + data);
  out.write('RIFF', 0); out.writeUInt32LE(36 + data, 4); out.write('WAVEfmt ', 8); out.writeUInt32LE(16, 16);
  out.writeUInt16LE(1, 20); out.writeUInt16LE(1, 22); out.writeUInt32LE(8000, 24); out.writeUInt32LE(8000, 28);
  out.writeUInt16LE(1, 32); out.writeUInt16LE(8, 34); out.write('data', 36); out.writeUInt32LE(data, 40);
  return out;
}

/** Bytes that start as a WebM file does, of the given size. */
export function webm(size: number): Uint8Array {
  const out = Buffer.alloc(size);
  out.set([0x1a, 0x45, 0xdf, 0xa3], 0);
  return out;
}
