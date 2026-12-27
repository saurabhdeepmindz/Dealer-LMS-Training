/**
 * @file    consent-notice.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-04
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the answer holds only the fields of the contract; a secret or personal field in the input never comes out.
 */
import { describe, expect, it } from 'vitest';
import { ConsentNoticeTransformer } from './consent-notice.transformer.js';
import type { NoticeView } from './consent-notice.transformer.js';

const view: NoticeView = {
  noticeVersion: 'v2', language: 'hi', summary: 'Short', neverKept: 'No child data.', fullText: 'Long text.',
  choices: [
    { key: 'learning-record', required: true, label: 'Learning record', text: 'Needed.' },
    { key: 'messages', required: false, label: 'Messages', text: 'Reminders.' },
    { key: 'improve-lessons', required: false, label: 'Improve', text: 'Better lessons.' },
  ],
};

describe('ConsentNoticeTransformer.toResponse', () => {
  it('answers the version, language, summary, the three choices with the learning record needed, the never-kept note and the full text', () => {
    const out = new ConsentNoticeTransformer().toResponse(view);
    expect(Object.keys(out)).toEqual(['data']);
    expect(Object.keys(out.data).sort()).toEqual(['choices', 'fullText', 'language', 'neverKept', 'noticeVersion', 'summary']);
    expect(out.data.choices).toHaveLength(3);
    expect(out.data.choices[0]).toEqual({ key: 'learning-record', required: true, label: 'Learning record', text: 'Needed.' });
    expect(out.data.choices.filter((c) => c.required)).toHaveLength(1);
  });

  it('never lets a secret or personal field through, even when the input carries one', () => {
    const dirty = { ...view, tenantId: 't-internal', choices: view.choices.map((c) => ({ ...c, token: 'secret-token', mobileNumber: '9876543210', password: 'pw' })) } as unknown as NoticeView;
    const text = JSON.stringify(new ConsentNoticeTransformer().toResponse(dirty));
    expect(text).not.toMatch(/secret-token|9876543210|"password"|t-internal/);
  });
});
