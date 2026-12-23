# LECTURENEX Global Discovery & Marketing Engineering Roadmap

**Project start:** 22 December 2026  
**Owner:** Davonium Technologies  
**Primary objective:** Build a credible, technically sound, zero-paid-placement discovery presence for LECTURENEX.

## 1. Official product identity and destinations

- Product: **LECTURENEX**
- Publisher: **Davonium Technologies**
- Public marketing website: https://www.lecturenex.davoniumtech.com/
- Direct academic workspace: https://lecturenex.davoniumtech.com/
- Corporate website: https://www.davoniumtech.com/

The three destinations are separate. Marketing-site work belongs in this repository and must not modify the application or corporate website repositories. Every product CTA must lead to the direct academic workspace URL.

## 2. Engineering principles

1. Preserve the existing LECTURENEX brand, visual language, navigation patterns and responsive behaviour.
2. Make product claims match capabilities that are currently available. Clearly label upcoming Pro capabilities and never imply that paid checkout is live before it is.
3. Prefer useful, original pages over keyword repetition or thin doorway pages.
4. Keep all required tools and submissions free. Do not buy sponsored placements, expedited reviews, backlink packages or paid directory plans.
5. Do not promise rankings, traffic, AI citations or directory acceptance.
6. Use canonical URLs, descriptive metadata, semantic HTML, structured data and internal links consistently.
7. Verify each release before merging and confirm the actual Cloudflare Pages deployment afterwards.
8. Measure outcomes using impressions, visits, registrations and active lecturer usage—not submission count alone.

## 3. Website foundation — current phase

The marketing-site foundation is being upgraded in PR #2.

### Dedicated academic-intent pages

| Page | Public route | Search intent |
|---|---|---|
| AI lesson planner | `/ai-lesson-planner.html` | AI lesson planning for lecturers |
| AI lecture notes | `/ai-lecture-notes.html` | Lecture-note preparation |
| AI presentation generator | `/ai-presentation-generator.html` | Academic slides and PowerPoint |
| Academic assessment tools | `/academic-assessment-tools.html` | Assessment and marking-guide preparation |
| For university lecturers | `/for-university-lecturers.html` | Lecturer-focused academic workspace |

Each page should contain a unique title and description, canonical URL, social metadata, meaningful page content, internal links, responsible-use guidance and appropriate WebPage structured data.

The homepage should describe the product accurately and expose all five pages through contextual internal links. Product documentation should link to the relevant use cases.

### Release gate

- Homepage and page JavaScript syntax passes.
- Structured-data JSON parses.
- Each page has unique metadata and the correct canonical URL.
- All product CTAs use the application host.
- Internal links resolve to repository files or valid page anchors.
- PWA cache includes the new pages and has a new cache version.
- CI validation passes.
- Mobile, tablet and desktop review is completed.
- Cloudflare Pages production deployment is confirmed.
- Public URLs and canonical tags are checked after deployment.

## 4. Technical SEO phase — only after website foundation is approved

1. Inspect the deployed site and confirm every intended public page is reachable.
2. Add a carefully scoped `robots.txt` that permits public marketing pages and references the canonical sitemap.
3. Create an XML sitemap containing only canonical, indexable marketing pages. Exclude the separate application, query-string variants, redirects, duplicate URLs and private/account routes.
4. Validate sitemap XML syntax, absolute HTTPS URLs, canonical consistency and HTTP response codes.
5. Check robots rules and sitemap accessibility from the public internet.
6. Verify the domain in Google Search Console.
7. Submit the sitemap and inspect key page indexing.
8. Verify the domain in Bing Webmaster Tools and submit the same sitemap.
9. Monitor indexing and fix discovered crawl, canonical, mobile or metadata issues.

Do not treat sitemap submission as a guarantee of indexing or ranking.

## 5. Free discovery platform phase

The following are the selected candidate platforms. Before submitting, verify the official submission route, current eligibility rules, free standard-listing conditions, required account and any paid upsell. If a platform requires payment for a normal listing, skip it.

