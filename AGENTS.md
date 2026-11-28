# AGENTS.md --- Personal Portfolio Website

## 1. Project Mission

Build a polished, responsive personal portfolio website that presents
the owner's identity, skills, selected projects, experience, and contact
information.

The visual direction is **Playful Minimalist Editorial**: a clean
editorial layout with expressive typography, colorful highlight labels,
sticker-like visual accents, subtle handwritten annotations, and
carefully controlled whitespace.

Use **Astro** as the primary framework and **Tailwind CSS** for styling.
The result should feel personal, confident, creative, and
professional---not like a generic developer portfolio template.

This file is the primary implementation guide. Follow it throughout
planning, coding, testing, and refinement.

------------------------------------------------------------------------

## 2. Owner Profile and Content

Use the information below as the initial content source. Do not invent
personal facts, awards, clients, dates, statistics, or URLs. If
information is missing, use a clearly marked placeholder in the relevant
content data file and make it easy for the owner to replace.

### Identity

-   Display name: **Alif Fikri**
-   Professional positioning: **Multimedia / Web Developer**
-   Education: **D4 Teknologi Rekayasa Multimedia**, Politeknik
    Dewantara
-   Area of interest: web development, interface design, multimedia, and
    practical digital products.
-   Short bio direction: someone who enjoys turning simple ideas into
    useful digital experiences through design and development.

The owner may refine the title, bio, and preferred professional
positioning later. Keep these values centralized in a profile data file.

### Skills to represent

Only show skills in a way that reflects the owner's actual experience.
Initial known skills include:

-   HTML, CSS, JavaScript
-   PHP and Laravel
-   Tailwind CSS and Bootstrap
-   MySQL / MariaDB
-   Linux
-   Next.js
-   Figma
-   Python, OpenCV, and MediaPipe (project experience)

Do not imply expert-level mastery. Use neutral labels such as "Tools &
Technologies" rather than arbitrary skill percentages or progress bars.

### Projects to display

Display **exactly two website projects** in the Selected Work section. Do not add CuciKita, PERPUSKU, Deteksi Ekspresi, or any other project unless the owner explicitly requests it.

1. **RUANGTEMU**
   - Live website: https://ruangtemu.online
   - Present it as the website for RUANGTEMU PHOTOBOOTH, including its virtual photobooth/event experience where supported by the live website or confirmed project information.
   - Known implementation context from the project: Next.js, Supabase Storage, and PostgreSQL. These are technologies used by the RUANGTEMU project, not the portfolio website.
   - The project link must point to `https://ruangtemu.online`.

2. **Himpunan Teknologi Rekayasa Multimedia**
   - Status: **WIP (Work in Progress)**.
   - Preview / project link: https://teradesk.haykalalif21.workers.dev/
   - Display a clear but visually restrained “WIP” status label.
   - Do not describe unfinished functionality as complete. Do not invent features, project outcomes, or technologies that have not been verified from the website or source code.
   - The project link must point to `https://teradesk.haykalalif21.workers.dev/`.

For each project, include:
- Project name
- Concise, accurate summary
- Role only if confirmed
- Technologies only if confirmed
- Status where relevant (especially WIP for the second project)
- Project preview image or a designed placeholder
- Live website link using the exact URLs above

Do not fabricate repository URLs, screenshots, project dates, metrics, testimonials, or case-study links. If a detail is unknown, omit it from the rendered UI or leave it as an editable placeholder in the content data. Open external project links in a new tab with appropriate `rel` attributes.

### Experience

The owner has experience working as a freelance photobooth crew member
for RUANGTEMU PHOTOBOOTH, including equipment setup, client
communication, guest posing guidance, printing workflow, and basic
equipment maintenance.

Only include this experience if it supports the portfolio's intended
positioning. Do not fabricate employment dates or job titles.

### Contact and social links

Do not invent email addresses, phone numbers, social handles, or profile
URLs. Create centralized placeholders for: - Email - GitHub - LinkedIn -
Instagram - Other social links

Hide links whose values are empty.

------------------------------------------------------------------------

## 3. Required Technology Stack

