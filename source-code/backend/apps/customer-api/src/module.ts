/**
 * @file    module.ts
 * @module  CustomerApi
 *
 * @description
 * Nest module of customer-api. In plain words: lists what this program uses.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  built
 */
import { Module } from '@nestjs/common';
import { AssessmentModule } from '@libs/assessment';
import { AssistantModule } from '@libs/assistant';
import { CertificatesModule } from '@libs/certificates';
import { AssessmentController } from './controllers/assessment/assessment.controller.js';
import { AskSpeechController } from './controllers/assistant/ask-speech.controller.js';
import { AskTextController } from './controllers/assistant/ask-text.controller.js';
import { AssistantMessagesController } from './controllers/assistant/assistant-messages.controller.js';
import { AssistantWindowController } from './controllers/assistant/assistant-window.controller.js';
import { SuggestedQuestionController } from './controllers/assistant/suggested-question.controller.js';
import { CertificateController } from './controllers/certificate/certificate.controller.js';
import { AttemptSummaryTransformer } from './transformer/assessment/attempt-summary.transformer.js';
import { AttemptTransformer } from './transformer/assessment/attempt.transformer.js';
import { ResultTransformer } from './transformer/assessment/result.transformer.js';
import { AskSpeechTransformer } from './transformer/ask-speech.transformer.js';
import { AskTextTransformer } from './transformer/ask-text.transformer.js';
import { AssistantMessagesTransformer } from './transformer/assistant-messages.transformer.js';
import { AssistantWindowTransformer } from './transformer/assistant-window.transformer.js';
import { SuggestedQuestionTransformer } from './transformer/suggested-question.transformer.js';
import { CertificateTransformer } from './transformer/certificate/certificate.transformer.js';
import { PdfAddressTransformer } from './transformer/certificate/pdf-address.transformer.js';
import { ShareTransformer } from './transformer/certificate/share.transformer.js';

/**
 * Class RTM: ST-CUS07-002-BE-10 | US-CUS07-002 | none | criteria none of its own (platform controls apply)
 * @class CustomerApiModule
 * In plain words: Nest module of the customer API. For the certificate it imports the certificates module (the services) and names the certificate controller (API-CRT-01 to 03)
 * and its three transformers. For the quiz it imports the assessment module and names the assessment controller (API-ASM-01, 02, 05, 06) and its three transformers. For the conversation window it imports the assistant module and names the assistant controller (API-AST-01) and the question list controller (API-AST-02) with their transformers, and the typed and spoken question controllers (API-AST-03 and 04) with theirs. The guards, interceptors and the doors of the certificates, assessment and assistant libraries (including the picture address door ASM_PICTURE_ADDRESS) are given by the app root (the release that builds the app roots).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
@Module({
  imports: [CertificatesModule, AssessmentModule, AssistantModule],
  controllers: [CertificateController, AssessmentController, AssistantWindowController, SuggestedQuestionController, AssistantMessagesController, AskTextController, AskSpeechController],
  providers: [CertificateTransformer, PdfAddressTransformer, ShareTransformer, AttemptSummaryTransformer, AttemptTransformer, ResultTransformer, AssistantWindowTransformer, SuggestedQuestionTransformer, AssistantMessagesTransformer, AskTextTransformer, AskSpeechTransformer],
})
export class CustomerApiModule {}
