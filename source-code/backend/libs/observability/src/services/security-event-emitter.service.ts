/**
 * @file    security-event-emitter.service.ts
 * @module  Observability
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/observability/src/services/security-event-emitter.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-013-BE-01
 * @story   US-PLT01-013
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SecurityEventEmitter: emit. Alerts, one log store, incident plan. In plain words: Call emit(kind, detail) for a failure the alarms should count (a refusal, a breaker opening).
 */

import type { MaskedLogger } from './masked-logger.service.js';

/** The fixed message of every security event line; the alarm filters count this text. */
export const SECURITY_EVENT_MARKER = 'security_event';

export interface SecurityEventDetail {
  tenant?: string;
  route?: string;
}

type Warner = Pick<MaskedLogger, 'warn'>;

const SAFE_KIND = /^[a-z0-9_.-]{1,64}$/;
const SAFE_TENANT = /^[A-Za-z0-9_-]{1,64}$/;
const MAX_ROUTE = 200;

/**
 * SecurityEventEmitter: emit. Alerts, one log store, incident plan.
 * In plain words: Call emit(kind, detail) for a failure the alarms should count (a refusal, a breaker opening).
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-013 | workflow none | frd FR-009.4 | contract none | subtask ST-PLT01-013-BE-01
 * @story    US-PLT01-013
 * @subtask  ST-PLT01-013-BE-01
 * @contract none
 * @ac       AC-US-PLT01-013-01
 * @owasp A09 AC-SEC-PLT-57
 * @dependencies MaskedLogger.warn
 */
export class SecurityEventEmitter {
  constructor(private readonly logger: Warner) {}

  /**
   * SecurityEventEmitter.emit: Alert when failures pass the threshold
   * In plain words: Alert when failures pass the threshold
   *
   * @story    US-PLT01-013
   * @subtask  ST-PLT01-013-BE-01
   * @contract none
   * @ac       AC-US-PLT01-013-01
   * @dependencies MaskedLogger.warn
   */
  emit(kind: string, detail: SecurityEventDetail = {}): void {
    try {
      this.logger.warn(SECURITY_EVENT_MARKER, {
        kind: SAFE_KIND.test(kind) ? kind : 'unknown',
        tenant: detail.tenant && SAFE_TENANT.test(detail.tenant) ? detail.tenant : 'none',
        route: this.cleanRoute(detail.route),
      });
    } catch {
      // An alert line must never break the request that raised it.
    }
  }

  private cleanRoute(route?: string): string {
    if (!route) return 'none';
    const path = route.split(/[?#]/, 1)[0];
    return path ? path.slice(0, MAX_ROUTE) : 'none';
  }
}
