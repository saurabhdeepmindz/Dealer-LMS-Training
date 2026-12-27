/**
 * @file    next-step-picker.service.spec.ts
 * @module  Learning
 * @story   US-CUS03-002
 * @subtask ST-CUS03-002-BE-03
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: NextStepPicker names the next step of a customer: the first open stage, then its first lesson that has a tip not yet seen (a skipped tip is offered again), at the first such tip; when every stage is done it names none, and a locked stage is never picked.
 */
import { describe, expect, it } from 'vitest';
import { NextStepPicker } from './next-step-picker.service.js';
import type { PickerStage } from './next-step-picker.service.js';

const picker = new NextStepPicker();
const stage = (stageId: string, state: PickerStage['state'], lessons: Array<[string, Array<'seen' | 'skipped' | 'not_started'>]>): PickerStage => ({ stageId, state, lessons: lessons.map(([lessonId, tips]) => ({ lessonId, tips })) });

describe('NextStepPicker.pick', () => {
  it('names the first lesson of the first open stage for a customer who has not started', () => {
    const stages = [stage('s1', 'open', [['l1', ['not_started', 'not_started']], ['l2', ['not_started']]]), stage('s2', 'locked', [['l3', ['not_started']]])];
    expect(picker.pick(stages)).toEqual({ stageId: 's1', lessonId: 'l1', tipIndex: 0 });
  });

  it('skips a lesson whose tips are all seen and names the next lesson of the stage', () => {
    const stages = [stage('s1', 'open', [['l1', ['seen', 'seen']], ['l2', ['not_started', 'not_started']]])];
    expect(picker.pick(stages)).toEqual({ stageId: 's1', lessonId: 'l2', tipIndex: 0 });
  });

  it('names the first tip that is not seen, and offers a skipped tip again', () => {
    const stages = [stage('s1', 'open', [['l1', ['seen', 'skipped', 'seen', 'not_started']]])];
    expect(picker.pick(stages)).toEqual({ stageId: 's1', lessonId: 'l1', tipIndex: 1 });
  });

  it('goes to the next open stage when the earlier stage is done, and never picks a locked stage', () => {
    const stages = [stage('s1', 'done', [['l1', ['seen']]]), stage('s2', 'open', [['l2', ['seen', 'not_started']]]), stage('s3', 'locked', [['l3', ['not_started']]])];
    expect(picker.pick(stages)).toEqual({ stageId: 's2', lessonId: 'l2', tipIndex: 1 });
    expect(picker.pick([stage('s3', 'locked', [['l3', ['not_started']]])])).toBeNull();
  });

  it('names none when every stage is done', () => {
    expect(picker.pick([stage('s1', 'done', [['l1', ['seen']]]), stage('s2', 'done', [['l2', ['seen']]])])).toBeNull();
    expect(picker.pick([])).toBeNull();
  });

  it('with the order switched off (every stage open) it still names the first stage that has something left', () => {
    const stages = [stage('s1', 'done', [['l1', ['seen']]]), stage('s2', 'open', [['l2', ['not_started']]]), stage('s3', 'open', [['l3', ['not_started']]])];
    expect(picker.pick(stages)).toEqual({ stageId: 's2', lessonId: 'l2', tipIndex: 0 });
  });

  it('an open stage with no lesson, or a lesson with no tip, is passed over', () => {
    const stages = [stage('s1', 'open', []), stage('s2', 'open', [['l0', []], ['l2', ['not_started']]])];
    expect(picker.pick(stages)).toEqual({ stageId: 's2', lessonId: 'l2', tipIndex: 0 });
  });

  it('gives only ids and a tip number, never a name or a number of the customer', () => {
    const out = picker.pick([stage('s1', 'open', [['l1', ['not_started']]])]);
    expect(Object.keys(out ?? {}).sort()).toEqual(['lessonId', 'stageId', 'tipIndex']);
  });

  it('refuses input that is not a list of stages', () => {
    expect(() => picker.pick(null as never)).toThrow(/stages/);
    expect(() => picker.pick([{ stageId: 's1' }] as never)).toThrow(/stage/);
  });
});
