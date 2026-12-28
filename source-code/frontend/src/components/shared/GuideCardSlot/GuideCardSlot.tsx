/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/components/shared/GuideCardSlot/GuideCardSlot.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-012-FE-01
 * @story US-CUS03-012
 * @contract none (platform adapter)
 * @slice 12  @action new  @kind component
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-06-lesson-tip-awareness.html, HF-CUS-07-lesson-tip-education-know-your-bike.html, HF-CUS-08-stage-complete.html  (states: guide-card-line, guide-card-line, guide-card-line, guide-card-line)
 */
'use client';

import { useSyncExternalStore, type ReactElement } from 'react';
import { AssistantGreeting } from '@/components/shared/AssistantGreeting';
import { OutputEncoder } from '@/components/shared/OutputEncoder';
import { GuideCardContext, type GuideCardData } from '@/lib/guide-card/guide-card-context';
import { makeText, useLanguage } from '@/lib/use-text';
import { useLook } from '@/providers/tenant.provider';
import { guideCardStore, type GuideCardStore } from '@/store/guide-card.store';
import { languageStore, type LanguageStore } from '@/store/language.store';

/** What the chat card (another code base) is given and what it can send back. */
export interface GuideCardPortProps {
  readonly data: GuideCardData;
  readonly sound: boolean;
  readonly expanded: boolean;
  readonly onEvent: (event: unknown) => void;
}
export type GuideCardPort = (props: GuideCardPortProps) => ReactElement | null;

export interface GuideCardSlotProps {
  /** message: the assistant card of home and stage complete; strip: the guide strip of the tip screens. */
  readonly variant: 'message' | 'strip';
  /** The message (message form) or the tip text (strip form), already in the chosen language. */
  readonly text: string;
  /** The name of the session; only the first name goes on. */
  readonly name?: string | null;
  readonly enabled?: boolean;
  readonly card?: GuideCardPort;
  readonly onAsk?: () => void;
  readonly store?: LanguageStore;
  readonly guide?: GuideCardStore;
}

/** The sound switch: on reads the tip aloud, off mutes it. */
export function toggleSound(guide: GuideCardStore): void {
  guide.setSound(!guide.snapshot().sound);
}

/** The expand control: opens the guide and transcript, or closes them. */
export function toggleExpanded(guide: GuideCardStore): void {
  guide.setExpanded(!guide.snapshot().expanded);
}

/** Takes one event from the card: only sound-changed, expanded-changed and ask are acted on; anything else is ignored. Gives back whether it was acted on. */
export function handleCardEvent(event: unknown, guide: GuideCardStore, onAsk?: () => void): boolean {
  if (typeof event !== 'object' || event === null || Array.isArray(event)) return false;
  const e = event as { type?: unknown; on?: unknown; open?: unknown };
  if (e.type === 'sound-changed' && typeof e.on === 'boolean') { guide.setSound(e.on); return true; }
  if (e.type === 'expanded-changed' && typeof e.open === 'boolean') { guide.setExpanded(e.open); return true; }
  if (e.type === 'ask') { onAsk?.(); return true; }
  return false;
}

const SVG = { className: 'ic', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

function SoundIcon({ on }: { readonly on: boolean }): ReactElement {
  return (
    <svg width="22" height="22" {...SVG}>
      <path d="M11 5 6 9H2v6h4l5 4z" />
      {on ? <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14" /> : <path d="m23 9-6 6M17 9l6 6" />}
    </svg>
  );
}

/**
 * Class RTM: ST-CUS03-012-FE-01 | US-CUS03-012 | none (platform adapter) | criteria none of its own (platform controls apply)
 * @class GuideCardSlot
 * In plain words: Hosts the assistant guide card on the customer screens. It builds the data with GuideCardContext (first name, language, text, subtitles on), gives it to the chat card when that is loaded, acts on its sound and expand events through GuideCardStore, and draws the built-in line of the HF page when the card is not loaded. All text comes from UseText.
 * @dependencies GuideCardStore (ST-CUS03-012-FE-03); GuideCardContext.build (ST-CUS03-012-FE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function GuideCardSlot({ variant, text, name, enabled = true, card: Card, onAsk, store = languageStore, guide = guideCardStore }: GuideCardSlotProps): ReactElement | null {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const look = useLook();
  const state = useSyncExternalStore(guide.subscribe, guide.snapshot, guide.snapshot);
  if (!enabled) return null;
  const data = new GuideCardContext().build({ name, language, text });
  if (Card) return <Card data={data} sound={state.sound} expanded={state.expanded} onEvent={(e) => { handleCardEvent(e, guide, onAsk); }} />;
  if (variant === 'message') return <AssistantGreeting text={data.text} />;
  const initial = (Array.from(look.assistantName)[0] ?? 'A').toUpperCase();
  return (
    <>
      <div className="cx-guide">
        <span className="cx-avatar " aria-hidden="true">{initial}</span>
        <div><b>{OutputEncoder.encode(look.assistantName)}</b><small>{t('guide.subtitle')}</small></div>
        <button type="button" className="cx-iconbtn" data-snd aria-label={t(state.sound ? 'guide.sound.on' : 'guide.sound.off')} aria-pressed={state.sound} onClick={() => toggleSound(guide)}><SoundIcon on={state.sound} /></button>
        <button type="button" className="cx-iconbtn" aria-label={t(state.expanded ? 'guide.close' : 'guide.open')} aria-expanded={state.expanded} onClick={() => toggleExpanded(guide)}>
          <svg width="20" height="20" {...SVG}><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
        </button>
      </div>
      {state.expanded ? <div className="cx-asst compact" role="region" aria-label={t('guide.transcript')}><div className="cx-asst-text">{OutputEncoder.encode(data.text)}</div></div> : null}
    </>
  );
}
