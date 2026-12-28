# Decisions · Sprint S20

## Owner, 29 Dec 2026

- The chat and speech connectors are built by EPIC-CUS-05; S20 builds the platform side against stand-ins.
- A request without sign-in writes a security-log line (DEF-CUS-035).
- After S20 and R10, release R10.5 (code review gaps) runs before S21 (docs/releases/planned/R10.5-code-review-gap-v0.1.md).

## Taken while building (to confirm)

- An empty text is refused; a box with only blanks answers "empty".
- Two optional fields were added to the answer of API-AST-03 and 04: `suggestions` and `question`.
- The length of a WebM, Ogg, MP4 or MP3 clip is not checked; its size is.
- A spoken question is answered in Hindi when the words are in Devanagari, else in English.
- A chat call is limited to 15 seconds and a speech call to 8 seconds, from settings.
- Owner, 29 Dec 2026: S20 closes under `dev-from-lld` v1.13 and records **STACK: NOT CHECKED**. The new stack rules apply from S20.1.
