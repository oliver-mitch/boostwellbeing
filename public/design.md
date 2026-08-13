# BoostWellbeing Design System — DESIGN.md

**v0.9 draft · 13 Aug 2026 · Status: pending review by Libby Cunniffe (brand designer)**
Extends "BoostWellbeing Brand Guide — Source of Truth v2.0" (30 Jul 2026). Where they conflict, the v2.0 guide wins. Items marked **OPEN** are judgement calls awaiting Libby's sign-off — build them as specified, flag them in the rendered kit.

**To Claude Design:** build the system from this document plus the brand assets. Treat this file as authoritative; do not invent alternate palettes, faces, or logo treatments. Ask your clarifying round only on **OPEN** items.

---

## 1. Brief

**What it is.** BoostWellbeing helps NZ businesses set up Southern Cross health insurance for their teams — exclusively Southern Cross, with personal service from the founders. Consumer arm helps individuals cut their existing Southern Cross premiums.

**Audience.** NZ businesses, 15–100 employees. Buyers: HR Manager, GM People, CEO, CFO. Time-poor, not insurance-savvy, allergic to jargon and to being sold at.

**Feel.** A trusted guide, not a salesperson: calm, credible, warm. Cream paper, deep ocean ink, restrained colour. Tagline: *Better Health Starts at Work.* Positioning: *Support Made Simple.*

**Anti-goals.** Not corporate-insurance sterile (grey gradients, stock handshakes). Not startup-neon. Not cluttered. Nothing that undermines "this is regulated financial advice done properly."

## 2. Logo (fixed — from the July 2026 pack)

- **Horizontal lock-up** — default: nav, documents, email. **Stacked** — square/tight spaces, cover pages. **Brandmark** (two-tone "B" leaf) — favicon, watermarks, small sizes.
- **Positive** variant on Cream/light; **Negative** (white wordmark) on Ocean/dark.
- The wordmark is vector artwork. **Never** retype, recreate, or CSS-fake it.
- Clear space = 0.5 × brandmark height on all sides. Min widths: horizontal 140 px, brandmark 24 px.

## 3. Colour

### Core (fixed)
| Token | Hex | Role |
|---|---|---|
| `ocean` | `#09436E` | Primary — headings, body ink, dark surfaces, primary buttons |
| `cream` | `#FFFFF4` | Default page background / paper |
| `sky` | `#4EB9DC` | Accent — highlights, hover states, large display accents |
| `moss` | `#14DDC0` | Accent — CTA hover accent, success fills, stat highlights |

Retired (never use): `#4D90DE` `#21B1A6` `#0F172A`.

### Extended ramp (new — OPEN for Libby)
| Token | Hex | Use |
|---|---|---|
| `ink-body` | `#2B3A4A` | Long-form body on Cream |
| `ink-muted` | `#556472` | Secondary text, captions |
| `ink-subtle` | `#7C8B97` | Disabled, decorative only — never body copy |
| `border` | `#E1E8ED` | Card borders, dividers |
| `hairline` | `#ECF1F4` | Table rules, subtle separation |
| `surface` | `#FFFFFF` | Cards on Cream |
| `ocean-tint` | `#EDF3F8` | Quiet info panels |
| `sky-tint` | `#EAF7FC` | Info callouts |
| `moss-tint` | `#E7FBF6` | Success callouts, savings highlights |
| `link` | `#146C8F` | Text links on light (accessible Sky) — **OPEN** |
| `moss-ink` | `#0B8A78` | Success/savings *text* on light — **OPEN** |

### Semantic
Success: text `moss-ink`, bg `moss-tint`, accent `moss`. Info: text `link`, bg `sky-tint`. Warning: text `#8A5A00`, bg `#FDF4E3`. Error: text `#B3352B`, bg `#FCEEEC`.

### Hard usage rules
1. `sky` and `moss` are **never body-text colours on light backgrounds** (contrast ≈ 2:1). Text takes `link` / `moss-ink`; raw `sky`/`moss` are for fills, underlines, hovers, and display sizes ≥ 28 px semi-bold.
2. Body text on Cream is `ocean` or `ink-body`, nothing lighter than `ink-muted`.
3. Primary buttons: `ocean` fill, white text; hover keeps `ocean` and adds a 3 px `moss` bottom accent. Never a `moss`- or `sky`-filled primary button.
4. Band rhythm: Cream → white → Cream, with `ocean` bands as punctuation (max one per viewport-height of scroll, Negative logo and white text inside).

## 4. Typography

**Family: Inter only** (production rule from the brand guide; the wordmark face lives in the logo artwork exclusively). Weights 400 / 500 / 600 / 700. Character comes from scale, weight and tracking — not from novelty faces. **OPEN:** an optional display-face pairing may be explored with Libby later; do not introduce one now.

| Role | Size / line-height | Weight, tracking |
|---|---|---|
| Display | 48 / 1.08 | 700, −2% |
| H1 | 38 / 1.15 | 700, −1.5% |
| H2 | 30 / 1.2 | 600, −1% |
| H3 | 24 / 1.3 | 600 |
| H4 | 19 / 1.4 | 600 |
| Lead | 19 / 1.65 | 400 |
| Body | 16 / 1.65 | 400 |
| Small | 14 / 1.55 | 400 |
| Caption | 12.5 / 1.45 | 500 |
| Eyebrow | 13 / 1.2 | 600, +8%, uppercase, `ink-muted` or `moss-ink` |

Headings `ocean`. Prose measure 60–72 ch (720 px content column). Mobile: Display 34, H1 30, H2 25; everything else holds. No justified text, no long centred paragraphs.

## 5. Space, shape, depth, motion

