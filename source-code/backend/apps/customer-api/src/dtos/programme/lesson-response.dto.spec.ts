/**
 * @file    lesson-response.dto.spec.ts
 * @module  Customer API
 * @story   US-CUS03-003
 * @subtask ST-CUS03-003-BE-03
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: LessonResponseDto names the fields of the answer of API-PRG-03 (the lesson, its tips with picture, text, clip and tip state, the vehicle part and the reward link) and `matches` accepts an answer that holds exactly those fields and refuses anything else, so no field outside the contract can leave the server.
 */
import { describe, expect, it } from 'vitest';
import { LessonResponseDto } from './lesson-response.dto.js';

const tip = (over: Record<string, unknown> = {}) => ({ index: 0, kind: 'tip', heading: 'Brakes', text: 'Check the brakes.', usedLanguage: 'en', pictureAddress: '/signed-files/p0-a', pictureAlt: 'Picture', aiGenerated: false, clipAddress: null, readAloud: true, state: 'not_started', ...over });
const good = (over: Record<string, unknown> = {}) => ({ lessonId: 'l1', stageId: 's1', name: 'Inspection guide', tipCount: 1, language: 'en', complete: false, rewardLink: null, tips: [tip()], vehicle: null, ...over });

describe('LessonResponseDto.matches', () => {
  it('accepts a lesson with a tip, with a vehicle part, with choices and with a reward link', () => {
    expect(LessonResponseDto.matches(good())).toBe(true);
    expect(LessonResponseDto.matches(good({ rewardLink: 'https://offers.example.test/x', tips: [tip({ kind: 'story_scene', choices: [{ choiceId: 'a', label: 'A', result: 'R' }], explanation: 'Because.' })] }))).toBe(true);
    expect(LessonResponseDto.matches(good({ vehicle: { general: true, reason: 'none', modelId: null, points: [] } }))).toBe(true);
    expect(LessonResponseDto.matches(good({ vehicle: { general: false, modelId: 'm1', name: 'City 100', pictureId: 'mp1', points: [{ id: 'p1', title: 'Helmet', note: 'Strap it.' }] } }))).toBe(true);
  });

  it('refuses an extra field at the lesson, tip, choice and vehicle level', () => {
    expect(LessonResponseDto.matches(good({ tenantId: 't1' }))).toBe(false);
    expect(LessonResponseDto.matches(good({ tips: [tip({ checksum: 'x' })] }))).toBe(false);
    expect(LessonResponseDto.matches(good({ tips: [tip({ fileId: 'p0' })] }))).toBe(false);
    expect(LessonResponseDto.matches(good({ tips: [tip({ choices: [{ choiceId: 'a', label: 'A', result: 'R', correct: true }] })] }))).toBe(false);
    expect(LessonResponseDto.matches(good({ vehicle: { general: true, modelId: null, points: [], owner: 'c1' } }))).toBe(false);
  });

  it('refuses a missing field and a field of the wrong type', () => {
    for (const bad of [null, 'x', [], {}, good({ name: 5 }), good({ tipCount: '1' }), good({ complete: 'no' }), good({ rewardLink: undefined }), good({ tips: 'x' }), good({ tips: [tip({ state: 'done' })] }), good({ tips: [tip({ aiGenerated: 'no' })] }), good({ tips: [tip({ pictureAddress: 5 })] }), good({ tips: [tip({ heading: undefined })] }), good({ tips: [tip({ kind: 'video' })] }), good({ vehicle: { general: true, points: [] } }), good({ vehicle: { general: true, modelId: null, points: [{ id: 'p1', title: 'x' }] } })]) {
      expect(LessonResponseDto.matches(bad)).toBe(false);
    }
  });

  it('names the fields of the answer, of a tip, of a choice and of the vehicle part', () => {
    expect(LessonResponseDto.FIELDS).toEqual(['lessonId', 'stageId', 'name', 'tipCount', 'language', 'complete', 'rewardLink', 'tips', 'vehicle']);
    expect(LessonResponseDto.TIP_FIELDS).toEqual(['index', 'kind', 'heading', 'text', 'usedLanguage', 'pictureAddress', 'pictureAlt', 'aiGenerated', 'clipAddress', 'readAloud', 'state', 'choices', 'explanation']);
    expect(LessonResponseDto.CHOICE_FIELDS).toEqual(['choiceId', 'label', 'result']);
    expect(LessonResponseDto.VEHICLE_FIELDS).toEqual(['general', 'reason', 'modelId', 'name', 'pictureId', 'points']);
  });
});
