/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/ports/pdf-render.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-011-BE-05
 * @story US-CUS07-011
 * @contract none
 * @slice 11  @action new  @kind fake
 */
import { isRenderInput, isRenderOutput } from './pdf-render.port.js';
import type { PdfRenderInput, PdfRenderOutput, PdfRenderPort } from './pdf-render.port.js';

const CONTENT_TYPE = { pdf: 'application/pdf', share_image: 'image/png' } as const;
const copyOf = (o: PdfRenderOutput): PdfRenderOutput => ({ bytes: new Uint8Array(o.bytes), contentType: o.contentType });

/**
 * Class RTM: ST-CUS07-011-BE-05 | US-CUS07-011 | none (test) | criteria none of its own (platform controls apply)
 * @class StubPdfRender
 * In plain words: A stand-in for PdfRenderPort, used by tests until the real PDF tool is chosen. It gives bytes that hold the text of the fields (so a test can see what was
 * printed), keeps every call, gives what `seed` says when it was told to, and `failNext` makes the next call fail once.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StubPdfRender implements PdfRenderPort {
  private seeded: PdfRenderOutput | undefined;
  private failure: Error | undefined;
  private readonly seen: PdfRenderInput[] = [];

  /** Every call so far, as copies (a test cannot change them). */
  get calls(): readonly PdfRenderInput[] {
    return Object.freeze(this.seen.map((i) => ({ kind: i.kind, language: i.language, fields: { ...i.fields } })));
  }

  /** From now on every call gives these bytes; an answer that is not as the port says is refused. */
  seed(output: PdfRenderOutput): void {
    if (!isRenderOutput(output, output.contentType === CONTENT_TYPE.share_image ? 'share_image' : 'pdf')) throw new Error('StubPdfRender.seed: the answer is not as the port says');
    this.seeded = copyOf(output);
  }

  /** The next call fails once with this error. */
  failNext(error: Error): void {
    this.failure = error;
  }

  async render(input: PdfRenderInput): Promise<PdfRenderOutput> {
    if (this.failure) {
      const error = this.failure;
      this.failure = undefined;
      throw error;
    }
    if (!isRenderInput(input)) throw new Error('StubPdfRender.render: the input is not as the port says');
    this.seen.push({ kind: input.kind, language: input.language, fields: { ...input.fields } });
    if (this.seeded) return copyOf(this.seeded);
    const text = `%stub-${input.kind}-${input.language}\n${Object.entries(input.fields).map(([k, v]) => `${k}=${v}`).join('\n')}`;
    return { bytes: new TextEncoder().encode(text), contentType: CONTENT_TYPE[input.kind] };
  }
}
