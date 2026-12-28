/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/HomePage/HomePage.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-008-FE-02
 * @story US-CUS03-008
 * @contract API-PRG-01
 * @slice 8  @action new  @kind component
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html  (states: main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text)
 */
'use client';

import { useEffect, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { GuideCardSlot, type GuideCardPort } from '@/components/shared/GuideCardSlot';
import { makeText, useLanguage, type TFunction } from '@/lib/use-text';
import { sessionStore, type SessionInfo } from '@/store/session.store';
import { languageStore, type LanguageStore } from '@/store/language.store';
import type { GuideCardStore } from '@/store/guide-card.store';
import { useProgramme, type ReadLoader } from '@/features/programme/hooks/useProgramme';
import { useProgress } from '@/features/programme/hooks/useProgress';
import { NextStepAction } from '@/features/programme/components/NextStepAction';
import { OrderNote } from '@/features/programme/components/OrderNote';
import { StageList } from '@/features/programme/components/StageList';
import { buildHomeModel, reloadOnLanguage, type HomeModel } from '@/features/programme/utils/home-model';
import type { Programme, ProgressView, StageItem } from '@/features/programme/types/programme.types';

export interface HomePageProps {
  readonly store?: LanguageStore;
  readonly programmeLoader?: ReadLoader<Programme>;
  readonly progressLoader?: ReadLoader<ProgressView>;
  readonly session?: { read(): SessionInfo | undefined };
  readonly guide?: GuideCardStore;
  readonly card?: GuideCardPort;
  readonly onAsk?: () => void;
  /** The place of the Ask button (EPIC-CUS-04). */
  readonly askSlot?: ReactNode;
  /** The notice shown at the start (a locked card was tapped); '' is the general notice. For tests and stories. */
  readonly initialNotice?: string;
}

/** The tap on a locked card: the name of the stage to finish first ('' when it is not known); a card that is not locked gives nothing. */
export function noticeFor(item: StageItem): string | null {
  return item.state === 'locked' ? (item.blockedBy ?? '') : null;
}

const INFO_ICON = 'M12 16v-4M12 8h.01';

function Alert({ children }: { readonly children: ReactNode }): ReactElement {
  return (
    <div className="cx-alert info">
      <svg className="ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d={INFO_ICON} /></svg>
      <div>{children}</div>
    </div>
  );
}

function Notice({ stage, t }: { readonly stage: string; readonly t: TFunction }): ReactElement {
  return <div className="cx-alert info" role="status"><div>{stage ? t('home.locked.notice', { stage }) : t('home.locked.noticeGeneral')}</div></div>;
}

/**
 * Class RTM: ST-CUS03-008-FE-02 | US-CUS03-008 | API-PRG-01 | criteria AC-SEC-CUS-05-04
 * @class HomePage
 * @owasp A03 AC-SEC-CUS-05-04
 * Control (A03): The greeting name is shown as plain text [Reuse OutputEncoder.render (LLD-EPIC-PLT-01)]
 * In plain words: Draws the home screen (CUS-05, CUS-49): the greeting, the guide card line, the stage cards, the note on the order and the primary button. All text comes from UseText. The stage list and the progress come from useProgramme and useProgress; the model of the screen is worked out by buildHomeModel.
 * @dependencies useProgramme (ST-CUS03-008-FE-08); useProgress (ST-CUS03-008-FE-09); StageList.render (ST-CUS03-008-FE-03); NextStepAction.render (ST-CUS03-008-FE-06); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function HomePage({ store = languageStore, programmeLoader, progressLoader, session = sessionStore, guide, card, onAsk, askSlot, initialNotice }: HomePageProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const p = useProgramme(programmeLoader);
  const g = useProgress(progressLoader);
  const [notice, setNotice] = useState<string | null>(initialNotice ?? null);
  const reads = useRef([p, g]);
  reads.current = [p, g];
  useEffect(() => reloadOnLanguage(store, [{ reload: () => reads.current[0]!.reload() }, { reload: () => reads.current[1]!.reload() }]), [store]);
  if (!p.programme || !g.progress) {
    const failed = p.status === 'error' || g.status === 'error';
    return (
      <div className="cx-body">
        {failed ? (
          <div className="cb-ecard">
            <div className="h"><span>{t('home.error.title')}</span></div>
            <p>{t('home.error.body')}</p>
            <button type="button" className="cx-btn sec" onClick={() => void Promise.all([p.reload(), g.reload()])}>{t('home.error.retry')}</button>
          </div>
        ) : <p className="cx-note" role="status">{t('home.loading')}</p>}
      </div>
    );
  }
  const name = session.read()?.name;
  const model: HomeModel = buildHomeModel({ programme: p.programme, progress: g.progress, name, language, t });
  if (model.items.length === 0) return <div className="cx-body"><h1 className="cx-title">{model.greeting}</h1><p className="cx-note">{t('home.empty')}</p></div>;
  return (
    <>
      <div className="cx-body withask">
        <h1 className="cx-title">{model.greeting}</h1>
        <GuideCardSlot variant="message" text={model.guide} name={name} store={store} guide={guide} card={card} onAsk={onAsk} />
        <StageList items={model.items} store={store} onLocked={(i) => setNotice(noticeFor(i))} />
        {notice !== null ? <Notice stage={notice} t={t} /> : null}
        <OrderNote store={store} />
        {model.mode === 'first-visit' ? <Alert><strong>{t('home.firstVisit.title')}</strong> {t('home.firstVisit.body')}</Alert> : null}
      </div>
      <div className="cx-action">{askSlot}<NextStepAction next={model.next} store={store} /></div>
    </>
  );
}
