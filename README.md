# LECTURENEX — Official Marketing Website

The public marketing website for **LECTURENEX**, an AI-assisted academic workspace developed by Davonium Technologies.

## Official destinations

- Marketing website: https://www.lecturenex.davoniumtech.com/
- Academic workspace application: https://lecturenex.davoniumtech.com/
- Corporate website: https://www.davoniumtech.com/

These are separate destinations. All **Open workspace** calls to action must point to the non-`www` application host. The LECTURENEX footer attribution links to the corporate website. Do not modify the corporate website as part of work in this repository.

## Marketing website structure

The homepage is a responsive, multilingual long-form experience with anchored sections for product introduction, features, academic workflow, responsible AI use, plans, FAQs, about, resources and contact.

Dedicated search-intent landing pages:

- `/ai-lesson-planner.html` — AI lesson planning for university lecturers.
- `/ai-lecture-notes.html` — academic lecture-note preparation.
- `/ai-presentation-generator.html` — academic presentations and editable PowerPoint exports.
- `/academic-assessment-tools.html` — assessment preparation and marking guidance.
- `/for-university-lecturers.html` — the lecturer-focused academic workspace overview.

Supporting pages:

- `/documentation.html`
- `/privacy.html`
- `/terms.html`
- `/cookies.html`

Each use-case page has its own title, description, canonical URL, Open Graph metadata, semantic content, internal links and WebPage structured data. The homepage identifies the website, publisher and LECTURENEX software application using JSON-LD.

## Product and pricing accuracy

The public site describes the currently available Free access and upcoming Pro plan. Pro paid checkout and activation are not currently available. Do not describe planned capabilities as purchasable or active until confirmed in the application. Keep the public plan model limited to Free and upcoming Pro.

The site must not promise guaranteed search rankings, guaranteed AI outputs, verified citations, automatic final grading or fully offline AI generation. Academic content must be reviewed by the lecturer.

## Languages and accessibility

The homepage interface includes English, Hausa, Arabic, Spanish, French and Simplified Chinese. Arabic switches the document to right-to-left direction. The site uses system fonts, responsive layouts, keyboard focus states and reduced-motion support. Dedicated SEO pages are currently authored in English.

## Installable website (PWA)

The site includes a web app manifest, install icons, a service worker and an offline cache for the website shell, documentation and the five academic discovery landing pages. Offline caching of marketing content does not make the separate AI workspace or generation features available offline.

## Deployment

This is a static website intended for Cloudflare Pages.

- Framework preset: None
- Build command: leave blank
- Build output directory: `/`
- Root directory: `/`
- Production branch: `main`

The marketing site is hosted on the `www` subdomain. Keep the academic application on the non-`www` host.

## Contact

- Phone: +234 707 260 4426
- WhatsApp: +234 802 202 7903
- Email: support@davoniumtech.com

## Global discovery project

The staged zero-paid-placement marketing and distribution plan is maintained in [GLOBAL_DISCOVERY_ROADMAP.md](GLOBAL_DISCOVERY_ROADMAP.md). Complete and verify the marketing website before beginning the separate sitemap, robots, search-console and directory-submission phases.

## SEO and discovery release sequence

1. Finish and validate the marketing website and dedicated use-case pages.
2. Verify canonical URLs, structured data, internal links, accessibility and mobile layouts.
3. Add and validate `robots.txt` and `sitemap.xml` in the separate technical SEO phase.
4. Verify the domain in Google Search Console and Bing Webmaster Tools.
5. Submit LECTURENEX to relevant free directories and track approval, referrals and conversions.
6. Keep all public product claims aligned with the live application.

## Final release checks

- Verify all six homepage translations with fluent speakers.
- Test navigation, page links, canonical URLs and structured data.
- Test install and offline behaviour on Android Chrome and iOS Safari.
- Test mobile, tablet and desktop layouts.
- Verify all app links open the non-`www` academic application.
- Confirm HTTPS and Cloudflare Pages production deployment.
- Review public policy wording against the actual hosting configuration and application data practices.
