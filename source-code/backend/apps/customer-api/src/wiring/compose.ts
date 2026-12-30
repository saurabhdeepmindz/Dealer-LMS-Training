/**
 * @file    compose.ts
 * @module  CustomerApi
 * @fix     DEF-PLT-001
 *
 * In plain words: builds every part of the customer API once, in one typed place, so the compiler checks that each service
 * gets what it asks for. Repositories are the real ones on PostgreSQL. A part that another epic builds comes from
 * localStandIn, which refuses every environment but local, so outside local this function stops the start.
 */
import { randomUUID } from 'node:crypto';
import { AssessmentConfig } from '../../../../config/assessment.js';
import { AssistantOutsideCalls } from '../../../../config/assistant-outside-calls.js';
import { CertificateConfig } from '../../../../config/certificate.js';
import { CustomerSessionConfig } from '../../../../config/customer-session.js';
import { LearningLimits } from '../../../../config/learning-limits.js';
import type { LocalSettings } from '../../../../config/local.js';
import { OneTimeCodeConfig } from '../../../../config/one-time-code.js';
import { PublicRoutes } from '../../../../config/public-routes.js';
import type { SecurityConfig, SettingsSource } from '../../../../config/security.js';
import { ASSESSMENT_TOKENS, assessmentStorage } from '@libs/assessment';
import { ASSISTANT_TOKENS } from '@libs/assistant';
import {
  CERTIFICATE_TOKENS, CertificateFileRepository, CertificateRepository, DatabaseCertificateFileRepository, DatabaseCertificateRepository,
  DatabaseSerialCounterRepository, DocumentSigner, SerialCounterRepository,
} from '@libs/certificates';
import { HmacSigner, SecureRandom, TokenFactory, LogMasker } from '@libs/common';
import { LessonContentReader, LessonMediaAddressResolver, TipLanguagePicker } from '@libs/content';
import {
  AccessTokenService, DatabaseIdempotencyRecordRepository, IdempotencyInterceptor, SessionEnd, StandardErrorFilter,
  openData,
} from '@libs/core';
import type { AppResources } from '@libs/core';
import { OutboxWriter, DatabaseOutboxEntryRepository, TenantContext } from '@libs/database';
import {
  CodeAttemptsPolicy, CodeVerificationService, ConsentChoicePolicy, ConsentService, CustomerDealerLookup, CustomerIdGenerator, CustomerProfileService, CustomerProvisioner,
  CustomerSessionReader, CustomerSessionService, CustomerTokenRefresher, DatabaseConsentNoticeRepository, DatabaseConsentRecordRepository,
  DatabaseCustomerRepository, DatabaseOneTimeCodeRepository, DatabaseRegistrationRepository, DatabaseSessionRepository, EntryResolver, IdleSessionPolicy,
  MobileLookupHasher, MobileMasker, MobileNumberPolicy, NoticeTextCleaner, OneTimeCodeHasher, OneTimeCodeService, PublicTenantResolver, RefreshRotation,
  RegistrationHandle, RegistrationService, SessionRepository, SessionService, SessionSettingsProvider,
} from '@libs/identity';
import { ChecksumGuard, FieldCipher, RedisCacheAdapter } from '@libs/infrastructure';
import {
  DatabaseProgressRepository, DatabaseStageStateRepository, DatabaseTipStateRepository, LaterWinsPolicy, LessonProgressService, ModuleSwitchPolicy,
  NextStepPicker, ProgrammeDefinitionService, ProgrammeEtag, ProgressSaveService, ProgressService, StageCompletionService, StageProgressService,
  StageSummaryBuilder, StageUnlockPolicy, TipStepPolicy, VehicleModelCatalogue,
} from '@libs/learning';
import { localStandIn } from '@libs/local-stand-ins';
import { MaskedLogger, SecurityEventEmitter } from '@libs/observability';
import { FailClosedRunner, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor, SessionCookieWriter, SessionGuard, TenantContextInterceptor } from '@libs/security';
import { ASSESSMENT_PICTURE_ADDRESS } from '../controllers/assessment/assessment.controller.js';
import { CustomerIdleGuard } from '../guards/customer-idle.guard.js';
import { ConsentNoticeTenantInterceptor } from '../interceptors/consent-notice-tenant.interceptor.js';
import { LessonOpenService } from '../services/lesson-open.service.js';
import { CustomerSessionGuard } from './customer-session-guard.js';
import { CUSTOMER_PERMISSIONS } from './customer-rights.js';

