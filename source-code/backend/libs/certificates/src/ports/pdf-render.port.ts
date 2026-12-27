/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/ports/pdf-render.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-011-BE-04
 * @story US-CUS07-011
 * @contract none
 * @slice 11  @action new  @kind port
 */
export type RenderKind = 'pdf' | 'share_image';
const KINDS: readonly string[] = ['pdf', 'share_image'];
const CONTENT_TYPE: Record<RenderKind, string> = { pdf: 'application/pdf', share_image: 'image/png' };

/** What the caller gives the maker: which file, in which language, and the text of each field (all plain text; the maker prints it as text). */
export interface PdfRenderInput {
  readonly kind: RenderKind;
  readonly language: string;
  readonly fields: Readonly<Record<string, string>>;
}

/** What the maker gives back: the bytes of the file and their content type. */
export interface PdfRenderOutput {
  readonly bytes: Uint8Array;
  readonly contentType: string;
}

const only = (v: object, keys: readonly string[]): boolean => Object.keys(v).every((k) => keys.includes(k));

/** True when the input is as the port says: a known kind, a language, text fields only and nothing else. */
export const isRenderInput = (v: unknown): v is PdfRenderInput => {
  if (typeof v !== 'object' || v === null || !only(v, ['kind', 'language', 'fields'])) return false;
  const i = v as PdfRenderInput;
  if (!KINDS.includes(i.kind) || typeof i.language !== 'string' || i.language.trim() === '') return false;
  return typeof i.fields === 'object' && i.fields !== null && Object.values(i.fields).every((f) => typeof f === 'string');
};

/** True when the answer is as the port says: real bytes and the content type that fits the kind, and nothing else. */
export const isRenderOutput = (v: unknown, kind: RenderKind): v is PdfRenderOutput => {
  if (typeof v !== 'object' || v === null || !only(v, ['bytes', 'contentType'])) return false;
  const o = v as PdfRenderOutput;
  return o.bytes instanceof Uint8Array && o.bytes.length > 0 && o.contentType === CONTENT_TYPE[kind];
};

/**
 * Class RTM: ST-CUS07-011-BE-04 | US-CUS07-011 | none | criteria none of its own (platform controls apply)
 * @class PdfRenderPort
 * In plain words: A named door to the tool that makes the certificate PDF and the share image. This epic only calls it; the tool is chosen at dependency review and gives the real
 * class later. `StubPdfRender` is the stand-in until then; `isRenderInput` and `isRenderOutput` check what goes in and what comes back.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface PdfRenderPort {
  /** Makes one file (the landscape A4 PDF, or the share picture) from the text fields; the fields are printed as text only. */
  render(input: PdfRenderInput): Promise<PdfRenderOutput>;
}