- **Spacing scale (px):** 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 128. Everything snaps to it.
- **Sections:** 96/64 vertical padding desktop, 56/40 mobile. **Container:** 1120 px max, 24 px gutters mobile, 12-col grid.
- **Radii:** `sm` 6 (inputs, badges) · `md` 10 (buttons) · `lg` 16 (cards) · `xl` 24 (feature panels, image masks) · pill. — **OPEN**
- **Shadows (ocean-tinted, subtle):** sm `0 1px 2px rgba(9,67,110,.06)` · md `0 4px 12px rgba(9,67,110,.08)` · lg `0 12px 32px rgba(9,67,110,.12)`. No harsh grey drop shadows.
- **Motion:** 160 ms ease-out standard; 240 ms for panels; fade + 6 px rise on reveal; hover transitions on colour/shadow only. Respect `prefers-reduced-motion`. Nothing bouncy.

## 6. Signature element & imagery

**The Arc.** One ownable device, derived from the brandmark's leaf curvature: a single soft arc used as (a) the section transition between Cream and Ocean bands, (b) a short underline accent beneath key stats and the hero headline (2–3 px, `moss`), and (c) the corner geometry of image masks (`xl` radius on two opposing corners). Used sparingly — at most twice per page. **OPEN** — Libby to approve the geometry against the brandmark.

**Photography.** Real NZ workplaces, warm natural light, people mid-task (never posed handshakes). Optional duotone treatment: Ocean shadows over Cream lights, for secondary imagery only. **Icons:** outline style, 1.75 px stroke, rounded caps, `ocean`, with a single `moss` accent dot permitted per icon.

## 7. Components (the kit)

1. **Button** — primary (ocean/white, moss hover accent), secondary (ocean outline on light), ghost, text-link. Heights 48 / 40. Radius `md`. Verb-first labels.
2. **Card** — `surface` on Cream, `border`, radius `lg`, shadow sm; hover lifts to md.
3. **SectionBand** — cream / white / ocean variants enforcing the band-rhythm rule; ocean variant swaps to Negative logo + white text automatically.
4. **NavBar** — Cream, horizontal Positive lock-up, `ocean` links, one primary Button max.
5. **Footer** — Ocean, Negative horizontal lock-up, contact block, **DisclosureFooter slot (required)**.
6. **Badge / Pill** — tint backgrounds with matching ink colours only.
7. **Callout** — semantic tints, 4 px left rule in the accent colour, icon optional.
8. **Stat** — Display-size `ocean` number, `moss` Arc underline, caption with **source line**.
9. **Field** — label 14/600, input on `surface`, radius `sm`, `border`; focus: 2 px `sky` ring. Inline error in Error ink, plain-language message.
10. **Accordion (FAQ)** — hairline rules, H4 triggers, 240 ms panel.
11. **QuoteCard / PlanCard** — plan name, price, `moss-tint` savings highlight with `moss-ink` figure, **mandatory source caption** ("Based on Southern Cross rates, Aug 2026").
12. **Testimonial** — Lead-size quote in `ocean`, name + role in `ink-muted`; no stock-photo avatars.
13. **LogoLockup** — renders the correct SVG variant for its background, enforces clear space and min sizes; the only sanctioned way to place the logo.
14. **DisclosureFooter** — locked component: "Financial advice is provided by BoostWellbeing under Risk Solutions Limited's Financial Advice Provider licence (FSP718392). Full disclosure: [link]." Copy is not editable at point of use.

## 8. Voice in the interface

First person plural, plain language, UK spelling. Buttons say what happens: "Get your quote", "Book a call" — never "Submit", "Learn more". One primary CTA per view. Errors explain and direct, without apologising or vagueness. Empty states invite an action. Sentence case everywhere except the Eyebrow style.

## 9. Compliance is part of the design

- **DisclosureFooter** appears on every advice-adjacent surface: proposals, quote pages, decks, one-pagers, plan emails.
- **Every savings or price figure** ships with an adjacent source caption (Stat and QuoteCard enforce this structurally).
- **Southern Cross marks** appear only in approved contexts; anything public-facing that uses them goes to Southern Cross for sign-off before publication.
- Southern Cross **only** — no competitor names, no whole-of-market implication, no guarantee language, anywhere in generated copy.

## 10. Accessibility floor (non-negotiable)

WCAG 2.2 AA. Text contrast ≥ 4.5:1 (≥ 3:1 only for ≥ 24 px or 19 px bold). Visible keyboard focus on everything interactive. Touch targets ≥ 44 px. Works at 375 px wide. Honours reduced-motion. Real `alt` text; the logo's alt is "BoostWellbeing".

## 11. OPEN — for Libby's review pass

1. `link` `#146C8F` as the accessible text-link derivative of Sky (raw Sky fails contrast on Cream).
2. `moss-ink` `#0B8A78` as the text-safe derivative of Moss.
3. The neutral ramp (§3 extended) — ocean-tinted greys.
4. Radii family (6/10/16/24) — softness level.
5. The Arc signature device — geometry vs the brandmark.
6. Duotone photo treatment.
7. Future display-face pairing: explore or stay Inter-only.

## 12. Sources of truth

- Brand foundations: **BoostWellbeing Brand Guide v2.0** (Google Drive + Jarvis KB `boostwellbeing`).
- Logo artwork: **BW Assets pack** (Libby Cunniffe, 29 Jul 2026) — mirrored in the site repo at `public/brand/`.
- This file: seeds the Claude Design system, then (post-Libby) lands in the repo root and the KB as v1.0. Compliance rules mirror the `boostwellbeing-brand-compliance` skill; that skill wins on any compliance conflict.
