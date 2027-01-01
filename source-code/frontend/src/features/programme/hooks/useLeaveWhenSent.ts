/**
 * @file    useLeaveWhenSent.ts
 * @module  ProgrammeFeature
 * @story   US-CUS02-011
 * @fix     DEF-CUS-039
 * @status  built
 * @since   2027-01-01
 *
 * In plain words: a screen is left with a full page load, and the tips kept on the device can only be read by the page that kept
 * them. So a finished lesson is left only once they are sent: until then the screen stays, and it tries again when the network
 * returns, every few seconds, and when the customer taps Try again.
 */
'use client';

import { useEffect, useState } from 'react';
import { useStore } from 'zustand';
import { createStore } from 'zustand/vanilla';
import { ConnectionStatus } from '@/lib/connection-status';
import { readsCurrent } from '@/lib/reads-current';
import type { OfflineAnswerQueue } from '@/lib/offline/offline-answer-queue';

export const TRY_AGAIN_MS = 5000;

export class LeaveWhenSent {
  readonly api = readsCurrent(createStore<{ readonly holding: boolean }>(() => ({ holding: false })));
  private gone = false;
  private stops: Array<() => void> = [];

  constructor(
    private readonly queue: Pick<OfflineAnswerQueue, 'retry'>,
    private readonly move: () => void,
    private readonly connection: Pick<ConnectionStatus, 'onChange'> = new ConnectionStatus(),
  ) {}

  /** Send what waits and move on, or stay and keep trying. */
  async start(): Promise<void> {
    await this.attempt();
    if (this.gone || this.stops.length > 0) return;
    const timer = setInterval(() => void this.attempt(), TRY_AGAIN_MS);
    const off = this.connection.onChange((online) => { if (online) void this.attempt(); });
    this.stops = [() => clearInterval(timer), off];
  }

  async attempt(): Promise<void> {
    if (this.gone) return;
    const result = await this.queue.retry().catch(() => undefined);
    if (this.gone) return;
    if (!result || result.kept > 0) {
      this.api.setState({ holding: true });
      return;
    }
    this.gone = true;
    this.stop();
    this.move();
  }

  stop(): void {
    this.stops.forEach((stop) => stop());
    this.stops = [];
  }
}

/** Moves when `done`; with tips waiting it first sends them. `holding` is true while the screen has to stay. */
export function useLeaveWhenSent(done: boolean, waiting: boolean, move: () => void, queue?: Pick<OfflineAnswerQueue, 'retry'>): { holding: boolean; tryAgain: () => void } {
  const [leave] = useState(() => (queue ? new LeaveWhenSent(queue, move) : undefined));
  const [none] = useState(() => readsCurrent(createStore<{ readonly holding: boolean }>(() => ({ holding: false }))));
  const holding = useStore(leave?.api ?? none, (s) => s.holding);
  useEffect(() => {
    if (!done) return undefined;
    if (!waiting || !leave) {
      move();
      return undefined;
    }
    void leave.start();
    return () => leave.stop();
  }, [done]); // eslint-disable-line react-hooks/exhaustive-deps
  return { holding, tryAgain: () => void leave?.attempt() };
}
