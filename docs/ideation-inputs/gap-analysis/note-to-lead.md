Subject: Programme definition (sample.txt): what we can use, and what we need to close

Hi,

Thank you for the sample programme definition. We went through it against the FRD (v0.8) and the HLD. The block and element idea fits the way we store lessons and quiz questions, and we want to keep it: the two block types, the elements in order, the stage list, the language list, and a clip with the avatar on every tip and question.

We found 18 points to close before it can be used as a contract. Six conflict with rules already agreed (skipping, a fixed quiz, locked stages, hand-typed progress counts, stage names inside buttons, buttons in the data), three are content or naming errors (block aware_002, plain media addresses, an element named AUDIO that carries a video), and nine are things missing from the file (the other screens, the avatar window, languages, branding, question pictures, the submit and result shapes, a version for caching, accessibility, and the order of the opening screens).

Our recommendation, in short:
1. Keep the file as a sample for the lesson tip and quiz question blocks only.
2. Send the programme definition without per-customer state, and without the quiz questions. The quiz questions are drawn at random for each attempt when the customer starts it.
3. Keep buttons and button names in the front end; the data says only what is allowed.
4. Hold every text and clip per language; use media references that the server turns into signed addresses.
5. Add a version and an ETag so the front end can tell whether its copy is current.

The attached sheet (xlsx) and page (html) list each point with the reason and what we suggest. Six questions for you are on the last sheet; the first one, where the file came from, helps us decide how firmly to treat it.

Could we spend 30 minutes together this week to agree the answers? Nothing in the HLD is changed except an optional appendix that records these front-end data needs.

Thanks,
Deepmindz presales