const AUDIENCE = 'customer-api';
const CHECK_TIMEOUT_MS = 2000;
const IDEMPOTENCY_SECONDS = 86_400;

export interface CustomerApiSettings {
  readonly appEnv: string;
  readonly env: SettingsSource;
  readonly security: SecurityConfig;
  readonly publicBaseUrl: string;
  /** Present only in a local run; outside it every stand-in is refused. */
  readonly local?: LocalSettings;
}

export function composeCustomerApi(settings: CustomerApiSettings, resources: AppResources) {
  const { appEnv, env, security, local } = settings;
  const standInSettings = local && { keySeed: local.keySeed, smsFile: local.smsFile, tenantIds: [local.tenantId], customerPermissions: CUSTOMER_PERMISSIONS };
  const standIn = <K extends Parameters<typeof localStandIn>[1]>(name: K) => localStandIn(appEnv, name, standInSettings);
  const now = () => Date.now();
  const logger = new MaskedLogger();
  const events = new SecurityEventEmitter(logger);
  const keys = standIn('KeyServicePort');
  const cache = new RedisCacheAdapter(resources.cache as never);
  const limiter = new RateLimiter(cache);
  const data = openData(resources, keys);
  const { context, tenants, tx, audit } = data;
  const runner = new FailClosedRunner(events, { timeoutMs: CHECK_TIMEOUT_MS });

  // ---- repositories
  const sessions = new DatabaseSessionRepository(tenants);
  const customers = new DatabaseCustomerRepository(tenants);
  const consentRecords = new DatabaseConsentRecordRepository(tenants);
  const registrations = new DatabaseRegistrationRepository(tenants);
  const codes = new DatabaseOneTimeCodeRepository(tenants);
  const notices = new DatabaseConsentNoticeRepository(tenants);
  const progressRows = new DatabaseProgressRepository(tenants);
  const stageStates = new DatabaseStageStateRepository(tenants);
  const tipStates = new DatabaseTipStateRepository(tenants);
  // the customer API only adds to the outbox; claiming is the worker's work, with the jobs role
  const outbox = new OutboxWriter(new DatabaseOutboxEntryRepository(tenants, resources.database), context);

  // ---- parts other epics build
  const dealerTokens = standIn('DealerTokenPort');
  const tenantSettings = standIn('TenantSettingsPort');
  const kiosks = standIn('KioskRegistrationPort');
  const textMessages = standIn('TextMessagePort');
  const rights = standIn('CustomerRights');
  const programmeSource = standIn('ProgrammeSourcePort');
  const programmeSettings = standIn('ProgrammeSettingsPort');
  const lessonReader = standIn('LessonReaderPort');
  const lessonSource = standIn('PublishedLessonSourcePort');
  const vehicleModels = standIn('VehicleModelSourcePort');

  // ---- tokens, cookies, sessions
  const random = new SecureRandom();
  const hmac = new HmacSigner(keys);
  const tokenFactory = new TokenFactory(random, keys);
  const sessionTimes = security.session();
  const accessTokens = new AccessTokenService(keys, now, { accessTokenSeconds: sessionTimes.accessTokenSeconds });
  const limits = { idleSeconds: sessionTimes.idleSeconds, absoluteSeconds: sessionTimes.absoluteSeconds };
  const ender = new SessionEnd(sessions, { record: (event) => audit.record({ ...event, kind: 'action' } as never) }, tx);
  const sessionService = new SessionService(sessions, tokenFactory, accessTokens, ender, now, limits);
  const rotation = new RefreshRotation(sessions, tokenFactory, accessTokens, ender, tx, now, limits);
  const flags = security.cookie();
  const accessCookie = new SessionCookieWriter(flags, { name: 'access_token' });
  const refreshCookie = new SessionCookieWriter(flags, { name: 'refresh_token' });
  const sessionSettings = new SessionSettingsProvider(tenantSettings, new CustomerSessionConfig(env).values());
  const idlePolicy = new IdleSessionPolicy(sessionSettings, security, now);
  // the sign-in answer is for the shop-floor screen; the idle guard applies the device's own times
  const signInTimes = { read: (tenantId: string) => sessionSettings.forTenant(tenantId, 'kiosk') };
  const customerSessions = new CustomerSessionService({
    sessions: sessionService, ender, accessCookie, refreshCookie, settings: signInTimes,
    accessCookieSeconds: sessionTimes.accessTokenSeconds, refreshCookieSeconds: sessionTimes.absoluteSeconds,
  });
  const refresher = new CustomerTokenRefresher({
    rotation, sessions, hasher: tokenFactory, policy: idlePolicy, ender: customerSessions, accessCookie, refreshCookie, audience: AUDIENCE,
    accessCookieSeconds: sessionTimes.accessTokenSeconds, refreshCookieSeconds: sessionTimes.absoluteSeconds,
  });

  // ---- sign-in
  const cipher = new FieldCipher(keys);
  const handles = new RegistrationHandle(tokenFactory, hmac);
  const resolver = new PublicTenantResolver({ tokens: dealerTokens, handles, routes: [...PublicRoutes], audit, events });
  const otp = new OneTimeCodeConfig(env).values();
  const consent = new ConsentService({
    notices, records: consentRecords, cleaner: new NoticeTextCleaner(), policy: new ConsentChoicePolicy(), settings: tenantSettings, tenant: context, tx, audit, now, newId: randomUUID,
  });
  const entry = new EntryResolver({ tokens: dealerTokens, settings: tenantSettings, kiosks });
  const registration = new RegistrationService({
    resolver, policy: new MobileNumberPolicy(), hasher: new MobileLookupHasher(hmac), customers, registrations, cipher, handles, consent, tenant: context, tx, audit, now, newId: randomUUID,
  });
  const attempts = new CodeAttemptsPolicy({ settings: otp, limiter, codes, now });
  const codeHasher = new OneTimeCodeHasher(hmac);
  const oneTimeCodes = new OneTimeCodeService({
    handles, registrations, connector: textMessages, attempts, random, hasher: codeHasher, codes, cipher, outbox, masker: new MobileMasker(),
    tenant: context, tx, audit, events, settings: otp, now, newId: randomUUID,
  });
  const verification = new CodeVerificationService({
    handles, registrations, codes, hasher: codeHasher, attempts, cipher, tenant: context, tx, audit, events, now,
    settings: { maxTries: otp.maxTries, lockSeconds: otp.lockSeconds },
    provisioner: new CustomerProvisioner({ customers, consents: consentRecords, ids: new CustomerIdGenerator(random), newId: randomUUID, now }),
    sessions: customerSessions,
  });
  const profile = new CustomerProfileService({ customers, tenant: context });
  const sessionReader = new CustomerSessionReader({ sessions: sessionService, customers, settings: sessionSettings, cipher, tenant: context });

  // ---- programme
  const etag = new ProgrammeEtag();
  const unlock = new StageUnlockPolicy({ source: programmeSource, settings: programmeSettings, states: stageStates, runner, audit: audit as never });
  const stageProgress = new StageProgressService({
    source: programmeSource, settings: programmeSettings, lessons: lessonReader, tips: tipStates, stageStates, unlock, transitions: { assertAllowed: () => undefined },
    picker: new NextStepPicker(), now, newId: randomUUID,
  });
  const definition = new ProgrammeDefinitionService({
    tenant: context, source: programmeSource, settings: programmeSettings, switches: new ModuleSwitchPolicy({ settings: programmeSettings, logger }), etag, runner,
  });
  const lessonProgress = new LessonProgressService({ steps: new TipStepPolicy(), tips: tipStates, transitions: { assertAllowed: () => undefined }, stages: stageProgress as never, now, newId: randomUUID });
  const progress = new ProgressService({ tenant: context, progress: progressRows, stages: stageProgress, results: standIn('ResultsPort'), certificate: standIn('CertificateStatePort') });
  const progressSave = new ProgressSaveService({ tenant: context, lessons: lessonReader, transaction: tx, progress: progressRows, rules: new LaterWinsPolicy(), stages: stageProgress as never, steps: lessonProgress, now, newId: randomUUID });
  const completion = new StageCompletionService({
    stages: stageProgress, settings: programmeSettings, unlock, stageStates, transitions: { assertAllowed: () => undefined }, transaction: { run: <T,>(work: (trx: never) => Promise<T>): Promise<T> => tx.run((trx) => work(trx as never)) }, audit: audit as never,
    summaries: new StageSummaryBuilder({ results: standIn('AssessmentResultPort'), masker: new LogMasker() }), now, newId: randomUUID,
  });
  const catalogue = new VehicleModelCatalogue({ source: vehicleModels, limits: new LearningLimits(env, security).listLimits() });
  const checksums = new ChecksumGuard();
  const content = new LessonContentReader({
    source: lessonSource, picker: new TipLanguagePicker(),
    media: new LessonMediaAddressResolver({ addresses: standIn('MediaAddressPort'), files: { get: async () => { throw new Error('lesson files: the content epic is not built'); } } as never, checksums }),
  });
  const lessonOpen = new LessonOpenService({ lessons: lessonReader, locks: unlock, content, models: catalogue, tips: tipStates, log: { info: (entry) => logger.log('lesson opened', entry) } });

  // ---- certificate, quiz and assistant parts for their library modules
  const certificateSettings = new CertificateConfig(env).defaults();
  const libraryParts: ReadonlyArray<readonly [unknown, unknown]> = [
    [TenantContext, context],
    [CertificateRepository, new DatabaseCertificateRepository(tenants)],
    [CertificateFileRepository, new DatabaseCertificateFileRepository(tenants)],
    [SerialCounterRepository, new DatabaseSerialCounterRepository(tenants)],
    [DocumentSigner, new DocumentSigner(hmac)],
    [CERTIFICATE_TOKENS.TENANT, context],
    [CERTIFICATE_TOKENS.TRANSACTION, tx],
    [CERTIFICATE_TOKENS.TRANSITION_POLICY, { assertAllowed: () => undefined }],
    [CERTIFICATE_TOKENS.OUTBOX, { add: (effect: string, payload: Record<string, unknown>) => tx.run((trx) => outbox.add(trx, effect, payload)) }],
    [CERTIFICATE_TOKENS.AUDIT, audit],
    [CERTIFICATE_TOKENS.TENANT_DESIGN, standIn('TenantDesignPort')],
    [CERTIFICATE_TOKENS.ATTEMPT_SUMMARY, standIn('AttemptSummaryPort')],
    [CERTIFICATE_TOKENS.STAGE_READER, standIn('certificates.StageCompletionReaderPort')],
    [CERTIFICATE_TOKENS.CUSTOMER_FACTS, standIn('CustomerFactsPort')],
    [CERTIFICATE_TOKENS.FILE_ADDRESS, standIn('FileAddressPort')],
    [CERTIFICATE_TOKENS.FILE_BYTES, standIn('FileBytesPort')],
    [CERTIFICATE_TOKENS.CHECKSUM, checksums],
    [CERTIFICATE_TOKENS.PDF_RENDER, standIn('PdfRenderPort')],
    [CERTIFICATE_TOKENS.SETTINGS, certificateSettings],
    [CERTIFICATE_TOKENS.PUBLIC_ADDRESS, settings.publicBaseUrl],
    [CERTIFICATE_TOKENS.CLOCK, now],
    [CERTIFICATE_TOKENS.NEW_ID, randomUUID],
    ...assessmentStorage(tenants),
    [ASSESSMENT_TOKENS.SETTINGS_SOURCE, standIn('AssessmentSettingsSource')],
    [ASSESSMENT_TOKENS.SETTINGS_DEFAULTS, new AssessmentConfig(env).defaults()],
    [ASSESSMENT_TOKENS.QUESTION_SOURCE, standIn('QuestionReaderPort')],
    [ASSESSMENT_TOKENS.STAGE_READER, standIn('assessment.StageCompletionReaderPort')],
    [ASSESSMENT_TOKENS.TITLE_READER, standIn('LessonTitleReaderPort')],
    [ASSESSMENT_TOKENS.CUSTOMER_DEALER, new CustomerDealerLookup(customers)],
    [ASSESSMENT_TOKENS.CERTIFICATE_ISSUER, standIn('CertificateIssuerPort')],
    [ASSESSMENT_TOKENS.RANDOM, random],
    [ASSESSMENT_TOKENS.TRANSACTION, tx],
    [ASSESSMENT_TOKENS.TRANSITION_POLICY, { assertAllowed: () => undefined }],
    [ASSESSMENT_TOKENS.SECURITY_EVENTS, events],
    [ASSESSMENT_TOKENS.AUDIT, audit],
    [ASSESSMENT_TOKENS.CLOCK, now],
    [ASSESSMENT_TOKENS.NEW_ID, randomUUID],
    [ASSESSMENT_PICTURE_ADDRESS, standIn('PictureAddressDoor')],
    [ASSISTANT_TOKENS.SETTINGS, standIn('AssistantSettingsPort')],
    [ASSISTANT_TOKENS.QUESTIONS, standIn('ApprovedQuestionSourcePort')],
    [ASSISTANT_TOKENS.SECURITY_EVENTS, events],
    [ASSISTANT_TOKENS.MESSAGES, standIn('TenantMessagesPort')],
    [ASSISTANT_TOKENS.CONVERSATION, standIn('ConversationPort')],
    [ASSISTANT_TOKENS.SPEECH, standIn('SpeechPort')],
    [ASSISTANT_TOKENS.CACHE, cache],
    [ASSISTANT_TOKENS.CHAT_RUNNER, runner],
    [ASSISTANT_TOKENS.VIDEO_ADDRESS, standIn('MediaAddressPort')],
    [ASSISTANT_TOKENS.UNANSWERED, standIn('UnansweredQuestionPort')],
    [ASSISTANT_TOKENS.ANSWER_LOG, standIn('AnswerLogPort')],
    [ASSISTANT_TOKENS.AUDIT, audit],
    [ASSISTANT_TOKENS.SPEECH_TIMEOUT_MS, AssistantOutsideCalls.speechRule(env).timeoutMs],
  ];

  // ---- the services the identity and programme controllers ask for
  const controllerParts: ReadonlyArray<readonly [unknown, unknown]> = [
    [EntryResolver, entry], [ConsentService, consent], [RegistrationService, registration], [OneTimeCodeService, oneTimeCodes],
    [CodeVerificationService, verification], [CustomerProfileService, profile], [CustomerSessionReader, sessionReader],
    [CustomerSessionService, customerSessions], [CustomerTokenRefresher, refresher], [SessionRepository, sessions],
    [FailClosedRunner, runner], [LessonOpenService, lessonOpen], [ProgrammeDefinitionService, definition], [ProgrammeEtag, etag],
    [ProgressSaveService, progressSave], [ProgressService, progress], [StageCompletionService, completion], [VehicleModelCatalogue, catalogue],
  ];

  // ---- global pieces
  const publicRoutes = new PublicRouteList(PublicRoutes);
  const verify = { verify: (token: string, audience: string) => accessTokens.verify(token, audience) };
  const rate = security.limits();
  const pieces = {
    rateLimitGuard: new RateLimitGuard(limiter, { name: 'default', limit: rate.rateLimit, windowSeconds: rate.rateWindowSeconds }),
    // the customer's session guard: a session that has not been quiet too long, and is live
    sessionGuard: new CustomerSessionGuard(
      new CustomerIdleGuard({ tokens: verify, sessions, policy: idlePolicy, ender: customerSessions, touch: sessionService, publicRoutes, runner, audience: AUDIENCE, tenant: context }),
      new SessionGuard(verify, sessionService, publicRoutes, runner, AUDIENCE, events, context),
    ),
    routeGuard: new RouteGuard(verify, new PermissionResolver(rights), publicRoutes, audit, runner, AUDIENCE, events, context),
    securityHeadersInterceptor: new SecurityHeadersInterceptor(),
    tenantContextInterceptor: new TenantContextInterceptor(context, publicRoutes),
    idempotencyInterceptor: new IdempotencyInterceptor({ repository: new DatabaseIdempotencyRecordRepository(tenants, resources.database), store: standIn('ResultBodyStore'), maxAgeSeconds: IDEMPOTENCY_SECONDS }),
    standardErrorFilter: new StandardErrorFilter(logger),
  };
  const consentNoticeTenant = new ConsentNoticeTenantInterceptor(resolver, context);

  return { libraryParts, controllerParts, pieces, consentNoticeTenant, seed: { dealerTokens, tenantSettings, textMessages, lessons: { programme: programmeSource, lessons: lessonReader, content: lessonSource, models: vehicleModels } } };
}
