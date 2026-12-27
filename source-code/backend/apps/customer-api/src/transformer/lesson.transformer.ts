/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/transformer/lesson.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-003-BE-04
 * @story US-CUS03-003
 * @contract API-PRG-03
 * @slice 3  @action new  @kind transformer
 */
/**
 * Class RTM: ST-CUS03-003-BE-04 | US-CUS03-003 | API-PRG-03 | criteria none of its own (platform controls apply)
 * @class LessonTransformer
 * @owasp A02 AC-SEC-CUS-07-02
 * Control (A02): Only the lesson is returned or logged, no other personal field [Reuse ResponseMapper, LogMasker (LLD-EPIC-PLT-01)]
 * In plain words: Builds the answer of API-PRG-03 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
import { LogMasker } from '@libs/common';
import { ResponseMapper } from '@libs/core';
import { LessonResponseDto } from '../dtos/programme/lesson-response.dto.js';
import type { LessonResponseData } from '../dtos/programme/lesson-response.dto.js';
import type { LessonOpened } from '../services/lesson-open.service.js';

export interface LessonResponse {
  readonly data: LessonResponseData;
}

type Row = Record<string, unknown>;
const dropUndefined = (row: Row): Row => Object.fromEntries(Object.entries(row).filter(([, v]) => v !== undefined));

export class LessonTransformer {
  constructor(
    private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper(),
    private readonly masker: Pick<LogMasker, 'mask'> = new LogMasker(),
  ) {}

  /** The answer of API-PRG-03: the lesson, its tips and the vehicle part; every other field of the input is left out, at every level, and an input that is not as the contract says is refused. */
  toResponse(lesson: LessonOpened): LessonResponse {
    if (typeof lesson !== 'object' || lesson === null || !Array.isArray(lesson.tips)) throw new Error('LessonTransformer: the lesson is not as the contract says');
    const top = this.mapper.map(lesson as unknown as Row, LessonResponseDto.FIELDS) as Row;
    top.tips = lesson.tips.map((t) => this.tip(t as unknown as Row));
    top.vehicle = this.vehicle(lesson.vehicle as unknown as Row | null | undefined);
    const data = dropUndefined(top) as unknown as LessonResponseData;
    if (!LessonResponseDto.matches(data)) throw new Error('LessonTransformer: the answer is not as the contract says');
    return { data };
  }

  /** The log line of a lesson call: the event, lesson id, tip count and language; no text, address or personal field, and the line goes through the log masker. */
  toLog(lesson: LessonOpened): { event: string; lessonId: string; tipCount: number; language: string } {
    return this.masker.mask({ event: 'lesson_opened', lessonId: lesson.lessonId, tipCount: lesson.tipCount, language: lesson.language }) as { event: string; lessonId: string; tipCount: number; language: string };
  }

  private tip(t: Row): Row {
    const out = dropUndefined(this.mapper.map(t, LessonResponseDto.TIP_FIELDS) as Row);
    if (Array.isArray(t.choices)) out.choices = t.choices.map((c) => dropUndefined(this.mapper.map(c as Row, LessonResponseDto.CHOICE_FIELDS) as Row));
    return out;
  }

  private vehicle(v: Row | null | undefined): Row | null {
    if (v === null || v === undefined) return null;
    const out = dropUndefined(this.mapper.map(v, LessonResponseDto.VEHICLE_FIELDS) as Row);
    if (Array.isArray(v.points)) out.points = v.points.map((p) => dropUndefined(this.mapper.map(p as Row, ['id', 'title', 'note']) as Row));
    return out;
  }
}
