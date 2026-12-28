/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/speech-intake.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-004-BE-05
 * @story US-CUS04-004
 * @contract none
 * @slice 4  @action new  @kind service
 */

import type { TenantContext } from '@libs/database';
import type { AudioClip, ClipDisposer, SpeechPort } from '@libs/speech';
import { SpeechFailedException } from '../errors/speech-failed.exception.js';
import { SpeechClipPolicy } from '../policies/speech-clip.policy.js';
import type { AssistantMessagesService } from './assistant-messages.service.js';
import type { AssistantWindowService } from './assistant-window.service.js';
import type { AskAnswer, QuestionIntakeService } from './question-intake.service.js';

/**
 * Class RTM: ST-CUS04-004-BE-05 | US-CUS04-004 | none | criteria none of its own (platform controls apply)
 * @class SpeechIntakeService
 * @owasp A02 AC-SEC-CUS-04-X-03
 * Control (A02): The clip is deleted when the text is back or the call has failed [New (epic-specific clip disposal, ClipDisposer of slice 16; action: add to platform)]
 * In plain words: Does one job of the story: platform takes a spoken question, turns it into text and checks it like a typed one. In short: SpeechClipPolicy.assertClip checks the type by content (FileChecker.check), the length (30 seconds by default, the tenant's listening limit again on the server) and the size; a wrong ...
 * @dependencies SpeechClipPolicy.assertClip (ST-CUS04-004-BE-06); SpeechPort.toText (other epic or framework); ClipDisposer.dispose (ST-CUS04-016-BE-02); QuestionIntakeService.handleText (ST-CUS04-003-BE-05); FileChecker.check (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface SpokenQuestion {
  readonly customerId: string;
  readonly dealerId?: string;
  readonly key: string;
  readonly clip: AudioClip;
}

export interface SpokenAnswer extends AskAnswer {
  /** The words heard, so that the window can show them as the customer's question. */
  readonly question: string;
}

export interface SpeechIntakeDeps {
  readonly tenant: Pick<TenantContext, 'requireTenant'>;
  readonly window: Pick<AssistantWindowService, 'limitsFor'>;
  readonly messages: Pick<AssistantMessagesService, 'read'>;
  readonly speech: SpeechPort;
  readonly disposer: Pick<ClipDisposer, 'dispose'>;
  readonly intake: Pick<QuestionIntakeService, 'handleText'>;
  /** AssistantOutsideCalls.speechRule().timeoutMs */
  readonly timeoutMs: number;
}

const DEVANAGARI = /\p{Script=Devanagari}/u;

export class SpeechIntakeService {
  private readonly policy = new SpeechClipPolicy();

  constructor(private readonly deps: SpeechIntakeDeps) {}

  /** The clip is checked, turned into words, deleted, and the words are handled as a typed question. */
  async ask(spoken: SpokenQuestion): Promise<SpokenAnswer> {
    const heard = await this.hear(spoken.clip);
    if (heard === '') return this.notHeard();
    const language = DEVANAGARI.test(heard) ? 'hi' : 'en';
    const answer = await this.deps.intake.handleText({ customerId: spoken.customerId, dealerId: spoken.dealerId, key: spoken.key, text: heard, language });
    return { ...answer, question: heard };
  }

  private async hear(clip: AudioClip): Promise<string> {
    const tenantId = this.deps.tenant.requireTenant();
    try {
      this.policy.assertClip(clip, (await this.deps.window.limitsFor()).maxSpeechSeconds);
      return (await this.toText(tenantId, clip)).trim();
    } finally {
      await this.deps.disposer.dispose(clip);
    }
  }

  private async toText(tenantId: string, clip: AudioClip): Promise<string> {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const late = new Promise<never>((_resolve, reject) => {
      timer = setTimeout(() => reject(new Error('speech to text timed out')), this.deps.timeoutMs);
    });
    try {
      return await Promise.race([this.deps.speech.toText(tenantId, clip), late]);
    } catch (error) {
      throw new SpeechFailedException(await this.wording('try_again'), error);
    } finally {
      clearTimeout(timer);
    }
  }

  /** Nothing understood: no question is made and the customer is asked to repeat or type. */
  private async notHeard(): Promise<SpokenAnswer> {
    return { kind: 'unreadable', text: await this.wording('unclear'), label: null, videoAddress: null, messageKey: 'unclear', question: '' };
  }

  private async wording(key: 'try_again' | 'unclear'): Promise<string> {
    const message = (await this.deps.messages.read()).messages.find((m) => m.key === key);
    return message?.en ?? message?.hi ?? '';
  }
}
