# Spec file format for an administration epic (specs/EPIC-<MOD>-nn.json) - generator build_adm.py

The generator `build_cus.py` adds automatically: the header, the FRD feature/requirement table, the screens with a picture per state and the wireframe element table, Appendix A (RTM rows) and all numbering. You write only the content below, as JSON (UTF-8, valid JSON, no comments).

```
{
 "summary": "2-4 sentences",
 "business_context": "cite screens as 'CUS-01 - Welcome', FRD ids, workflows; no invention",
 "actors": [["Customer", "what they do in this epic"], ...],
 "flow": "one paragraph: the high-level flow in order",
 "prereq": "what must exist first (other epics, contract operations, settings)",
 "trigger": "what starts the flow",
 "features_note": "9b text: what is in scope",
 "edge_cases": ["...", "..."],
 "package": "module/package/library names from the project structure (libs/identity, features/auth ...)",
 "classes": [{"name": "...", "where": "backend libs/identity | frontend features/auth ...", "purpose": "plain words", "state": "New", "security": "" or "reuses <platform component of EPIC-PLT-01>"}],
 "integrations": [["name", "INTERNAL-CONFIRMED|INTERNAL-TBD-Future|EXTERNAL-CONFIRMED", "note"]],
 "screens": {                       // key = screen number such as "42" (PLT-42), "25" (TEN-25), "28" (CNT-28); omit for epics without screens
   "01": {
     "ac":  [{"t": "Given ..., when ..., then ...", "frd": ["FR-001.1"], "state": "main", "part": "API"}],   // part = "API" (phase 1: the rule on the API) or "Screen" (phase 2: how the page shows/asks); REQUIRED on every ac and sec item
     "sec": [{"t": "Given ..., when ..., then ...", "part": "API", "owasp": "A07", "serves": "FR-009.2 or NFR or HLD v3 s11 or baseline control SC-A07-04"}],
     "sec_none": "only if there is no security criterion: 'none, because ...'"
   }
 },
 "ac_other": [{"t": "...", "frd": ["FR-012.2"]}],       // back-end or rule criteria that belong to no single screen (always used in epics without screens)
 "sec_other": [{"t": "...", "owasp": "A01", "serves": "..."}],
 "nfrs": [["NFR", "value", "source: FRD id / HLD section / baseline; or 'Requires Customer Input'"]],
 "value": "business value, 2-3 sentences",
 "dependencies": [["EPIC-ID", "what is needed / given", "INTERNAL-CONFIRMED|INTERNAL-TBD-Future"]],
 "out_of_scope": ["..."],
 "risks": [["risk", "effect", "answer"]],
 "open_points": [["P-1", "gap or conflict between FRD, screens, workflows, HLD, contract, with the facts", "suggested decision (the owner decides)"]]
}
```
Rules
- Text starting with `{blue}` is a suggestion the customer must confirm. Use it for every number or rule that the FRD marks blue (kind = blue in the pack) or that you suggest. Black = stated or agreed.
- Acceptance criteria: Given / When / Then, testable behaviour, one behaviour each, name the field/state/message by what the screen shows. Cite the high-fidelity state id in "state" (an id from the pack's state list; use "main" or the best fit). Every requirement id (e.g. FR-011.3) of the epic's features must appear in the "frd" list of at least one criterion (the generator fails otherwise). A criterion may list several ids.
- Security criteria (security acceptance criteria) are behaviour a test can check, never a technique ("use bcrypt" is wrong). They REUSE the platform controls of EPIC-PLT-01 (AC-SEC-PLT-nn); cite the control in "serves", e.g. "AC-SEC-PLT-42". Prompts per screen feature: role-restricted action (A01), sign-in/session/OTP (A07), form fields (A03), file upload/download, status change done once (A04), personal data (A02), call to another system (A10/A05), audit-worthy action (A09). If none applies: "sec_none".
- Never describe the work as "OWASP compliance", "certified" or "VAPT". OWASP codes are only internal tags.
- Facts from the pack, the FRD, HLD v3 (docs/HLD/HLD-v3.md), the API contract (cite operation IDs like API-AUTH-02 inside criteria text where useful), docs/HF-Mockups/_hf-build/SAMPLE-DATA.md and BRIEF.md (decisions such as K-D4, K-D21). Do not invent business rules; where the FRD, a screen and the contract disagree, do not decide: put it in "open_points" with a suggestion. Stage names are Awareness, Education, Assessment. Retakes are unlimited (K-D21) unless the pack says otherwise.
- Customer-document hygiene: no local file paths, no other client's or project's name. Plain words, short sentences.
- The conversation chat (avatar assistant) comes from a separate code base and is NOT developed in this project: for CUS-04 and CUS-05 write an INTERFACE epic: what the platform gives the chat (signed-in session and language, tenant settings and limits, content and approved answers, audit) and what it expects back (answer text, answer video id, fallback flag, unanswered-question record), the screens' states as the platform shows them, and acceptance criteria written for the interface and for the surrounding behaviour the platform owns. Mark "classes" as the platform-side adapters only.
- Admin screens are phase 2; customer screens and all APIs are phase 1. Say so in "phase" notes only where it matters.

## Administration epics (additions)
- Administration screens are PHASE 2. The back-end APIs are PHASE 1 and are built and tested first (through the contract, docs/openapi/admin.v1.json and test data). Therefore write the rule/permission/validation/audit behaviour of every screen as "part": "API" criteria (what the API enforces: who may call, what is validated, what is stored, error cases, tenant isolation, audit) and only what the page itself shows or asks as "part": "Screen" criteria (layout, labels, states, messages, Hindi text). Most behaviour should be "API".
- Cite admin operation IDs (API-PLT-02, API-SET-02 ...) in the criterion text. Where a screen needs an operation the contract does not have, add an open point (the contract is draft for 113 of 120 operations).
- Roles: Platform Administrator (platform scope), Tenant Administrator and Content Owner (own tenant only). Tenant isolation, role guards, audit log: reuse EPIC-PLT-01 (cite AC-SEC-PLT-nn in "serves").
- Interface epics (EPIC-CNT-03, EPIC-CNT-04): the conversation chat is a separate code base and is not developed here; write what the platform stores and exposes for it (approved answers, videos, settings, unanswered-question records) and the admin screens' states; the chat's behaviour itself is out of scope (say so).
- Screens are drawn at desktop width (1440). The pictures are in images/.
