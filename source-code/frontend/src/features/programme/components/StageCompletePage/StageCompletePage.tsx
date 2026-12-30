'use client';

/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/StageCompletePage/StageCompletePage.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-011-FE-02
 * @story US-CUS03-011
 * @contract API-PRG-06
 * @slice 11  @action new  @kind component
 * @hf HF-CUS-08-stage-complete.html  (states: awareness-complete, education-complete, assessment-complete-shown-with-the-result-instead)
 */
import { AppLink } from '@/components/ui/AppLink';
import { moveTo } from '@/lib/navigation';
import { useEffect, type ReactElement, type ReactNode } from 'react';
import { GuideCardSlot, type GuideCardPort } from '@/components/shared/GuideCardSlot';
import { ROUTES, comingSoonPath, learnLessonPath } from '@/constants/addressMap';
import { makeText, useLanguage, type TFunction } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import type { GuideCardStore } from '@/store/guide-card.store';
import { sessionStore, type SessionInfo } from '@/store/session.store';
import { useProgramme, type ReadOptions } from '@/features/programme/hooks/useProgramme';
import { useStageCompletion } from '@/features/programme/hooks/useStageCompletion';
import type { CompletionRead, StageCompletion } from '@/features/programme/services/stage-completion.service';
import type { Programme } from '@/features/programme/types/programme.types';
import { CompletionMark } from '@/features/programme/components/CompletionMark';
import { StageSummaryRow } from '@/features/programme/components/StageSummaryRow';

export interface StageCompletePageProps {
  readonly stageId: string;
  readonly store?: LanguageStore;
  /** The read of the summary (API-PRG-06); the page makes its own when none is given. */
  readonly completionRead?: ReadOptions<CompletionRead>;
  /** The programme, for the first lesson of the next stage. */
  readonly programmeRead?: ReadOptions<Programme>;
  readonly session?: { read(): SessionInfo | undefined };
  readonly guide?: GuideCardStore;
  readonly card?: GuideCardPort;
  readonly onAsk?: () => void;
  /** The place of the Ask button (EPIC-CUS-04). */
  readonly askSlot?: ReactNode;
  /** Moves to another address; the browser address by default. */
  readonly navigate?: (href: string) => void;
}

const go = moveTo;

const stageName = (s: StageCompletion, stageId: string): string => s.stages.find((x) => x.stageId === stageId)?.name ?? '';

/** The guide message: the customer's first name appears only here, and is drawn as text by the assistant card. */
function guideText(s: StageCompletion, name: string, t: TFunction): string {
  const stage = stageName(s, s.stageId);
  const done = name ? t('stage.guide.done', { name, stage }) : t('stage.guide.doneNoName', { stage });
  if (s.next.kind === 'assessment') return `${done} ${t('stage.guide.quiz')}`;
  if (s.next.kind !== 'stage') return done;
  return `${done} ${s.order === 1 ? t('stage.guide.bike') : t('stage.guide.next', { stage: stageName(s, s.next.stageId) })}`;
}

function ResultCard({ result, t }: { readonly result: NonNullable<StageCompletion['result']>; readonly t: TFunction }): ReactElement {
  const { score, passMark, total } = result;
  const percent = total ? Math.min(100, Math.round((score * 100) / total)) : undefined;
  return (
    <div className="cx-card" data-s="cardrow">
      {percent === undefined ? null : (
        <svg width="64" height="64" viewBox="0 0 64 64" data-s="ring" role="img" aria-label={t('stage.result.ring', { percent })}>
          <circle cx="32.0" cy="32.0" r="26" fill="none" stroke="var(--stroke-100)" strokeWidth="7" />
          <circle cx="32.0" cy="32.0" r="26" fill="none" stroke={result.passed ? 'var(--success-default)' : 'var(--primary-500)'} strokeWidth="7" strokeDasharray="163.4" strokeDashoffset={(163.4 * (1 - percent / 100)).toFixed(1)} strokeLinecap="round" transform="rotate(-90 32.0 32.0)" />
          <text x="32.0" y="37.4" textAnchor="middle" data-s="ff" fontWeight="700" fontSize="15" fill="var(--text-default)">{t('stage.result.ring', { percent })}</text>
        </svg>
      )}
      <div>
        <b>{total ? t('stage.result.title', { score, total }) : t('stage.result.titleNoTotal', { score })}</b>
        <br />
        <span className="cx-note">{total ? t('stage.result.pass', { passMark, total }) : t('stage.result.passNoTotal', { passMark })}</span>
      </div>
    </div>
  );
}

