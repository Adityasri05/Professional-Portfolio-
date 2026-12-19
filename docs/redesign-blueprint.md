# Dark Cinematic Portfolio Redesign

## Direction
- Visual character: dark cinematic editorial
- 3D intensity: balanced, restrained accents
- Density: spacious and breathable
- Palette: charcoal `#101113`, elevated charcoal `#191D22`, warm off-white `#F1F0EC`, muted steel blue `#7798B8`
- Typography: Space Grotesk already configured in `app/layout.tsx`; use it for display and maintain a readable sans-serif body.
- Motion: subtle transitions only; respect `prefers-reduced-motion`.

## Architecture preservation
- Keep the existing Next.js App Router and TypeScript setup.
- Preserve `data/profile.ts`, `data/projects.ts`, existing project detail routes, project archive, contact API, and reusable section components.
- Retain the existing Motion dependency. Do not add a 3D package for a single decorative hero object; the initial orb is CSS-rendered and has no runtime dependency.
- Keep the current section IDs so existing in-page navigation continues to work.

## Implemented in this branch
1. Replace the high-density brutalist hero with a spacious editorial introduction and restrained CSS 3D orb.
2. Simplify the sticky navigation and mobile menu.
3. Establish dark design tokens, focus states, reduced-motion support, scrollbar styling and a transitional palette adapter for existing sections.
4. Change the home page shell to the dark visual system.

## Next implementation passes
### Pass 2 — Project storytelling (initial pass implemented)
- Replaced dense brutalist project cards with spacious editorial cards and restrained abstract previews.
- Preserved case-study routes, lifecycle labels, live links, GitHub links and project data.
- Next: add authentic product screenshots and audit technical claims and repository metrics before presenting them as verified.

### Pass 3 — Expertise and journey
- Consolidate overlapping capability and skills content.
- Present AI/ML, backend engineering, GenAI and full-stack development as distinct areas.
- Simplify internship, education and GDG leadership into an editorial timeline.

### Pass 4 — Content verification
- Add Buzzingg with its current repository and deployment links after confirming its project metadata and current status.
- Verify Hirevium, EduMind AI, VoteWise India and other featured project claims against their repositories and deployed applications.
- Label each project Live, Completed, In Progress or Concept accurately.
- Remove stale or unsupported metrics and claims.

### Pass 5 — Quality gate
- Run lint and production build.
- Test mobile, tablet and desktop layouts.
- Verify project links, archive routes, contact form and resume links.
- Check keyboard focus, reduced motion, contrast, metadata and performance.

## Design guardrails
- No full-screen 3D scene, particle storm, neon gradients or decorative glassmorphism.
- Use the 3D orb as one visual signature, not a replacement for content.
- Keep project evidence and engineering contribution more prominent than badges or self-rated skill meters.
- Avoid claiming deployment, uptime, test coverage or scale without evidence.
