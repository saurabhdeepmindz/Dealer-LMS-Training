/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/transformer/progress-save.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-005-BE-03
 * @story US-CUS02-005
 * @contract API-PRG-04
 * @slice 5  @action new  @kind transformer
 */
import { ResponseMapper } from '@libs/core';
import type { ProgressSaved } from '@libs/learning';

export interface ProgressSaveResponse {
  readonly data: {
    readonly lessonId: string;
    readonly state: 'seen' | 'skipped' | 'done';
    readonly tipIndex: number;
    readonly savedAt: string;
    readonly stageState: 'locked' | 'open' | 'done';
  };
}

const FIELDS = ['lessonId', 'state', 'tipIndex', 'savedAt', 'stageState'] as const;
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * Class RTM: ST-CUS02-005-BE-03 | US-CUS02-005 | API-PRG-04 | criteria none of its own (platform controls apply)
 * @class ProgressSaveTransformer
 * In plain words: Builds the answer of API-PRG-04 and sends back only the fields of the contract (suggested shape; the contract file leaves data open), so that no
 * secret or personal data leaves the server. The five fields are rebuilt one by one and pass through ResponseMapper.map; no stored value is copied as it is, and a result
 * that is not shaped as the contract says is refused. The route carries the no-store mark.
 * @dependencies ResponseMapper (ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgressSaveTransformer {
  constructor(private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper()) {}

  /**
   * @story US-CUS02-005  @contract API-PRG-04  @subtask ST-CUS02-005-BE-03
   * In plain words: return only what the contract answers: 200 {data:{lessonId, state, tipIndex, savedAt, stageState}}.
   * @dependencies ResponseMapper (ST-PLT01-011-BE-04)
   */
  toResponse(saved: ProgressSaved): ProgressSaveResponse {
    const ok = typeof saved === 'object' && saved !== null
      && text(saved.lessonId) && ['seen', 'skipped', 'done'].includes(saved.state) && Number.isInteger(saved.tipIndex) && saved.tipIndex >= 0
      && text(saved.savedAt) && !Number.isNaN(Date.parse(saved.savedAt)) && ['locked', 'open', 'done'].includes(saved.stageState);
    if (!ok) throw new Error('ProgressSaveTransformer: the saved step is missing a field or holds an invalid one');
    const clean = { lessonId: saved.lessonId, state: saved.state, tipIndex: saved.tipIndex, savedAt: saved.savedAt, stageState: saved.stageState };
    return { data: this.mapper.map(clean as unknown as Record<string, unknown>, FIELDS) as unknown as ProgressSaveResponse['data'] };
  }
}
