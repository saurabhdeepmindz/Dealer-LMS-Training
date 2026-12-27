/**
 * @file    file-checker.service.spec.ts
 * @module  Infrastructure
 * @story   US-PLT01-004
 * @subtask ST-PLT01-004-BE-01
 * @tc      TC-PLT01-004-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: an uploaded file is accepted only when its real type, read from its first bytes, is on the allowed list, it is
 * not too large, its name is safe and it opens; the name never decides the type.
 */
import { describe, expect, it } from 'vitest';
import { FileChecker } from './file-checker.service.js';
import { FileRefusedException } from '../errors/file-refused.exception.js';
import type { FileRefusalReason } from '../errors/file-refused.exception.js';

const enc = (s: string): Uint8Array => new TextEncoder().encode(s);
const cat = (...parts: Uint8Array[]): Uint8Array => Uint8Array.from(parts.flatMap((p) => [...p]));
const u32 = (n: number): Uint8Array => Uint8Array.from([(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]);
const le32 = (n: number): Uint8Array => Uint8Array.from([n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255]);
const le16 = (n: number): Uint8Array => Uint8Array.from([n & 255, (n >>> 8) & 255]);

const png = (w = 2, h = 2): Uint8Array =>
  cat(Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), u32(13), enc('IHDR'), u32(w), u32(h), Uint8Array.from([8, 2, 0, 0, 0]), u32(0), u32(0), enc('IEND'), u32(0xae426082));
const jpeg = (): Uint8Array => cat(Uint8Array.from([0xff, 0xd8, 0xff, 0xe0, 0, 4, 0, 0]), enc('data'), Uint8Array.from([0xff, 0xd9]));
const pdf = (extra = ''): Uint8Array => enc(`%PDF-1.7\n1 0 obj\n<< /Type /Catalog ${extra}>>\nendobj\ntrailer\n<< >>\n%%EOF\n`);
const csv = (): Uint8Array => enc('name,qty\nAsha,3\n');
const mp4 = (): Uint8Array => cat(u32(24), enc('ftypisom'), u32(0), enc('isomiso2'));
const webp = (): Uint8Array => cat(enc('RIFF'), le32(12), enc('WEBPVP8 '), le32(0));
/** A minimal zip with the given entry names (stored, no data) and a correct central directory. */
function zip(names: string[]): Uint8Array {
  const locals: Uint8Array[] = [];
  const centrals: Uint8Array[] = [];
  let offset = 0;
  for (const name of names) {
    const n = enc(name);
    const local = cat(le32(0x04034b50), le16(20), le16(0), le16(0), le16(0), le16(0), le32(0), le32(0), le32(0), le16(n.length), le16(0), n);
    centrals.push(cat(le32(0x02014b50), le16(20), le16(20), le16(0), le16(0), le16(0), le16(0), le32(0), le32(0), le32(0), le16(n.length), le16(0), le16(0), le16(0), le16(0), le32(0), le32(offset), n));
    locals.push(local);
    offset += local.length;
  }
  const dir = cat(...centrals);
  return cat(...locals, dir, le32(0x06054b50), le16(0), le16(0), le16(names.length), le16(names.length), le32(dir.length), le32(offset), le16(0));
}
const xlsx = (): Uint8Array => zip(['[Content_Types].xml', 'xl/workbook.xml', 'xl/worksheets/sheet1.xml']);

const checker = new FileChecker({ allowed: ['png', 'jpeg', 'pdf', 'xlsx', 'csv', 'mp4', 'webp'], maxBytes: 1_000_000 });
const refusedFor = (name: unknown, bytes: unknown, c: FileChecker = checker): FileRefusalReason => {
  try {
    c.check({ name, bytes });
  } catch (e) {
    expect(e).toBeInstanceOf(FileRefusedException);
    return (e as FileRefusedException).reason;
  }
  throw new Error('was not refused');
};

describe('FileChecker accepts a good file of each allowed kind', () => {
  it.each([
    ['photo.png', png(), 'png'],
    ['photo.jpg', jpeg(), 'jpeg'],
    ['photo.JPEG', jpeg(), 'jpeg'],
    ['notes.pdf', pdf(), 'pdf'],
    ['sheet.xlsx', xlsx(), 'xlsx'],
    ['data.csv', csv(), 'csv'],
    ['clip.mp4', mp4(), 'mp4'],
    ['pic.webp', webp(), 'webp'],
    ['report.v2.final.pdf', pdf(), 'pdf'],
  ])('%s is %s', (name, bytes, kind) => {
    expect(checker.check({ name, bytes })).toEqual({ kind, size: (bytes as Uint8Array).length, name });
  });
});

