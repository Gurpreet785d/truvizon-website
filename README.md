# Truvizon — Website

The Truvizon agency website: Next.js 15 (App Router), TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, Motion, Lenis, Lucide, React Hook Form + Zod.

## Run it

Requires Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Deploy (Hostinger, static)

The site is a static export (`output: "export"` in `next.config.ts`), so it runs on any Hostinger plan without Node.js.

```bash
npm run build                       # writes the site to out/
cd out && zip -r ../site.zip . && cd ..
```

Upload `site.zip` in hPanel → Files → File Manager → `public_html`, then extract it. Each upload replaces the current site.

- `public/.htaccess`: forces HTTPS, adds trailing slashes, serves the 404 page, and sets caching and security headers.
- `public/api/contact.php`: the enquiry form endpoint.
- Live: https://truvizon.com (Hostinger site `truvizon.com`)

## Pages

| Route | Page |
| --- | --- |
| `/` | Homepage |
| `/about` | About Us |
| `/services` | Services overview |
| `/services/[slug]` | 6 individual service pages |
| `/industries` | Industries overview |
| `/industries/[slug]` | 6 industry pages (healthcare includes a responsible-communication note) |
| `/work` | Portfolio |
| `/work/[slug]` | Case-study pages (generated from `projects` in content) |
| `/blog` | Insights |
| `/blog/[slug]` | 3 articles |
| `/contact` | Contact page + enquiry form |
| `/thank-you` | Conversion page (noindex) |
| `/privacy-policy`, `/terms` | Legal templates |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | SEO |

## Before launch — fill in real content

Everything editable lives in **`src/lib/`**:

- **`site.ts`**: email, phone, social links. WhatsApp number comes from `NEXT_PUBLIC_WHATSAPP_NUMBER`.
- **`content.ts`**:
  - `photos`, `industries[].image`, and `cover` in `posts.ts`: currently free-licence Unsplash photos (unsplash.com/license) in `public/images/`. Replace them with real Truvizon photography when you have it. Set `photos.heroTeam` to a transparent PNG/WebP of two team members to use the cut-out hero instead of the two photo arches.
  - `clientLogos`: genuine client logos. Until added, the hero strip shows Truvizon's services instead of fake brand names.
  - `projects`: real case studies. While empty, `/work` shows a "case studies coming soon" panel.
  - `testimonials`, `stats`: only verified items. These sections **hide automatically** while empty.
- **`posts.ts`**: blog articles.
- **Legal pages**: templates only. Have them reviewed by a lawyer.

## Environment variables

See `.env.example`.

- `NEXT_PUBLIC_SITE_URL`: canonical domain.
- `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_GTM_ID`: Google Analytics 4 / Tag Manager (optional; nothing loads if empty).
- These are baked in at build time, so rebuild after you change them.

## Tracking events

All events are pushed to `dataLayer` and sent to `gtag` when present:

- `generate_lead`: when the enquiry form is submitted.
- `thank_you_view`: on the thank-you page. Use it as your conversion.
- `whatsapp_click`, `phone_click`, `email_click`, `cta_click`, `form_error`.

## Contact form

- Validation: Zod in the browser (`src/lib/contact-schema.ts`), with the same rules repeated in `public/api/contact.php`.
- Email delivery: create `truvizon-config.php` one level above `public_html`, outside the public folder:
  ```php
  <?php return ['to' => 'you@yourdomain.com', 'from' => 'website@yourdomain.com'];
  ```
  Until that file exists, enquiries are appended to `truvizon-enquiries.log` in the same private folder.
- Spam protection: hidden honeypot field, minimum fill time, per-IP rate limit.
- States: inline field errors, loading spinner, server error with a WhatsApp fallback, then a redirect to `/thank-you`.

## Animation system

- Site-wide via data attributes (`src/components/providers/Reveals.tsx`): `data-reveal` (fade-up), `data-reveal-mask` (image clip reveal), `data-split` (masked word reveal for headings), `data-parallax="0.1"`.
- The hero uses a GSAP entrance timeline, floating cards, a drifting glow and lerped cursor parallax (desktop only).
- Other effects:
  - Magnetic buttons and tilt cards (fine pointers only).
  - A pinned horizontal portfolio on desktop, once projects exist.
  - A scroll-driven process timeline.
  - A text marquee that reacts to scroll direction.
  - Lenis smooth scroll.
  - Page transitions (`app/template.tsx`).
- Everything respects `prefers-reduced-motion`. GSAP contexts are reverted on unmount.

## Connecting a CMS (Sanity or similar)

Pages read plain arrays from `src/lib/content.ts` and `src/lib/posts.ts`. To move to Sanity, create matching document types (service, industry, project, testimonial, post) and replace those exports with GROQ queries that return the same shapes. Page components don't need to change.

## Design system

Colours, type, spacing and radii mirror the Truvizon design system and are defined as Tailwind v4 theme tokens in `src/app/globals.css`.
