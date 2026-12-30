/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/hooks/useCountdown.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-010-FE-06
 * @story US-CUS01-010
 * @contract none
 * @slice 10  @action new  @kind hook
 * @hf HF-CUS-04-enter-the-code.html  (states: main, code-expired, too-many-wrong-codes)
 */

'use client';

import { useEffect, useState } from 'react';
import { useStore } from 'zustand';
import { createStore } from 'zustand/vanilla';
import { readsCurrent } from '@/lib/reads-current';

/** The clock and the timer the countdown needs (a fake is used in the tests). */
export interface Scheduler {
  now(): number;
  every(fn: () => void, ms: number): number;
  cancel(id: number): void;
}

const browserScheduler: Scheduler = {
  now: () => Date.now(),
  every: (fn, ms) => globalThis.setInterval(fn, ms) as unknown as number,
  cancel: (id) => globalThis.clearInterval(id),
};

/** The counting, apart from React: the seconds left come from the clock, so a slow timer does not make the count late. */
export class Countdown {
  private endsAt = 0;
  private timer: number | null = null;
  readonly api = readsCurrent(createStore<{ readonly left: number; readonly started: boolean }>(() => ({ left: 0, started: false })));

  constructor(private readonly scheduler: Scheduler = browserScheduler) {}

  /** useCountdown.tick: start from the seconds given; one second is taken off each second; stops at zero. */
  start(seconds: number): void {
    this.stop();
    if (typeof seconds !== 'number' || !Number.isFinite(seconds) || seconds <= 0) {
      this.api.setState({ left: 0, started: true });
      return;
    }
    this.endsAt = this.scheduler.now() + Math.floor(seconds) * 1000;
    this.timer = this.scheduler.every(() => this.tick(), 1000);
    this.api.setState({ left: Math.floor(seconds), started: true });
  }

  remaining(): number {
    return this.api.getState().left;
  }

  /** Clean up the timer (when the screen closes). */
  stop(): void {
    if (this.timer !== null) this.scheduler.cancel(this.timer);
    this.timer = null;
  }

  subscribe = (listener: () => void): (() => void) => this.api.subscribe(() => listener());

  private tick(): void {
    const left = Math.max(0, Math.ceil((this.endsAt - this.scheduler.now()) / 1000));
    if (left === this.remaining()) return;
    if (left === 0) this.stop();
    this.api.setState({ left });
  }
}

/**
 * Class RTM: ST-CUS01-010-FE-06 | US-CUS01-010 | none | criteria none of its own (platform controls apply)
 * @class useCountdown
 * In plain words: A countdown in seconds.
 * @dependencies none beyond the platform base
 */
export function useCountdown(seconds: number, scheduler?: Scheduler): { remaining: number; restart: (seconds: number) => void } {
  const [c] = useState(() => new Countdown(scheduler));
  useEffect(() => {
    c.start(seconds);
    return () => c.stop();
  }, [c, seconds]);
  const left = useStore(c.api, (s) => s.left);
  const started = useStore(c.api, (s) => s.started);
  // Before the timer has started (the first draw, also on the server) the seconds given are shown, and no timer is made while drawing.
  const remaining = started ? left : seconds;
  return { remaining, restart: (s: number) => c.start(s) };
}
