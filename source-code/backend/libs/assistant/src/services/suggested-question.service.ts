/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/suggested-question.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-002-BE-05
 * @story US-CUS04-002
 * @contract none
 * @slice 2  @action new  @kind service
 */
import type { TenantContext } from '@libs/database';
import type { ApprovedQuestionSourcePort, QuestionPage, SuggestedQuestion } from '../ports/approved-question-source.port.js';
import type { AssistantLanguage } from '../ports/assistant-settings.port.js';
import type { AssistantWindowService } from './assistant-window.service.js';

export interface SuggestedQuestionListInput {
  readonly customerId: string;
  readonly limit?: number;
  readonly cursor?: string;
  readonly search?: string;
  readonly topic?: string;
}

export interface RelatedQuestionInput {
  readonly topic: string;
  readonly answeredChipId: string;
  readonly language: AssistantLanguage;
}

export interface SuggestedQuestionDeps {
  readonly tenant: Pick<TenantContext, 'requireTenant'>;
  readonly questions: ApprovedQuestionSourcePort;
  readonly window: Pick<AssistantWindowService, 'firstButtonIds'>;
  readonly savedLanguage?: (who: { readonly tenantId: string; readonly customerId: string }) => Promise<AssistantLanguage | undefined>;
}

export const QUESTION_PAGE = { standard: 20, max: 100 } as const;
export const RELATED_QUESTIONS = 2;

/**
 * Class RTM: ST-CUS04-002-BE-05 | US-CUS04-002 | none | criteria none of its own (platform controls apply)
 * @class SuggestedQuestionService
 * @owasp A01 AC-SEC-CUS-10-02
 * Control (A01): The question list is read inside the caller's tenant only [Reuse TenantContext, BaseModel (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform lists more questions and matching questions a few at a time. In short: read the page of published questions that have an answer video for the tenant only (ApprovedQuestionSourcePort.page, by search text or topic).
 * @dependencies ApprovedQuestionSourcePort.page (ST-CUS04-001-BE-10); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SuggestedQuestionService {
  constructor(private readonly deps: SuggestedQuestionDeps) {}

  /** A page of the tenant's other published questions with a video: the first buttons of the window are left out. */
  async page(input: SuggestedQuestionListInput): Promise<QuestionPage> {
    const tenantId = this.deps.tenant.requireTenant();
    const language = (await this.deps.savedLanguage?.({ tenantId, customerId: input.customerId })) ?? 'en';
    const limit = Math.min(QUESTION_PAGE.max, input.limit ?? QUESTION_PAGE.standard);
    const excludeChipIds = await this.deps.window.firstButtonIds(language);
    return this.deps.questions.page({
      tenantId, language, limit, excludeChipIds,
      ...(input.cursor === undefined ? {} : { cursor: input.cursor }),
      ...(input.search === undefined ? {} : { search: input.search }),
      ...(input.topic === undefined ? {} : { topic: input.topic }),
    });
  }

  /** After an answer: at most two other questions of the same topic. */
  async relatedFor(input: RelatedQuestionInput): Promise<readonly SuggestedQuestion[]> {
    const tenantId = this.deps.tenant.requireTenant();
    const found = await this.deps.questions.page({ tenantId, language: input.language, topic: input.topic, excludeChipIds: [input.answeredChipId], limit: RELATED_QUESTIONS });
    return found.items.slice(0, RELATED_QUESTIONS);
  }
}
