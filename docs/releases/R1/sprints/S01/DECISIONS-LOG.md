# Decisions log, Sprint S01 (made during /dev, smallest sensible choice)

| Task | Choice | Why |
|---|---|---|
| 4 | Added `"paths": { "@libs/*": ["./libs/*/src/index.ts"] }` to `source-code/backend/tsconfig.json`, and exports of the built classes to `libs/common/src/index.ts` and `libs/observability/src/index.ts` | The structure checker (B3) only sees imports written as `@libs/<lib>`, and the scaffold had no path alias, so a cross-library import could not resolve in Vitest or tsc. The library index is the public door (B2). |
| 4 | MaskedLogger is a plain class with an optional output function (`sink`) and not a Nest `@Injectable` | A function parameter cannot be injected by Nest without a token; the module wiring belongs to the later story that registers the logger. Default output: stdout for `log`, stderr for `warn` and `error`. |
| 3 | LogMasker masks a value with `***` (a phone or mobile number keeps the last four digits as `******1234`); an Error is reduced to name and message; a loop becomes `[Circular]`; depth limit 20 | The LLD says "masked form or drop"; keeping the key with a mask keeps log lines easy to read and still shows the field was present. |
| 5 | ResponseMapper also has `mapList`; a field is judged sensitive by its record name and by its answer name (a rename cannot smuggle a secret out); the shape is a list of names or a map of answer name to record name | The LLD names only `map(entity, shape)` and not the shape type; a list helper is what every list endpoint needs; the rename case was found by the first test run. |
