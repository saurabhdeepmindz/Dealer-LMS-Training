/**
 * @file    module.spec.ts
 * @module  CustomerApi
 * @story   US-CUS07-002, US-CUS06-001
 * @subtask ST-CUS07-002-BE-10, ST-CUS06-001-BE-05
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the customer API module carries the certificate controller and its three transformers and imports the certificates module, so the three certificate routes are
 * served; given the services it builds with the controller and the transformers in place. It also carries the assessment controller and its three transformers and imports
 * the assessment module, so the four quiz routes are served.
 */
import 'reflect-metadata';
import { describe, expect, it } from 'vitest';
import { Module } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { CertificateDownloadService, CertificateViewService, CertificatesModule, ShareService } from '@libs/certificates';
import { AssessmentModule, AttemptSummaryService, QuizDrawService, ResultService, SubmitAttemptService } from '@libs/assessment';
import { AssistantMessagesService, QuestionIntakeService, SpeechIntakeService, AssistantModule, AssistantWindowService, SuggestedQuestionService } from '@libs/assistant';
import { CustomerApiModule } from './module.js';
import { AssistantWindowController } from './controllers/assistant/assistant-window.controller.js';
import { AssistantWindowTransformer } from './transformer/assistant-window.transformer.js';
import { ASSESSMENT_PICTURE_ADDRESS, AssessmentController } from './controllers/assessment/assessment.controller.js';
import { AttemptSummaryTransformer } from './transformer/assessment/attempt-summary.transformer.js';
import { AttemptTransformer } from './transformer/assessment/attempt.transformer.js';
import { ResultTransformer } from './transformer/assessment/result.transformer.js';
import { CertificateController } from './controllers/certificate/certificate.controller.js';
import { CertificateTransformer } from './transformer/certificate/certificate.transformer.js';
import { PdfAddressTransformer } from './transformer/certificate/pdf-address.transformer.js';
import { ShareTransformer } from './transformer/certificate/share.transformer.js';

@Module({ providers: [{ provide: AssistantWindowService, useValue: {} }, { provide: SuggestedQuestionService, useValue: {} }, { provide: AssistantMessagesService, useValue: {} }, { provide: QuestionIntakeService, useValue: {} }, { provide: SpeechIntakeService, useValue: {} }], exports: [AssistantWindowService, SuggestedQuestionService, AssistantMessagesService, QuestionIntakeService, SpeechIntakeService] })
class FakeAssistant {}

describe('CustomerApiModule', () => {
  it('names the assistant controller, its transformer and the assistant module', () => {
    expect(Reflect.getMetadata('controllers', CustomerApiModule)).toContain(AssistantWindowController);
    expect(Reflect.getMetadata('providers', CustomerApiModule)).toContain(AssistantWindowTransformer);
    expect(Reflect.getMetadata('imports', CustomerApiModule)).toContain(AssistantModule);
  });

  it('names the certificate controller, its three transformers and the certificates module', () => {
    expect(Reflect.getMetadata('controllers', CustomerApiModule)).toContain(CertificateController);
    expect(Reflect.getMetadata('providers', CustomerApiModule)).toEqual(expect.arrayContaining([CertificateTransformer, PdfAddressTransformer, ShareTransformer]));
    expect(Reflect.getMetadata('imports', CustomerApiModule)).toContain(CertificatesModule);
  });

  it('names the assessment controller, its three transformers and the assessment module', () => {
    expect(Reflect.getMetadata('controllers', CustomerApiModule)).toContain(AssessmentController);
    expect(Reflect.getMetadata('providers', CustomerApiModule)).toEqual(expect.arrayContaining([AttemptSummaryTransformer, AttemptTransformer, ResultTransformer]));
    expect(Reflect.getMetadata('imports', CustomerApiModule)).toContain(AssessmentModule);
  });

  it('builds the quiz controller and its transformers in place when the quiz doors are given', async () => {
    @Module({
      providers: [
        { provide: CertificateViewService, useValue: {} }, { provide: CertificateDownloadService, useValue: {} }, { provide: ShareService, useValue: {} },
        { provide: AttemptSummaryService, useValue: {} }, { provide: QuizDrawService, useValue: {} }, { provide: SubmitAttemptService, useValue: {} }, { provide: ResultService, useValue: {} },
        { provide: ASSESSMENT_PICTURE_ADDRESS, useValue: {} },
      ],
      exports: [CertificateViewService, CertificateDownloadService, ShareService, AttemptSummaryService, QuizDrawService, SubmitAttemptService, ResultService, ASSESSMENT_PICTURE_ADDRESS],
    })
    class FakeDoors {}
    const ref = await Test.createTestingModule({ imports: [CustomerApiModule] }).overrideModule(AssistantModule).useModule(FakeAssistant).overrideModule(CertificatesModule).useModule(FakeDoors).overrideModule(AssessmentModule).useModule(FakeDoors).compile();
    expect(ref.get(AssessmentController, { strict: false })).toBeInstanceOf(AssessmentController);
    expect(ref.get(AttemptTransformer, { strict: false })).toBeInstanceOf(AttemptTransformer);
    expect(ref.get(CertificateController, { strict: false })).toBeInstanceOf(CertificateController);
    expect(ref.get(CertificateTransformer, { strict: false })).toBeInstanceOf(CertificateTransformer);
  });

  it('builds with the controller and the transformers in place when the services are given', async () => {
    @Module({
      providers: [
        { provide: CertificateViewService, useValue: {} }, { provide: CertificateDownloadService, useValue: {} }, { provide: ShareService, useValue: {} },
      ],
      exports: [CertificateViewService, CertificateDownloadService, ShareService],
    })
    class FakeCertificates {}
    @Module({
      providers: [{ provide: AttemptSummaryService, useValue: {} }, { provide: QuizDrawService, useValue: {} }, { provide: SubmitAttemptService, useValue: {} }, { provide: ResultService, useValue: {} }, { provide: ASSESSMENT_PICTURE_ADDRESS, useValue: {} }],
      exports: [AttemptSummaryService, QuizDrawService, SubmitAttemptService, ResultService, ASSESSMENT_PICTURE_ADDRESS],
    })
    class FakeAssessment {}
    const ref = await Test.createTestingModule({ imports: [CustomerApiModule] }).overrideModule(AssistantModule).useModule(FakeAssistant).overrideModule(CertificatesModule).useModule(FakeCertificates).overrideModule(AssessmentModule).useModule(FakeAssessment).compile();
    expect(ref.get(CertificateController, { strict: false })).toBeInstanceOf(CertificateController);
    expect(ref.get(CertificateTransformer, { strict: false })).toBeInstanceOf(CertificateTransformer);
  });
});
