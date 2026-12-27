# Design tokens (Dealer-LMS-Training)

Same structure as the IPL project (Tokens Studio JSON sets with `$metadata.json` and `$themes.json`), derived from the client reference screens.

| Set | File | Content |
|---|---|---|
| Core colours | `Color Styles/Core.json` | Primary, Neutral, Success, Warning, Error, Info scales |
| Semantic colours | `Color Styles/Semantic.json` | Roles used by components (text, background, action, border, state); each points to a core colour |
| Type | `Text Styles/Text Styles.json` | Font family, weights, sizes, and 12 named styles |
| Spacing | `Spacing/Mode 1.json` | 4-point scale |
| Radius, border width, shadow | `Border Radius`, `Border Width`, `Shadows` | |
| Layout | `Layout/Mode 1.json` | Breakpoints, grid, touch size per surface (phone, tablet, web, kiosk) |
| Components | `Components/Mode 1.json` | Heights and sizes of buttons, inputs, header, action bar, OTP box, dialog, sidebar, icons |

`tokens.css` is generated from the same values (CSS variables) for the web front end. Observed values were sampled from the sample screens; **derived** values were added by Deepmindz where the references show nothing (marked in the style guide, page 04).

Tenant theming: a tenant may change only the `Primary.*` colours (its brand red), the logo and the names. All other tokens are fixed. The `tenant-override` theme in `$themes.json` records this; a primary colour must pass the contrast check in the style guide.
