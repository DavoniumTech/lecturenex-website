# LECTURENEX — Official Marketing Website

The public marketing website for **LECTURENEX — Your Academic Workspace**, developed by Davonium Technologies.

## Domains

- Marketing website: https://www.lecturenex.davoniumtech.com/
- Academic workspace application: https://lecturenex.davoniumtech.com/
- Corporate website: https://www.davoniumtech.com/

The footer's “Developed by Davonium Technologies” attribution links to the corporate website.

These are separate destinations. All **Open workspace** calls to action must point to the application host, not back to the marketing website.

## Website experience

The marketing website is a single long-form page with anchored sections:

- Home and product introduction
- Academic workflow and features
- How it works
- Academic support and responsible AI use
- Free, Pro and Extended Pro plan overview
- Frequently asked questions
- About LECTURENEX
- Contact and support

Privacy, terms and browser-storage documentation are separate standalone pages:

- `/privacy.html`
- `/terms.html`
- `/cookies.html`

## Languages and accessibility

The interface includes English, Hausa, Arabic, Spanish, French and Simplified Chinese. Arabic switches the document to right-to-left direction. The site uses system fonts, responsive CSS, keyboard focus states and reduced-motion support.

## Installable website (PWA)

The site includes a web app manifest, install icons, a service worker and a small offline cache for the website shell and documentation pages. Visitors can use **Install app** when their browser supports installation. AI generation and the separate academic workspace still require internet access.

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

## Policy review

The public website policies describe the marketing website and distinguish it from the academic application. Before public launch, review the policy wording against the final hosting configuration and the application's actual data practices. The website policy pages are not a substitute for the application's in-app privacy notice or legal advice.

## Final release checks

- Verify all six translations with fluent speakers.
- Test all anchor navigation and standalone policy links.
- Test install and offline behaviour on Android Chrome and iOS Safari.
- Test mobile, tablet and desktop layouts.
- Verify the app link opens the non-`www` academic application.
- Confirm HTTPS, canonical URL, sitemap and Cloudflare Pages production deployment.
