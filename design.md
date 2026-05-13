# ZenaConsult Design System

## Brand Identity
ZenaConsult — IT consulting, secure hosting, security & web development.
Founded 2016 · Genoa, Monaco, London, Amsterdam.
Tone: "nerds without the fluff" — direct, practical, no-nonsense.

## Color Palette
| Variable | Hex | Role |
|---|---|---|
| `--zc-navy` | `#0f172a` | Primary background, text on light |
| `--zc-accent` | `#ff9d00` | CTA buttons, highlights, hover states |
| `--zc-accent-muted` | `#ffcf7a` | Soft accent, tags |
| `--zc-body` | `#475569` | Body text on white |
| `--zc-surface` | `#ffffff` | Card backgrounds, light sections |
| `--zc-dark` | `#0b1220` | Darker navy, hero overlays |
| `--zc-light` | `#f1f5f9` | Light section backgrounds |
| `--zc-border` | `rgba(15,23,42,0.10)` | Subtle borders |
| `--zc-muted-text` | `#e7eefc` | Text on dark backgrounds (muted) |

## Typography
Font: **Avenir** (system-installed on Apple), fallback: `"Nunito", sans-serif` (Google Fonts)

| Scale | Size | Weight | Use |
|---|---|---|---|
| Display | 56–64px | 900 | Hero headline |
| H1 | 40–48px | 800 | Page titles |
| H2 | 32px | 800 | Section titles |
| H3 | 22px | 700 | Card titles |
| Body Large | 18px | 400 | Lead paragraphs |
| Body | 16px | 400 | Default text |
| Small | 13px | 400 | Labels, captions |

## Layout
- Max content width: `1280px` centered
- Grid: 12-col, gutters 24px
- Section padding: `96px` vertical (desktop), `64px` (tablet), `48px` (mobile)
- Cards: `border-radius: 12px`, subtle shadow, `border: 1px solid var(--zc-border)`

## Component Patterns
- **Primary CTA**: `bg: #ff9d00`, `color: #0f172a`, `font-weight: 800`, `border-radius: 999px`, `px: 24px py: 12px`
- **Secondary CTA**: `border: 2px solid #ff9d00`, `color: #ff9d00`, transparent bg, same radius
- **Tags/pills**: `border-radius: 999px`, `bg: rgba(255,157,0,0.12)`, `color: #ff9d00`, `font-size: 12px`, `font-weight: 700`
- **Cards on dark**: `bg: rgba(255,255,255,0.06)`, `border: 1px solid rgba(255,255,255,0.10)`
- **Cards on light**: `bg: #ffffff`, `border: 1px solid rgba(15,23,42,0.10)`, `box-shadow: 0 10px 28px rgba(15,23,42,0.06)`

## Animations
- Hero entrance: staggered fade-up (0.15s delay per child)
- Section reveals: `useInView` + `animate: { opacity: 1, y: 0 }` from `{ opacity: 0, y: 30 }`
- Hover on cards: `scale: 1.02`, `box-shadow` lift
- Navbar: backdrop-blur on scroll

## Dark Sections
- Hero, Stats bar, announcement bar: `bg: #0f172a` or `#0b1220`
- Light sections: `bg: #ffffff` or `#f1f5f9`
- Alternating pattern keeps visual rhythm

## Analytics8 Layout Structure (section order on homepage)
1. AnnouncementBar (dark, fixed top)
2. Sticky Navbar
3. Hero (dark, full-width)
4. FeaturedBlock (dark card, image + copy)
5. DifferentiatorsStrip (light)
6. TrendingBar (dark, scrolling labels)
7. ServicesGrid (light, 4 columns)
8. TestimonialBlock (dark or light, centered)
9. StatsBar (dark)
10. PartnersCloud (light)
11. WhyUs (light, 2-col)
12. InsightsGrid (light)
13. NewsletterCTA (dark)
14. Footer (dark)
