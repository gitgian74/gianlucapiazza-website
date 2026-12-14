# Website Tracking

## Current Baseline

- Hosting: Vercel project `gianlucapiazza-website`
- Repository: `https://github.com/gitgian74/gianlucapiazza-website.git`
- Framework: Vite + React
- Analytics implementation: `@vercel/analytics/react`
- Privacy mode: consent-gated analytics and marketing categories
- GA4 implementation: `src/components/shared/GoogleAnalytics.jsx`
- Optional Meta Pixel implementation: `src/components/shared/MetaPixel.jsx`

## What Is Active In Code

- Page views are tracked through Vercel Web Analytics.
- The cookie banner stores separate analytics and marketing choices in `localStorage`.
- Existing legacy `accepted` choices are treated as analytics-only, not marketing consent.
- Vercel Web Analytics is not loaded until the user accepts analytics measurement.
- GA4 can be enabled by setting `VITE_GA_MEASUREMENT_ID=G-...`.
- GA4 is not loaded until the user accepts analytics measurement in the banner.
- GA4 page views are sent manually on React route changes.
- Current GA4 Measurement ID: `G-7DW4MMZWP3`.
- Current GA4 stream: `MonsterInsights - http://gianlucapiazza.com` (`5973238822`).
- Meta Pixel can be enabled by setting `VITE_META_PIXEL_ID`.
- Meta Pixel is not loaded until the user accepts separate marketing consent.
- Meta Pixel sends `PageView` manually on React route changes when configured and consented.
- Current Meta dataset / Pixel ID: `4010642649069254` (`GP & Partners Website`).

## Business Events

The site sends client-side events to Vercel Analytics and GA4 only after analytics consent.
Meta receives the mapped `Lead` event only after marketing consent.

| Event | Meaning | GA4 key event? |
|---|---|---|
| `contact_form_start` | User starts filling the contact form | No |
| `contact_form_submit` | Contact form submission attempt | No |
| `contact_form_success` | Contact form accepted by the backend | Yes |
| `generate_lead` | GA4 recommended lead event after successful contact form submission | Yes |
| `contact_form_error` | Contact form server/network error | No |
| `book_call_click` | Click on any link to /contact (header, footer, service pages), or on a link to the `#contatto` anchor (the single home CTA, which scrolls to the contact form at the bottom of the home). Sent by `ConversionTracker.jsx`, GA4 only. The booking calendar was removed in block 4 (proposal §4.3) | **Yes** |
| `contact_click` | Click on a `mailto:` link to the contact email, GA4 only; not sent on the privacy pages | Yes, optional |
| `book_call` | Legacy event from the home and guide CTAs, so it is **not** a clean conversion. Since block 4 the contact form no longer sends it (no booking calendar) | No |
| `cta_click` | Contact/service CTA click. Service pages send `cta_id: service_page_contact` with `service_id` and `placement: service_page_hero` (button in the page header) or `service_page` (button in the body); the Services index sends `services_bottom_contact` (the button inside the Problem solving card, `services_problem_solving_contact`, was removed in design phase 4: one CTA per page); the six market area pages send `cta_id: market_area_contact` with `area_id` and `placement: market_area_hero` (button in the page header) or `market_area_page` (button at the bottom); About sends `about_hero_contact` (button) and `about_hero_projects` (link to the Experience page); Experience (/projects) sends `projects_contact`; the FAQ page sends `faq_contact` | No |
| `navigation_click` | Header/footer/mobile navigation click | No |
| `social_click` | Click to LinkedIn, Instagram, or Facebook | No |
| `seo_path_click` | Click from the Services index, the service pages (service 1 guides) or the SEO pages to a guide; on the production site service page, click to the California or Texas market area page (`placement: service_page_areas`) | No |
| `service_card_click` | Click on one of the four service area cards, on the home (`placement: home_areas`), on the Services index (`placement: services_index`), on a market area page (`placement: market_area_page`, with `area_id`), on the About page (`placement: about_page`) or on a group title of the FAQ page (`placement: faq_page`) | No |
| `language_switch` | Language toggle | No |

The `market_research_*` events (AI Market Research page) no longer fire: the page was removed with a 301 to the US sales channel service (block 2, December 2026). The event names stay in `analyticsEvents.js` so older GA4 reports keep their labels.

The 12 city pages (/mercati/miami, /en/mercati/miami, …) were replaced by six market area pages (block 3, December 2026): /mercati/florida ↔ /en/markets/florida, texas, california, tri-state, nevada and /mercati/caraibi ↔ /en/markets/caribbean. The old city URLs have a 301 to their area (Chicago and Boston to the Services index). `landing_scroll_75` keeps `page_group: market_landing` for the area pages, so GA4 reports on that group continue.

