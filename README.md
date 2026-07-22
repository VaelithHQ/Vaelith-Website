# Vaelith Website

The official Vaelith identity site — built from the product spec, Next.js 14 (App Router),
TypeScript, Tailwind CSS. Deployed on Vercel.

Live tagline: **Engineering Clarity from Complexity.**

---

## 1. Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build — also what Vercel runs
npm run start   # serve the production build locally
```

Requires Node 18.18+ (built and tested on Node 22).

---

## 2. Project Structure

This mirrors the original spec exactly:

```
app/                  routes (Home, Approach, What We Do, Work, Work/[slug], About, Contact)
components/           one folder per page/section, plus components/ui (shared primitives)
lib/theme.ts           brand tokens (source of truth — also mirrored into tailwind.config.ts)
lib/types.ts           CaseStudy / Capability / Principle / Value types
lib/data/               <-- edit THIS folder to update site content, not the components
public/brand/           the Vaelith mark (metallic + flat SVG variants)
public/og-image.jpg     social share preview image
```

**The most important folder is `lib/data/`.** Every page maps over this data — no component
ever hardcodes a project name, a principle, or a value. To add, remove, or edit content:

| To change...              | Edit...                          |
|---                         |---                                |
| Case studies / Work grid   | `lib/data/caseStudies.ts`         |
| What We Do categories      | `lib/data/capabilities.ts`        |
| Approach page principles   | `lib/data/principles.ts`          |
| About page values          | `lib/data/values.ts`              |

No page or component code should need to change for routine content updates.

---

## 3. The Brand Mark

Two variants live in `public/brand/`, wrapped by `components/layout/VaelithMark.tsx`:

- **`vaelith-mark.svg`** (metallic, full gradient) — used large, in the Hero. The detail reads
  as intentional at scale; it turns to mush below ~60px.
- **`vaelith-mark-flat.svg`** (flat silhouette) — used everywhere small: nav, footer, favicon.

Favicon, apple-touch-icon, and `og-image.jpg` were all generated from your uploaded SVG at
the correct sizes — nothing further to do there.

If you get a sharper/updated logo file later, regenerate the flat variant by taking the SVG,
stripping the `<defs>` gradients, and setting every `fill` to a single flat color — the
existing flat file is already handled this way and is safe to swap out directly.

---

## 4. Live Demos — Deferred Until Something's Deployed

There's no interactive demo on the site right now — that was cut in favor of solid,
screenshot-free case study pages while the underlying products are still evolving.

Each `CaseStudy` in `lib/data/caseStudies.ts` has an optional `demoUrl` field. Once you deploy
a locked-down, demo-mode build of a real product (Vercel or otherwise, upload disabled on your
end), drop that URL into `demoUrl` for the relevant case study and a "Try It Yourself" section
with an embedded iframe appears automatically on that project's page — no other code changes
needed. Until `demoUrl` is set, that section simply doesn't render.

---

## 4.5 The Hero — Floating Mark & Water Ripple

`components/home/Hero.tsx` renders the mark floating above a set of concentric SVG rings
that pulse outward and fade, like ripples spreading across still water, plus a soft glow at
the point where the mark meets the rings. All animation is CSS (`app/globals.css`, look for
`.float-mark` and `.ripple-ring`) — no JS, no canvas. Fully frozen to a static frame under
`prefers-reduced-motion: reduce`.

---

## 5. Case Studies — Current State

`lib/data/caseStudies.ts` currently has:

- **Vaelith Forecast Lite** (`forecast-lite`) and **Vantage** (`vantage`) — both `status: 'live'`,
  both with a `demoUrl` embedded as a live iframe on their case study page.

**Adding a 3rd project** (e.g. once Customer Churn Predictor is ready): add a new object to the
`caseStudies` array in `lib/data/caseStudies.ts` — copy the shape of the existing two. If it's
not ready for a live demo yet, set `status: 'in-progress'` instead of `'live'` and leave
`demoUrl` unset; it'll show on the Work grid as "In Progress" (not clickable), and its
`/work/[slug]` route will render a short "not published yet" placeholder instead of a 404 — so
that URL is safe to share early if you want to.

One layout thing to undo when a 3rd project is added: `components/work/CaseStudyGrid.tsx` is
currently capped at 2 columns with a narrower `max-w-3xl` wrapper (avoids an empty 3rd slot in a
3-column grid with only 2 cards). Switch it back to `sm:grid-cols-2 lg:grid-cols-3` with the
wrapper at `max-w-content` — both spots are commented in the file.

Flip `status` to `'live'` and fill in `problem` / `approach` / `outcome` once a project is ready.

Real screenshots: deliberately not used right now — case study pages run on strong narrative
copy plus a generated per-category motif (`components/work/CaseStudyVisual.tsx`) instead of
product images. The `coverImage` / `screenshots` fields still exist on the `CaseStudy` type if
you want to add real images later; nothing currently reads them.

---

## 6. Contact Form

The form (`components/contact/ContactForm.tsx`) posts to `app/api/contact/route.ts`.

**Right now, without any setup**, submissions are logged to the server console and the form
still reports success to the visitor — nothing is lost, but you won't get an email.

**To actually receive emails**, the route is already wired for
[Resend](https://resend.com) (free tier, no code changes needed):

1. Create a Resend account and get an API key.
2. In Vercel → Project → Settings → Environment Variables, add:
   - `RESEND_API_KEY` — your key
   - `CONTACT_TO_EMAIL` — defaults to `vaelith.co@gmail.com` if you don't set this
3. Redeploy. That's it — the route auto-detects the key and starts actually sending.

If you'd rather use something else (SMTP, Postmark, a Google Form, Formspree), everything
lives in `app/api/contact/route.ts` — it's a single ~50-line file.

---

## 7. Deployment (Vercel)

1. Push this to a GitHub repo.
2. Import it in Vercel — it auto-detects Next.js, no config needed.
3. Add the `RESEND_API_KEY` / `CONTACT_TO_EMAIL` env vars from Section 6 if you want live email.
4. Point your domain at it. Update `SITE_URL` in `app/layout.tsx` and `app/sitemap.ts` /
   `app/robots.ts` from the placeholder `https://vaelith.com` to your real domain.

---

## 8. Design Tokens

`lib/theme.ts` mirrors the current palette: a neutral charcoal base (`#18191b` → `#0e0e10`,
no blue tint) with a platinum/silver accent scale (`#d7dee6` bright / `#9aa4b2` default /
`#6b7480` dim) — chosen to match the logo's actual chrome tone rather than fight it.
`tailwind.config.ts` mirrors these into the `accent` / `ink` / `surface` / `hairline` color
scale used throughout. If Vaelith Studio ships a central brand-config system later, point both
files at it instead of duplicating values.

Fonts (Cinzel / EB Garamond / Inter) load via a Google Fonts `<link>` in `app/layout.tsx`
rather than `next/font` — this was a deliberate choice so the build never depends on
build-time network access to Google's font CDN.

---

## 9. What's Deliberately Not Done Yet

- Real product screenshots for any case study (placeholders in place, see Section 5).
- Live email sending (works out of the box once you add one env var, see Section 6).
- A CMS. Content lives in typed TypeScript files in `lib/data/` — simple, versioned in git,
  and exactly as resilient to product changes as the original spec asked for.