| Candidate platform | Listing status | Submission status | Listing URL / notes |
|---|---|---|---|
| FutureTools | Recheck current free terms | Not started | Record official submission route |
| AI Tools Directory | Recheck free standard tier | Not started | Avoid paid review upgrades |
| AlternativeTo | Recheck listing rules | Not started | Create accurate software profile |
| SaaSHub | Recheck free listing rules | Not started | Add only genuine alternatives |
| The Next AI | Recheck free listing rules | Not started | No paid promotion |
| Product Hunt | Free launch candidate | Not started | Prepare a real product launch package |
| G2 | Recheck free basic profile | Not started | Collect genuine user reviews only |
| Futurepedia | Recheck submission terms | Not started | Skip paid-only submission |
| There's An AI For That | Recheck official submission terms | Not started | Do not assume free publication |
| Capterra | Recheck vendor listing eligibility | Not started | Avoid paid lead-generation commitments |
| TAIFY | Recheck official listing terms | Not started | Skip if free listing is unavailable |

For every approved listing, record:
- Date submitted.
- Exact product URL submitted.
- Listing description/version.
- Whether the listing is free.
- Approval or rejection status.
- Public listing URL.
- Referral traffic and registrations where measurable.

Never claim a listing is live until its public page is verified.

## 6. Product submission identity

Use consistent, accurate information across platforms:

- Product name: LECTURENEX
- Publisher: Davonium Technologies
- Marketing URL: https://www.lecturenex.davoniumtech.com/
- Direct application URL: https://lecturenex.davoniumtech.com/
- Audience: university lecturers, professors, college educators and academic instructors
- Core positioning: AI-assisted academic workspace
- Current pricing: Free access is available; Pro is upcoming and paid checkout is not currently available.
- Core use cases: course organisation, lesson planning, lecture notes, academic presentations, assessment preparation and an academic library.

Descriptions must be adapted to each platform's field limits and editorial rules. Do not paste identical keyword-stuffed text everywhere. Do not claim that citations are automatically verified or that AI makes final academic decisions.

## 7. Measurement and attribution

Use Google Search Console and Bing Webmaster Tools for search impressions, clicks, indexing and query performance.

Use consistent UTM parameters for directory referrals, for example:

```
https://www.lecturenex.davoniumtech.com/?utm_source=futuretools&utm_medium=directory&utm_campaign=global_discovery
```

Measure:
- Approved, publicly verified listings.
- Referral sessions by platform.
- Search impressions and organic clicks.
- Product CTA clicks.
- New registrations.
- Active lecturers and repeat usage.

Prioritise channels that bring relevant educators and actual product use.

## 8. Work sequencing

- **Stage A — Website foundation:** finish and verify PR #2.
- **Stage B — Technical SEO:** robots.txt, sitemap.xml, Google Search Console and Bing Webmaster Tools.
- **Stage C — Directory distribution:** submit to the selected 11 candidates only where the standard listing is genuinely free.
- **Stage D — Launch and community discovery:** prepare Product Hunt and other suitable free launch communities when the product presentation package is ready.
- **Stage E — Measurement and iteration:** review search queries, referrals, registrations and lecturer feedback; improve pages based on evidence.

The LECTURENEX application itself is a separate later workstream. Do not mix application feature development into the marketing-site release.

## 9. Current status

- [x] Confirm separate marketing website repository and production domain.
- [x] Add five academic-intent landing pages on the feature branch.
- [x] Add homepage and page-level structured data.
- [x] Add internal discovery links and documentation cross-links.
- [x] Include landing pages in the website PWA cache.
- [x] Extend website CI validation.
- [x] Update marketing-site documentation.
- [x] Obtain successful GitHub Actions validation for the website foundation.
- [x] Review and merge the marketing-site PR #2 into main (23 December 2026).
- [x] Confirm the owner-reported Cloudflare production deployment after merge; public URL checks remain to be independently recorded.
- [x] Audit robots.txt: it allows public crawling and references the canonical XML sitemap.
- [x] Update sitemap.xml to include all five SEO landing pages, the homepage, product documentation and the three public legal-information pages.
- [ ] Validate the deployed robots.txt and sitemap.xml over HTTPS and confirm every listed URL returns HTTP 200.
- [ ] Verify the domain in Google Search Console and submit the sitemap.
- [ ] Verify the domain in Bing Webmaster Tools and submit the sitemap / configure IndexNow.
- [ ] Start the free directory submission tracker and submit only where standard listings are genuinely free.
