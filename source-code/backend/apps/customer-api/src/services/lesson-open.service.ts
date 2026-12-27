/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/services/lesson-open.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-003-BE-05
 * @story US-CUS03-003
 * @contract none
 * @slice 3  @action new  @kind service
 */
import { LessonNotFoundException } from '@libs/content';
import type { ContentTip, LessonContentReader } from '@libs/content';
import { LessonLockedException, StageLockedException } from '@libs/learning';
import type { LessonReaderPort, StageUnlockPolicy, TipStateRepository, VehicleModelCatalogue } from '@libs/learning';

/**
 * Class RTM: ST-CUS03-003-BE-05 | US-CUS03-003 | none | criteria none of its own (platform controls apply)
 * @class LessonOpenService
 * @owasp A01 AC-SEC-CUS-06-01
 * @owasp A01 AC-SEC-CUS-06-02
 * @owasp A01 AC-SEC-CUS-07-05
 * @owasp A02 AC-SEC-CUS-03-X-05
 * Control (A01): A lesson of a stage that is not unlocked is refused with no tip content [New (epic-specific stage lock, StageUnlockPolicy of slice 2)]
 * Control (A01): A lesson id of another tenant answers not found [Reuse TenantContext, BaseModel (LLD-EPIC-PLT-01)]
 * Control (A01): A locked Education lesson is refused when requested directly [New (epic-specific stage lock, StageUnlockPolicy of slice 2)]
 * Control (A02): No child data and no reaction time in any log [Reuse MaskedLogger, LogMasker (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: it opens a lesson for the signed-in customer. The tenant and the customer are those of the verified session. It finds the lesson inside the tenant only (an unknown lesson and another tenant's lesson answer the same 404 and return no content), refuses a lesson of a stage that is not open before any tip is read (403, the same body as any refusal of access), reads the lesson in the customer's language, checks the vehicle model when one is sent or the lesson has the vehicle module (no model or a model that is not covered gives general tips that count towards the stage; a model not in the list is refused 422), adds the tip state of this customer to each tip and logs the event with the lesson id and counts only: no tip text, no choice, no child data and no reaction time. It writes nothing.
 * @dependencies StageUnlockPolicy.assertOpen (ST-CUS03-002-BE-02); LessonContentReader.readForLanguage (ST-CUS03-003-BE-06); VehicleModelCatalogue.openLesson (ST-CUS03-005-BE-05); TipStateRepository.listByLesson (ST-CUS03-004-BE-04); ContentLessonReader.find (ST-CUS03-003-BE-16); MaskedLogger.info (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export type TipSeenState = 'seen' | 'skipped' | 'not_started';

export interface OpenedTip extends ContentTip {
  readonly state: TipSeenState;
}

export interface OpenedVehicle {
  /** True when general vehicle safety tips are shown (no model, or a model the tenant has no tips for). */
  readonly general: boolean;
  readonly reason?: 'none' | 'not-covered';
  readonly modelId: string | null;
  readonly name?: string;
  readonly pictureId?: string;
  readonly points: ReadonlyArray<{ readonly id: string; readonly title: string; readonly note: string }>;
}

export interface LessonOpened {
  readonly lessonId: string;
  readonly stageId: string;
  readonly name: string;
  readonly tipCount: number;
  /** The language asked for (the saved language of the customer when none was sent). */
  readonly language: string;
  /** True when every tip of the lesson is seen by this customer. */
  readonly complete: boolean;
  readonly rewardLink: string | null;
  readonly tips: readonly OpenedTip[];
  readonly vehicle: OpenedVehicle | null;
}

export interface LessonOpenInput {
  readonly tenantId: string;
  readonly customerId: string;
  readonly lessonId: string;
  readonly language?: string;
  readonly modelId?: string;
}

