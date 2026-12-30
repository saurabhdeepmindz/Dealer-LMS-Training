/**
 * @file    index.ts
 * @module  LocalStandIns
 * @fix     DEF-PLT-001
 *
 * In plain words: every stand-in a local run uses in place of a part that is not built yet. None can be made outside `local`.
 */
import { ConfigInvalidException } from '@libs/core';
import { InMemoryQuestionReader, InMemoryStageCompletionReader as AssessmentInMemoryStageCompletionReader, InMemoryLessonTitleReader, InMemoryCertificateIssuer, InMemoryPictureAddress, InMemoryAssessmentSettingsSource } from '@libs/assessment';
import { InMemoryAnswerLog, InMemoryApprovedQuestions, InMemoryAssistantSettings, InMemoryConversation, InMemoryTenantMessages, InMemoryUnansweredQuestions } from '@libs/assistant';
import { InMemoryFileAddress, InMemoryFileBytes, InMemoryAttemptSummary, InMemoryStageCompletionReader as CertificatesInMemoryStageCompletionReader, InMemoryCustomerFacts, StubPdfRender, InMemoryTenantDesign } from '@libs/certificates';
import { InMemoryLessonSource, FakeMediaAddress } from '@libs/content';
import { InMemoryDealerTokenVerifier, InMemoryKioskRegistration, InMemoryTenantSettings } from '@libs/identity';
import { InMemoryFileStorage } from '@libs/infrastructure';
import { InMemoryAssessmentResult, InMemoryCertificateState, InMemoryLessonReader, InMemoryProgrammeSettings, InMemoryProgrammeSource, InMemoryResults, InMemoryStageState, InMemoryVehicleModelSource } from '@libs/learning';
import { InMemoryTenantMinimumSetReader } from '@libs/reports';
import { InMemoryRolePermissionReader } from '@libs/security';
import { InMemorySpeech } from '@libs/speech';
import { InMemoryTenantResolver } from '@libs/tenants';
import { LocalCertificateStore } from './certificate-store.js';
import { LocalCustomerRights } from './customer-rights.js';
import { LocalKeyService } from './key-service.js';
import { LocalTextMessage } from './text-message.js';
import { LocalResultBodyStore } from './result-body-store.js';
import type { StandInSettings } from './settings.js';
import { LocalTenantLister } from './tenant-lister.js';

const BUILDERS = {
  'QuestionReaderPort': () => new InMemoryQuestionReader(),
  'assessment.StageCompletionReaderPort': () => new AssessmentInMemoryStageCompletionReader(),
  'LessonTitleReaderPort': () => new InMemoryLessonTitleReader(),
  'CertificateIssuerPort': () => new InMemoryCertificateIssuer(),
  'PictureAddressDoor': () => new InMemoryPictureAddress(),
  'AssessmentSettingsSource': () => new InMemoryAssessmentSettingsSource(),
  'AnswerLogPort': () => new InMemoryAnswerLog(),
  'ApprovedQuestionSourcePort': () => new InMemoryApprovedQuestions(),
  'AssistantSettingsPort': () => new InMemoryAssistantSettings(),
  'ConversationPort': () => new InMemoryConversation(),
  'TenantMessagesPort': () => new InMemoryTenantMessages(),
  'UnansweredQuestionPort': () => new InMemoryUnansweredQuestions(),
  'FileAddressPort': () => new InMemoryFileAddress(),
  'FileBytesPort': () => new InMemoryFileBytes(),
  'AttemptSummaryPort': () => new InMemoryAttemptSummary(),
  'certificates.StageCompletionReaderPort': () => new CertificatesInMemoryStageCompletionReader(),
  'CustomerFactsPort': () => new InMemoryCustomerFacts(),
  'PdfRenderPort': () => new StubPdfRender(),
  'TenantDesignPort': () => new InMemoryTenantDesign(),
  'PublishedLessonSourcePort': () => new InMemoryLessonSource(),
  'MediaAddressPort': () => new FakeMediaAddress(),
  'DealerTokenPort': () => new InMemoryDealerTokenVerifier(),
  'KioskRegistrationPort': () => new InMemoryKioskRegistration(),
  'TenantSettingsPort': () => new InMemoryTenantSettings(),
  'FileStoragePort': () => new InMemoryFileStorage(),
  'AssessmentResultPort': () => new InMemoryAssessmentResult(),
  'CertificateStatePort': () => new InMemoryCertificateState(),
  'LessonReaderPort': () => new InMemoryLessonReader(),
  'ProgrammeSettingsPort': () => new InMemoryProgrammeSettings(),
  'ProgrammeSourcePort': () => new InMemoryProgrammeSource(),
  'ResultsPort': () => new InMemoryResults(),
  'StageStatePort': () => new InMemoryStageState(),
  'VehicleModelSourcePort': () => new InMemoryVehicleModelSource(),
  'TextMessagePort': (s: StandInSettings) => new LocalTextMessage(s.smsFile),
  'TenantMinimumSetReaderPort': () => new InMemoryTenantMinimumSetReader(),
  'RolePermissionReaderPort': () => new InMemoryRolePermissionReader(),
  'SpeechPort': () => new InMemorySpeech(),
  'TenantResolverPort': () => new InMemoryTenantResolver(),
  KeyServicePort: (s: StandInSettings) => new LocalKeyService(s.keySeed),
  TenantLister: (s: StandInSettings) => new LocalTenantLister(s.tenantIds),
  CustomerRights: (s: StandInSettings) => new LocalCustomerRights(s.tenantIds, s.customerPermissions),
  CertificateStore: () => new LocalCertificateStore(),
  ResultBodyStore: () => new LocalResultBodyStore(),
} as const;

export type StandInName = keyof typeof BUILDERS;
export const STAND_IN_NAMES = Object.keys(BUILDERS) as StandInName[];

/** The only way to a stand-in. Anything but the word `local` is refused, so a missing or wrong setting fails closed. */
export function localStandIn<K extends StandInName>(appEnv: string | undefined, name: K, settings?: StandInSettings): ReturnType<(typeof BUILDERS)[K]> {
  if (appEnv !== 'local') throw new ConfigInvalidException('APP_ENV', 'invalid');
  return (BUILDERS[name] as (s: StandInSettings | undefined) => unknown)(settings) as ReturnType<(typeof BUILDERS)[K]>;
}

export type { StandInSettings } from './settings.js';
export { seedSyntheticLessons } from './synthetic-lessons.js';
export type { LessonStandIns } from './synthetic-lessons.js';
export { LocalKeyService } from './key-service.js';
