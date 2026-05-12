# Client assets — Copa’s Men Wear

Use this checklist when you are ready to replace **placeholder photography** and **placeholder business details** on the site. Image filenames are suggestions; update paths in **`src/lib/site-images.ts`**. Contact and location values live in **`src/lib/placeholder-business.ts`** (and the footer email until you confirm one).

## Photography (deliver to your web team)

1. **Hero image** — One strong full-bleed editorial shot: dark, cinematic, full or three-quarter figure in tailoring. Horizontal, high resolution (e.g. 2400px+ wide). This replaces the temporary hero on the homepage.

2. **Owner / principal portrait** — For the “house” / about column: thoughtful, editorial, not a corporate headshot. Vertical or 4:5 works well.

3. **Fitting room photos** — 2–4 images of the private fitting experience: room atmosphere, client in cloth (with permission), mirror moments. Moody, warm, uncluttered.

4. **Wedding party photos** — Groom, groomsmen group, and detail shots you are proud to publish (license cleared). Mix wide and tight crops.

5. **Prom looks** — Young formal: tuxedo or black tie, confident but not stock-photo staged. 1–2 key images.

6. **Tailoring detail shots** — Hands measuring, pins, pressing, lapel roll, fabric on the table. Macro and mid shots.

7. **Storefront / interior** — Facade (if applicable), entry, and any signature interior angles. For the visit section and future map listing.

## Brand & contact

8. **Logo files** — Vector **SVG** (preferred) plus **PNG** exports for dark and light backgrounds if needed. Note wordmark lockup: **COPA** + **Men Wear** as currently set.

9. **Address** — Full street address, suite/unit, city, state, ZIP (for footer, schema, and Google Maps embed).

10. **Phone** — Primary business line for `tel:` links and optional JSON-LD when you want it public.

11. **Hours** — Real weekly hours or “by appointment only” copy exactly as you want it shown.

12. **Social links** — Instagram or other handles (replace placeholder gallery kicker / footer as you add them).

13. **Email** — Confirm the inbox for `mailto:` (currently a placeholder domain in the footer).

## Optional later

- **Open Graph / social share image** — 1200×630 (or similar) brand image for link previews (not yet configured in metadata).

Your developer swaps URLs in **`site-images.ts`**, replaces **`PLACEHOLDER_BUSINESS`**, confirms **`metadata`** and **`jsonLd`** in `layout.tsx` / `page.tsx`, and ensures **`next.config.ts`** allows any new image host if not using local `/public` files.
