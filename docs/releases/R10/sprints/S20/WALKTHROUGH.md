# Walkthrough · Sprint S20 · Release R10

29 Dec 2026. **STACK: NOT CHECKED** (closed under `dev-from-lld` v1.13).

## What was built

| Story | What it does |
|---|---|
| US-CUS04-003 | `POST /api/customer/v1/assistant/ask/text` (API-AST-03): a typed question is checked, passed to the chat and answered in the tenant's wording. One question at a time, 10 a minute. |
| US-CUS04-004 | `POST /api/customer/v1/assistant/ask/speech` (API-AST-04): a voice clip is checked, turned into words, deleted, and handled as a typed question. |
| US-CUS04-015 | The hand-over to the chat: the answer is shown only when every field is there and a model answer is checked and labelled. |
| US-CUS04-016 | The platform side of a speech call: the tenant's key, a time limit, the clip deleted, nothing personal logged. |

## What is real and what is a stand-in

The chat and the speech provider are **stand-ins**; EPIC-CUS-05 builds the real connectors. No app starts yet (`DEF-PLT-001`), so these routes have run only inside tests.

## Found and fixed on the way

- `DEF-CUS-042`: `AssistantModule` could not start since S19.
- `CachePort` had no way to remove a key; `delete` was added.

## To confirm

1. An empty text is refused; a box with only blanks answers "empty".
2. Two fields were added to the contract of API-AST-03 and 04: `suggestions` and `question`.
3. The length of a WebM, Ogg, MP4 or MP3 clip is not checked; its size is.
4. A spoken question is answered in Hindi when the words are in Devanagari, else in English.
5. The threat note of the assistant waits for the reviewer's signature.