export interface LessonOpenDeps {
  readonly lessons: LessonReaderPort;
  readonly locks: Pick<StageUnlockPolicy, 'assertOpen'>;
  readonly content: Pick<LessonContentReader, 'readForLanguage'>;
  readonly models: Pick<VehicleModelCatalogue, 'openLesson'>;
  readonly tips: Pick<TipStateRepository, 'listByLesson'>;
  /** A logger that masks sensitive values (MaskedLogger of the platform). */
  readonly log: { info(entry: unknown): void };
  /** The saved language of the customer (the profile of EPIC-CUS-01); 'en' when it is not given. */
  readonly savedLanguage?: (who: { readonly tenantId: string; readonly customerId: string }) => Promise<string | undefined>;
}

const LANGUAGE = /^[a-z]{2}(-[A-Za-z]{2})?$/;
const WORD = /^[A-Za-z0-9_-]{1,64}$/;
const need = (v: unknown, what: string): void => {
  if (typeof v !== 'string' || v.trim() === '') throw new Error(`LessonOpenService: the ${what} is missing`);
};

export class LessonOpenService {
  constructor(private readonly deps: LessonOpenDeps) {}

  /** Opens the lesson for the customer: the lesson with its tips in the language, the vehicle part and the tip states. */
  async open(input: LessonOpenInput): Promise<LessonOpened> {
    need(input?.tenantId, 'tenant');
    need(input.customerId, 'customer');
    if (typeof input.lessonId !== 'string' || !WORD.test(input.lessonId)) throw new Error('LessonOpenService: the lesson id is not valid');
    if (input.language !== undefined && (typeof input.language !== 'string' || !LANGUAGE.test(input.language))) throw new Error('LessonOpenService: the language is not a language code');
    const { tenantId, customerId, lessonId } = input;
    const view = await this.deps.lessons.find({ tenantId, lessonId });
    if (view === undefined) throw new LessonNotFoundException('lesson is not one of the tenant');
    await this.assertOpen(tenantId, customerId, view.stageId);
    const language = input.language ?? (await this.deps.savedLanguage?.({ tenantId, customerId })) ?? 'en';
    const content = await this.deps.content.readForLanguage({ tenantId, lessonId, language });
    if (content === undefined) throw new LessonNotFoundException('lesson is not published');
    const vehicle = content.vehicle || input.modelId !== undefined ? await this.vehicle(tenantId, input.modelId) : null;
    const rows = await this.deps.tips.listByLesson(tenantId, customerId, lessonId);
    const tips = content.tips.map((t): OpenedTip => ({ ...t, state: (rows.find((r) => r.tip_index === t.index)?.state as TipSeenState | undefined) ?? 'not_started' }));
    this.deps.log.info({ event: 'lesson_opened', lessonId, tipCount: content.tipCount, language });
    return { lessonId, stageId: content.stageId, name: content.name, tipCount: content.tipCount, language, complete: tips.every((t) => t.state === 'seen'), rewardLink: content.rewardLink, tips, vehicle };
  }

  /** A locked stage is refused as a locked lesson (403, no tip read); any other failure of the lock (a failed lookup) passes on and refuses too. */
  private async assertOpen(tenantId: string, customerId: string, stageId: string): Promise<void> {
    try {
      await this.deps.locks.assertOpen(tenantId, customerId, stageId);
    } catch (e) {
      if (e instanceof StageLockedException) throw new LessonLockedException(e);
      throw e;
    }
  }

  private async vehicle(tenantId: string, modelId: string | undefined): Promise<OpenedVehicle> {
    const choice = await this.deps.models.openLesson({ tenantId, ...(modelId === undefined ? {} : { modelId }) });
    if (choice.kind === 'general') return { general: true, reason: choice.reason, modelId: null, points: [] };
    const { model } = choice;
    return {
      general: false, modelId: model.modelId, name: model.name, ...(model.pictureId === undefined ? {} : { pictureId: model.pictureId }),
      points: (model.points ?? []).map((p, i) => ({ id: `p${i + 1}`, title: p.title, note: p.note })),
    };
  }
}
