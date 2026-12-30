/**
 * @file    synthetic-lessons.ts
 * @module  LocalStandIns
 * @fix     DEF-CUS-036
 *
 * In plain words: a small made-up programme for a local run, so that Home, a lesson tip and Stage complete can be tried
 * before the content epic is built. Text only, no picture or clip. It is refused when the environment is not `local`.
 */
import { ConfigInvalidException } from '@libs/core';
import type { InMemoryLessonSource, PublishedLessonContent } from '@libs/content';
import type { InMemoryLessonReader, InMemoryProgrammeSource, InMemoryVehicleModelSource } from '@libs/learning';

export interface LessonStandIns {
  readonly programme: InMemoryProgrammeSource;
  readonly lessons: InMemoryLessonReader;
  readonly content: InMemoryLessonSource;
  readonly models: InMemoryVehicleModelSource;
}

/** Fixed made-up ids: progress is kept per lesson, and must still match after a restart. */
const STAGES = { awareness: '10000000-0000-4000-8000-000000000001', education: '10000000-0000-4000-8000-000000000002' } as const;
const LESSONS = {
  helmet: '20000000-0000-4000-8000-000000000001',
  check: '20000000-0000-4000-8000-000000000002',
  brakes: '20000000-0000-4000-8000-000000000003',
} as const;

type Words = readonly [en: string, hi: string];
const lesson = (lessonId: string, stageId: string, name: string, vehicle: boolean, tips: ReadonlyArray<readonly [Words, Words]>): PublishedLessonContent => ({
  lessonId, stageId, name, defaultLanguage: 'en', vehicle,
  tips: tips.map(([[en, hi], [textEn, textHi]], index) => ({ index, kind: 'tip', heading: { en, hi }, text: { en: textEn, hi: textHi } })),
});

const CONTENT: readonly PublishedLessonContent[] = [
  lesson(LESSONS.helmet, STAGES.awareness, 'Wear your helmet', false, [
    [['Fasten the strap', 'पट्टा बाँधें'], ['A helmet protects you only when its strap is fastened.', 'हेलमेट तभी बचाता है जब उसका पट्टा बंधा हो।']],
    [['Both riders', 'दोनों सवार'], ['The rider and the passenger each need a helmet.', 'चालक और पीछे बैठने वाले, दोनों को हेलमेट चाहिए।']],
  ]),
  lesson(LESSONS.check, STAGES.awareness, 'Check before you ride', false, [
    [['Walk round the vehicle', 'वाहन के चारों ओर देखें'], ['Look at tyres, brakes, lights and mirrors. It takes under a minute.', 'टायर, ब्रेक, लाइट और शीशे देखें। इसमें एक मिनट से कम लगता है।']],
  ]),
  lesson(LESSONS.brakes, STAGES.education, 'Know your brakes', true, [
    [['Use both brakes', 'दोनों ब्रेक लगाएँ'], ['Press both brakes together and start early on a wet road.', 'दोनों ब्रेक साथ लगाएँ और गीली सड़क पर पहले से शुरू करें।']],
    [['Keep a gap', 'दूरी रखें'], ['Stay two seconds behind the vehicle ahead.', 'आगे वाले वाहन से दो सेकंड पीछे रहें।']],
  ]),
];

/** Puts the made-up programme, its lessons and two vehicle models on the stand-ins of one local tenant. */
export function seedSyntheticLessons(appEnv: string | undefined, tenantId: string, stands: LessonStandIns): void {
  if (appEnv !== 'local') throw new ConfigInvalidException('APP_ENV', 'invalid');
  const parts = (stageId: string) => CONTENT.filter((l) => l.stageId === stageId).map((l, i) => ({ partId: l.lessonId, name: l.name, order: i + 1 }));
  stands.programme.seed(tenantId, {
    version: 1,
    stages: [
      { stageId: STAGES.awareness, name: 'Awareness', order: 1, minutes: 3, hidden: false, parts: parts(STAGES.awareness) },
      { stageId: STAGES.education, name: 'Education', order: 2, minutes: 2, hidden: false, parts: parts(STAGES.education) },
    ],
  });
  stands.lessons.seed(tenantId, CONTENT.map((l) => ({ lessonId: l.lessonId, stageId: l.stageId, tipCount: l.tips.length })));
  stands.content.seed(tenantId, CONTENT);
  stands.models.seed(tenantId, [
    { modelId: 'sample-scooter', name: 'Sample Scooter', covered: true, points: [{ title: 'Front brake', note: 'Right hand lever.' }, { title: 'Rear brake', note: 'Left hand lever.' }] },
    { modelId: 'sample-bike', name: 'Sample Bike', covered: true, points: [{ title: 'Front brake', note: 'Right hand lever.' }, { title: 'Rear brake', note: 'Right foot pedal.' }] },
  ]);
}
