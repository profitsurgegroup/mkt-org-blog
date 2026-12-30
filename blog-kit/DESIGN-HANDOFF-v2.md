# PSG Blog — Approved Design Handoff (v2)

This package replaces the previous one. It contains the **final approved design** of the Profit Surge Group blog (`profitsurgegroup.com/blog`), as working Astro code, plus the images and templates for every future post. Match it as closely as possible: when something is unclear, copy what the screenshots in `reference/` show.

```
psg-blog-handoff/
├── README.md            ← this file (the rules)
├── AGENT_PROMPT.md      ← the request that came with this package
├── reference/           ← screenshots of the approved pages (desktop, mobile, sticky sidebar, mobile TOC)
├── code/astro/src/...   ← drop-in Astro files (tested: `astro build` passes)
├── images/
│   ├── covers/          ← robot covers (1200×630). The approved one + style examples
│   ├── inline/          ← flat infographics used INSIDE the first post (1200×675)
│   ├── illustrations/   ← transparent robot illustrations to re-use on new covers
│   └── people/          ← Charles's photos + testimonial headshots (already in the code)
└── templates/
    ├── cover-template.html          ← cover layout with {{placeholders}}
    ├── infographic-examples/*.html  ← 4 approved infographics to copy and edit
    └── render.mjs                   ← turns a template into a PNG (Playwright)
```

---

## 1. What changed since v1

| Area | v1 | **v2 (approved now)** |
|---|---|---|
| Blog index hero | Title + email box | **Newsletter hero**: headline + First name/Email + **SUBSCRIBE ↗** text button, with 4 client testimonials (2 left, 2 right) |
| Social proof | — | **Trusted section**: "★ Trusted By Our 31,183+ Global CFO Community" + Litquidity award + community faces + 5 stars |
| Index CTA banner | "Ready To Charge $3K–$10K…" | **"Unlock the System Behind $3K–$5K/Month CFO Clients"** / "See the client acquisition system 950+ financial professionals have used to grow their firm." |
| Post layout | Dark header band | **Neil Patel spacing**: breadcrumb → H1 → subheadline → author (photo, name, role) left + date/read time right → cover → Key Takeaways → body |
| Sidebar | TOC + training card | **Sticky**: the TOC (with share icons) + the **"Ready to become an AI CFO?"** card stay fixed while the article scrolls |
| Post end | "See It Live" box | **Removed.** FAQ → author box |
| Author box | Small | **Neil style**: big photo (vertically centered), "About the author:", name in green, role, bio, "Follow the expert" + LinkedIn |
| Mobile | Stacked | Hamburger menu; bottom bar **"Table of contents"** (opens a sheet) + **"Get the newsletter"**; CTA card appears after the FAQ |
| First post | "What Is an AI CFO? (And 4 Steps…)" | **"The Accountant’s 4-Step Blueprint to Becoming an AI CFO"** + new subheadline, new cover, an **Introduction** section |

---

## 2. Look and feel (must match profitsurgegroup.com)

- **Background:** charcoal `#121315`, never pure black. The header has a dark-green glow at the top.
- **Cards:** `#0C0E14`. Key Takeaways and the trusted band use green-tinted `#0f2118`.
- **Green:** `#248F52` for buttons and borders, `#0DB556` for green text. Stars are `#FFD21F`.
- **Fonts:** Poppins (headings), Plus Jakarta Sans (body), Oswald (only the trust strip text).
- **Post body stays dark.**
- **Article spacing:** reading column max 700px, 80px gap, sidebar 340–400px. H1 46px (32px on phones), body 18px / line-height 1.8.

All values are CSS variables at the top of `code/astro/src/styles/psg-blog.css`.

---

## 3. Image rules

**A) Cover = robot illustration (one per post, 1200×630).**
- **Where it shows:**
  - the top of the post
  - the card / featured block on `/blog`
  - social previews
- **How to make it:** use `templates/cover-template.html`.
  - Charcoal background with a diagonal green panel, and a dot pattern at the top-left.
  - Category label at the top.
  - Title in up to 3 lines: 2 white lines, then 1 green line.
  - One subtitle line, and the logo at the bottom-left.
  - A glossy 3D robot illustration on the right.
- **Robots go ONLY on covers.**

**B) Inline images = flat infographics (1200×675), inside the post.**
- **Style:** copy one from `templates/infographic-examples/`. No robots, no stock photos.
- **How many:** 0–4 per post, each placed right after the first paragraph of the section it explains.
- **Text:** every word in an infographic must also be in the post as real text. AI search engines and Google can't read text inside images.
- **Alt text:** every image needs a descriptive `alt`.

**C) People photos** are already wired into the components:
- `src/assets/authors/` has Charles's photos.
- `src/assets/testimonials/` has the testimonial headshots.
- `src/assets/trust/` has the community faces.

