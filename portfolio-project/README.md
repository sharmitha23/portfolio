# Sharmitha Selvakumar — Portfolio

React + Vite + Tailwind v4, Framer Motion for motion, Three.js for the hero's liquid-chrome object (lazy-loaded, paused off-screen, static under reduced motion).

## Run

```bash
npm install
npm run dev
```

## Where content lives

All content is in `src/data/` — no component edits needed to add work.

| File | What it holds |
|---|---|
| `profile.js` | Name, intro, about, email, links |
| `projects.js` | Code projects → home index + `/work/<slug>` case study |
| `design.js` | Carousels, logo, LinkedIn, UI/UX pieces |
| `experience.js` | Internship, hackathons, community, certifications |
| `skills.js` | Skills (only ones you actually use) |

Any string starting with `TODO` shows on the site as a dashed orange chip, so nothing unfinished can pass as real. Search the project for `TODO` to find every gap.

Live/GitHub buttons render only when the value is a real URL, so you never ship a dead link.

## Images

- Portrait: `public/portrait.jpg` (portrait orientation, ~1200px tall)
- Design slides: `public/design/<slug>/01.jpg`, `02.jpg` …, numbered to match `slides`
- Project screenshots: `public/projects/<slug>/…`, then list them in that project's `images`

Export as JPG/WebP at ≤ 2000px on the long edge.

## Project types

`type` picks the case-study layout:

- `hackathon`: hazard-stripe header, event line, ember accent
- `uiux`: editorial serif header, palette band, light screens section
- `software`: spec-sheet header, stack drawn as a pipeline
- `experimental`: dot-grid lab header, kinetic title, volt accent

## Deploy (your own URL, no AI branding)

**Vercel:** push to GitHub → vercel.com → Import → Deploy. `vercel.json` already handles routes.
**Netlify:** build `npm run build`, publish `dist`. `public/_redirects` already handles routes.

Then add a custom domain if you have one.
