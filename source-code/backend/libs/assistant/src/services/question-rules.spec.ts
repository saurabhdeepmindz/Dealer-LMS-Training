/**
 * @file    question-rules.spec.ts
 * @module  Assistant
 * @story   US-CUS04-003, US-CUS04-004, US-CUS04-015
 * @status  built
 * @since   2026-12-29
 *
 * In plain words: the small rules of a question: limits and language, one at a time, the refusal counters, the clip check, the shape of the chat answer and the tenant's own wording for it.
 */
import { describe, expect, it } from 'vitest';
import { ChatAnswerInvalidException } from '../errors/chat-answer-invalid.exception.js';
import { ChatUnavailableException } from '../errors/chat-unavailable.exception.js';
import { ClipRefusedException } from '../errors/clip-refused.exception.js';
import { QuestionInProgressException } from '../errors/question-in-progress.exception.js';
import { QuestionRefusedException } from '../errors/question-refused.exception.js';
import { SpeechFailedException } from '../errors/speech-failed.exception.js';
import { InMemoryConversation } from '../ports/conversation.fakes.js';
import { InMemorySpeech } from '@libs/speech';
import { QuestionLimitsPolicy } from '../policies/question-limits.policy.js';
import { SpeechClipPolicy } from '../policies/speech-clip.policy.js';
import { ChatAnswerMapper } from './chat-answer-mapper.service.js';
import { ChatResultValidator } from './chat-result-validator.service.js';
import { QuestionStateStore } from './question-state.service.js';
import { memoryCache } from './question.world.js';
import { wav, webm } from './question.world.js';

const limits = new QuestionLimitsPolicy();

describe('QuestionLimitsPolicy', () => {
  it('TC-CUS04-003-J05 and V01: refuses a text over the tenant limit, naming the field', () => {
    expect(() => limits.assertLength('x'.repeat(300), 300)).not.toThrow();
    const err = (() => { try { limits.assertLength('x'.repeat(301), 300); return undefined; } catch (e) { return e as QuestionRefusedException; } })();
    expect(err).toBeInstanceOf(QuestionRefusedException);
    expect([err?.status, err?.toBody('r').fields[0]?.field]).toEqual([422, 'text']);
  });

  it('TC-CUS04-003-J03 and J04: tells an empty box, another language and marks that are not words from a question', () => {
    expect(limits.kindOf('   ')).toBe('empty');
    expect(limits.kindOf('Why does my bike skid?')).toBe('question');
    expect(limits.kindOf('मेरी बाइक क्यों फिसलती है?')).toBe('question');
    expect(limits.kindOf('bike ka brake kaise check kare')).toBe('question');
    expect(limits.kindOf('我的摩托车为什么打滑')).toBe('wrong-language');
    expect(limits.kindOf('?!?! 12345')).toBe('unreadable');
  });

  it('TC-CUS04-003-V02: accepts en or hi only', () => {
    expect(() => limits.assertLanguage('en')).not.toThrow();
    expect(() => limits.assertLanguage('fr')).toThrow(QuestionRefusedException);
  });
});

describe('QuestionStateStore', () => {
  it('TC-CUS04-003-J02: holds one question for each session at a time', async () => {
    const state = new QuestionStateStore(memoryCache());
    await state.begin('t1:s1');
    await expect(state.begin('t1:s1')).rejects.toBeInstanceOf(QuestionInProgressException);
    await expect(state.begin('t1:s2')).resolves.toBeUndefined();
    await state.finish('t1:s1');
    await expect(state.begin('t1:s1')).resolves.toBeUndefined();
  });

  it('counts rude and outside questions for each session', async () => {
    const state = new QuestionStateStore(memoryCache());
    expect([await state.countRude('t1:s1'), await state.countRude('t1:s1'), await state.countRude('t1:s2')]).toEqual([1, 2, 1]);
    expect(await state.countOutside('t1:s1')).toBe(1);
  });
});

describe('SpeechClipPolicy', () => {
  const clips = new SpeechClipPolicy();
  const status = (bytes: Uint8Array, seconds = 30) => { try { clips.assertClip({ bytes }, seconds); return 200; } catch (e) { return (e as ClipRefusedException).status; } };

  it('TC-CUS04-004-V01: accepts sound by its content, whatever it is called', () => {
    expect(status(wav(2))).toBe(200);
    expect(status(webm(2000))).toBe(200);
  });

  it('TC-CUS04-004-J04: refuses a wrong type (422), a clip longer than the limit (422) and one too large (413)', () => {
    expect(status(new TextEncoder().encode('<?php system($_GET[1]); ?>'))).toBe(422);
    expect(status(new Uint8Array(0))).toBe(422);
    expect(status(wav(31))).toBe(422);
    expect(status(webm(4_000_000))).toBe(413);
  });
});

