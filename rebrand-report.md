# v2.0 Rebrand — Report

Branch: `rebrand/v2-palette` (pushed, **not** merged to `main`)
Preview: https://boostwellbeing-git-rebrand-v2-palette-eighty8.vercel.app
(stable alias for the branch; also built and verified at the specific deploy
`https://boostwellbeing-hwomtb4qz-eighty8.vercel.app`, status Ready)

This picks up a prior session that hit its turn cap with ~37 files modified
and uncommitted, nothing pushed. Everything below was committed after each
numbered step so a cap can't strand work again — see the 5 commits on this
branch (`d5eba40`…`87b626a`).

## What's done

**1. Protected the work.** Spot-checked the inherited diff (tailwind config,
southern-cross-savings, privacy/terms, email.ts) — all colour-token swaps,
no wording or logic changes. Gitignored `supabase/.temp/` and
`tsconfig.tsbuildinfo`. Committed the palette sweep as-is.

**2. Verified stage 1.**
- `4D90DE` / `21B1A6` / `0F172A` (old blue/teal/dark): zero matches anywhere.
- `slate-900` / `slate-50`: the stage-1 sweep hadn't actually touched these —
  they were still the *entire site's* default body background and heading
  colour, set in `globals.css`'s `@layer base` (`body`/`h1`–`h6`), plus ~150
  inline occurrences across every page and component. Mapped all of it:
  `text-slate-900`→`text-ocean`, `bg-slate-900`→`bg-ocean`,
  `bg-slate-50`→`bg-cream` (and the `from-`/`via-`/`to-` gradient variants).
  Left `slate-100/200/500/600/700` alone — those are neutral utility grays
  for secondary text/borders, not stand-ins for the old palette, and weren't
  named in the brief.
  - One degenerate gradient (`from-ocean via-ocean to-ocean`, produced by the
    sweep) simplified to flat `bg-ocean`.
  - Portal auth pages' `from-ocean to-slate-800` gradient remapped to
    `from-ocean to-ocean-dark` for a proper on-brand gradient instead of an
    ocean→gray blend.
  - `src/archive/turtlemoney/**` excluded — dead code, not imported from any
    route.
- **Compliance lock held**: diffed `southern-cross-savings/**`, `privacy`,
  `terms` — every change is a className swap; grepped for FAP/Risk
  Solutions/FSP718392/disclosure copy, all byte-identical.
- `pnpm build` passes clean (compiles + type-checks). `next lint` has no
  ESLint config in this repo (pre-existing, unrelated to this branch) — it
  drops into an interactive "how would you like to configure ESLint" prompt
  rather than running. Flagging rather than configuring ESLint mid-rebrand.

**3. Stage 2 assets.** Copied from `/Users/ollie/Code/BW Assets` (read-only,
untouched) into `public/brand/` with kebab-case names: horizontal + stacked
lock-ups (positive/negative, SVG + one PNG each — picked the transparent,
non-`_bg` variant as canonical), and the brandmark in its 3 colour variants
(positive/ocean/cream, SVG + PNG).

**4. Replaced the typographic wordmark.** New `BrandLogo` component
(`next/image` over the horizontal SVG, positive on light / negative on dark)
swapped in everywhere the site was faking the logo with `<span>Boost</span>
Wellbeing` text plus the placeholder `BoostIcon` stroke-B icon: `SiteNav`,
`SiteFooter`, and all portal pages (home, admin, login, register,
forgot-password, reset-password). Deleted the now-dead `BoostIcon.tsx`.
`next.config.ts` needed `dangerouslyAllowSVG` — without it `next/image`
400s on SVG sources at request time (this wouldn't have shown up in `next
build`, only once actually served).

**5. Favicons, manifest, metadata, OG image, email logo.** Neither
`sharp` nor `rsvg-convert` was already installed, so added `sharp` +
`satori` as devDependencies (network to npm was available) and wrote
`scripts/generate-brand-images.mjs` (`pnpm brand:generate`) — a real,
reusable script, not a throwaway. From `brandmark-positive.svg`: `favicon.ico`
(16/32/48 multi-res), `favicon-{16,32,48}.png`, `apple-touch-icon.png` (180),
`icon-{192,512}.png`. Added `public/site.webmanifest` (ocean/cream theme
colours) and wired manifest + icons + OpenGraph/Twitter metadata into
`layout.tsx` (none of this existed before — no favicon links, no manifest,
no OG image config). Removed the old, unreferenced `turtle-favicon.svg`
(dead TurtleMoney-brand leftover).
`og-image.png` (1200×630, cream bg, horizontal positive logo, "Better
Health Starts at Work" tagline, Inter/ocean) generated via satori (fetched
Inter Regular/ExtraBold from Google Fonts at build time — no system Inter
font was available to rasterize text directly) + sharp. Exported
`logo-email-300.png` and wired it into all three HTML email templates in
`email.ts`, replacing the same CSS-faked `<span>Boost</span>Wellbeing`
pattern (used an absolute URL — email clients can't use `next/image` or
inline SVG).

## Judgement calls to flag

- **`pnpm-workspace.yaml`** — untracked, pre-existing (file mtime predates
  this session by two months: 2026-06-11), contains an `allowBuilds: sharp`
  approval stub from some earlier pnpm operation. Left untracked per
  instructions; unrelated to my `pnpm add -D sharp satori` in step 5 (didn't
  touch this file).
- **Hero gradient** — no dedicated "hero gradient" component existed to
  redesign; the closest thing was the dark hero sections' `slate-900`
  overlay gradients (contact, about, homepage), which I mapped to
  monotone `ocean/60 → ocean/40 → ocean/80` overlays in step 2. If a
  distinct multi-brand-colour hero gradient (ocean→sky→moss, say) was
  wanted instead, that's a design decision I didn't make unilaterally.
- **About page co-founder captions** (`Co-Founder, BoostWellbeing`) — these
  had the same `<span className="text-ocean">Boost</span>Wellbeing`
  two-tone-text pattern as the logo lock-ups, but inline mid-sentence in
  prose, not a brand lock-up position. Replacing prose with an `<img>`
  would break text flow, so I just dropped the two-tone span styling
  (plain text now) rather than inserting artwork there. Judgement call, not
  spec'd either way.
- **`portal/admin` header** — this wasn't a `BoostWellbeing` wordmark
  occurrence, it was the fake icon + "Admin Portal" text. Replaced the icon
  with the real logo and shortened the label to a small "Admin" badge next
  to it rather than duplicating "Wellbeing" text beside the wordmark twice.
- **`next lint`** has no ESLint config in this repo — pre-existing, not
  introduced by this branch, not fixed here (out of scope for a rebrand).
- Left `slate-100/200/300/400/500/600/700` as-is site-wide (secondary text,
  borders) — only `slate-900`/`slate-50` were named in the brief as brand
  stand-ins, and changing the rest would be a much larger, un-asked-for
  typography pass.

## Not done / explicitly out of scope

- Did not merge to `main` — awaiting review.
- Did not migrate CMYK/print assets or the `.ai` source files — only the
  RGB/Digital web assets named in the brief.
- Did not touch `docs/prototypes/TcsProposalCompanion.jsx` beyond what the
  inherited stage-1 sweep already did to it (prototype doc, not live app).
