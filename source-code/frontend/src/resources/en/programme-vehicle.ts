/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/resources/{en,hi}/programme-vehicle.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-010-FE-08
 * @story US-CUS03-010
 * @contract none
 * @slice 10  @action new  @kind resource
 * @hf HF-CUS-07-lesson-tip-education-know-your-bike.html  (states: main, model-not-covered-general-tips, hindi-text, point-note-open)
 */
/**
 * Class RTM: ST-CUS03-010-FE-08 | US-CUS03-010 | none | criteria none of its own (platform controls apply)
 * @class VehicleTextEn
 * In plain words: The English text of the vehicle picker, the notice for a model that is not covered and the point note. A model name or a picture note is passed in, never joined by the screen; no model name is written here (the names come from the tenant).
 * @dependencies none beyond the platform base
 */
export const vehicleTextEn: Readonly<Record<string, string>> = {
  'vehicle.which': 'Which vehicle do you ride?',
  'vehicle.another': 'Another model',
  'vehicle.choose': 'Choose your vehicle',
  'vehicle.pickerLabel': 'Your vehicle model',
  'vehicle.hint': 'Tap a red point on the picture to learn more.',
  'vehicle.note.close': 'Close',
  'vehicle.pictureLabel': 'Picture: {model} · {alt}',
  'vehicle.general.title': 'We do not have tips for your model yet.',
  'vehicle.general.body': 'Here are general tips that fit every two-wheeler. Pick another model above if you ride one of the covered models.',
  'vehicle.general.label': 'General tips.',
  'vehicle.refused': 'We could not use that model. Your earlier choice is kept.',
  'vehicle.loading': 'Loading the models',
  'vehicle.error': 'We could not load the models. Please try again.',
  'vehicle.retry': 'Try again',
  'vehicle.empty': 'No models are listed yet.',
};
