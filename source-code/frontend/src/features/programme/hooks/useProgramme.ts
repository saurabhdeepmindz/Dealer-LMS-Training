/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/hooks/useProgramme.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-008-FE-08
 * @story US-CUS03-008
 * @contract API-PRG-01
 * @slice 8  @action new  @kind hook
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html  (states: main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text)
 */
'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import { ApiError } from '@/lib/api-client';
import { handleSessionEnded } from '@/lib/session-expired-handler';
import { programmeKeys, keyText } from '@/features/programme/hooks/programme.keys';
import { ProgrammeClient } from '@/features/programme/services/programme.service';
import type { Programme } from '@/features/programme/types/programme.types';

export interface ReadState<T> {
  readonly status: 'loading' | 'ready' | 'error';
  readonly data?: T;
  readonly error?: Error;
}

/**
 * One cached read, apart from React (the front end has no query library): it reads once, can read again, tells its readers, sends a lost session (401 or 404) to the
 * session-expired handler, and drops everything on clear, so no data is kept after the screen is left. `key` names the read (programmeKeys).
 */
export class ReadLoader<T> {
  private state: ReadState<T> = { status: 'loading' };
  private reading: Promise<void> | null = null;
  private generation = 0;
  private readonly listeners = new Set<() => void>();

  constructor(private readonly read: () => Promise<T>, private readonly onLost: () => void = handleSessionEnded, readonly key: string = '') {}

  snapshot = (): ReadState<T> => this.state;

  subscribe = (fn: () => void): (() => void) => {
    this.listeners.add(fn);
    return () => { this.listeners.delete(fn); };
  };

  /** Reads once; later calls get the same read. */
  load(): Promise<void> {
    this.reading ??= this.run();
    return this.reading;
  }

  /** Reads again (a retry, or a language change); the last data stays on the screen until the new answer comes. */
  reload(): Promise<void> {
    this.reading = this.run();
    return this.reading;
  }

  /** Drops the data and any answer still on its way (the end of the screen or of the session). */
  clear(): void {
    this.generation += 1;
    this.reading = null;
    this.state = { status: 'loading' };
  }

  private set(next: ReadState<T>): void {
    this.state = next;
    this.listeners.forEach((fn) => fn());
  }

  private async run(): Promise<void> {
    const mine = this.generation;
    try {
      const data = await this.read();
      if (mine === this.generation) this.set({ status: 'ready', data });
    } catch (e) {
      if (mine !== this.generation) return;
      if (e instanceof ApiError && (e.status === 401 || e.status === 404)) this.onLost();
      this.set({ status: 'error', error: e instanceof Error ? e : new Error('read failed'), ...(this.state.data !== undefined ? { data: this.state.data } : {}) });
    }
  }
}

/** The loader of API-PRG-01 with its key; the client keeps the tag of the list (a 304 keeps it). */
export function programmeLoader(client: Pick<ProgrammeClient, 'getProgramme'> = new ProgrammeClient(), onLost?: () => void): ReadLoader<Programme> {
  return new ReadLoader(() => client.getProgramme(), onLost, keyText(programmeKeys.programme()));
}

export interface ProgrammeRead {
  readonly status: ReadState<Programme>['status'];
  readonly programme: Programme | undefined;
  readonly error: Error | undefined;
  readonly reload: () => Promise<void>;
}

/**
 * Class RTM: ST-CUS03-008-FE-08 | US-CUS03-008 | API-PRG-01 | criteria none of its own (platform controls apply)
 * @class useProgramme
 * In plain words: Loads or sends data for the screen and hands the result to the component. It reads the stage list through ProgrammeClient with the key from programmeKeys and
 * gives the data, the loading state and the error; a 401 goes to the session-expired handler; nothing is kept after the screen is left.
 * @dependencies ProgrammeClient.getProgramme (ST-CUS03-008-FE-11)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useProgramme(loader?: ReadLoader<Programme>): ProgrammeRead {
  const ref = useRef<ReadLoader<Programme> | null>(null);
  ref.current ??= loader ?? programmeLoader();
  const l = ref.current;
  const state = useSyncExternalStore(l.subscribe, l.snapshot, l.snapshot);
  useEffect(() => {
    void l.load();
    return () => l.clear();
  }, [l]);
  return { status: state.status, programme: state.data, error: state.error, reload: () => l.reload() };
}
