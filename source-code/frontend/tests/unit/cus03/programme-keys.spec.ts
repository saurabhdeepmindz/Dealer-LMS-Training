/**
 * @file    programme-keys.spec.ts
 * @module  Frontend
 * @story   US-CUS03-008
 * @subtask ST-CUS03-008-FE-10
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the keys that name the cached reads of the programme feature: the root, the programme, the progress, and one lesson with its vehicle model.
 */
import { programmeKeys, keyText } from '@/features/programme/hooks/programme.keys';

describe('programmeKeys', () => {
  it('all gives the root key of the programme feature', () => {
    expect(programmeKeys.all()).toEqual(['programme']);
  });
  it('programme and progress are the root plus their own word', () => {
    expect(programmeKeys.programme()).toEqual(['programme', 'programme']);
    expect(programmeKeys.progress()).toEqual(['programme', 'progress']);
  });
  it('lesson is the root plus lesson, the lesson id and the model id', () => {
    expect(programmeKeys.lesson('l1', 'm1')).toEqual(['programme', 'lesson', 'l1', 'm1']);
  });
  it('lesson with no model has an empty model place, so the same lesson always has the same key', () => {
    expect(programmeKeys.lesson('l1')).toEqual(['programme', 'lesson', 'l1', '']);
    expect(programmeKeys.lesson('l1', undefined)).toEqual(programmeKeys.lesson('l1', ''));
  });
  it('the same input gives the same key, a different input a different key', () => {
    expect(programmeKeys.lesson('l1', 'm1')).toEqual(programmeKeys.lesson('l1', 'm1'));
    expect(keyText(programmeKeys.lesson('l1', 'm1'))).not.toBe(keyText(programmeKeys.lesson('l1', 'm2')));
    expect(keyText(programmeKeys.programme())).not.toBe(keyText(programmeKeys.progress()));
  });
  it('every key starts with the root so one call can clear the whole feature', () => {
    for (const k of [programmeKeys.programme(), programmeKeys.progress(), programmeKeys.lesson('a', 'b')]) expect(k.slice(0, 1)).toEqual(programmeKeys.all());
  });
  it('keyText gives one text for a key, safe for ids that hold the separator', () => {
    expect(keyText(['a', 'b'])).not.toBe(keyText(['a/b']));
  });
});
