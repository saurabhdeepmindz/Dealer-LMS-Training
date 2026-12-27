/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/queues/src/services/message-envelope.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-008-BE-05
 * @story US-PLT02-008
 * @contract none (platform)
 * @slice 8  @action new  @kind other
 */

/**
 * Class RTM: ST-PLT02-008-BE-05 | US-PLT02-008 | none (platform) | criteria none of its own (platform controls apply)
 * @class MessageEnvelope
 * @owasp A08 AC-SEC-PLT02-X-10
 * Control (A08): Only plain data is accepted, an old or foreign message is refused, and a message of tenant A never changes data of tenant B [Reuse PlainDataReader, HmacSigner, TenantContext (LLD-EPIC-PLT-01)]
 * In plain words: Part of the story. Others use it: Producers call wrap(type, tenantId, key, body); only the consumer calls open.
 * @dependencies TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); HmacSigner.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); MessageTypeList.assertKnown (ST-PLT02-008-BE-06); PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04); TenantContext.run (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class MessageEnvelope {

  /**
   * @story US-PLT02-008  @contract none (platform)  @subtask ST-PLT02-008-BE-05
   * In plain words: build the QueueMessage (id, type, tenant from TenantContext.requireTenant, idempotency key, issue time, body as plain data) and sign the envelope with HmacSigner.sign.
   * @dependencies TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06)
   */
  wrap(): void {
    // TODO: Build the QueueMessage (id, type, tenant from TenantContext.requireTenant, idempotency
    //       key, issue time, body as plain data) and sign the envelope with HmacSigner.sign.
  }

  /**
   * @story US-PLT02-008  @contract none (platform)  @subtask ST-PLT02-008-BE-05
   * In plain words: verify the signature (HmacSigner.verify): a foreign message is refused.
   * @dependencies HmacSigner.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); MessageTypeList.assertKnown (ST-PLT02-008-BE-06); PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04); TenantContext.run (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
   */
  open(): void {
    // TODO: 1 Verify the signature (HmacSigner.verify): a foreign message is refused.
    // TODO: 2 Refuse when the age is above the maximum for its type (an old message).
    // TODO: 3 MessageTypeList.assertKnown(type): a wrong type is refused.
    // TODO: 4 Read the body only as plain data (PlainDataReader.parse).
    // TODO: 5 Return the tenant so that JobConsumer runs the handler inside TenantContext.run(tenant):
    //       a message of tenant A cannot touch tenant B.
  }
}
