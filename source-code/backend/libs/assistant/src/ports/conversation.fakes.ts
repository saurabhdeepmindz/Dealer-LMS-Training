/**
 * @file    conversation.fakes.ts
 * @module  Assistant
 * @story   US-CUS04-015
 * @subtask S20 PLAN ports
 * @status  built
 * @since   2026-12-29
 *
 * In plain words: a stand-in chat that can be told what to answer, to fail and to be slow.
 */
import type { ChatAnswer } from '../interfaces/chat-answer.interface.js';
import type { ConversationPort, ConversationQuestion } from './conversation.port.js';

const APPROVED: ChatAnswer = { kind: 'approved', text: 'Keep a safe gap.', videoId: 'v1', fallback: false, label: null, checked: true, unanswered: false, version: '1' };

export class InMemoryConversation implements ConversationPort {
  readonly asked: ConversationQuestion[] = [];
  private next: unknown = APPROVED;
  private failure: Error | undefined;
  private slow = false;

  answers(answer: unknown): void { this.next = answer; }
  failNext(error: Error): void { this.failure = error; }
  hangNext(): void { this.slow = true; }

  ask(question: ConversationQuestion): Promise<unknown> {
    this.asked.push(question);
    const { failure, slow } = this;
    this.failure = undefined;
    this.slow = false;
    if (failure) return Promise.reject(failure);
    return slow ? new Promise<unknown>(() => undefined) : Promise.resolve(this.next);
  }
}
