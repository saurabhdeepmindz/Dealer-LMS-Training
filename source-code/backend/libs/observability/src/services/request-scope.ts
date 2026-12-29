/**
 * @file    request-scope.ts
 * @module  Observability
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/observability/src/services/masked-logger.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-011-BE-02
 * @story   US-PLT01-011
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-29
 *
 * In plain words: the request id of the request being served, so that every log line about it can carry it.
 * @fix DEF-PLT-003
 */
import { AsyncLocalStorage } from 'node:async_hooks';

const storage = new AsyncLocalStorage<{ readonly requestId: string }>();

export function runInRequestScope(requestId: string, work: () => void): void {
  storage.run({ requestId }, work);
}

export function currentRequestId(): string | undefined {
  return storage.getStore()?.requestId;
}
