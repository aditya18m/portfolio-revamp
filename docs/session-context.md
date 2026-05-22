# Session Context

## Project Overview
- Personal portfolio site for Aditya Mohandas.
- Primary goal: present engineering experience, projects, skills, and contact information in a strong editorial/typographic visual system rather than a generic portfolio layout.
- This file is the current handoff source for future Codex sessions. It should stay concise, current, and curated.

## Current Stack
- Framework: Next.js 16 App Router
- Language: TypeScript
- UI: React 19
- Styling: Tailwind CSS v4 plus custom global CSS tokens/utilities in [app/globals.css](/Users/adityamohandas/Documents/Portfolio/portfolio-revamp/app/globals.css)
- Entry page: [app/page.tsx](/Users/adityamohandas/Documents/Portfolio/portfolio-revamp/app/page.tsx)
- Layout shell and theme bootstrap: [app/layout.tsx](/Users/adityamohandas/Documents/Portfolio/portfolio-revamp/app/layout.tsx)
- Theme toggle client component: [app/theme-toggle.tsx](/Users/adityamohandas/Documents/Portfolio/portfolio-revamp/app/theme-toggle.tsx)

## Design Doctrine
- Typography is the main visual system. Large type, strict hierarchy, and deliberate spacing should do most of the work.
- The aesthetic should feel editorial, intentional, sharp, and high-contrast rather than friendly SaaS.
- Negative space is structural. Avoid cramped sections and avoid filling space with decorative clutter.
- Interactive affordances should remain minimal and explicit: underlines, borders, inversion, crisp motion.
- Depth should come from contrast, layering, scale shifts, accent rules, and composition instead of rounded surfaces or heavy shadows.
- New components should follow the same core design principle even if tokens evolve.

## Current Implementation Notes
- The site has both dark and light themes. Theme state is stored in `localStorage` under `portfolio-theme`.
- Theme is applied early in [app/layout.tsx](/Users/adityamohandas/Documents/Portfolio/portfolio-revamp/app/layout.tsx) to reduce flash/mismatch during hydration.
- Global tokens currently define:
  - Dark mode with near-black background and vermillion accent
  - Light mode with warm paper-like background and blue accent
  - Sans: `Inter Tight` stack
  - Display serif: `Playfair Display`
  - Mono labels: `JetBrains Mono`
- Global utility classes already encode part of the design language:
  - `.container-shell`
  - `.focus-ring`
  - `.section-rule`
  - `.accent-rule`
  - `.primary-link`
  - `.outline-button`
  - `.ghost-link`
  - `.theme-toggle`
- Global style enforces sharp corners with `border-radius: 0 !important`.
- Background includes a subtle noise texture via inline SVG in `body::before`.

## Current Page Structure
- Header with wordmark, section nav, and theme toggle
- Hero section with typographic intro and CTA-driven layout
- Stats band
- Experience section
- Projects section
- Skills section
- Contact section

## Working Rules For Future Components
- Match the live codebase first, then apply the design doctrine.
- Preserve strong typographic hierarchy and asymmetry where useful.
- Prefer borders, rules, and spacing over card-heavy UI.
- Avoid introducing soft rounded components, shadow-heavy surfaces, or generic template layouts unless explicitly requested.
- Keep responsiveness deliberate; typography should still lead on mobile.
- Maintain accessibility: visible focus states, readable body sizes, and strong contrast in both themes.

## Session Summary
- The user shared the original design-system prompt used in an earlier Codex session and clarified that the implementation has evolved, but the underlying editorial/typographic design principle is still the rule to follow.
- We aligned on using that prompt as a design doctrine, not as a frozen token set.
- We decided to keep durable repo-based handoff files so future Codex sessions can recover context quickly after time gaps.
- This file and `docs/session-history.md` were created to support that workflow.

## Open Questions / Pending Work
- No current implementation task has been started in this session beyond establishing persistent context docs.
- Future sessions should inspect the latest live design tokens before introducing new UI so they inherit current colors, sizing, and layout patterns correctly.

## Next Steps
- Update this file at the end of each meaningful coding session.
- Replace the `Session Summary` section with the latest high-signal summary.
- Carry unresolved items forward in `Open Questions / Pending Work`.
- Add file references here when a session materially changes architecture, sections, styling primitives, or reusable components.

## Notes For Future Codex Sessions
- Read this file first, then read `docs/session-history.md`, then inspect any files referenced here before making design or architecture decisions.
- Treat this project as design-sensitive. Do not drift into generic portfolio patterns.
- If adding new sections or components, preserve the editorial tone and typographic dominance even when adapting to updated tokens.
