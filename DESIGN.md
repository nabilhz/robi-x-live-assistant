# Design Brief

## Direction

Robi-X — a dark-navy editorial-tech marketing site for an AI conversation assistant that "assists, people decide."

## Tone

Confident, authoritative editorial-tech: bold condensed uppercase headlines on deep navy, hairline borders, violet/cyan used only as signal accents. No neon glow, no glassmorphism.

## Differentiation

A "conversation signal" motif: violet→cyan gradient hairlines frame every image, connect the five-step flow arrows, and underline active nav — the accent reads as a live audio waveform, not decoration.

## Color Palette

| Token      | OKLCH              | Role                                  |
| ---------- | ------------------ | ------------------------------------- |
| background | 0.20 0.035 262     | page navy #0B1628                     |
| foreground | 0.98 0.005 240     | primary white text #F8FAFC            |
| card       | 0.235 0.038 262    | elevated navy panels                  |
| primary    | 0.62 0.22 293      | violet #8B5CF6 — CTAs, active, strips |
| accent     | 0.80 0.13 205      | cyan #22D3EE — highlights, arrows     |
| muted      | 0.27 0.04 262      | muted surface; muted-foreground 0.72 0.025 250 = #94A3B8 |
| deep       | 0.155 0.03 262     | #070F1C footer / bands / top strip    |
| light      | 0.975 0.006 240    | #F4F7FB light sections; light-foreground 0.22 0.03 260 = #0F172A |

## Typography

- Display: Space Grotesk — bold condensed uppercase headings, wordmark, eyebrow labels (`heading-condensed`, `eyebrow`)
- Body: General Sans — paragraphs, UI, nav, buttons
- Mono: JetBrains Mono — step numbers, small meta labels
- Nav page names: `text-[17px] font-semibold` on both desktop and mobile link lists (Home, Use Cases, How It Works, Why Robi-X, Platform, Privacy)
- Page titles (h1, `.heading-condensed`): Home / Use Cases / How It Works / Privacy / Get Started `text-7xl md:text-9xl`; Why Robi-X / Platform `text-6xl md:text-8xl`
- Home hero headline `BE IN THE MOMENT. ROBI-X REMEMBERS IT.` stays exactly 3 lines on desktop: `max-w-[13ch]` on the h1 with explicit `<br />` after "MOMENT." and "ROBI-X" — no grid/size change, image column untouched
- Other scale: h2 `text-3xl md:text-5xl heading-condensed`, label `eyebrow text-primary`, body `text-base md:text-lg leading-relaxed text-muted-foreground`

## Elevation & Depth

Flat navy planes separated by 1px hairlines; depth comes from layered navy surfaces (background → card → deep), never drop-shadow stacks. Only images and the primary button get a soft violet ambient shadow.

## Structural Zones

| Zone    | Background                    | Border                        | Notes                                              |
| ------- | ----------------------------- | ----------------------------- | -------------------------------------------------- |
| Strip   | bg-deep                       | border-b border-border/60     | thin top announcement strip, eyebrow text          |
| Header  | bg-background/90 backdrop-blur| border-b border-border        | fixed h-16, never scrolls; active link = violet text + 2px gradient underline |
| Content | bg-background                 | —                             | alternate bg-deep bands and `.section-light` bands |
| Footer  | bg-deep                       | border-t border-border        | TMU credit, ecosystem links, email                 |

## Spacing & Rhythm

Sections `py-20 md:py-28`, max width `max-w-7xl mx-auto px-6`, grids `gap-6 md:gap-8`, card padding `p-6 md:p-8`, eyebrow→heading gap `mb-4`, heading→body `mb-6`.

## Component Patterns

- Buttons: `rounded-md` (4px), primary = solid violet `bg-primary text-primary-foreground` hover `brightness-110`; secondary = transparent + `border border-border` hover `border-accent text-accent`; large CTA `h-12 px-8 text-sm font-semibold uppercase tracking-wide`.
- Cards: `surface-card` = bg-card, 1px border, `rounded-lg` (8px), `p-6 md:p-8`; hover lifts border to `border-primary/50`. Icon tiles centered with violet/cyan icon.
- Badges/labels: `eyebrow` uppercase violet, or small pill `rounded-full border border-border px-3 py-1 text-xs`.
- Numbers bar: bg-deep band, 3 cells divided by vertical hairlines, big `heading-condensed text-4xl` value + muted caption.
- Flow: 5 numbered circles (mono) connected by gradient arrow lines; alternate violet/cyan.
- Violet strip: full-bleed `bg-primary`, white `heading-condensed` text, `py-16`.
- Nav mobile: hamburger toggles a full-width dropdown panel `bg-deep` below the bar.
- FAQ: accordion rows, `border-b border-border`, chevron rotate on open.
- Images: five photorealistic AI photos in `public/assets/images/` (hero-cafe, story-market, story-lecture, story-seminar, story-home), 4:3, JPEG, `.image-frame` gradient hairline.

## Image Direction

| Image        | File             | Size      | Scene                                                    |
| ------------ | ---------------- | --------- | -------------------------------------------------------- |
| hero-cafe    | hero-cafe.jpg    | 1536x1152 | Two people, different cultures, café table, phone "Robi-X" |
| story-market | story-market.jpg | 1200x900  | Buyer + seller at market stall, seller holds phone "Robi-X" |
| story-lecture| story-lecture.jpg| 1200x900  | Lecturer + full hall, foreground laptop "Robi-X"          |
| story-seminar| story-seminar.jpg| 1200x900  | Stage speaker + foreground attendee, table phone "Robi-X" |
| story-home   | story-home.jpg   | 1200x900  | Night bedside, calm parent + baby, phone "Robi-X", no medical gear |

All: photorealistic documentary photography, real-looking people, natural warm light graded toward navy/violet, shallow depth of field, minimal on-screen text ("Robi-X" only), never stock staging, illustration, drawing or flat vector.

## Motion

- Entrance: `animate-fade-up` on hero copy and section headings (0.6s, on scroll-in).
- Hover: `transition-smooth` on buttons/cards/links (0.3s); buttons brighten, card borders tint violet.
- Decorative: none beyond the gradient hairline; no looping animations.

## Constraints

- Palette fixed by brief: navy #0B1628, deep #070F1C, violet #8B5CF6, cyan #22D3EE, white #F8FAFC, slate #94A3B8, light #F4F7FB / ink #0F172A.
- Every section uses a distinct image; never reuse. No ratings, customer counts, certifications or invented stats.
- Text contrast AA+ on every background; light sections always use ink tokens, never white.
- Fixed nav must not scroll away; no sections/pages beyond the seven in the brief.
- This pass changes only the five images, nav page-name size and page-title size — no copy, link, colour or layout changes.

## Signature Detail

The violet→cyan gradient hairline — reused on image frames, flow connectors, and the active-nav underline — ties seven pages into one recognisable "live conversation" identity.
