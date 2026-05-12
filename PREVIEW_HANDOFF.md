# Copa’s Men Wear — Preview handoff

This document is for anyone reviewing the site before launch: owners, marketers, or your web partner. It explains what you are looking at, what is temporary, and what to do next.

---

## 1. What is already built

- **Marketing website** on Next.js: homepage with hero, story, weddings, occasions, editorial-style sections, gallery, and visit/showroom area, plus footer navigation.
- **Appointments page** (`/appointments`) with a request form and thank-you state after submit.
- **Mobile-friendly layout**: navigation, readable type, and a bottom “Reserve a fitting” bar on phones (hidden on the appointments page so it does not get in the way).
- **SEO basics**: page titles, descriptions, and structured data (JSON-LD store listing) for search engines.
- **Performance-oriented images**: photos load through Next.js image optimization; hero image is prioritized; broken images fail gracefully (dark frame, no ugly error icon).

---

## 2. What is placeholder

- **All photography** is temporary (editorial-style stock from Unsplash). It is meant to show layout and mood until Copa supplies real photos.
- **Business details** in the visit/contact area: sample address line, phone number, hours, parking note, and a **generic map** of downtown Providence—not your final suite or listing.
- **Email** in the footer (`hello@…`) is a stand-in until you confirm the real inbox.
- **Domain** in code may be set to your planned site URL; DNS and hosting must still be pointed correctly when you go live.

---

## 3. What needs client confirmation

- **Exact business name** and how it should appear everywhere (wordmark is “COPA” + “Men Wear” today).
- **Final address**, **phone**, **hours**, and **parking** copy.
- **Google Maps**: embed link or place ID for the real showroom (replace the generic map).
- **Form behavior**: where appointment requests should be delivered (email service, CRM, etc.—your developer wires this).
- **Legal**: privacy policy and terms if you will collect data or run ads.
- **Social handles** and whether to show them in the gallery/footer.
- **What you are comfortable claiming** in writing (e.g. “tailoring” vs “custom”—your lawyer or accountant can advise).

---

## 4. What assets are needed before launch

A detailed list lives in **`CLIENT_ASSETS.md`**. In short, plan to provide:

- Hero image, owner/principal portrait, fitting-room photos, wedding/prom shots, tailoring details, storefront/interior.
- Logo files (SVG preferred).
- Final address, phone, hours, email, and social links.

Until those are in place, the site is best treated as a **preview**, not a final public launch.

---

## 5. How to swap images (`src/lib/site-images.ts`)

Your developer (or you, if you edit code) should:

1. Open **`src/lib/site-images.ts`** in the project.
2. Find the block you need (for example `heroImages`, `aboutImages`, `weddingImages`, `galleryImages`).
3. Change each **`src`** from an Unsplash URL to a **local file path** if you host images in the project, for example:
   - Put files in **`public/images/hero/`** (folders already exist under `public/images/`).
   - Set `src` to **`/images/hero/your-file.jpg`** (leading slash, no `public` in the path).
4. Update **`alt`** text to describe the new photo accurately (accessibility and SEO).

After changes, run **`npm run build`** locally (or let your CI run it) to confirm everything compiles.

---

## 6. How to swap business info (`src/lib/placeholder-business.ts`)

1. Open **`src/lib/placeholder-business.ts`**.
2. Replace **`clientReplaceLabel`** with empty string or remove the banner in the visit section once details are final (your developer can hide that callout).
3. Update **address lines**, **phone** (`phoneDisplay` and `phoneHref`—the `tel:` link must match), **hours**, **parking**, and **`mapUrl`** (Google Maps embed URL for your listing).

The appointments page reads the same phone for the “call” link, so **one edit** here keeps the site consistent.

---

## 7. How to run locally

On a computer with **Node.js** (version 18 or newer is typical for Next.js):

```bash
cd copasmenwear
npm install
npm run dev
```

Then open **http://localhost:3000** in a browser. Use **Ctrl+C** in the terminal to stop the server.

To check production build:

```bash
npm run build
npm run start
```

---

## 8. How to deploy / update Netlify

**First-time setup (high level)**

1. Push the code to **GitHub** (or GitLab/Bitbucket) if it is not already there.
2. In **Netlify**: **Add new site** → **Import from Git** → pick the repo and branch (usually `main`).
3. **Build settings** for a standard Next.js app:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next` is *not* used as publish dir for `@netlify/plugin-nextjs`; Netlify’s Next runtime often auto-detects. If prompted, follow Netlify’s **Next.js** preset or their current docs for “Next.js on Netlify.”
4. Click **Deploy**.

**Updates**

1. Commit and push changes to your main branch (or open a Pull Request and merge, depending on your workflow).
2. Netlify will **build and deploy** automatically if continuous deployment is connected.

**Environment variables**

If your developer adds API keys or form endpoints later, they are set under **Site settings → Environment variables** in Netlify, not in this handoff file.

---

## 9. Final launch checklist

- [ ] Replace placeholder **photos** in `site-images.ts` (or confirm stock is acceptable temporarily).
- [ ] Replace **`placeholder-business.ts`** with real address, phone, hours, parking, map URL; remove or hide the **“Placeholder”** banner on the visit section.
- [ ] Confirm **footer email** and any `mailto:` links.
- [ ] Confirm **appointment form** delivers to the right place (email/CRM).
- [ ] Review **metadata** in `src/app/layout.tsx` and **`jsonLd`** in `src/app/page.tsx` with your developer (especially if you add a full street address to structured data).
- [ ] Point **custom domain** in Netlify and **DNS** at your registrar.
- [ ] Turn on **HTTPS** (Netlify does this by default for Netlify-hosted sites).
- [ ] Run **`npm run lint`** and **`npm run build`** once more before tagging a release.
- [ ] Optional: add **Google Analytics / consent** if you track visitors.

---

**Questions?** Send this file and **`CLIENT_ASSETS.md`** to your web developer; they can align the technical details with your timeline and budget.
