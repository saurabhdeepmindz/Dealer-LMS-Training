/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/LessonTipPage/LessonTipPage.tsx
 * @lld-synced v0.1
 * @status  built
 * @subtask ST-CUS03-009-FE-02
 * @story US-CUS03-009
 * @contract API-PRG-03
 * @slice 9  @action create  @kind component
 * @hf HF-CUS-06-lesson-tip-awareness.html  (states: main, hindi-text, picture-slow-to-load, skipped-tips-offered-again)
 */

'use client';

import { useQueryCache } from '@/lib/use-query-cache';
import { loadPage } from '@/lib/navigation';
import { useEffect, useState, type ReactElement, type ReactNode } from 'react';
import { GuideCardSlot, type GuideCardPort } from '@/components/shared/GuideCardSlot';
import { OutputEncoder } from '@/components/shared/OutputEncoder';
import { ROUTES, learnCompletePath } from '@/constants/addressMap';
import { makeText, useLanguage, type TFunction } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import type { GuideCardStore } from '@/store/guide-card.store';
import type { ReadOptions } from '@/features/programme/hooks/useProgramme';
import { lessonQuery, modelCheck, useLesson, type LessonRead } from '@/features/programme/hooks/useLesson';
import { useSaveTip } from '@/features/programme/hooks/useSaveTip';
import type { ProgressApi } from '@/features/programme/services/progress.service';
// @fix DEF-CUS-039
import { appQueue } from '@/features/programme/hooks/useOfflineQueue';
import { useLeaveWhenSent } from '@/features/programme/hooks/useLeaveWhenSent';
import { StateMessage } from '@/components/shared/StateMessage';
import type { OfflineAnswerQueue } from '@/lib/offline/offline-answer-queue';
import type { LessonClient, LessonTip, LessonView } from '@/features/programme/services/lesson.service';
import type { VehicleModelPage } from '@/features/programme/services/vehicle-model.service';
import { EducationTipBody } from '@/features/programme/components/EducationTipBody';
import { VehiclePicker } from '@/features/programme/components/VehiclePicker';
import { SkippedTipsActions, SkippedTipsNotice } from '@/features/programme/components/SkippedTipsNotice';
import { TipActions } from '@/features/programme/components/TipActions';
import { TipPicture } from '@/features/programme/components/TipPicture';
import { TipProgressBar } from '@/features/programme/components/TipProgressBar';
import { usePictureStatus, type PictureStatus } from '@/features/programme/utils/picture-status';
import { InfoIcon } from '@/features/programme/utils/tip-icons';
import { GENERAL_VEHICLE, modelChecker, vehicleKind } from '@/features/programme/utils/vehicle-view';
import { backTarget, goBackToSkipped, initFlow, isLast, skippedNumbers, step, type FlowState } from '@/features/programme/utils/tip-flow';

export interface LessonTipPageProps {
  readonly stageId: string;
  readonly lessonId: string;
  readonly store?: LanguageStore;
  /** The read of the lesson (API-PRG-03); the page makes its own when none is given. */
  readonly lessonRead?: ReadOptions<LessonRead>;
  /** The progress client that saves a tip (API-PRG-04); the real one when none is given. */
  readonly saveApi?: Pick<ProgressApi, 'save'>;
  /** The offline queue that the lesson waits for before it is left (the app's own when not given). */
  readonly queue?: Pick<OfflineAnswerQueue, 'retry'>;
  /** The lesson client used when the customer picks another model (the Education lesson); the real one when none is given. */
  readonly client?: Pick<LessonClient, 'getLesson'>;
  /** The read of the model list of the picker (API-PRG-05). */
  readonly modelsRead?: ReadOptions<VehicleModelPage>;
  readonly guide?: GuideCardStore;
  readonly card?: GuideCardPort;
  readonly onAsk?: () => void;
  /** The place of the Ask button (EPIC-CUS-04). */
  readonly askSlot?: ReactNode;
  /** Moves to another address; the browser address by default. */
  readonly navigate?: (href: string) => void;
  /** For tests and stories: the place in the tips at the start, and the state of the picture. */
  readonly initialFlow?: FlowState;
  readonly initialPoint?: string | null;
  readonly initialPickerOpen?: boolean;
  readonly pictureStatus?: PictureStatus;
}

/** Where a refused lesson goes: the home screen, with no tip text. */
export function refusalTarget(): string {
  return ROUTES.home;
}

const go = loadPage;

