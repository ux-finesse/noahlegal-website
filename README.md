# NOAH LEGAL — website

Website for NOAH LEGAL, a commercial law firm in Victoria Island, Lagos.

**Stack:** Next.js 16 (App Router) · React 19 · Tailwind CSS 3 · Sanity 6 (embedded Studio at `/studio`) · deployed on Vercel.
**Design:** navy `#16213D`, gold `#C9A85B`, ivory `#F5F3EF`; Newsreader (headings) + Manrope (body), self-hosted.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values you have
npm run dev                  # http://localhost:3000
```

The site runs straight away on sample content from `lib/fallback.ts`, so pages are never empty while content is being added.

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` / `npm run typecheck` | Code checks |
| `npm run seed` | Copies the sample content into Sanity (needs `SANITY_WRITE_TOKEN`) |

## Environment variables

Set these in `.env.local` and in Vercel → Settings → Environment Variables. `.env.local` is git-ignored: never commit it or share its values.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION` | Which Sanity project the site reads |
| `SAMPLE_CONTENT` | `on` while building; `off` on the live site so empty sections show empty states instead of samples |
| `CONTACT_TO_EMAIL` | Where form enquiries are delivered (`enquiry@noahlegal.org`) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Sends form emails through the firm's cPanel mailbox (`mail.noahlegal.org`, port 465) |
| `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` | Optional fallback sender if SMTP isn't set |
| `NEXT_PUBLIC_SITE_URL` | The live address, `https://noahlegal.org`. **Set only at launch**: it switches on Google indexing, the sitemap and canonical links. Until then every deployment tells search engines not to index it |
| `SANITY_WRITE_TOKEN` | Only for `npm run seed` (Sanity → API → Tokens, Editor role) |

In `.env.local`, a password containing `$` must be written as `\$` (Next.js expands `$`). In Vercel, enter it as-is.

## Content (Sanity)

Open `/studio` and sign in. Everything on the site is editable there; empty fields fall back to the defaults in code. Pages refresh from Sanity every 60 seconds.

- **Site settings:** address, phone, email, hours, map embed, socials, firm intro, Firm and Careers images
- **Page text:** every fixed heading, label and button on the site, grouped by page. Wrap words in `*asterisks*` for the italic accent style. Includes **Search & sharing** (Google title and descriptions for the main pages)
- **Practice areas:** summary, image, page content, representative experience, *Show on homepage*, display order
- **People:** role, practice areas, portrait, email, phone, short and full bio, education, bars, memberships, *Show on homepage*
- **Insights:** type (Article, Legal update, Newsletter, Podcast, Event), authors, practice area, image, body, key takeaways, notes, optional PDF
- **Job openings:** only *Currently open* roles show on Careers

Practice areas, people and insights each have a collapsed **Search & sharing** section to override their Google title, description and share image.

**First-time setup**
1. Create a project at <https://www.sanity.io/manage> and put its ID in `NEXT_PUBLIC_SANITY_PROJECT_ID`.
2. In the project → API → CORS origins, add `http://localhost:3000`, the Vercel link and `https://noahlegal.org` (allow credentials).
3. Create an Editor token, add it as `SANITY_WRITE_TOKEN`, and run `npm run seed` to copy the sample content in.

**Moving to a different Sanity project:** change the project ID, create a new token there, run `npm run seed` again and add the CORS origins. Edits made in Studio on the old project don't move over.

## Pages and features

- **Home:** hero video, practice area image cards, featured people, latest insights
- **Expertise / practice pages:** breadcrumb, Overview, sticky key-contacts card (each contact's email), "Have questions?" prompt, representative experience, related insights, links to other practice areas
- **Our People:** search and filter by practice and role. **Profiles:** portrait, email and phone, Biography, Education, Bars, Membership, Practice areas, authored publications, "Meet more of our people"
- **Insights:** category filters and featured layout. **Articles:** reading progress bar, save and share, "Discuss this with…" emails the author, previous/next links, "More on" section, newsletter sign-up
- **Firm, Careers** (job details drawer), **Contact** (form and details 60/40, Google Map), **Privacy, Terms**
- **Header:** full-width Expertise dropdown with the two latest insights; mobile menu below 1280px
- **Forms:** inline validation shared with the server, hidden spam trap (`nl_hp_check`), toast on success and failure

## Contact and newsletter forms

`/api/contact` and `/api/subscribe` email `CONTACT_TO_EMAIL`. They use the firm's mailbox over SMTP when the `SMTP_*` settings are set, then Resend, and otherwise only log to the server. Enquiries set **Reply-To** to the visitor, so the firm can reply directly. The newsletter currently notifies the firm by email; swap in a mailing-list provider when one is chosen.

## SEO

- `/sitemap.xml` lists every page, practice area, person and insight, rebuilt hourly
- `/robots.txt` keeps search engines out of `/studio` and `/api`, and out of everything until `NEXT_PUBLIC_SITE_URL` is set
- Every page has its own title, description, canonical URL and share preview (`public/og-default.png`, or the article image or portrait)
- Structured data (`components/JsonLd.tsx`): LegalService for the firm, Article, Person, Service

**After launch:** add noahlegal.org to Google Search Console (verify with a TXT record in cPanel Zone Editor), submit the sitemap, import into Bing Webmaster Tools, and set up a Google Business Profile with the same address, phone and hours.

## Structure

```
app/(site)/          public pages: home, expertise(+[slug]), firm, people(+[slug]), insights(+[slug]), careers, contact, privacy, terms
app/studio/          embedded Sanity Studio at /studio
app/api/             contact + newsletter endpoints
app/sitemap.ts       sitemap.xml
app/robots.ts        robots.txt
components/          Header, Footer, forms, Toast, Select, JsonLd, PeopleDirectory, InsightsBrowser, UI pieces
lib/content.ts       all data fetching (Sanity → sample fallback)
lib/copy.ts          every fixed piece of page text, with defaults
lib/fallback.ts      sample content (fictional placeholders, except Ijeome Ogbuigwa)
lib/mail.ts          form email sending (SMTP → Resend → log)
lib/seo.ts           titles, share previews, site URL, structured data
lib/validation.ts    form rules used by browser and server
sanity/schemaTypes/  CMS content models
scripts/             seed-sanity.ts
public/              logos, hero video, people photos, share image
```

## Deploy

The repo is `ux-finesse/noahlegal-website`, connected to Vercel; every push to `main` deploys. Add the environment variables above in Vercel.

**Going live**
1. In Vercel set `SAMPLE_CONTENT=off` and `NEXT_PUBLIC_SITE_URL=https://noahlegal.org`, plus the SMTP settings.
2. In Vercel add the domains `noahlegal.org` and `www.noahlegal.org`.
3. In cPanel Zone Editor, change only the `@` and `www` records to the values Vercel gives. Leave MX, SPF, DKIM and DMARC alone, as they run the firm's email.
4. Add `https://noahlegal.org` to Sanity's CORS origins.

## Still to supply

The firm's real copy (the Firm and Expertise intros are placeholders), the real lawyers with portraits and credentials, real insights and jobs, Ijeome Ogbuigwa's confirmed details, membership and award logos, and privacy policy and terms text.
