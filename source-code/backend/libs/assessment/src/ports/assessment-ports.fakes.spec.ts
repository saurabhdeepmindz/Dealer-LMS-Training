/**
 * @file    assessment-ports.fakes.spec.ts
 * @module  Assessment
 * @story   US-CUS06-005
 * @subtask ST-CUS06-005-BE-11
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: The stand-ins for the four doors (and for the settings source and the picture address) answer as the ports say, from what a test seeds, keep tenants apart, give copies, and can be told to fail once.
 */
import { describe, expect, it } from 'vitest';
import { AssessmentPortStandIns, InMemoryAssessmentSettingsSource } from './assessment-ports.fakes.js';
import { isCertificateIssuerPort } from './certificate-issuer.port.js';
import { isLessonTitleReaderPort } from './lesson-title-reader.port.js';
import { isQuestionKey, isQuestionReaderPort, isQuestionView } from './question-reader.port.js';
import { isStageCompletionReaderPort } from './stage-completion-reader.port.js';

const q = (id: string, over: Record<string, unknown> = {}) => ({ questionId: id, version: 1, lessonId: 'l-1', vehicleType: 'generic', language: 'en', text: `Text ${id}`, options: ['a', 'b', 'c'] as [string, string, string], pictureId: null, rightOption: 2 as const, ...over });

describe('AssessmentPortStandIns', () => {
  it('gives stand-ins that satisfy the four doors', () => {
    const s = new AssessmentPortStandIns();
    expect(isQuestionReaderPort(s.questionReader())).toBe(true);
    expect(isStageCompletionReaderPort(s.stageCompletion())).toBe(true);
    expect(isLessonTitleReaderPort(s.lessonTitles())).toBe(true);
    expect(isCertificateIssuerPort(s.certificateIssuer())).toBe(true);
  });

  it('keeps the same stand-in on every call so a test seeds and the service reads the same one', () => {
    const s = new AssessmentPortStandIns();
    expect(s.questionReader()).toBe(s.questionReader());
  });
});

describe('question reader stand-in', () => {
  it('counts and draws only the allowed vehicle types of the tenant', async () => {
    const r = new AssessmentPortStandIns().questionReader();
    r.seed('t1', [q('a'), q('b', { vehicleType: 'two-wheeler' }), q('c', { vehicleType: 'heavy' })]);
    r.seed('t2', [q('z')]);
    expect(await r.count('t1', ['generic', 'two-wheeler'])).toBe(2);
    expect((await r.drawable('t1', ['generic'], 'en')).map((d) => d.questionId)).toEqual(['a']);
    expect(await r.count('t3', ['generic'])).toBe(0);
  });

  it('shows a question without its right option and gives the key apart', async () => {
    const r = new AssessmentPortStandIns().questionReader();
    r.seed('t1', [q('a')]);
    const [view] = await r.byVersions('t1', [{ questionId: 'a', version: 1 }], 'en');
    expect(isQuestionView(view)).toBe(true);
    expect(JSON.stringify(view)).not.toContain('rightOption');
    const [key] = await r.keysFor('t1', [{ questionId: 'a', version: 1 }]);
    expect(isQuestionKey(key)).toBe(true);
    expect(key?.rightOption).toBe(2);
  });

  it('leaves out a version it does not hold, and does not show another tenant its questions', async () => {
    const r = new AssessmentPortStandIns().questionReader();
    r.seed('t1', [q('a')]);
    expect(await r.byVersions('t1', [{ questionId: 'a', version: 9 }], 'en')).toEqual([]);
    expect(await r.keysFor('t2', [{ questionId: 'a', version: 1 }])).toEqual([]);
  });

  it('fails once when told to, then answers again', async () => {
    const r = new AssessmentPortStandIns().questionReader();
    r.seed('t1', [q('a')]);
    r.failNext(new Error('bank down'));
    await expect(r.count('t1', ['generic'])).rejects.toThrow('bank down');
    expect(await r.count('t1', ['generic'])).toBe(1);
  });
});

describe('stage, title, certificate and address stand-ins', () => {
  it('answers the open stages seeded for the customer and none for another', async () => {
    const s = new AssessmentPortStandIns().stageCompletion();
    s.seed('t1', 'c1', ['s-2']);
    expect(await s.openStages('t1', 'c1')).toEqual(['s-2']);
    expect(await s.openStages('t1', 'c2')).toEqual([]);
  });

  it('gives titles in the language asked and leaves out a lesson without one', async () => {
    const s = new AssessmentPortStandIns().lessonTitles();
    s.seed('t1', 'en', [{ lessonId: 'l-1', title: 'Brakes' }]);
    expect(await s.titles('t1', ['l-1', 'l-2'], 'en')).toEqual([{ lessonId: 'l-1', title: 'Brakes' }]);
    expect(await s.titles('t1', ['l-1'], 'hi')).toEqual([]);
  });

  it('issues nothing unless a certificate is seeded, records the calls and reads the current one', async () => {
    const s = new AssessmentPortStandIns().certificateIssuer();
    expect(await s.issueIfEligible('t1', 'c1')).toBeUndefined();
    s.seed('t1', 'c1', { certificateId: 'cert-1', serial: 'CERT-1' });
    expect(await s.issueIfEligible('t1', 'c1')).toEqual({ certificateId: 'cert-1', serial: 'CERT-1' });
    expect(await s.currentFor('t1', 'c1')).toEqual({ certificateId: 'cert-1', serial: 'CERT-1' });
    expect(await s.currentFor('t1', 'c2')).toBeNull();
    expect(s.calls).toEqual([{ tenantId: 't1', customerId: 'c1' }, { tenantId: 't1', customerId: 'c1' }]);
  });

  it('fails once when told to', async () => {
    const s = new AssessmentPortStandIns().certificateIssuer();
    s.failNext(new Error('issuer down'));
    await expect(s.issueIfEligible('t1', 'c1')).rejects.toThrow('issuer down');
    expect(await s.issueIfEligible('t1', 'c1')).toBeUndefined();
  });

  it('makes a picture address from the picture id', async () => {
    const f = new AssessmentPortStandIns().fileAddress();
    expect(await f.addressFor('pic-1', 'c1', 300)).toBe('https://files.example.test/pic-1?for=c1&ttl=300');
  });
});

describe('settings source stand-in', () => {
  it('answers what is seeded for the tenant and nothing for another', async () => {
    const src = new InMemoryAssessmentSettingsSource();
    src.seed('t1', { questionCount: 5 });
    expect(await src.quizSettings('t1')).toEqual({ questionCount: 5 });
    expect(await src.quizSettings('t2')).toBeUndefined();
  });
});