Use the following stack unless a genuine technical constraint requires a
change. Explain any proposed change before applying it.

-   **Astro** --- primary framework and page composition.
-   **TypeScript** --- preferred for typed content and reusable
    components.
-   **Tailwind CSS** --- utility-first styling.
-   **Lucide** (`lucide` or the compatible Astro integration selected
    during setup) --- icons. Use icons sparingly.
-   **Astro Content Collections** or typed local data modules ---
    project and profile content.
-   **Static Site Generation** by default.
-   **Cloudflare Pages** as a possible deployment target, but do not
    configure deployment until requested.

Do not add React, Vue, Svelte, a database, a CMS, or animation libraries
unless a concrete requirement justifies them. Prefer native Astro
components and CSS for a lightweight site.

Use current stable package versions compatible with the installed Astro
version. Check official documentation when version-specific setup is
needed.

------------------------------------------------------------------------

## 4. Design Direction: Playful Minimalist Editorial

### Overall feeling

The site should feel like a thoughtfully art-directed personal
portfolio: - Minimal structure, expressive details. - Strong typographic
hierarchy. - Warm, near-black dark theme as the primary appearance. -
Small colorful accents that highlight selected words and concepts. -
Friendly personality without looking childish. - Editorial project
storytelling with generous whitespace. - Clear navigation and obvious
calls to action.

Avoid a generic SaaS landing page appearance.

### Color system

Use CSS variables or Tailwind theme tokens. Suggested palette:

-   Main background: `#12110F` (warm near-black)
-   Elevated surface: `#1B1916`
-   Primary text: `#F5F1E9`
-   Muted text: `#A8A197`
-   Subtle border: `rgba(245, 241, 233, 0.12)`
-   Yellow accent: `#F6D45A`
-   Blue accent: `#8DBBFF`
-   Mint accent: `#73E2B5`
-   Coral accent: `#FF927D`
-   Purple accent: `#B8A2FF`

Use accent colors selectively for pill highlights, tiny labels, project
markers, and small decorative elements. Do not use every accent color in
every section.

Support a light theme as a secondary option if practical. Theme
switching must work, persist appropriately, and respect
`prefers-color-scheme` on first visit. Avoid a flash of the wrong theme.

### Typography

Use a modern, highly legible sans-serif for headings and body text.
Choose a suitable font pairing, preferably through a reliable font
provider or optimized local assets.

Typography rules: - Large, bold hero headline. - Strong hierarchy
between section title, project title, and body copy. - Short editorial
eyebrow labels, optionally in italic serif. - Highlight selected words
with colorful rounded backgrounds. - Keep body copy comfortable to read;
avoid tiny text. - Do not use too many font families or weights.

### Shape and component language

-   Rounded highlight pills with compact padding.
-   Cards with moderate corner radii, subtle borders, and restrained
    shadows.
-   Small sticker-like icon tiles in the hero.
-   Handwritten-style annotations and curved arrows only as occasional
    accents.
-   Thin horizontal dividers between major editorial sections.
-   Buttons should be compact, clear, and accessible.
-   Avoid excessive glassmorphism, gradients, blur, and floating blobs.

### Layout

-   Centered content container with a sensible maximum width.
-   Desktop: editorial two-column project rows (large visual on one
    side, project information on the other).
-   Mobile: stack project media and details vertically.
-   Hero: centered composition with a short introduction, visual
    identity accents, and clear actions.
-   Maintain generous vertical rhythm without making the page
    unnecessarily long.
-   Use consistent spacing tokens.

### Motion

Motion should be subtle and purposeful: - Small hover lift or
border/color transition on project cards. - Gentle entrance effects only
where they improve the experience. - Respect `prefers-reduced-motion`. -
Never make important content depend on animation. - Avoid
scroll-jacking, excessive parallax, cursor-following effects, and
distracting loops.

------------------------------------------------------------------------

## 5. Site Structure and Sections

Build a single-page portfolio first, with a structure that can grow
later.

### Header

-   Small personal identity/wordmark on the left.
-   Navigation links on the right: Work, About, Contact.
-   Theme toggle.
-   Sticky behavior is optional; if used, keep it compact and
    unobtrusive.