### How to make a new cover
1. **Generate the illustration.** Make one 3D illustration with a **transparent background** (GPT Image / Higgsfield or similar, 4:3, high quality). Change only the bracketed part of this prompt:
   > Glossy 3D clay-render illustration cluster for a finance blog cover. **[A cute friendly white robot with glowing emerald-green visor eyes … doing something that matches the topic, with 2–4 floating objects: dashboards, charts, coins, documents, shields, calculators, folders.]** Soft rounded shapes, glossy plastic material, soft studio lighting, gentle shadows. Color palette: emerald green (#0DB556, #248F52), white, light gray, small gold accents. Transparent background. No text, no letters, no numbers, no logos.

   If you can't generate one, re-use a fitting PNG from `images/illustrations/`.
2. **Fill the template.** Copy `templates/cover-template.html` and fill in `{{CATEGORY}}`, `{{TITLE_LINE_1}}`, `{{TITLE_LINE_2}}`, `{{TITLE_GREEN}}`, `{{SUBTITLE}}`, `{{ILLUSTRATION_PNG}}` and `{{ILLUSTRATION_ALT}}`. Keep each title line to about 20 characters.
3. **Render it:** `node templates/render.mjs cover.html src/assets/blog/<slug>/cover.png 1200 630` (needs `npm i -D playwright && npx playwright install chromium`).
4. **Check it.** Open the PNG and make sure no text is cut off or touching the robot.

### How to make an infographic
1. Copy the closest example in `templates/infographic-examples/` (3-part model, 2×2 grid, two-column comparison or numbered steps).
2. Change the text and the icons (inline SVG line icons).
3. Render it at 1200×675: `node templates/render.mjs my-info.html src/assets/blog/<slug>/<name>.png 1200 675`.

---

## 4. Code: where things go

Copy `code/astro/src/` into the repo (`profitsurgegroup/mkt-org-blog`) at the same paths:

| File | Purpose |
|---|---|
| `styles/psg-blog.css` | All blog styles + tokens (includes the sticky sidebar and the mobile rules) |
| `components/psg/SiteHeader.astro` | Nav (pill on desktop, hamburger on phones) |
| `components/psg/NewsletterHero.astro` | Index hero with testimonials + SUBSCRIBE ↗ form |
| `components/psg/TrustedSection.astro` | "Trusted By Our 31,183+ Global CFO Community" section |
| `components/psg/CtaBanner.astro` | "Unlock the System Behind $3K–$5K/Month CFO Clients" |
| `components/psg/PostCard.astro` | Featured block + grid cards |
| `components/psg/Toc.astro` | Table of contents (built from the post's H2s) + share icons |
| `components/psg/CtaCard.astro` | "Ready to become an AI CFO?" card (sidebar; after the FAQ on phones) |
| `components/psg/KeyTakeaways.astro`, `Faq.astro` | Key Takeaways box; FAQ + FAQPage JSON-LD |
| `components/psg/AuthorBox.astro` | Charles's bio box (Neil style) |
| `components/psg/MobileBar.astro` | Phone bottom bar + TOC sheet |
| `components/psg/SiteFooter.astro`, `Stars.astro` | Footer; star rating |
| `layouts/BlogPost.astro` | Post layout. Keeps the template's `BaseHead.astro` |
| `pages/blog/index.astro`, `pages/blog/[...slug].astro` | The two pages |
| `content.config.ts` | Merge into the existing one (new frontmatter fields) |
| `content/blog/what-is-an-ai-cfo.md` + `assets/blog/what-is-an-ai-cfo/*` | The approved first post and its images |
| `assets/authors`, `assets/testimonials`, `assets/trust` | Photos used by the components |

### Frontmatter (every post)
`title`, `subtitle`, `description`, `pubDate`, `updatedDate`, `heroImage`, `heroImageAlt`, `author`, `authorRole`, `category`, `keyword`, `readingTime`, `keyTakeaways` (3–8), `faq` (3–5 `q`/`a`), optional `ctaHref`.

The layout prints these automatically, so do NOT repeat them in the Markdown body:
- the H1, the subheadline and the author row
- the cover
- Key Takeaways
- the FAQ
- the CTA card
- the author box and the disclaimer
- the TOC

### Markdown body conventions (follow the first post)
1. **Start with `## Introduction`**, then the intro paragraphs. The first paragraph answers the question directly (AEO).
2. **Headings:** `##` sections written as questions where natural, `###` for steps. They feed the TOC automatically.
3. **Tables** for comparisons. Images: `![descriptive alt](../../assets/blog/<slug>/<file>.png)`.
4. **Sign-off:** end with "To your success,<br> **Charles Leikauf**".
5. **Slug:** the file name is the URL slug. Use the main keyword (for example `ai-cfo-pricing.md` → `/blog/ai-cfo-pricing/`).

### Still to fill in (don't guess — list them in the PR)
- **Links:** the real URLs for **Book Now**, **Case Studies**, **Privacy Policy** and **Terms** (in `SiteHeader.astro` and `SiteFooter.astro`).
- **SHOW ME HOW and Show Me How >>>:** the destination for both buttons (`CtaCard.astro`, `CtaBanner.astro`).
- **Newsletter form:** the GHL form connection for the newsletter signup (`formAction` in `pages/blog/index.astro`, field names `first_name` / `email`).
- **Logo:** the logo is a recreated SVG. Swap in the real file if available.
- **Filters:** the category pills and the search box are visual only for now.

---

## 5. Checklist before every pull request
- [ ] Cover made from the cover template, with a robot illustration and a readable title.
- [ ] Inline images are flat infographics only (no robots), and their text is also in the post.
- [ ] Every image has descriptive alt text.
- [ ] Frontmatter complete: title, subtitle, key takeaways, 3–5 FAQs.
- [ ] The body starts with `## Introduction`.
- [ ] `astro build` passes.
- [ ] Preview matches `reference/` on desktop AND mobile (sticky sidebar works, mobile bottom bar opens the TOC).
- [ ] Guardrails: no made-up numbers, no unapproved client results, approved wording unchanged.
- [ ] Vercel preview posted in #mkt-organic-blogposts for approval.
