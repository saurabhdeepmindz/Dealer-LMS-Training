/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/hooks/useIdleTimer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-008-FE-03
 * @story US-CUS02-008
 * @contract API-AUTH-06
 * @slice 8  @action new  @kind hook
 * @hf HF-CUS-21-are-you-still-there.html  (states: main, counter-in-the-last-5-seconds-red, hindi-text)
 */
'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import { handleSessionEnded } from '@/lib/session-expired-handler';
import { ConnectionStatus } from '@/lib/connection-status';
import { Countdown, type Scheduler } from '@/features/auth/hooks/useCountdown';
import { DEFAULT_IDLE_SECONDS, DEFAULT_NOTICE_SECONDS, useSession, type SessionState } from '@/features/auth/hooks/useSession';
import { useExitSession } from '@/features/auth/hooks/useExitSession';
import { DeviceDataCleaner } from '@/features/auth/utils/device-data-cleaner';

export type IdlePhase = 'quiet' | 'notice' | 'ended';
export interface IdleSnapshot {
  readonly phase: IdlePhase;
  /** Seconds left of the notice (the full notice time while it is not showing). */
  readonly remaining: number;
  /** True in the last 5 seconds of the notice. */
  readonly red: boolean;
}

export interface IdleParts {
  readonly scheduler?: Scheduler;
  /** Saves, ends the session and opens Session ended (useExitSession.exit). */
  readonly exit: () => Promise<void>;
  /** Reads the session again so that the server records the use. */
  readonly refetch: () => Promise<void>;
  readonly expired: { handle(): void };
  readonly cleaner: { clear(): Promise<unknown> };
  readonly connection: { online(): boolean };
}

const RED_FROM = 5;
const seconds = (v: number, fallback: number): number => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? Math.floor(v) : fallback);

/** The quiet-time count apart from React: quiet, then the notice with its counter, then the end (once). */
export class IdleTimer {
  private readonly idle: Countdown;
  private readonly notice: Countdown;
  private snap: IdleSnapshot = { phase: 'quiet', remaining: DEFAULT_NOTICE_SECONDS, red: false };
  private noticeSeconds = DEFAULT_NOTICE_SECONDS;
  private idleSeconds = DEFAULT_IDLE_SECONDS;
  private ending: Promise<void> | null = null;
  private readonly listeners = new Set<() => void>();

  constructor(private readonly p: IdleParts) {
    this.idle = new Countdown(p.scheduler);
    this.notice = new Countdown(p.scheduler);
    this.idle.subscribe(() => { if (this.snap.phase === 'quiet' && this.idle.remaining() === 0) this.showNotice(); });
    this.notice.subscribe(() => this.onNoticeTick());
  }

  snapshot = (): IdleSnapshot => this.snap;

  subscribe = (fn: () => void): (() => void) => {
    this.listeners.add(fn);
    return () => { this.listeners.delete(fn); };
  };

  /** Starts (or restarts) the quiet count from the times of the session. */
  start(idleSeconds: number, noticeSeconds: number): void {
    if (this.snap.phase === 'ended') return;
    this.idleSeconds = seconds(idleSeconds, DEFAULT_IDLE_SECONDS);
    this.noticeSeconds = seconds(noticeSeconds, DEFAULT_NOTICE_SECONDS);
    this.notice.stop();
    this.set({ phase: 'quiet', remaining: this.noticeSeconds, red: false });
    this.idle.start(this.idleSeconds);
  }

  /** Touch, key, voice, a playing video or an open quiz question: the quiet count starts again. A shown notice stays until a choice is made. */
  use(): void {
    if (this.snap.phase === 'quiet') this.idle.start(this.idleSeconds);
  }

  /** I am still here: close the notice, count again and let the server record the use. */
  async stillHere(): Promise<void> {
    if (this.snap.phase !== 'notice') return;
    this.start(this.idleSeconds, this.noticeSeconds);
    await this.p.refetch().catch(() => undefined);
  }