-   Mobile navigation must be usable with keyboard and touch.

### Hero

Include: - Small avatar or personal visual mark (use a placeholder if no
photo is supplied). - Short greeting and name. - A concise positioning
statement. - Color-highlighted phrases in sticker/pill shapes. - Short
supporting paragraph. - Primary action: "Lihat karya" / "View work". -
Secondary action: "Hubungi saya" / "Contact me". - Optional social links
beneath the actions.

Avoid exaggerated claims such as "the best", "world-class", or
unsupported years of experience.

### Selected Work

-   Editorial section heading, e.g. "Karya pilihan."
-   Short explanatory intro.
-   3--4 project entries using the known projects above.
-   Each entry should include a project preview image or designed
    placeholder, project title, concise summary, technologies, and
    available links.
-   Use actual screenshots when supplied. Do not use unrelated stock
    images as if they were screenshots of the owner's work.
-   If no image exists, create a tasteful CSS-based placeholder with
    project name and abstract shapes. Make it easy to replace later.

### About

-   A short, natural biography in Indonesian by default.
-   Explain the owner's interests and approach to building digital
    products.
-   Include a compact "Tools & Technologies" list.
-   Avoid generic filler paragraphs and exaggerated self-promotion.

### Experience / Journey

Include only if it adds meaningful information. A concise timeline or
editorial text block is preferred over a large corporate-style resume
section.

### Contact

-   Clear invitation to collaborate or get in touch.
-   Show only verified contact links.
-   Provide a copy-email interaction only when a real email address has
    been configured.
-   Add a simple footer with name and current year generated
    dynamically.

------------------------------------------------------------------------

## 6. Language and Writing Style

-   Default website language: **Bahasa Indonesia**.
-   Keep technical terms in English when they are commonly used in the
    industry.
-   Tone: friendly, clear, confident, and professional.
-   Prefer concise sentences and specific descriptions.
-   Avoid robotic, overly formal, exaggerated, or generic AI-sounding
    copy.
-   Do not use lorem ipsum in the final result.
-   Do not invent testimonials, client logos, metrics, awards, or
    project results.
-   Keep all website copy in a central content/data file where
    practical.

------------------------------------------------------------------------

## 7. Implementation and Code Quality Rules

1.  Inspect the existing repository before changing files. Preserve
    useful existing work.
2.  If the repository is empty, scaffold a clean Astro project.
3.  Use reusable Astro components for repeated UI patterns.
4.  Keep content/data separate from presentation.
5.  Use semantic HTML (`header`, `nav`, `main`, `section`, `article`,
    `footer`).
6.  Use TypeScript types for profile and project data.
7.  Use descriptive component and variable names.
8.  Avoid giant single-file components.
9.  Avoid unnecessary dependencies and overengineering.
10. Do not leave dead code, unused imports, placeholder buttons, or
    broken links.
11. Do not use fake loading states or fake interactive controls.
12. Ensure every visible button and link has a real, meaningful action.
13. Use optimized responsive images with appropriate dimensions and alt
    text.
14. Avoid layout shifts; reserve image dimensions/aspect ratios.
15. Use CSS variables for design tokens.
16. Keep components maintainable and readable.
17. Add comments only when they clarify non-obvious implementation
    decisions.
18. Do not overwrite user files or configuration without inspecting them
    first.

Suggested structure (adapt to the existing repository when appropriate):

``` text
src/
  components/
    Header.astro
    ThemeToggle.astro
    Hero.astro
    SectionHeading.astro
    ProjectCard.astro
    ProjectShowcase.astro
    About.astro
    Contact.astro
    Footer.astro
  data/
    profile.ts
    projects.ts
  layouts/
    BaseLayout.astro
  pages/
    index.astro
  styles/
    global.css
public/
  images/
    projects/
  favicon.svg
```

------------------------------------------------------------------------

## 8. Responsive and Accessibility Requirements

Test at these approximate viewport widths: - Small mobile: 360px -
Standard mobile: 390px - Tablet: 768px - Laptop: 1366px - Wide desktop:
1440px

