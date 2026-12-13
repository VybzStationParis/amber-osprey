# VYBZ STATION FRANCE — Design system

**Version:** 1.0  
**Product:** Culture, music, communities and event discovery in France / diaspora  
**Stack:** Next.js App Router · React · TypeScript · CSS

## Direction
Editorial nightlife meets contemporary culture magazine. Immersive, cinematic, energetic and distinctly Afro-Caribbean/African, with a warm black/orange identity. Avoid generic SaaS dashboard patterns.

## Tokens
- Background: `#080807`
- Surface: `#11100F`
- Raised surface: `#191512`
- Primary text: `#F4EEE5`
- Secondary text: `#B7AEA4`
- Accent / action: `#FF5128`
- Accent deep: `#A42B12`
- Divider: `rgba(255,255,255,.15)`
- Display: Anton / Impact
- Body: DM Sans / Arial
- Metadata: DM Mono

## Layout
- Persistent navigation rail on desktop; compact bottom navigation on mobile.
- Editorial sections with clear index, strong headline, short intro and one primary action.
- Prefer asymmetrical grids and full-bleed imagery for culture and event discovery.
- Keep cards visually related but allow genre-specific content to lead.

## Motion
- Reveal content on entry with opacity + translateY.
- Stagger repeated cards lightly (max 260ms total).
- Hover: subtle lift, border tint and image scale; never shift layout.
- Scroll progress uses native scroll timeline when supported.
- Respect reduced motion; no essential content may depend on animation.

## UX and accessibility
- Focus-visible rings, semantic headings, descriptive links and form labels.
- Keyboard navigation must work for all actions.
- Maintain readable text contrast and clear active/disabled states.
- Reserve media dimensions to avoid layout shift.
- Mobile: no horizontal overflow; comfortable tap targets.

## Content rules
- Upcoming events must come from verified data; placeholders are explicitly labelled.
- Artists link to verified/official destinations or clearly marked search results.
- Demo map markers and browser-only event submissions must be identified as prototypes.
