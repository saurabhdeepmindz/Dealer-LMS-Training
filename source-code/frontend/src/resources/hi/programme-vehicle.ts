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
 * @class VehicleTextHi
 * In plain words: The Hindi text of the vehicle picker, the notice and the point note, with the same keys and holes as the English.
 * @dependencies none beyond the platform base
 */
export const vehicleTextHi: Readonly<Record<string, string>> = {
  'vehicle.which': 'आप कौन सा वाहन चलाते हैं?',
  'vehicle.another': 'कोई और मॉडल',
  'vehicle.choose': 'अपना वाहन चुनें',
  'vehicle.pickerLabel': 'आपके वाहन का मॉडल',
  'vehicle.hint': 'और जानने के लिए तस्वीर पर लाल बिंदु दबाएँ।',
  'vehicle.note.close': 'बंद करें',
  'vehicle.pictureLabel': 'तस्वीर: {model} · {alt}',
  'vehicle.general.title': 'आपके मॉडल के लिए हमारे पास अभी सुझाव नहीं हैं।',
  'vehicle.general.body': 'ये सामान्य सुझाव हर दोपहिया वाहन पर लागू होते हैं। यदि आप कवर किए गए मॉडलों में से कोई चलाते हैं, तो ऊपर से दूसरा मॉडल चुनें।',
  'vehicle.general.label': 'सामान्य सुझाव।',
  'vehicle.refused': 'हम वह मॉडल इस्तेमाल नहीं कर सके। आपका पिछला चुनाव रखा गया है।',
  'vehicle.loading': 'मॉडल लोड हो रहे हैं',
  'vehicle.error': 'हम मॉडल लोड नहीं कर सके। कृपया फिर से कोशिश करें।',
  'vehicle.retry': 'फिर से कोशिश करें',
  'vehicle.empty': 'अभी कोई मॉडल सूचीबद्ध नहीं है।',
};
