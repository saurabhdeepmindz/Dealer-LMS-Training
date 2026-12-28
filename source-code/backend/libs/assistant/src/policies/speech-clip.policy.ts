/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/policies/speech-clip.policy.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-004-BE-06
 * @story US-CUS04-004
 * @contract none
 * @slice 4  @action new  @kind policy
 */

import { ClipRefusedException } from '../errors/clip-refused.exception.js';

/**
 * Class RTM: ST-CUS04-004-BE-06 | US-CUS04-004 | none | criteria none of its own (platform controls apply)
 * @class SpeechClipPolicy
 * @owasp A03 AC-SEC-CUS-10-05
 * Control (A03): A clip of the wrong type, too long or too large is refused and not kept [Reuse FileChecker, RequestLimitsPolicy (LLD-EPIC-PLT-01)]
 * In plain words: Holds the rules for the spoken clip: type, length and size.
 * @dependencies FileChecker.check (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
/** Bytes allowed for each second of the listening limit, and the hard ceiling of one clip. */
export const CLIP_BYTES_PER_SECOND = 100_000;
export const CLIP_MAX_BYTES = 6_000_000;

const at = (b: Uint8Array, from: number, text: string): boolean => text.split('').every((c, i) => b[from + i] === c.charCodeAt(0));

export class SpeechClipPolicy {
  /**
   * The type is read from the first bytes. The length is read from a WAV header; the compressed types carry no
   * reliable length, so for them the size limit is what bounds the clip.
   */
  assertClip(clip: { readonly bytes: Uint8Array }, maxSeconds: number): void {
    const bytes = clip.bytes;
    if (bytes.length > Math.min(maxSeconds * CLIP_BYTES_PER_SECOND, CLIP_MAX_BYTES)) throw new ClipRefusedException(413, 'The clip is too large.');
    const type = this.typeOf(bytes);
    if (!type) throw new ClipRefusedException(422, 'Send a sound recording.');
    if (type === 'wav' && this.wavSeconds(bytes) > maxSeconds) throw new ClipRefusedException(422, 'The question is too long.');
  }

  private typeOf(b: Uint8Array): 'wav' | 'webm' | 'ogg' | 'mp4' | 'mp3' | undefined {
    if (b.length < 12) return undefined;
    if (at(b, 0, 'RIFF') && at(b, 8, 'WAVE')) return 'wav';
    if (b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3) return 'webm';
    if (at(b, 0, 'OggS')) return 'ogg';
    if (at(b, 4, 'ftyp')) return 'mp4';
    if (at(b, 0, 'ID3') || (b[0] === 0xff && ((b[1] ?? 0) & 0xe0) === 0xe0)) return 'mp3';
    return undefined;
  }

  /** Length of a WAV from its byte rate; a header with no byte rate counts as too long. */
  private wavSeconds(b: Uint8Array): number {
    if (b.length < 44) return Number.POSITIVE_INFINITY;
    const view = new DataView(b.buffer, b.byteOffset, b.byteLength);
    const rate = view.getUint32(28, true);
    return rate > 0 ? (b.length - 44) / rate : Number.POSITIVE_INFINITY;
  }
}
