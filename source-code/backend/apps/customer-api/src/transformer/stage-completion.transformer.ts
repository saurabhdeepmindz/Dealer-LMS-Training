/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/transformer/stage-completion.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-006-BE-03
 * @story US-CUS03-006
 * @contract API-PRG-06
 * @slice 6  @action new  @kind transformer
 */
/**
 * Class RTM: ST-CUS03-006-BE-03 | US-CUS03-006 | API-PRG-06 | criteria none of its own (platform controls apply)
 * @class StageCompletionTransformer
 * @owasp A02 AC-SEC-CUS-07-02
 * Control (A02): Only the stage summary is returned or logged, no other personal field [Reuse ResponseMapper, LogMasker (LLD-EPIC-PLT-01)]
 * In plain words: Builds the answer of API-PRG-06 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
import { LogMasker } from '@libs/common';
import { ResponseMapper } from '@libs/core';
import type { StageSummary } from '@libs/learning';
import { StageCompletionResponseDto } from '../dtos/programme/stage-completion-response.dto.js';
import type { StageCompletionResponseData } from '../dtos/programme/stage-completion-response.dto.js';

export interface StageCompletionResponse {
  readonly data: StageCompletionResponseData;
}

type Row = Record<string, unknown>;
const dropUndefined = (row: Row): Row => Object.fromEntries(Object.entries(row).filter(([, v]) => v !== undefined));

export class StageCompletionTransformer {
  constructor(
    private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper(),
    private readonly masker: Pick<LogMasker, 'mask'> = new LogMasker(),
  ) {}

  /** The answer of API-PRG-06: counts, stage states, next step and (Assessment only) quiz result, retake and assistant first name; every other field of the input is left out at every level, and an input that is not as the contract says is refused. */
  toResponse(summary: StageSummary): StageCompletionResponse {
    if (typeof summary !== 'object' || summary === null || !Array.isArray(summary.stages) || typeof summary.next !== 'object' || summary.next === null) throw new Error('StageCompletionTransformer: the summary is not as the contract says');
    const d = StageCompletionResponseDto;
    const top = this.mapper.map(summary as unknown as Row, d.FIELDS) as Row;
    top.stages = summary.stages.map((s) => this.mapper.map(s as unknown as Row, d.STAGE_FIELDS));
    top.next = this.mapper.map(summary.next as unknown as Row, d.NEXT_FIELDS);
    if (summary.result !== undefined && summary.result !== null) top.result = this.mapper.map(summary.result as unknown as Row, d.RESULT_ALLOWED);
    if (summary.assistant !== undefined && summary.assistant !== null) top.assistant = this.mapper.map(summary.assistant as unknown as Row, ['firstName']);
    const data = dropUndefined(top) as unknown as StageCompletionResponseData;
    if (!d.matches(data)) throw new Error('StageCompletionTransformer: the answer is not as the contract says');
    return { data };
  }

  /** The log line of a completion call: the event, stage id, counts and next kind. No name, quiz result or personal field, and the line goes through the log masker. */
  toLog(summary: StageSummary): { event: string; stageId: string; tipsSeen: number; tipsTotal: number; nextKind: string } {
    return this.masker.mask({ event: 'stage_completed', stageId: summary.stageId, tipsSeen: summary.tipsSeen, tipsTotal: summary.tipsTotal, nextKind: summary.next.kind }) as { event: string; stageId: string; tipsSeen: number; tipsTotal: number; nextKind: string };
  }
}
