/**
 * @file    outbox-dispatcher.service.ts
 * @module  Messaging
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/services/outbox-dispatcher.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-006-BE-05
 * @story   US-PLT01-006
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * OutboxDispatcher: dispatch. All-or-nothing actions and effects after commit. In plain words: An epic registers a handler for its effect name; dispatch calls it once per entry.
 */

/** What the dispatcher needs from an outbox entry (structural: the messaging library does not import the database library). */
export interface DispatchableEntry {
  readonly effect: string;
  readonly payload: Record<string, unknown>;
  /** The tenant of the entry, handed to the handler so it never has to read it from the payload. */
  readonly tenant_id?: string;
}

/** What a handler is told besides the payload: the tenant of the outbox entry. */
export interface EffectContext {
  readonly tenantId?: string;
}

export type EffectHandler = (payload: Record<string, unknown>, context: EffectContext) => Promise<void>;

const EFFECT = /^[a-z][a-z0-9_.-]{0,63}$/;

/**
 * OutboxDispatcher: dispatch. All-or-nothing actions and effects after commit.
 * In plain words: An epic registers a handler for its effect name; dispatch calls it once per entry.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-006 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-006-BE-05
 * @story    US-PLT01-006
 * @subtask  ST-PLT01-006-BE-05
 * @contract none
 * @ac       AC-US-PLT01-006-02
 * @dependencies none (framework only)
 */
export class OutboxDispatcher {
  private readonly handlers = new Map<string, EffectHandler>();
  private readonly deadLetterHandlers = new Map<string, EffectHandler>();

  /** One handler per effect name (the library that owns the effect registers it at start). */
  register(effect: string, handler: EffectHandler): void {
    if (!EFFECT.test(effect) || typeof handler !== 'function') throw new Error('Outbox dispatcher: a lower-case effect name and a handler function are needed');
    if (this.handlers.has(effect)) throw new Error(`Outbox dispatcher: a handler for ${effect} is already registered`);
    this.handlers.set(effect, handler);
  }

  /** Hands the entry to the handler of its effect. No handler is a failure (the processor retries and then raises it); a handler error goes up. */
  async dispatch(entry: DispatchableEntry): Promise<void> {
    const handler = this.handlers.get(entry.effect);
    if (!handler) throw new Error(`Outbox dispatcher: no handler for ${entry.effect}`);
    await handler(structuredClone(entry.payload), { ...(entry.tenant_id ? { tenantId: entry.tenant_id } : {}) });
  }

  /** One dead-letter handler per effect name: it runs once, after the processor has given up on an entry of that effect. */
  registerDeadLetter(effect: string, handler: EffectHandler): void {
    if (!EFFECT.test(effect) || typeof handler !== 'function') throw new Error('Outbox dispatcher: a lower-case effect name and a handler function are needed');
    if (this.deadLetterHandlers.has(effect)) throw new Error(`Outbox dispatcher: a dead-letter handler for ${effect} is already registered`);
    this.deadLetterHandlers.set(effect, handler);
  }

  /** Hands a given-up entry to the dead-letter handler of its effect; an effect with no such handler does nothing. */
  async deadLetter(entry: DispatchableEntry): Promise<void> {
    const handler = this.deadLetterHandlers.get(entry.effect);
    if (handler) await handler(structuredClone(entry.payload), { ...(entry.tenant_id ? { tenantId: entry.tenant_id } : {}) });
  }
}