Requirements: - No horizontal overflow. - Text remains readable at all
widths. - Project rows stack cleanly on mobile. - Buttons and navigation
have comfortable touch targets. - Visible keyboard focus states. -
Sufficient text/background contrast. - Images have useful alt text;
decorative images use empty alt text. - Theme toggle has an accessible
name and state. - Use semantic heading order. - Respect reduced-motion
preferences.

------------------------------------------------------------------------

## 9. SEO and Metadata

Implement: - Descriptive page title. - Meta description written
specifically for the owner. - Canonical URL only after the final domain
is confirmed. - Open Graph title, description, and image. - Favicon. -
Semantic headings and meaningful link text. - `lang="id"` on the
document. - `robots` and sitemap configuration appropriate for
production.

Do not invent a domain or claim the site is indexed by search engines.

------------------------------------------------------------------------

## 10. Performance

-   Prefer Astro's static output.
-   Keep client-side JavaScript minimal.
-   Use CSS for simple interactions and effects.
-   Optimize images and avoid unnecessarily large assets.
-   Load fonts efficiently and avoid excessive font weights.
-   Avoid heavy animation libraries unless justified.
-   Prevent layout shift.
-   Check the browser console and network requests for errors.

------------------------------------------------------------------------

## 11. Execution Workflow for Gemini

Work in clear phases. Do not stop after generating a plan; implement the
website unless the user explicitly asks for planning only.

### Phase 1 --- Inspect and plan

-   Inspect the repository, package manager, existing files, and current
    application state.
-   Identify whether Astro is already configured.
-   Summarize the implementation plan briefly.
-   List missing assets or personal details as placeholders; do not
    block progress for non-essential information.

### Phase 2 --- Scaffold and configure

-   Set up Astro and TypeScript if needed.
-   Configure Tailwind CSS using the integration compatible with the
    installed Astro version.
-   Add only necessary dependencies.
-   Confirm the development command works.

### Phase 3 --- Build the design system

-   Define color, typography, spacing, radius, border, and motion
    tokens.
-   Implement global styles and theme behavior.
-   Ensure the design direction is consistent before building all
    sections.

### Phase 4 --- Build the portfolio

-   Implement the header, hero, selected work, about, optional
    experience, contact, and footer.
-   Use reusable components and centralized content data.
-   Make the page responsive as each section is built.

### Phase 5 --- Refine the visual design

Compare the implementation against the intended Playful Minimalist
Editorial direction: - Warm dark background. - Bold editorial
typography. - Colorful highlighted phrases. - Small sticker-like
details. - Generous whitespace. - Clean project showcase rows. -
Restrained borders and decoration.

Do not copy another portfolio's exact content, identity, illustrations,
or assets. Use the reference only for visual direction.

### Phase 6 --- Verify

Run the available project checks, such as: - `npm run build` -
TypeScript checks if configured - Linting if configured

Fix build errors, broken links, console errors, responsive issues, and
accessibility problems. Do not claim a check passed unless it was
actually run.

### Phase 7 --- Report

At completion, report: - What was implemented. - Main files created or
changed. - Dependencies added. - Commands to run locally. - Any missing
content/assets the owner should provide. - Build/test results, including
any unresolved issues.

------------------------------------------------------------------------

## 12. Definition of Done

The task is complete only when:

-   [ ] The Astro project runs successfully.
-   [ ] The portfolio has all core sections.
-   [ ] The Playful Minimalist Editorial direction is clearly visible.
-   [ ] The layout works on mobile, tablet, and desktop.
-   [ ] Content is based on known information and editable.
-   [ ] Unknown contact details and URLs are not fabricated.
-   [ ] All visible controls work.
-   [ ] Theme switching works if included.
-   [ ] SEO metadata and semantic HTML are present.
-   [ ] No horizontal overflow or obvious layout defects remain.
-   [ ] Production build succeeds, or any blocking issue is clearly
    reported.

**Final instruction:** Prioritize a cohesive, finished, personal
portfolio over unnecessary complexity. Make deliberate design decisions,
implement them, verify the result, and keep the codebase easy for the
owner to maintain.
