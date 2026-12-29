# API rules (template)

Written 27 Dec 2026 from the API rules template. A number nobody stated is {blue}Suggested - to confirm{/blue}.

## 1. Purpose
These rules say how the API contract of Suraksha Mitra changes without breaking the people who use it: versions, what counts as a breaking change, how a change is announced, and how the contract and the code are kept equal.

## 2. Versions
- The version is the path prefix: `/api/customer/v1`, `/api/admin/v1` and `/api/public/v1` (three contract files, one version number each; HLD section 5.5). The file `info.version` is `MAJOR.MINOR.PATCH`; MAJOR equals the prefix number.
- MINOR rises when something is added; PATCH when only a description or example changes.
- A breaking change is released only as a new MAJOR under a new prefix, mounted next to the old one.
- The old MAJOR is supported for **{blue}12 months (suggested){/blue}** after the new one is released (FR-049.4 says a stated time; HLD section 5.5).

## 3. Breaking and non-breaking changes

| Change | Kind |
|---|---|
| Remove an operation, a path, a method, a response field or a status code the caller relies on | Breaking |
| Rename a path, parameter, field or enum value | Breaking |
| Change a type, a format, or make a field more limited | Breaking |
| Add a required request parameter or required request field | Breaking |
| Make an optional request field required | Breaking |
| Change the meaning of a value or of an error code | Breaking |
| Add an operation | Not breaking |
| Add an optional request parameter or field | Not breaking |
| Add a response field | Not breaking (callers must ignore fields they do not know) |
| Add a new error code to an existing operation | Not breaking, announced |
| Change a description or example | Not breaking |

`scripts/diff_contract.py old.json new.json` lists the breaking ones; a build that carries any of them without a new MAJOR fails.

### 3a. Error codes added after the first contract

| Code | Status | When | Announced |
|---|---|---|---|
| `IDEMPOTENCY_KEY_REUSED` | 409 | An `Idempotency-Key` is sent again, by the same caller to the same operation, with a different request. Nothing runs. Send the changed request with a new key | 30 Dec 2026 (owner's decision, S20.8). Operations with the header already list 409. Not checked on the speech question upload |

## 4. Deprecation
1. The owner story marks the operation `deprecated: true` in the contract and states the replacement.
2. Responses carry `Deprecation: true` and `Sunset: <date>` headers from the day of announcement.
3. The release notes and the developer portal list it. The sunset date is not earlier than the support window of section 2.
4. After the sunset date the operation is removed in the next MAJOR; its contract ID stays in the register as `removed` and is never reused.

## 5. Contract IDs and the register
- `API-<AREA>-nn`: area codes come from the API groups of the HLD: customer: AUTH (Identity), PRG (Programme), AST (Assistant), ASM (Assessment), CRT (Certificate); public: PUB (Public check), HLT (Health); admin: STA (Staff sign-in), SET (Settings), CNT (Content), NET (Network), ACC (Access), RES (Results), FIL (Files), PLT (Platform).
- The register (`CONTRACT-REGISTER.md`) has one row per operation: ID, operation, group, method and path, owner story, consumer stories, status, version introduced.
- The owner story is the **backend story**; frontend and SDK stories use the ID and never copy the definition (stories skill).

## 6. Order of change
1. The owner story changes the contract file.
2. `check_contract.py` and `diff_contract.py` run.
3. Every consumer story is told; the register is updated.
4. The code changes; the contract test passes.
A change made in the code first is a defect against the contract.

## 7. Contract test (after the first code exists)
- Export the OpenAPI file from the running application (the framework's tool) to a temporary file.
- `check_contract.py --contract docs/openapi/<api>.v1.json --against <export>` compares the set of method-and-path pairs; a difference in either direction fails the build.
- A per-operation contract test (type C in the test cases) checks the response shape and the standard error body; the SDK tests run against the same file.
- Production servers answer 404 for the documentation page and the OpenAPI file (docs profile test of the security baseline).

## 8. SDK and the portal
The SDK version follows the contract MAJOR; its release notes name the contract version it was built from. The developer portal's API reference is generated from the contract file; nothing is copied by hand.

## 9. Version history
| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft from template v1.0 |

| 0.2 | 27 Dec 2026 | Project values filled; three files instead of one because the HLD fixes three base paths |
| 0.3 | 30 Dec 2026 | New error code `IDEMPOTENCY_KEY_REUSED` announced (section 3a) |
