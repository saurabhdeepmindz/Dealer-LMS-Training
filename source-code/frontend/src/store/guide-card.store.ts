/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/store/guide-card.store.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-012-FE-03
 * @story US-CUS03-012
 * @contract none
 * @slice 12  @action new  @kind store
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-06-lesson-tip-awareness.html, HF-CUS-07-lesson-tip-education-know-your-bike.html, HF-CUS-08-stage-complete.html  (states: guide-card-line, guide-card-line, guide-card-line, guide-card-line)
 */

/** What the screens read: the sound switch (on reads the tip aloud, off mutes it; subtitles are always on) and whether the guide and transcript are open. */
import { createStore } from 'zustand/vanilla';
import { readsCurrent } from '@/lib/reads-current';

export interface GuideCardState {
  readonly sound: boolean;
  readonly expanded: boolean;
}

const START: GuideCardState = { sound: true, expanded: false };

/**
 * Class RTM: ST-CUS03-012-FE-03 | US-CUS03-012 | none | criteria none of its own (platform controls apply)
 * @class GuideCardStore
 * In plain words: Holds client-only state in browser memory; nothing secret is kept here. Others use it: Client-only state of the sound and expand switches (F9). It is kept for this
 * session only: nothing is written to a device storage, so a new visit starts with the sound on and the card closed.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class GuideCardStore {
  readonly api = readsCurrent(createStore<GuideCardState>(() => START));

  /** The state as one object; the same object is given until something changes. */
  snapshot = (): GuideCardState => this.api.getState();

  subscribe = (listener: () => void): (() => void) => this.api.subscribe(() => listener());

  /** GuideCardStore.setSound: sets the sound flag; a value that is not true or false changes nothing. */
  setSound(on: boolean): void {
    if (typeof on === 'boolean') this.set({ ...this.snapshot(), sound: on });
  }

  /** GuideCardStore.setExpanded: sets the expanded flag; a value that is not true or false changes nothing. */
  setExpanded(on: boolean): void {
    if (typeof on === 'boolean') this.set({ ...this.snapshot(), expanded: on });
  }

  /** Puts everything back to the start (the end of a session). */
  clear(): void {
    this.set(START);
  }

  private set(next: GuideCardState): void {
    const now = this.snapshot();
    if (next.sound === now.sound && next.expanded === now.expanded) return;
    this.api.setState(next, true);
  }
}

/** The one store of the running screens. */
export const guideCardStore = new GuideCardStore();
