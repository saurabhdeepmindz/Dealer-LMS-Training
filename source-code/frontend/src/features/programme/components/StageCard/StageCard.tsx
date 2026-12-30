/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/StageCard/StageCard.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-008-FE-04
 * @story US-CUS03-008
 * @contract API-PRG-01
 * @slice 8  @action new  @kind component
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html  (states: main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text)
 */
'use client';

import { AppLink } from '@/components/ui/AppLink';
import type { KeyboardEvent, ReactElement } from 'react';
import { OutputEncoder } from '@/components/shared/OutputEncoder';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import type { StageItem } from '@/features/programme/types/programme.types';
import { ArrowIcon, LockIcon } from '@/features/programme/utils/stage-icons';

export interface StageCardProps {
  readonly item: StageItem;
  readonly store?: LanguageStore;
  /** Called when a locked card is pressed; the page shows the notice. Nothing opens. */
  readonly onLocked?: (item: StageItem) => void;
}

const CIRCUMFERENCE = 125.7;

/** Pressing a locked card only tells the page; any other card is a link and tells nothing. */
export function pressLocked(item: StageItem, onLocked?: (item: StageItem) => void): void {
  if (item.state === 'locked') onLocked?.(item);
}

/** Enter or Space on a locked card counts as a press. */
export function keyLocked(event: Pick<KeyboardEvent, 'key' | 'preventDefault'>, item: StageItem, onLocked?: (item: StageItem) => void): void {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  pressLocked(item, onLocked);
}

function Ring({ item }: { readonly item: StageItem }): ReactElement {
  const done = item.state === 'done';
  const pct = Math.min(100, Math.max(0, done ? 100 : item.percent));
  const offset = (CIRCUMFERENCE * (1 - pct / 100)).toFixed(1);
  const label = done ? '✓' : String(item.number);
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" data-s="ring" role="img" aria-label={label}>
      <circle cx="26.0" cy="26.0" r="20" fill="none" stroke="var(--stroke-100)" strokeWidth="6" />
      <circle cx="26.0" cy="26.0" r="20" fill="none" stroke={done ? 'var(--success-default)' : 'var(--primary-500)'} strokeWidth="6" strokeDasharray="125.7" strokeDashoffset={offset} strokeLinecap="round" transform="rotate(-90 26.0 26.0)" />
      <text x="26.0" y={done ? '31.4' : '31.04'} textAnchor="middle" data-s="ff" fontWeight="700" fontSize={done ? '15' : '14'} fill="var(--text-default)">{label}</text>
    </svg>
  );
}

/**
 * Class RTM: ST-CUS03-008-FE-04 | US-CUS03-008 | API-PRG-01 | criteria none of its own (platform controls apply)
 * @class StageCard
 * @owasp A01 AC-SEC-CUS-05-03
 * Control (A01): A locked stage reached by a link shows the home screen with no tip content [Reuse RouteGuard (LLD-EPIC-PLT-01); the refusal itself is StageUnlockPolicy of slice 2]
 * In plain words: Draws one stage of the home screen (CUS-05) as done, open or locked, with a ring, the name, the parts and a text label as well as the colour. A locked card is not a link and holds no address.
 * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function StageCard({ item, store = languageStore, onLocked }: StageCardProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const parts = item.parts.map((p) => OutputEncoder.encode(p)).join(' · ');
  const minutes = item.minutes ? ` · ${t('home.minutes', { minutes: item.minutes })}` : '';
  const body = (
    <>
      <Ring item={item} />
      <div className="g"><b>{OutputEncoder.encode(item.name)}</b><small>{parts}{minutes}</small></div>
      <span className="sr-only">{t(`home.state.${item.state}`)}</span>
    </>
  );
  if (item.state === 'locked' || !item.href) {
    return (
      <div className="cx-stage locked" role="button" tabIndex={0} data-locked={item.blockedBy ?? ''} onClick={() => pressLocked(item, onLocked)} onKeyDown={(e) => keyLocked(e, item, onLocked)}>
        {body}<LockIcon size={20} />
      </div>
    );
  }
  return <AppLink className={`cx-stage ${item.state}`} href={item.href}>{body}<ArrowIcon size={22} /></AppLink>;
}