/** The primary button: the first lesson of the next stage, or the quiz and its result, which a later release builds. */
function NextButton({ summary, programme, t }: { readonly summary: StageCompletion; readonly programme: Programme | undefined; readonly t: TFunction }): ReactElement | null {
  const { kind, stageId } = summary.next;
  if (kind === 'certificate') return null;
  if (kind === 'result') return <AppLink className="cx-btn" href={comingSoonPath('quiz')}>{t('stage.result.see')}</AppLink>;
  const lesson = programme?.stages.find((s) => s.stageId === stageId)?.parts[0]?.partId;
  const href = kind === 'assessment' ? comingSoonPath('quiz') : lesson ? learnLessonPath(stageId, lesson) : ROUTES.home;
  return <AppLink className="cx-btn" href={href}>{t('stage.next', { stage: stageName(summary, stageId) })}</AppLink>;
}

function Summary({ summary, programme, t, props, name }: { readonly summary: StageCompletion; readonly programme: Programme | undefined; readonly t: TFunction; readonly props: StageCompletePageProps; readonly name: string }): ReactElement {
  const { store = languageStore, guide, card, onAsk, askSlot } = props;
  const result = summary.result;
  return (
    <>
      <div className="cx-body withask">
        <CompletionMark order={summary.order} tips={result ? undefined : { seen: summary.tipsSeen, total: summary.tipsTotal, stageName: stageName(summary, summary.stageId) }} store={store}>
          {result ? <ResultCard result={result} t={t} /> : <GuideCardSlot variant="message" text={guideText(summary, name, t)} store={store} guide={guide} card={card} onAsk={onAsk} />}
        </CompletionMark>
        <div data-s="col g10">
          {summary.stages.map((s, i) => <StageSummaryRow key={s.stageId} number={i + 1} name={s.name} state={s.state} store={store} />)}
        </div>
      </div>
      <div className="cx-action">
        {askSlot}
        <NextButton summary={summary} programme={programme} t={t} />
        {result ? null : <AppLink className="cx-btn sec" href={ROUTES.home}>{t('stage.home')}</AppLink>}
      </div>
    </>
  );
}

/**
 * Class RTM: ST-CUS03-011-FE-02 | US-CUS03-011 | API-PRG-06 | criteria none of its own (platform controls apply)
 * @class StageCompletePage
 * @owasp A02 AC-SEC-CUS-08-05
 * Control (A02): The name appears only in the assistant message and is shown as text [Reuse OutputEncoder (LLD-EPIC-PLT-01)]
 * In plain words: Draws CUS-08 Awareness; CUS-08 Education; CUS-08 Assessment of the screen (CUS-08 Assessment; CUS-08 Awareness; CUS-08 Education). All text comes from UseText.
 * @dependencies useStageCompletion (ST-CUS03-011-FE-05); StageCompletionClient.getCompletion (ST-CUS03-011-FE-06); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); GuideCardSlot.render (ST-CUS03-012-FE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function StageCompletePage(props: StageCompletePageProps): ReactElement {
  const { stageId, store = languageStore, completionRead, programmeRead, session = sessionStore, navigate = go } = props;
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const read = useStageCompletion(stageId, completionRead);
  const { programme } = useProgramme(programmeRead, language);
  useEffect(() => { if (read.notComplete) navigate(ROUTES.home); }, [read.notComplete]); // eslint-disable-line react-hooks/exhaustive-deps
  if (read.notComplete) return <div className="cx-body"><AppLink className="cx-btn" href={ROUTES.home}>{t('stage.home')}</AppLink></div>;
  if (read.status === 'error') {
    return (
      <div className="cx-body">
        <div className="cb-ecard">
          <div className="h"><span>{t('stage.error.title')}</span></div>
          <p>{t('stage.error.body')}</p>
          <button type="button" className="cx-btn sec" onClick={() => void read.reload()}>{t('stage.error.retry')}</button>
        </div>
      </div>
    );
  }
  if (!read.summary) return <div className="cx-body"><p className="cx-note" role="status">{t('stage.loading')}</p></div>;
  const name = read.summary.firstName ?? session.read()?.name.trim().split(/\s+/)[0] ?? '';
  return <Summary summary={read.summary} programme={programme} t={t} props={props} name={name} />;
}
