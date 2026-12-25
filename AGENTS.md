# Project Guidance

## User Preferences

- Dark navy #0B1628 site with deeper navy #070F1C footer/strips, violet #8B5CF6 and cyan #22D3EE accents, light sections #F4F7FB with dark text.
- Bold condensed uppercase headings, clean sans-serif body, text always readable on every background.
- Top navigation bar stays fixed and never scrolls away.
- Never add ratings, customer numbers, certifications or statistics that are not in the brief.
- Use a different image in every section; never repeat an image.
- Use the exact wording from the user's brief; never rewrite or shorten supplied copy.
- Do not change anything beyond the listed corrections.
- Use supplied marketing copy word for word; never rewrite, shorten or add sentences.
- Change only the copy explicitly listed in a request; leave all other page content untouched.
- Never change site copy unless explicitly requested; visual and link changes only.
- Keep the dark/light alternation across pages and keep small uppercase labels readable on dark backgrounds.
- Keep the Robi-X marketing site's existing copy, layout, nav and footer unchanged unless explicitly asked.
- No real brand logos in any image; 'Robi-X' is the only product name allowed on screens.
- Images must be photorealistic AI-generated photographs with real-looking people; never stock photos, illustrations, drawings, flat vector or cartoon style.
- Keep on-screen text in images minimal, with 'Robi-X' shown clearly.
- 'Robi-X' is the only product name shown on screens.
- Do not change site content beyond what the request names.
- Photorealistic AI-generated photography only: no stock photos, illustrations, drawings, cartoon or flat vector style.
- Keep 'Robi-X' as the only product name on screens, with minimal other on-screen text.
- Do not change text, links, colours or layout beyond what is explicitly requested.
- Change only what is asked: the Home hero headline size was adjusted without touching images, navigation or other pages.
- Keep the Home page hero headline at 64px.
- Inner page titles are fixed at 72px on desktop and smaller on mobile.
- Do not change images, texts or navigation when only typography is requested.

## Accepted Requirements

[Filled after each deployed build — what the user asked for and the build delivered]

## Verified Commands

- **typecheck**: `pnpm typecheck`
- **fix**: `pnpm fix`
- **build**: `pnpm build`

## Learnings

- Lighter violet label token: --label-violet oklch(0.75 0.13 293) = #A78BFA, mapped as text-label in tailwind.config.js; small uppercase labels use it while buttons/accents keep text-primary.
- Home 'WHAT ROBI-X DELIVERS' uses .section-light with text-light-foreground / text-light-muted and light cards so the page alternates dark and light.
- ROBI-X is guarded against wrapping with whitespace-nowrap on the nav wordmark and a nowrap span inside every heading/label occurrence.
- Home hero Get Started is a TanStack <Link to="/get-started">; READ THE STORY cards use Link hash story-N matching section ids story-1..story-4 with scroll-mt-24.
- Section photos are hotlinked Unsplash URLs with ?auto=format&fit=crop&w=1200&q=80; each section keeps a distinct photo id.
- Section images live in src/frontend/public/assets/images/ and are referenced as /assets/images/<name>.svg from the HERO_IMAGE const in components/home/HomePage.tsx and the STORIES array in pages/UseCasesPage.tsx.
- The sandbox has no outbound network, so remote image URLs cannot be fetched or verified; local assets are required for image content to be reviewable.
- Platform ecosystem link labels are the `label` field of ECOSYSTEM_LINKS in pages/PlatformPage.tsx; hrefs are separate so label-only edits keep targets.
- E2E image checks must use the exact alt text rendered in source; a paraphrased accessible name fails with match count 0.
- The five section images are local JPEGs under src/frontend/public/assets/images referenced from HERO_IMAGE in components/home/HomePage.tsx and the STORIES array in pages/UseCasesPage.tsx; keep their alt text stable because e2e specs assert it.
- AI-generated phone/laptop screens often render text as illegible blocks; prompt for a large, sharp, foreground screen naming the exact on-screen string and inspect the result before accepting it.
- The sandbox has no image-compression tooling (no convert/ffmpeg/PIL), so generated JPEGs stay at generation size (~700-850 KB).
- Nav page names use text-[17px] font-semibold in both desktop and mobile link classes in components/site/SiteNav.tsx.
- Page titles are per-page h1 elements with heading-condensed; Home/UseCases/HowItWorks/Privacy/GetStarted use text-6xl md:text-8xl and WhyRobiX/Platform use text-5xl md:text-7xl.
- Site images live in src/frontend/public/assets/images/ (hero-cafe.jpg, story-market.jpg, story-lecture.jpg, story-seminar.jpg, story-home.jpg); raw generated sources stay in public/assets/generated/.
- generate_image ignores requested width/height and emits 1200x896; resize to the exact target dimensions with sharp before installing, then remove sharp.
- Home hero headline is locked to 3 lines on desktop with max-w-[13ch] plus <br /> after 'MOMENT.' and 'ROBI-X'; the lg two-column grid and image column must stay untouched.
- Page h1 sizes: Home/UseCases/HowItWorks/Privacy/GetStarted text-7xl md:text-9xl; WhyRobiX/Platform text-6xl md:text-8xl. Nav page names are text-[17px] font-semibold in both desktop and mobile lists.
- E2E image checks must use the exact alt text rendered by the components; page-title checks should use the real h1 copy (e.g. 'AI CAN SUMMARISE A CONVERSATION. ROBI-X IS PART OF IT.') rather than the nav label.
- The Home hero h1 lives in src/frontend/src/components/home/HomePage.tsx and uses Tailwind size classes (text-5xl mobile, md:text-[64px] desktop); .heading-condensed in index.css sets no font-size.
- Other pages' h1s still use text-7xl md:text-9xl; only the Home hero headline was resized.
- Inner page h1s use `text-4xl md:text-[72px]`; the Home hero h1 in components/home/HomePage.tsx stays `text-5xl md:text-[64px]`.
- `.heading-condensed` in src/frontend/src/index.css sets no font-size, so Tailwind size classes fully control rendered title size.
- Inner page titles are duplicated per page (no shared title component), so a size change needs six separate h1 className edits.
- Do not touch `text-5xl md:text-6xl` step-number spans or `text-3xl md:text-5xl` h2s when adjusting page titles.