describe('FileChecker refuses', () => {
  it('a wrong type by content, whatever the name says', () => {
    expect(refusedFor('photo.png', enc('<?php system($_GET["c"]); ?>'))).toBe('type');
    expect(refusedFor('photo.png', cat(Uint8Array.from([0x4d, 0x5a, 0x90, 0]), enc('This program')))).toBe('type');
    expect(refusedFor('notes.pdf', png())).toBe('type');
    expect(refusedFor('page.png', enc('<html><script>x()</script></html>'))).toBe('type');
  });

  it('a kind that is real but not on the allowed list', () => {
    const imagesOnly = new FileChecker({ allowed: ['png', 'jpeg'], maxBytes: 1000 });
    expect(refusedFor('notes.pdf', pdf(), imagesOnly)).toBe('type');
    expect(refusedFor('a.png', png(), new FileChecker({ allowed: [], maxBytes: 1000 }))).toBe('type');
  });

  it('a name whose extension does not belong to the real kind', () => {
    expect(refusedFor('photo.exe', png())).toBe('type');
    expect(refusedFor('photo.pdf', png())).toBe('type');
    expect(refusedFor('photo', png())).toBe('type');
  });

  it('a file that is too large (the size is checked first), and an empty one', () => {
    const small = new FileChecker({ allowed: ['png'], maxBytes: 20 });
    expect(refusedFor('a.png', png(), small)).toBe('size');
    expect(refusedFor('a.png', new Uint8Array(0))).toBe('empty');
  });

  it.each([
    '../a.png', 'a/b.png', 'a\\b.png', 'C:\\a.png', 'a\r\nb.png', 'a\u0000.png', '.hidden.png', 'a.png.', ' a.png', 'a.png ', '',
    'CON.png', 'nul.png', 'a:b.png', 'a*b.png', 'a?b.png', 'a<b>.png', 'a|b.png', `${'a'.repeat(120)}.png`, 'shell.php.png', 'run.exe.png', 'page.html.png', 'a\u202Egnp.png',
  ])('the unsafe name %j', (name) => {
    expect(refusedFor(name, png())).toBe('name');
  });

  it('a name or bytes that are not text or a byte array', () => {
    expect(refusedFor(5, png())).toBe('name');
    expect(refusedFor('a.png', 'not bytes')).toBe('damaged');
    expect(refusedFor('a.png', null)).toBe('damaged');
  });

  it('a damaged file of each kind (cut short, wrong ends, empty picture)', () => {
    expect(refusedFor('a.png', png().slice(0, 30))).toBe('damaged');
    expect(refusedFor('a.png', png(0, 0))).toBe('damaged');
    expect(refusedFor('a.png', png(40000, 40000))).toBe('damaged');
    expect(refusedFor('a.jpg', jpeg().slice(0, 6))).toBe('damaged');
    expect(refusedFor('a.pdf', enc('%PDF-1.7\n1 0 obj\n<< >>\nendobj\n'))).toBe('damaged');
    expect(refusedFor('a.xlsx', xlsx().slice(0, 40))).toBe('damaged');
    expect(refusedFor('a.xlsx', zip(['hello.txt']))).toBe('damaged');
    expect(refusedFor('a.csv', cat(csv(), Uint8Array.from([0])))).toBe('damaged');
    expect(refusedFor('a.csv', Uint8Array.from([0x6e, 0xff, 0xfe, 0x2c]))).toBe('damaged');
    expect(refusedFor('a.mp4', cat(u32(4), enc('ftyp')))).toBe('damaged');
    expect(refusedFor('a.webp', cat(enc('RIFF'), le32(500), enc('WEBPVP8 ')))).toBe('damaged');
  });

  it('active content: a PDF that runs script or launches a program, a workbook with macros, a zip with a path out', () => {
    expect(refusedFor('a.pdf', pdf('/OpenAction << /S /JavaScript /JS (app.alert(1)) >> '))).toBe('type');
    expect(refusedFor('a.pdf', pdf('/AA << /Launch /Win >> '))).toBe('type');
    expect(refusedFor('a.xlsx', zip(['[Content_Types].xml', 'xl/workbook.xml', 'xl/vbaProject.bin']))).toBe('type');
    expect(refusedFor('a.xlsx', zip(['[Content_Types].xml', 'xl/workbook.xml', '../../evil.sh']))).toBe('damaged');
  });
});

describe('FileChecker settings', () => {
  it('refuses settings without a size limit or with an unknown kind', () => {
    expect(() => new FileChecker({ allowed: ['png'], maxBytes: 0 })).toThrow();
    expect(() => new FileChecker({ allowed: ['png'], maxBytes: Number.NaN })).toThrow();
    expect(() => new FileChecker({ allowed: ['exe' as never], maxBytes: 10 })).toThrow();
  });

  it('never repeats the bytes or the name in the refusal body (the name is kept for the log)', () => {
    try {
      checker.check({ name: 'secret-plan.png', bytes: enc('not a picture') });
    } catch (e) {
      const err = e as FileRefusedException;
      expect(JSON.stringify(err.toBody('r'))).not.toContain('secret-plan');
      expect(err.detail?.name).toBe('secret-plan.png');
    }
  });
});