function Message({ children }: { readonly children: ReactNode }): ReactElement {
  return <div className="cx-body">{children}</div>;
}

type Watch = ReturnType<typeof usePictureStatus>;

function TipText({ tip }: { readonly tip: LessonTip }): ReactElement {
  return (
    <div>
      <h2 data-s="tip-h">{OutputEncoder.encode(tip.heading)}</h2>
      <p data-s="tip-p">{OutputEncoder.encode(tip.text)}</p>
    </div>
  );
}

function TipBody({ tip, t, picture, store }: { readonly tip: LessonTip; readonly t: TFunction; readonly picture: Watch; readonly store: LanguageStore }): ReactElement {
  return (
    <>
      <TipPicture address={tip.pictureAddress} alt={tip.pictureAlt} aiGenerated={tip.aiGenerated} status={picture.status} onLoad={picture.onLoad} onError={picture.onError} store={store} />
      <TipText tip={tip} />
      {picture.status === 'slow' ? <div className="cx-alert info" role="status"><InfoIcon /><div>{t('lesson.pictureSlow')}</div></div> : null}
    </>
  );
}

function BackButton({ onBack, t }: { readonly onBack: () => void; readonly t: TFunction }): ReactElement {
  return (
    <button type="button" className="cx-back" aria-label={t('lesson.back')} onClick={onBack}>
      <svg className="ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7M19 12H5" /></svg>
    </button>
  );
}

