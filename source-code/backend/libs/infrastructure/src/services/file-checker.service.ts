/**
 * @file    file-checker.service.ts
 * @module  Infrastructure
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/services/file-checker.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-004-BE-01
 * @story   US-PLT01-004
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * FileChecker: check. Files: checked by content, kept safe, changes detected. In plain words: Call check(bytes, name, size, allowedKinds) before any file is stored.
 */

import { FileRefusedException } from '../errors/file-refused.exception.js';
import type { FileRefusalReason } from '../errors/file-refused.exception.js';

export type FileKind = 'png' | 'jpeg' | 'pdf' | 'xlsx' | 'csv' | 'mp4' | 'webp';

export interface FileCheckRules {
  /** The kinds this upload accepts. Nothing listed means nothing is accepted (closed by default). */
  readonly allowed: readonly FileKind[];
  /** The largest file in bytes. */
  readonly maxBytes: number;
}

export interface CheckedFile {
  readonly kind: FileKind;
  readonly size: number;
  readonly name: string;
}

const KINDS: readonly FileKind[] = ['png', 'jpeg', 'pdf', 'xlsx', 'csv', 'mp4', 'webp'];
const EXTENSIONS: Readonly<Record<FileKind, readonly string[]>> = { png: ['png'], jpeg: ['jpg', 'jpeg'], pdf: ['pdf'], xlsx: ['xlsx'], csv: ['csv'], mp4: ['mp4'], webp: ['webp'] };
const BAD_NAME_CHARS = /[\\/:*?"<>|\u0000-\u001f\u007f-\u009f\u200e\u200f\u2028\u2029\u202a-\u202e\u2066-\u2069]/;
const RESERVED = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i;
const RUNNABLE = new Set(['php', 'exe', 'js', 'mjs', 'sh', 'bat', 'cmd', 'com', 'scr', 'html', 'htm', 'svg', 'jsp', 'asp', 'aspx', 'dll', 'msi', 'ps1', 'vbs', 'jar', 'py', 'pl']);
const text = (b: Uint8Array, from: number, to: number): string => String.fromCharCode(...b.slice(from, to));
const u32be = (b: Uint8Array, at: number): number => ((b[at] ?? 0) * 2 ** 24) + ((b[at + 1] ?? 0) << 16) + ((b[at + 2] ?? 0) << 8) + (b[at + 3] ?? 0);
const u32le = (b: Uint8Array, at: number): number => (b[at] ?? 0) + ((b[at + 1] ?? 0) << 8) + ((b[at + 2] ?? 0) << 16) + (b[at + 3] ?? 0) * 2 ** 24;
const u16le = (b: Uint8Array, at: number): number => (b[at] ?? 0) + ((b[at + 1] ?? 0) << 8);

/**
 * FileChecker: check. Files: checked by content, kept safe, changes detected.
 * In plain words: Call check(bytes, name, size, allowedKinds) before any file is stored.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-004 | workflow none | frd FR-009.1 | contract none | subtask ST-PLT01-004-BE-01
 * @story    US-PLT01-004
 * @subtask  ST-PLT01-004-BE-01
 * @contract none
 * @ac       AC-US-PLT01-004-01
 * @owasp A03 AC-SEC-PLT-16
 * @dependencies none (framework only)
 */
export class FileChecker {
  constructor(private readonly rules: FileCheckRules) {
    if (!Number.isSafeInteger(rules.maxBytes) || rules.maxBytes < 1) throw new Error('FileChecker: a file size limit is required');
    for (const k of rules.allowed) if (!KINDS.includes(k)) throw new Error(`FileChecker: "${String(k)}" is not a known kind`);
  }

  /**
   * FileChecker.check: Upload checked by content, size, name; stored outside the web path; served after permission check
   * In plain words: reads the real type from the first bytes, compares it with the allowed kinds, checks the size, the name and the
   * structure (the file opens), and refuses with FileRefusedException naming only the reason. The name never decides the type.
   *
   * @story    US-PLT01-004
   * @subtask  ST-PLT01-004-BE-01
   * @contract none
   * @ac       AC-US-PLT01-004-01
   */
  check(file: { readonly name: unknown; readonly bytes: unknown }): CheckedFile {
    const name = typeof file.name === 'string' ? file.name : '';
    const refuse = (reason: FileRefusalReason): never => {
      const size = file.bytes instanceof Uint8Array ? file.bytes.length : undefined;
      throw new FileRefusedException(reason, { name, ...(size === undefined ? {} : { size }), limit: this.rules.maxBytes });
    };
    const bytes = file.bytes;
    if (!(bytes instanceof Uint8Array)) return refuse('damaged');
    if (bytes.length === 0) return refuse('empty');
    if (bytes.length > this.rules.maxBytes) return refuse('size');
    if (typeof file.name !== 'string' || !FileChecker.nameOk(file.name)) return refuse('name');
    const kind = FileChecker.sniff(bytes) ?? (FileChecker.extensionOf(name) === 'csv' ? 'csv' : undefined);
    if (!kind || !this.rules.allowed.includes(kind)) return refuse('type');
    if (!EXTENSIONS[kind].includes(FileChecker.extensionOf(name) ?? '')) return refuse('type');
    const verdict = FileChecker.structure(kind, bytes);
    if (verdict !== 'ok') return refuse(verdict);
    return { kind, size: bytes.length, name };
  }

  private static extensionOf(name: string): string | undefined {
    const dot = name.lastIndexOf('.');
    return dot > 0 ? name.slice(dot + 1).toLowerCase() : undefined;
  }

  private static nameOk(name: string): boolean {
    if (name.length < 1 || name.length > 100 || BAD_NAME_CHARS.test(name) || name.includes('..')) return false;
    if (/^[. ]|[. ]$/.test(name) || RESERVED.test(name.split('.')[0] ?? '')) return false;
    return !name.split('.').slice(1, -1).some((part) => RUNNABLE.has(part.toLowerCase()));
  }

  private static sniff(b: Uint8Array): FileKind | undefined {
    if (b[0] === 0x89 && text(b, 1, 4) === 'PNG') return 'png';
    if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpeg';
    if (text(b, 0, 5) === '%PDF-') return 'pdf';
    if (b[0] === 0x50 && b[1] === 0x4b && b[2] === 3 && b[3] === 4) return 'xlsx';
    if (text(b, 4, 8) === 'ftyp') return 'mp4';
    if (text(b, 0, 4) === 'RIFF' && text(b, 8, 12) === 'WEBP') return 'webp';
    return undefined;
  }

  private static structure(kind: FileKind, b: Uint8Array): 'ok' | FileRefusalReason {
    switch (kind) {
      case 'png': return FileChecker.png(b);
      case 'jpeg': return b[b.length - 2] === 0xff && b[b.length - 1] === 0xd9 && b.length > 4 ? 'ok' : 'damaged';
      case 'pdf': return FileChecker.pdf(b);
      case 'xlsx': return FileChecker.xlsx(b);
      case 'csv': return FileChecker.csv(b);
      case 'mp4': return u32be(b, 0) >= 16 && u32be(b, 0) <= b.length ? 'ok' : 'damaged';
      case 'webp': return u32le(b, 4) + 8 === b.length ? 'ok' : 'damaged';
    }
  }

  private static png(b: Uint8Array): 'ok' | 'damaged' {
    const width = u32be(b, 16);
    const height = u32be(b, 20);
    const ihdr = u32be(b, 8) === 13 && text(b, 12, 16) === 'IHDR';
    const iend = b.length > 33 && text(b, b.length - 8, b.length - 4) === 'IEND';
    return ihdr && iend && width > 0 && height > 0 && width <= 20000 && height <= 20000 ? 'ok' : 'damaged';
  }

  private static pdf(b: Uint8Array): 'ok' | 'damaged' | 'type' {
    const all = text(b, 0, b.length);
    if (!all.slice(-1024).includes('%%EOF')) return 'damaged';
    return /\/(JavaScript|JS|Launch|EmbeddedFile)\b/.test(all) ? 'type' : 'ok';
  }

  private static csv(b: Uint8Array): 'ok' | 'damaged' {
    try {
      const decoded = new TextDecoder('utf-8', { fatal: true }).decode(b);
      return decoded.trim() !== '' && !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(decoded) ? 'ok' : 'damaged';
    } catch {
      return 'damaged';
    }
  }

  private static xlsx(b: Uint8Array): 'ok' | 'damaged' | 'type' {
    let end = -1;
    for (let i = b.length - 22; i >= Math.max(0, b.length - 65_557); i -= 1) if (u32le(b, i) === 0x06054b50) { end = i; break; }
    if (end < 0) return 'damaged';
    const count = u16le(b, end + 10);
    let at = u32le(b, end + 16);
    const names: string[] = [];
    let inflated = 0;
    for (let i = 0; i < count && count <= 2000; i += 1) {
      if (u32le(b, at) !== 0x02014b50) return 'damaged';
      const len = u16le(b, at + 28);
      names.push(text(b, at + 46, at + 46 + len));
      inflated += u32le(b, at + 24);
      at += 46 + len + u16le(b, at + 30) + u16le(b, at + 32);
    }
    if (count > 2000 || names.length !== count || inflated > 200_000_000) return 'damaged';
    if (names.some((n) => n.startsWith('/') || n.includes('..') || n.includes('\\'))) return 'damaged';
    if (!names.includes('[Content_Types].xml') || !names.includes('xl/workbook.xml')) return 'damaged';
    return names.some((n) => /vbaProject\.bin$/i.test(n)) ? 'type' : 'ok';
  }
}
