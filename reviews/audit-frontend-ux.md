# Frontend + UX/UI audit — khanh-linh-portfolio

Scope: production build served by `vite preview`, dark 1440x900, light 1440x900, dark 390x844.
Tools: `ux-ui-audit` probes (core, heuristics, perception, ltr, focus, routes), code read of all components, screenshots.
`audit-as-frontend-eng` assumes Zustand/Tailwind; this repo uses neither, so only its React, hooks, type, bundle and CSS checks applied.
`vectorlab-ux-skills:forms`: no `<form>`, `<input>`, `<textarea>` or `<select>` exists (contact is `mailto:`/`tel:` links) — nothing to change.

## Fixed (before -> after, measured)
| # | Finding | Evidence | Fix |
|---|---------|----------|-----|
| 1 | Primary button fails text contrast (SC 1.4.3) | white on `rgb(41,151,255)` = 3.02:1, needs 4.5:1 (View Projects, Email Me) | button background `#0071e3`; probe now reports 0 failures in all 3 runs |
| 2 | Heading level skipped h1 -> h3 (SC 1.3.1) | hero showcase title was `<h3>` before any `<h2>` | now `<h2>`; `skippedLevels: []` |
| 3 | Mobile tap targets under 44px | brand link 38px tall, EN/VI buttons 40x40 at 390px | `min-height/min-width: 44px` at <=760px; 4 -> 1 remaining |
| 4 | Live-work cards kept the old neon look | blue/brown gradient panels, outline, shadow | neutral `#1d1d1f` panels, no outline or shadow (outer card shadow on light theme left as is) |
| 5 | Render-blocking font stylesheet | Inter (only a fallback now) loaded in `<head>` | loaded with `media="print"` swap + `<noscript>` |
| 6 | Build artifact tracked in git | `tsconfig.tsbuildinfo` modified on every build | untracked (already in `.gitignore`) |

## Not fixed — judgement or larger work
- Bold/heavy text is still 45-47% of first-screen text (probe threshold: over 40%). Weights were lowered (800/700 -> 600) but most remaining text is 600, which the probe still counts.
- 33 distinct font sizes, 43 spacing values, 11 radii: not tokenised. Worth a type/spacing scale pass.
- Capitalisation mixes Title Case ("View Projects") and sentence case ("CV coming soon", "AI, vision & edge systems").
- Hardcoded English `aria-label`s that VI users hear untranslated: "Back to top", "Close/Open navigation menu", "Awards and achievements", "Portfolio snapshot".
- One mobile tap target between 24 and 44px remains (SC 2.5.8 passes at 24px).
- Three links to the same GitHub URL with different labels (fine, but could be trimmed).
- Single 265 KB JS chunk (83 KB gzip). `LiveProjectsSection` and `CredentialsSection` could be `React.lazy`.
- `routes` probe followed 0 links (no same-origin routes; external links not fetched).
- Not run: `probe-rtl`, `probe-parity` (no Arabic; EN/VI parity is covered by `test:content`).

## What works (measured)
- Focus ring: 2px solid `rgb(41,151,255)` on black = 6.96:1 (needs 3:1).
- 0 images missing alt, 0 unnamed controls, no horizontal overflow at 390px, one `<h1>`, skip link present.
- FCP 328 ms, 4 requests, 97 KB transferred, 0 long tasks.
- Scroll reveal, theme toggle and language toggle have proper cleanup; reveal and progress bar are disabled under `prefers-reduced-motion`.
