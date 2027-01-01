/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/lib/connection-status.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-011-FE-03
 * @story US-CUS02-011
 * @contract none
 * @slice 11  @action new  @kind lib
 * @hf   (states: )
 */
/** What the class needs from the browser: the online flag and the online/offline events (a fake is used in the tests). */
import { createStore } from 'zustand/vanilla';

export interface ConnectionEnv {
  isOnline(): boolean;
  listen(event: 'online' | 'offline', fn: () => void): () => void;
}

export type ConnectionListener = (online: boolean) => void;

const browserEnv: ConnectionEnv = {
  isOnline: () => (typeof navigator === 'undefined' || typeof navigator.onLine !== 'boolean' ? true : navigator.onLine),
  listen: (event, fn) => {
    if (typeof window === 'undefined') return () => undefined;
    window.addEventListener(event, fn);
    return () => window.removeEventListener(event, fn);
  },
};

/**
 * Class RTM: ST-CUS02-011-FE-03 | US-CUS02-011 | none | criteria none of its own (platform controls apply)
 * @class ConnectionStatus
 * In plain words: Tells whether the device is online: the browser flag and the last request must both agree.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConnectionStatus {
  private failed = false;
  /** The state the parts are told about; a change of it is what they hear. */
  private readonly api;
  private watchers = 0;
  private stops: Array<() => void> = [];

  constructor(private readonly env: ConnectionEnv = browserEnv) {
    this.api = createStore<{ readonly online: boolean }>(() => ({ online: this.online() }));
  }

  /** True only when the browser says online and the last request did not fail on the network. */
  online(): boolean {
    return this.env.isOnline() && !this.failed;
  }

  /** A request failed on the network (status 0): the device is treated as offline until one works. */
  requestFailed(): void {
    this.failed = true;
    this.publish();
  }

  /** A request worked: the device is online again. */
  requestWorked(): void {
    this.failed = false;
    this.publish();
  }

  /** Calls back with the new state on every change; returns the function that stops it. */
  onChange(listener: ConnectionListener): () => void {
    if (this.watchers === 0) this.attach();
    this.watchers += 1;
    const off = this.api.subscribe((state) => {
      try {
        listener(state.online);
      } catch {
        /* one failing listener must not stop the others */
      }
    });
    let on = true;
    return () => {
      if (!on) return;
      on = false;
      off();
      this.watchers -= 1;
      if (this.watchers === 0) this.detach();
    };
  }

  private attach(): void {
    const sync = (): void => {
      // A browser event is newer than the last failed request, so it resets the failure when the browser says online.
      if (this.env.isOnline()) this.failed = false;
      this.publish();
    };
    this.stops = [this.env.listen('online', sync), this.env.listen('offline', sync)];
    // @fix DEF-CUS-039: the state may be older than the first listener; without this a return of the network is not told
    this.publish();
  }

  private detach(): void {
    this.stops.forEach((stop) => stop());
    this.stops = [];
  }

  private publish(): void {
    const now = this.online();
    if (now !== this.api.getState().online) this.api.setState({ online: now });
  }
}