/**
 * Class RTM: ST-CUS03-009-FE-02 | US-CUS03-009 | API-PRG-03 | criteria AC-SEC-CUS-06-04
 * @class LessonTipPage
 * @owasp A03 AC-SEC-CUS-06-04
 * Control (A03): A tip heading or text with markup or script is shown as text and does not run [Reuse OutputEncoder.render (LLD-EPIC-PLT-01)]
 * @owasp A01 AC-SEC-CUS-07-05
 * Control (A01): A locked Education lesson reached by a link shows the home screen [Reuse RouteGuard (LLD-EPIC-PLT-01); the refusal itself is StageUnlockPolicy of slice 2]
 * In plain words: Draws the Awareness tip screen (CUS-06): the stage name, the guide card line, the segmented bar, the picture, the heading and the text, and the buttons Continue and Skip.
 * All text comes from UseText; the tip, its heading and the stage name come from the server and are drawn as text. Each tap saves the tip (seen or skipped) and then the flow of the tips
 * (tip-flow) moves on; the skipped tips are offered again on the last tip; a finished lesson opens the stage-complete screen. A refused lesson shows no tip and opens the home screen.
 * @dependencies useLesson (ST-CUS03-009-FE-07); useSaveTip (ST-CUS03-009-FE-08); TipProgressBar, TipPicture, SkippedTipsNotice, TipActions (FE-03 to FE-06); GuideCardSlot (EPIC-CUS-02); OutputEncoder (ST-PLT01-003-FE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function LessonTipPage({ stageId, lessonId, store = languageStore, lessonRead, saveApi, queue, client, modelsRead, guide, card, onAsk, askSlot, navigate = go, initialFlow, initialPoint = null, initialPickerOpen, pictureStatus }: LessonTipPageProps): ReactElement {
  const language = useLanguage(store);
  const cache = useQueryCache();
  const t = makeText({ current: () => language });
  const [model, setModel] = useState<string | undefined>(undefined);
  const [general, setGeneral] = useState(false);
  const [point, setPoint] = useState<string | null>(initialPoint);
  const chosenRead = model === undefined ? lessonRead : client ? lessonQuery(client, { lessonId, language, modelId: model }) : undefined;
  const read = useLesson({ lessonId, language, modelId: model }, chosenRead);
  const [local, setLocal] = useState<FlowState | undefined>(initialFlow);
  const [failed, setFailed] = useState(false);
  const saver = useSaveTip(saveApi);
  const lesson = read.lesson;
  const flow = local ?? (lesson ? initFlow(lesson.tips) : undefined);
  const tip = lesson && flow ? lesson.tips[flow.position] : undefined;
  const watch = usePictureStatus(tip?.pictureAddress ?? null);
  const picture = pictureStatus ? { ...watch, status: pictureStatus } : watch;
  useEffect(() => { if (read.refused) navigate(refusalTarget()); }, [read.refused]); // eslint-disable-line react-hooks/exhaustive-deps
  const [kept, setKept] = useState(false);
  const leaving = useLeaveWhenSent(flow?.done === true, kept, () => navigate(learnCompletePath(stageId)), queue ?? appQueue(cache));
  if (read.refused) return <Message><a className="cx-btn" href={refusalTarget()}>{t('lesson.back')}</a></Message>;
  if (read.status === 'error') return <FailedCard t={t} onRetry={() => void read.reload()} />;
  if (leaving.holding) return <Message><StateMessage kind="offline" onAction={leaving.tryAgain} store={store} /></Message>;
  if (!lesson || !flow) return <Message><p className="cx-note" role="status">{t('lesson.loading')}</p></Message>;
  if (lesson.tips.length === 0 || !tip) return <Message><h1 className="cx-title">{OutputEncoder.encode(lesson.name)}</h1><p className="cx-note">{t('lesson.noTips')}</p></Message>;
  const vehicle = lesson.vehicle && general ? GENERAL_VEHICLE : lesson.vehicle;
  const act = async (mark: 'seen' | 'skipped'): Promise<void> => {
    try {
      const out = await saver.save(lesson.lessonId, tip.index, mark);
      if (out.kind === 'dropped') { setFailed(true); return; }
      if (out.kind === 'kept') setKept(true);
      setFailed(false);
      setPoint(null);
      setLocal(step(flow, mark));
    } catch {
      setFailed(true);
    }
  };
  const chosen = (id: string | null): void => {
    setPoint(null);
    setLocal(undefined);
    if (id === null) { setGeneral(true); return; }
    setGeneral(false);
    setModel(id);
  };
  const counter = t('lesson.tipOf', { current: flow.position + 1, total: lesson.tips.length });
  return (
    <>
      <div className="cx-body withask">
        {flow.position > 0 && !flow.review ? <BackButton t={t} onBack={() => { const b = backTarget(flow); if (b.kind === 'tip') setLocal(b.state); }} /> : null}
        <h1 className="cx-title">{OutputEncoder.encode(lesson.name)}</h1>
        <GuideCardSlot variant="strip" text={tip.text} store={store} guide={guide} card={card} onAsk={onAsk} />
        {vehicle && !flow.review ? <VehiclePicker counter={counter} selectedId={vehicle.modelId} selectedName={vehicleName(vehicle, t)} check={modelChecker(modelCheck(cache, client), lesson.lessonId, language)} onChosen={chosen} modelsRead={modelsRead} initialOpen={initialPickerOpen ?? vehicleKind(vehicle) === 'unknown'} store={store} /> : null}
        <div className="cx-stack">
          <TipProgressBar current={flow.position + 1} states={flow.marks} showHeading={!vehicle || flow.review} store={store} />
          {flow.review ? <SkippedTipsNotice skipped={skippedNumbers(flow)} stageName={lesson.name} store={store} /> : vehicle
            ? <EducationTipBody tip={tip} vehicle={vehicle} picture={picture} chosenId={point} onPoint={setPoint} store={store}><TipText tip={tip} /></EducationTipBody>
            : <TipBody tip={tip} t={t} picture={picture} store={store} />}
          {failed ? <p className="cx-note" role="alert">{t('lesson.save.error')}</p> : null}
        </div>
      </div>
      <div className="cx-action">
        {askSlot}
        {flow.review
          ? <SkippedTipsActions onGoBack={() => setLocal(goBackToSkipped(flow))} store={store} />
          : <TipActions last={isLast(flow, lesson.tips.length)} pending={saver.saving} onContinue={() => act('seen')} onSkip={() => act('skipped')} store={store} />}
      </div>
    </>
  );
}

/** The name in the heading line of the picker: the model, 'Another model' for general tips, or nothing (then the picker asks to choose). */
function vehicleName(vehicle: NonNullable<LessonView['vehicle']>, t: TFunction): string | null {
  const kind = vehicleKind(vehicle);
  if (kind === 'covered') return vehicle.name ?? null;
  return kind === 'not-covered' ? t('vehicle.another') : null;
}

function FailedCard({ t, onRetry }: { readonly t: TFunction; readonly onRetry: () => void }): ReactElement {
  return (
    <div className="cx-body">
      <div className="cb-ecard">
        <div className="h"><span>{t('lesson.error.title')}</span></div>
        <p>{t('lesson.error.body')}</p>
        <button type="button" className="cx-btn sec" onClick={onRetry}>{t('lesson.error.retry')}</button>
      </div>
    </div>
  );
}

export type { LessonView };
