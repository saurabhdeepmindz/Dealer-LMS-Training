/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/hooks/useKioskReturn.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-009-FE-04
 * @story US-CUS02-009
 * @contract none
 * @slice 9  @action new  @kind hook
 * @hf HF-CUS-22-session-ended.html  (states: main, kiosk-with-automatic-return, phone-with-a-come-back-any-time-line)
 */
'use client';

import { useEffect, useState } from 'react';
import { useStore } from 'zustand';
import { Countdown, type Scheduler } from '@/features/auth/hooks/useCountdown';
import { ROUTES } from '@/constants/addressMap';
import type { DeviceKind } from '@/store/session.store';

/** The return wait when the tenant settings give none (TBD-CUS02-07). */
export const DEFAULT_RETURN_SECONDS = 10;

export interface KioskReturnOptions {
  readonly deviceKind: DeviceKind | undefined;
  /** Return wait of the tenant settings, in seconds. */
  readonly seconds?: number;
  /** Goes to an address (the router in the app, a fake in the tests). */
  readonly go: (path: string) => void;
  readonly scheduler?: Scheduler;
}

export interface KioskReturnState {
  readonly kiosk: boolean;
  readonly remaining: number;
  readonly showBar: boolean;
  readonly showComeBack: boolean;
}

/** The kiosk return, apart from React: a countdown that goes to the entry once, and nothing at all on a phone. */
export class KioskReturn {
  private readonly countdown: Countdown;
  private done = false;
  private began = false;
  private readonly wait: number;

  constructor(private readonly o: KioskReturnOptions) {
    this.countdown = new Countdown(o.scheduler);
    this.wait = typeof o.seconds === 'number' && Number.isFinite(o.seconds) && o.seconds > 0 ? Math.floor(o.seconds) : DEFAULT_RETURN_SECONDS;
    this.countdown.subscribe(() => this.check());
  }

  /** Kiosk: count the return seconds. Phone (or unknown device): no timer; the come back any time line shows. */
  start(): void {
    if (this.o.deviceKind !== 'kiosk') return;
    this.began = true;
    this.countdown.start(this.wait);
  }

  stop(): void {
    this.countdown.stop();
  }

  state(): KioskReturnState {
    const kiosk = this.o.deviceKind === 'kiosk';
    return { kiosk, remaining: kiosk ? (this.began ? this.countdown.remaining() : this.wait) : 0, showBar: kiosk, showComeBack: !kiosk };
  }

  subscribe = (listener: () => void): (() => void) => this.countdown.subscribe(listener);

  /** The Zustand store of the seconds left. */
  get api(): Countdown['api'] {
    return this.countdown.api;
  }

  private check(): void {
    if (this.done || this.countdown.remaining() > 0) return;
    this.done = true;
    this.o.go(ROUTES.welcome);
  }
}

/**
 * Class RTM: ST-CUS02-009-FE-04 | US-CUS02-009 | none | criteria none of its own (platform controls apply)
 * @class useKioskReturn
 * In plain words: Returns a kiosk to the entry after Session ended; a phone shows the come back any time line and stays.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useKioskReturn(options: KioskReturnOptions): KioskReturnState {
  const [k] = useState(() => new KioskReturn(options));
  useEffect(() => {
    k.start();
    return () => k.stop();
  }, [k]);
  useStore(k.api, (s) => s.left);
  return k.state();
}
