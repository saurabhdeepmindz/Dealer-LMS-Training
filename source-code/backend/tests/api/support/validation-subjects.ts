/**
 * @file    validation-subjects.ts
 * @module  Tests
 * @story   DEF-PLT-003
 *
 * In plain words: every input check of the customer API, by name, plus one made-up rule set that uses every kind of rule.
 */
import type { PipeSchemas } from '@libs/core';
import { SubmitAnswersDto } from '../../../apps/customer-api/src/dtos/assessment/submit-answers.dto.js';
import { AskTextRequestDto } from '../../../apps/customer-api/src/dtos/assistant/ask-text-request.dto.js';
import { AssistantWindowRequestDto } from '../../../apps/customer-api/src/dtos/assistant/assistant-window-request.dto.js';
import { SuggestedQuestionQueryDto } from '../../../apps/customer-api/src/dtos/assistant/suggested-question-query.dto.js';
import { CertificateIdParamDto } from '../../../apps/customer-api/src/dtos/certificate/certificate-id-param.dto.js';
import { CodeRequestDto } from '../../../apps/customer-api/src/dtos/identity/code-request.dto.js';
import { CodeVerifyDto } from '../../../apps/customer-api/src/dtos/identity/code-verify.dto.js';
import { ConsentNoticeQueryDto } from '../../../apps/customer-api/src/dtos/identity/consent-notice-query.dto.js';
import { ConsentWithdrawDto } from '../../../apps/customer-api/src/dtos/identity/consent-withdraw.dto.js';
import { EntryQueryDto } from '../../../apps/customer-api/src/dtos/identity/entry-query.dto.js';
import { ProfileLanguageDto } from '../../../apps/customer-api/src/dtos/identity/profile-language.dto.js';
import { RegisterDto } from '../../../apps/customer-api/src/dtos/identity/register.dto.js';
import { LessonQueryDto } from '../../../apps/customer-api/src/dtos/programme/lesson-query.dto.js';
import { ProgrammeRequestDto } from '../../../apps/customer-api/src/dtos/programme/programme-request.dto.js';
import { ProgressSaveDto } from '../../../apps/customer-api/src/dtos/programme/progress-save.dto.js';
import { VehicleModelQueryDto } from '../../../apps/customer-api/src/dtos/programme/vehicle-model-query.dto.js';

/** Every rule type, nesting and format, so the engine is checked beyond what the DTOs use. */
export const MADE_UP: PipeSchemas = {
  body: {
    mail: { type: 'string', max: 80, format: 'email', optional: true },
    day: { type: 'string', max: 10, format: 'date', optional: true },
    id: { type: 'string', max: 36, format: 'uuid', optional: true },
    note: { type: 'string', max: 10, min: 2, multiline: true, optional: true },
    plain: { type: 'string', max: 10, optional: true },
    count: { type: 'integer', min: -5, max: 5, optional: true },
    flag: { type: 'boolean', optional: true },
    pick: { type: 'enum', values: ['a', 'b'], optional: true },
    words: { type: 'array', max: 3, items: { type: 'string', max: 4 }, optional: true },
    deep: { type: 'object', fields: { in: { type: 'object', fields: { n: { type: 'integer', min: 0, max: 9 } } } }, optional: true },
  },
  query: {
    count: { type: 'integer', min: -5, max: 5, optional: true },
    flag: { type: 'boolean', optional: true },
  },
};

const DTOS = {
  SubmitAnswersDto, AskTextRequestDto, AssistantWindowRequestDto, SuggestedQuestionQueryDto, CertificateIdParamDto, CodeRequestDto,
  CodeVerifyDto, ConsentNoticeQueryDto, ConsentWithdrawDto, EntryQueryDto, ProfileLanguageDto, RegisterDto, LessonQueryDto,
  ProgrammeRequestDto, ProgressSaveDto, VehicleModelQueryDto,
};

/** name of the check -> its schemas, for every `...Schemas` property of every DTO. */
export const SUBJECTS: Record<string, PipeSchemas> = { MADE_UP };
for (const [name, dto] of Object.entries(DTOS)) {
  for (const property of Object.getOwnPropertyNames(dto).filter((p) => /schemas$/i.test(p))) {
    SUBJECTS[`${name}.${property}`] = (dto as unknown as Record<string, PipeSchemas>)[property] as PipeSchemas;
  }
}
