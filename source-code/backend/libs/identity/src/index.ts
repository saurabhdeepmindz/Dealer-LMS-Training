/**
 * @file    index.ts
 * @module  Identity
 *
 * @description
 * Public exports of the identity library. In plain words: the only file other code imports from.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  skeleton
 */
export { Credential } from './models/credential.model.js';
export type { CredentialAlgorithm, CredentialKind, CredentialRow } from './models/credential.model.js';
export { CredentialRepository, DatabaseCredentialRepository, InMemoryCredentialRepository } from './repositories/credential/index.js';
export { SessionExpiredException } from './errors/session-expired.exception.js';
export { RefreshReuseException } from './errors/refresh-reuse.exception.js';
export { Session } from './models/session.model.js';
export type { SessionLimits, SessionRow, SessionStatus } from './models/session.model.js';
export { SessionRepository, DatabaseSessionRepository, InMemorySessionRepository } from './repositories/session/index.js';
export { SessionService } from './services/session.service.js';
export type { AccessTokenIssuer, IssuedSession, RefreshTokenMaker, SessionEndTarget, SessionEnder, SessionIssueInput } from './services/session.service.js';
export { RefreshRotation } from './services/refresh-rotation.service.js';
export type { RefreshTokenHasher, RotationTransaction } from './services/refresh-rotation.service.js';
export { SignInAttemptState } from './models/sign-in-attempt-state.model.js';
export type { SignInAttemptStateRow } from './models/sign-in-attempt-state.model.js';
export { SignInAttemptStateRepository, DatabaseSignInAttemptStateRepository, InMemorySignInAttemptStateRepository } from './repositories/sign-in-attempt-state/index.js';
export type { FailureInput } from './repositories/sign-in-attempt-state/index.js';
export { LockoutPolicy } from './policies/lockout.policy.js';
export type { LockoutAudit, LockoutLimits } from './policies/lockout.policy.js';
export { AccountLockedException } from './errors/account-locked.exception.js';
export { BreachedPasswordList } from './services/breached-password-list.service.js';
export { PasswordHistoryRepository, DatabasePasswordHistoryRepository, InMemoryPasswordHistoryRepository } from './repositories/password-history/index.js';
export type { PasswordHistoryEntry } from './repositories/password-history/index.js';
export { PasswordPolicy } from './services/password-policy.service.js';
export type { PasswordCheck, PasswordRefusal, PasswordRules } from './services/password-policy.service.js';
export { ResetLinkRepository, DatabaseResetLinkRepository, InMemoryResetLinkRepository } from './repositories/reset-link/index.js';
export type { ResetLinkRecord } from './repositories/reset-link/index.js';
export { ResetLinkService } from './services/reset-link.service.js';
export type { ResetLinkSettings, ResetTransaction } from './services/reset-link.service.js';
export { SecondStepSecretRepository, DatabaseSecondStepSecretRepository, InMemorySecondStepSecretRepository } from './repositories/second-step-secret/index.js';
export type { SecondStepSecret } from './repositories/second-step-secret/index.js';
export { SecondStepCheck } from './services/second-step-check.service.js';
export type { SecondStepOptions, SecretOpener } from './services/second-step-check.service.js';
export { NeutralAnswerPolicy } from './policies/neutral-answer.policy.js';
export type { NeutralAnswer, NeutralKind, NeutralOptions, NeutralRequest, NeutralWork } from './policies/neutral-answer.policy.js';
export { EntryNotFoundException } from './errors/entry-not-found.exception.js';
export { InvalidDealerTokenException } from './errors/invalid-dealer-token.exception.js';
export { isDealerTokenAnswer } from './ports/dealer-token.port.js';
export type { DealerTokenAnswer, DealerTokenPort } from './ports/dealer-token.port.js';
export { isKioskRegistration } from './ports/kiosk-registration.port.js';
export type { KioskRegistration, KioskRegistrationPort } from './ports/kiosk-registration.port.js';
export { isSessionTimes, isTenantLook } from './ports/tenant-settings.port.js';
export type { PhoneSessionTimes, SessionTimes, TenantLook, TenantSettingsPort } from './ports/tenant-settings.port.js';
export { InMemoryDealerTokenVerifier } from './ports/dealer-token.fakes.js';
export { InMemoryKioskRegistration } from './ports/kiosk-registration.fakes.js';
export { InMemoryTenantSettings } from './ports/tenant-settings.fakes.js';
export type { SeededSettings } from './ports/tenant-settings.fakes.js';
export { EntryResolver } from './services/entry-resolver.service.js';
export type { EntryInput, EntryResolverDeps, EntryResult, EntryState } from './services/entry-resolver.service.js';
export { ConsentNotice } from './models/consent-notice.model.js';
export type { ConsentChoiceText, ConsentNoticeRow } from './models/consent-notice.model.js';
export { CONSENT_CHOICES, ConsentRecord } from './models/consent-record.model.js';
export type { ConsentChoiceKey, ConsentRecordRow } from './models/consent-record.model.js';
export { NoticeNotFoundException } from './errors/notice-not-found.exception.js';
export { ProfileNotFoundException } from './errors/profile-not-found.exception.js';
export { ConsentEvent } from './models/consent-event.model.js';
export type { ConsentChannel, ConsentEventRow } from './models/consent-event.model.js';
export { ConsentChoicePolicy } from './policies/consent-choice.policy.js';
export { ConsentNoticeRepository, DatabaseConsentNoticeRepository, InMemoryConsentNoticeRepository } from './repositories/consent-notice/index.js';
export { ConsentRecordRepository, DatabaseConsentRecordRepository, InMemoryConsentRecordRepository } from './repositories/consent-record/index.js';
export type { ConsentOwner } from './repositories/consent-record/index.js';
export { NoticeTextCleaner } from './services/notice-text-cleaner.service.js';
export { ConsentEventRepository, DatabaseConsentEventRepository, InMemoryConsentEventRepository } from './repositories/consent-event/index.js';
export { DatabaseRegistrationCleanupRepository, InMemoryRegistrationCleanupRepository, RegistrationCleanupRepository } from './repositories/registration-cleanup/index.js';
export type { CleanupCounts } from './repositories/registration-cleanup/index.js';
export { CustomerDealerLookup } from './services/customer-dealer.service.js';
export { ConsentService } from './services/consent.service.js';
export type { ConsentServiceDeps, ConsentState, NoticeView, RecordInput, WithdrawInput } from './services/consent.service.js';
export { Customer } from './models/customer.model.js';
export type { CustomerRow } from './models/customer.model.js';
export { MobileNumberPolicy } from './policies/mobile-number.policy.js';
export { CustomerRepository, DatabaseCustomerRepository, InMemoryCustomerRepository } from './repositories/customer/index.js';
export { RegistrationHandle, REGISTRATION_HANDLE_KEY } from './services/registration-handle.service.js';
export { PublicTenantResolver } from './services/public-tenant-resolver.service.js';
export type { PublicRequestInput, PublicRouteLine, PublicTenant } from './services/public-tenant-resolver.service.js';
export { MobileLookupHasher, MOBILE_LOOKUP_KEY } from './services/mobile-lookup-hasher.service.js';
export { Registration, REGISTRATION_STATUSES } from './models/registration.model.js';
export type { DeviceKind, RegistrationRow, RegistrationStatus } from './models/registration.model.js';
export { RegistrationRepository, DatabaseRegistrationRepository, InMemoryRegistrationRepository } from './repositories/registration/index.js';
export { RegistrationService, REGISTER_PATH, maskedNumber } from './services/registration.service.js';
export type { RegisterInput, RegisterResult, RegistrationServiceDeps } from './services/registration.service.js';
export { OneTimeCode, ONE_TIME_CODE_STATUSES } from './models/one-time-code.model.js';
export type { OneTimeCodeRow, OneTimeCodeStatus } from './models/one-time-code.model.js';
export { CodeRateLimitedException } from './errors/code-rate-limited.exception.js';
export { OneTimeCodeRepository, DatabaseOneTimeCodeRepository, InMemoryOneTimeCodeRepository } from './repositories/one-time-code/index.js';
export type { TryResult } from './repositories/one-time-code/index.js';
export { CodeAttemptsPolicy } from './policies/code-attempts.policy.js';
export type { AttemptSettings, HitLimiter } from './policies/code-attempts.policy.js';
export { OneTimeCodeHasher, ONE_TIME_CODE_KEY } from './services/one-time-code-hasher.service.js';
export { MobileMasker } from './services/mobile-masker.service.js';
export { CustomerProfileService, PROFILE_LANGUAGES } from './services/customer-profile.service.js';
export type { CustomerProfileServiceDeps, SaveLanguageInput, SavedLanguage } from './services/customer-profile.service.js';
export { CustomerSessionService } from './services/customer-session.service.js';
export type { CustomerCookieWriter, CustomerSessionDeps, CustomerSessionEnder, CustomerSessionEndReason, CustomerSessionIssuer, CustomerSessionSettings, CustomerSessionStart } from './services/customer-session.service.js';
export { CodeWrongException } from './errors/code-wrong.exception.js';
export { CodeExpiredException } from './errors/code-expired.exception.js';
export { CodeLockedException } from './errors/code-locked.exception.js';
export { CustomerIdGenerator, CUSTOMER_ID_PREFIX, CUSTOMER_ID_LENGTH } from './services/customer-id-generator.service.js';
export type { IdBytes } from './services/customer-id-generator.service.js';
export { CustomerProvisioner } from './services/customer-provisioner.service.js';
export type { CustomerProvisionerDeps, ProvisionInput, ProvisionResult } from './services/customer-provisioner.service.js';
export { CodeVerificationService, VERIFY_ROUTE } from './services/code-verification.service.js';
export type { CodeVerificationDeps, VerifyInput, VerifyResult } from './services/code-verification.service.js';
export { OneTimeCodeService, SEND_CODE_EFFECT, CODE_REQUEST_ROUTE } from './services/one-time-code.service.js';
export type { CodeRequestResult, CodeRequestSettings, OneTimeCodeServiceDeps } from './services/one-time-code.service.js';
export { SessionNotFoundException } from './errors/session-not-found.exception.js';
export { SessionSettingsProvider } from './services/session-settings-provider.service.js';
export type { EffectiveSessionTimes, SessionDefaults, SessionTimesSource } from './services/session-settings-provider.service.js';
export { CustomerSessionReader } from './services/customer-session-reader.service.js';
export type { CustomerSessionReaderDeps, SessionDeviceKinds, SessionRead, SessionReadInput, SessionTimesProvider } from './services/customer-session-reader.service.js';
export { IdleSessionPolicy } from './policies/idle-session.policy.js';
export type { PlatformSessionLimits } from './policies/idle-session.policy.js';
export { CustomerTokenRefresher } from './services/customer-token-refresher.service.js';
export type { CustomerTokenRefresherDeps, RefreshInput } from './services/customer-token-refresher.service.js';
// @fix DEF-PLT-010
export { tenantOfRefreshValue } from './services/refresh-value.js';