describe('ChatResultValidator.assertComplete', () => {
  const good = { kind: 'approved', text: 'Keep a gap.', videoId: 'v1', fallback: false, label: null, checked: true, unanswered: false };
  const validator = new ChatResultValidator();

  it('TC-CUS04-015-E02 and V01: accepts an answer with every field', () => {
    expect(validator.assertComplete(good)).toEqual(good);
  });

  it('TC-CUS04-015-E05: shows nothing when a field is missing, or a model answer is unchecked or has no label', () => {
    const { text: _text, ...noText } = good;
    for (const bad of [null, 'text', noText, { ...good, kind: 'poem' }, { ...good, videoId: 7 }, { ...good, kind: 'model', checked: false, label: 'Agent response' }, { ...good, kind: 'model', label: '' }]) {
      expect(() => validator.assertComplete(bad)).toThrow(ChatAnswerInvalidException);
    }
  });
});

describe('ChatAnswerMapper.toWindowAnswer', () => {
  const mapper = new ChatAnswerMapper();
  const wording = { text: (key: string) => `tenant:${key}`, contact: { label: 'Sharma Motors', address: null } };
  const chat = (kind: string, more: object = {}) => ({ kind, text: 'CHAT WORDS', videoId: 'v1', fallback: false, label: null, checked: true, unanswered: false, ...more }) as never;
  const counts = { rude: 1, outside: 1, rudeLimit: 3, outsideLimit: 2 };

  it('TC-CUS04-015-E06: a refusal is the tenant wording, never the words of the chat, with no video', () => {
    for (const [kind, shown, key] of [['outside', 'outside-guardrails', 'outside'], ['empty', 'empty', 'empty'], ['language', 'wrong-language', 'language'], ['rude', 'rude', 'rude']] as const) {
      const out = mapper.toWindowAnswer(chat(kind), wording, counts);
      expect(out).toMatchObject({ kind: shown, text: `tenant:${key}`, messageKey: key, videoId: null });
    }
  });

  it('TC-CUS04-003-J06: at the tenant number of rude messages it goes back to road safety and offers the suggested questions', () => {
    expect(mapper.toWindowAnswer(chat('rude'), wording, { ...counts, rude: 3 })).toMatchObject({ messageKey: 'rude', offerSuggestions: true });
  });

  it('TC-CUS04-003-J07: at the tenant number of outside questions it offers examples to tap', () => {
    expect(mapper.toWindowAnswer(chat('outside'), wording, { ...counts, outside: 2 })).toMatchObject({ offerSuggestions: true });
    expect(mapper.toWindowAnswer(chat('outside'), wording, counts).offerSuggestions).toBe(false);
  });

  it('TC-CUS04-015-E07: the person-needed kind carries the tenant message and contact', () => {
    expect(mapper.toWindowAnswer(chat('person'), wording, counts)).toMatchObject({ kind: 'needs-a-person', text: 'tenant:person_needed Sharma Motors', videoId: null });
  });

  it('TC-CUS04-015-E04: a model answer is text with the label and no video; an approved one keeps its video', () => {
    expect(mapper.toWindowAnswer(chat('model', { label: 'Agent response' }), wording, counts)).toMatchObject({ kind: 'model', text: 'CHAT WORDS', label: 'Agent response', videoId: null });
    expect(mapper.toWindowAnswer(chat('approved'), wording, counts)).toMatchObject({ kind: 'approved', text: 'CHAT WORDS', videoId: 'v1', messageKey: null });
  });
});

describe('the errors and the stand-ins of the chat and speech doors', () => {
  it('each error has its status and a fixed body with no detail', () => {
    const made = [new ChatAnswerInvalidException('provider x'), new ChatUnavailableException('Try again.', 'provider x'), new SpeechFailedException('Try again.', 'provider x'), new QuestionInProgressException()];
    expect(made.map((e) => e.status)).toEqual([503, 503, 503, 409]);
    expect(JSON.stringify(made.map((e) => e.toBody('r')))).not.toContain('provider x');
  });

  it('the chat stand-in records what it is asked, and can fail or never answer', async () => {
    const chat = new InMemoryConversation();
    await chat.ask({ text: 'q' } as never);
    expect(chat.asked).toHaveLength(1);
    chat.failNext(new Error('down'));
    await expect(chat.ask({} as never)).rejects.toThrow('down');
    chat.hangNext();
    const late = await Promise.race([chat.ask({} as never), new Promise((r) => setTimeout(() => r('late'), 20))]);
    expect(late).toBe('late');
  });

  it('the speech stand-in says what it was told and can fail', async () => {
    const speech = new InMemorySpeech();
    speech.says('hello');
    await expect(speech.toText('t1', { bytes: wav(1) })).resolves.toBe('hello');
    speech.failNext(new Error('down'));
    await expect(speech.toText('t1', { bytes: wav(1) })).rejects.toThrow('down');
  });
});