The contact form is one component (`src/components/shared/ContactForm.jsx`) used both on /contact and in the `#contatto` section at the bottom of the home: same endpoint, same events and parameters. The home copy adds `placement: home_contact` to the form events and, since block 4, the Contact page adds `placement: contact_page`, so GA4 can tell the two apart.

Block 9 (14 December 2026): fifth service page "Project Management Contract & Furniture" (/services/project-management-contract-furniture, /en/services/project-management-contract-furniture), `service_id: us_pm_contract_furniture` in `service_card_click` and `cta_click`. The contact form now has first name, last name, mobile phone and an optional WhatsApp consent box; no new event and no new parameter was added. Form events never carry field values: only `field_name` (the name of the first field touched, for example `firstName`), `has_company` (true/false) and `message_length_bucket` (short/medium/long). A submit that fails the form validation sends no request and no submit event.

Block 4 (December 2026): new FAQ page (/faq, /en/faq) collecting the FAQ of the four service pages; /contatti has a 301 to /contact; /blog stays a real 404, and the 404 page links to Services, FAQ and Contact.

Recommended GA4 key events for first reporting cycle (to be marked by the GA4 property owner, not by code):

1. `generate_lead` (form submitted and accepted by the backend)
2. `book_call_click` (intent: click on a contact CTA)
3. `contact_form_success` (fires at the same moment as `generate_lead`: mark only one of the two for ads, to avoid double counting)

All events need analytics consent. Without consent nothing is sent, so GA4 counts are a lower bound.

## What Is Not Active

- Google Ads tags
- TikTok Pixel
- Retargeting or profiling cookies

Google Ads and TikTok tags require updated policy text, account credentials, and explicit approval before activation.
Meta Pixel is configured in code and Production env; it fires only after marketing consent.

## Account Status / Blockers

- Meta dataset `GP & Partners Website` was created in Meta Business and connected to ad account `901526586292526`.
- Google Ads on `mail@gianlucapiazza.com` currently shows no Ads account.
- Google Search Console for `sc-domain:gianlucapiazza.com` is not verified. The open verification flow requests Cloudflare DNS authorization, which should only be started with explicit approval.
- Local `.env` contains `VITE_GA_MEASUREMENT_ID` and `VITE_META_PIXEL_ID`.
- Vercel Production contains `VITE_GA_MEASUREMENT_ID` and `VITE_META_PIXEL_ID`.
- `.env.example` documents the required public client variables for GA4 and Meta Pixel.

## Production Readiness Checklist

1. Enable Web Analytics in the Vercel dashboard for `gianlucapiazza-website`.
2. Deploy the commit containing `@vercel/analytics/react`.
3. Open the production site without blockers and verify `/_vercel/insights/script.js` loads.
4. Navigate across at least two pages.
5. Confirm page views appear in Vercel Analytics after analytics consent.
6. Test banner decline flow: click `Rifiuta` / `Reject`, reload, and confirm analytics and marketing scripts are not loaded.
7. Test marketing flow after `VITE_META_PIXEL_ID` is configured: click `Accetta tutto` / `Accept all`, navigate pages, and verify Meta `PageView` in Events Manager.

## Meta Pixel Activation Steps

1. Confirm `VITE_META_PIXEL_ID=4010642649069254` is present in the target environment.
2. Redeploy production after any env change.
3. Visit the site in a clean browser session, choose `Accetta tutto`, and verify `PageView` in Meta Events Manager.

## Search Indexing Checklist

1. Deploy `public/robots.txt` and `public/sitemap.xml`.
2. Verify `https://gianlucapiazza.com/robots.txt` returns only plain text, not the React app fallback.
3. Verify `https://gianlucapiazza.com/sitemap.xml` returns XML and includes the public routes.
4. Submit `https://gianlucapiazza.com/sitemap.xml` in Google Search Console.
5. Use URL Inspection in Search Console for `/`, `/services`, `/projects`, and `/contact`.
6. Monitor indexed pages and query impressions weekly before planning content changes.

## PM Orchestrator Notes

The `website-product-pm` agent can inspect this repository locally for tracking code, privacy text, and data quality tasks. It must not push, deploy, connect external accounts, or add advertising pixels without explicit approval.

### Pending PM Task: Company LinkedIn

- Add the GP & Partners LinkedIn company page to the site social/contact surface, not only Gianluca's personal LinkedIn profile.
- Company page: `https://www.linkedin.com/company/gp-and-partners/`
- Decide placement across footer, contact page, social links, and any GP & Partners brand blocks so personal and company profiles are clearly distinguished.
