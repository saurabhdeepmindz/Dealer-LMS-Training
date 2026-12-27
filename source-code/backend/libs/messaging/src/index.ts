/**
 * @file    index.ts
 * @module  Messaging
 *
 * @description
 * Public exports of the messaging library. In plain words: the only file other code imports from.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  skeleton
 */
export { AddressAllowList } from './policies/address-allow-list.policy.js';
export { RetryPolicy } from './policies/retry.policy.js';
export type { RetrySettings } from './policies/retry.policy.js';
export { CircuitBreaker } from './services/circuit-breaker.service.js';
export type { BreakerSettings } from './services/circuit-breaker.service.js';
export { ConcurrencyCap } from './services/concurrency-cap.service.js';
export type { CapSettings } from './services/concurrency-cap.service.js';
export { OutsideCallFailedException } from './errors/outside-call-failed.exception.js';
export type { OutsideCallFailure } from './errors/outside-call-failed.exception.js';
export { OutsideCallClient, fetchTransport } from './services/outside-call-client.service.js';
export type { OutsideCallDependencies, OutsideRequest, OutsideResponse, Transport, TransportCall } from './services/outside-call-client.service.js';
export { OutboxDispatcher } from './services/outbox-dispatcher.service.js';
export type { DispatchableEntry, EffectContext, EffectHandler } from './services/outbox-dispatcher.service.js';
export { isTextMessagePort } from './ports/text-message.port.js';
export type { TextMessagePort, TextMessageReceipt, TextMessageRequest } from './ports/text-message.port.js';
export { ConnectorNotConfiguredException } from './errors/connector-not-configured.exception.js';
export { ProviderFailedException } from './errors/provider-failed.exception.js';
export { InMemoryTextMessage } from './ports/text-message.fakes.js';
export { SmsTemplate } from './services/sms-template.service.js';
export type { SmsLanguage, SmsRenderInput } from './services/sms-template.service.js';
export { SmsSendJob, SMS_SEND_EFFECT, SMS_DEAD_LETTER_EVENT } from './services/sms-send-job.service.js';
export type { SmsSendJobDeps } from './services/sms-send-job.service.js';