  /** Exit session (the button or the counter at zero): once only, progress saved first. */
  exitNow(): Promise<void> {
    this.ending ??= this.finish();
    return this.ending;
  }

  /** The server ended the session although the timer did not run: nothing personal stays, Session ended opens. */
  onServerEnd(): void {
    if (this.snap.phase === 'ended') return;
    this.stop();
    this.set({ phase: 'ended', remaining: 0, red: false });
    this.p.expired.handle();
  }

  stop(): void {
    this.idle.stop();
    this.notice.stop();
  }

  private set(next: IdleSnapshot): void {
    this.snap = next;
    this.listeners.forEach((fn) => fn());
  }

  private showNotice(): void {
    this.idle.stop();
    this.set({ phase: 'notice', remaining: this.noticeSeconds, red: false });
    this.notice.start(this.noticeSeconds);
  }

  private onNoticeTick(): void {
    if (this.snap.phase !== 'notice') return;
    const left = this.notice.remaining();
    if (left <= 0) {
      void this.exitNow();
      return;
    }
    this.set({ phase: 'notice', remaining: left, red: left <= RED_FROM });
  }

  private async finish(): Promise<void> {
    this.stop();
    this.set({ phase: 'ended', remaining: 0, red: false });
    if (!this.p.connection.online()) await Promise.resolve(this.p.cleaner.clear()).catch(() => undefined);
    await this.p.exit().catch(() => undefined);
  }
}

/** Puts the times of the session on the timer; a session the server has ended goes to the expired handler instead. */
export function applySession(timer: IdleTimer, s: Pick<SessionState, 'status' | 'idleSeconds' | 'noticeSeconds'>): void {
  if (s.status === 'ended') timer.onServerEnd();
  else timer.start(s.idleSeconds, s.noticeSeconds);
}

const EVENTS = ['pointerdown', 'keydown', 'touchstart', 'wheel'] as const;

/**
 * Class RTM: ST-CUS02-008-FE-03 | US-CUS02-008 | API-AUTH-06 | criteria AC-SEC-CUS-21-01
 * @class useIdleTimer
 * @owasp A07 AC-SEC-CUS-21-01
 * Control (A07): When the server ended the session the screen shows no personal details and opens Session ended [New (front end)]
 * In plain words: Loads or sends data for the screen and hands the result to the component.
 * @dependencies SessionApi.read (ST-CUS02-007-FE-06); useExitSession.exit (ST-CUS02-007-FE-05); DeviceDataCleaner.clear (ST-CUS02-009-FE-03); ConnectionStatus.onChange (ST-CUS02-011-FE-03); useCountdown.tick (other epic or framework); SessionExpiredHandler.handle (ST-CUS02-007-FE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useIdleTimer(go: (path: string) => void, timer?: IdleTimer): IdleSnapshot & { stillHere: () => void; exitNow: () => void; use: () => void } {
  const session = useSession();
  const exit = useExitSession(go);
  const exitRef = useRef(exit.exit);
  exitRef.current = exit.exit;
  const refetchRef = useRef(session.refetch);
  refetchRef.current = session.refetch;
  const ref = useRef<IdleTimer | null>(null);
  ref.current ??= timer ?? new IdleTimer({ exit: () => exitRef.current(), refetch: () => refetchRef.current(), expired: { handle: handleSessionEnded }, cleaner: new DeviceDataCleaner(), connection: new ConnectionStatus() });
  const t = ref.current;
  const snap = useSyncExternalStore(t.subscribe, t.snapshot, t.snapshot);
  useEffect(() => {
    applySession(t, session);
  }, [t, session.status, session.idleSeconds, session.noticeSeconds]);
  useEffect(() => {
    const onUse = (): void => t.use();
    EVENTS.forEach((e) => window.addEventListener(e, onUse, { passive: true }));
    return () => {
      EVENTS.forEach((e) => window.removeEventListener(e, onUse));
      t.stop();
    };
  }, [t]);
  return { ...snap, stillHere: () => void t.stillHere(), exitNow: () => void t.exitNow(), use: () => t.use() };
}
