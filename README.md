# Ahmet Nishefci — Full-Stack & AI Engineer

A dark, product-focused portfolio built with Next.js App Router, React and TypeScript. The homepage is statically prerendered; navigation and the contact form are the only interactive client components. Styling uses plain CSS with semantic design tokens. There is no animation framework, UI library, global state store, database or CMS.

## Run locally

Use Node 22 (at least 22.13; `.nvmrc` selects the 22.x line).

```sh
npm ci
npm run dev
```

The site renders and builds without email credentials. To enable email delivery, copy `.env.example` to `.env.local` and configure:

| Variable         | Purpose                                           |
| ---------------- | ------------------------------------------------- |
| `RESEND_API_KEY` | Server-only Resend API key                        |
| `CONTACT_FROM`   | Sender on a domain verified in Resend             |
| `CONTACT_TO`     | Recipient; defaults to `ahmetnishefcii@gmail.com` |

The default `onboarding@resend.dev` sender is for Resend account testing and is subject to its recipient restrictions. Set a verified sender before using the public contact form. Credentials must never use a `NEXT_PUBLIC_` prefix.

## Content and assets

- `content/site.ts`: identity, navigation, social links, canonical URL, résumé path.
- `content/projects.ts`: exactly three products: Wave Nearby, CareFree, Blue eSIM.
- `content/experience.ts`: employment history and four engineering capability groups.
- `components/`: server-rendered sections, with client navigation and contact form.
- `app/globals.css`: design tokens, responsive layouts and reduced-motion handling.
- `actions/sendEmail.ts`: server action, hashed sender limits and environment configuration.
- `lib/contact.ts`: validation, bounded rate limiting and a small typed Resend HTTP adapter.
- `public/projects/`: optimized images served to visitors.
- `assets/source-images/`: preserved original screenshots and portrait, outside the public web root.

Wave uses an original CSS illustration of proximity, not a fabricated app screenshot. To replace it, add an authentic screenshot under `public/projects/` and set the Wave project's `image` property with its dimensions and useful alt text. The visual component already handles this slot. Do not substitute AirPop screenshots: it is a different product.

The existing résumé PDF is unchanged and labeled as a previous edition. Replace `public/Ahmet_Nishefci_-_Software_Engineer.pdf` with the updated document, then remove the previous-edition note in `components/about.tsx`. If the filename changes, update `content/site.ts` and the résumé smoke test.

Images were resized and encoded as WebP using Sharp. CareFree is 1600×765 (128KB), Blue eSIM 1600×794 (45KB), and the portrait 320×400 (8KB). Next Image serves responsive variants with explicit sizes. The design uses system fonts, so builds do not depend on a font provider and visitors make no font requests.

## Contact behavior

Both validation and delivery execute on the server. Email addresses are checked for local/domain structure and length; messages are trimmed and must contain 10–5,000 characters. Plain-text emails avoid HTML injection. Provider error bodies and credentials are never returned to visitors. Delivery has a 12-second timeout; only a successful response containing a message ID is treated as success.

The browser clears the form only after success, preserves input on errors, announces feedback and focuses field errors. During submission the fields are read-only to avoid clearing edits made after the request started. Without JavaScript, the form controls are hidden and a direct email fallback remains visible. The form declares POST so message fields cannot fall back to a native GET submission in the URL.

A honeypot and per-process limits (three attempts per sender and thirty total per ten minutes) provide basic spam resistance. These limits are bounded in memory, expire, and store hashed sender keys. They reset on restart and are not shared between serverless instances. For stronger distributed protection, configure hosting-level rate limiting; the application does not claim these limits are a global abuse barrier.

## Validation

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

The Playwright suite starts the production server on port 3100 with email credentials explicitly unset, so it cannot send real emails. It covers 320, 375, 430, 768, 1024, 1440 and 1920px widths, horizontal overflow, project imagery, active navigation, keyboard use, reduced motion, form failures, no-JavaScript content, missing-page navigation, SEO routes and axe accessibility checks. Full-page screenshots are written to ignored `test-results/` paths. For an existing compatible Chromium binary, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE`.

The GitHub Actions workflow runs these checks on pushes and pull requests. No deployment workflow is included.

## Deployment

Deploy as a Next.js application on Vercel or another Node-capable host, using Node 22, `npm ci`, and `npm run build`. Self-hosted startup is `npm start`. Although page content is prerendered, the contact Server Action requires a server runtime; do not configure a static export.

Canonical identity is `https://ahmet-nishefci.vercel.app/`. Metadata includes Open Graph and Twitter images, a sitemap, robots, a monogram favicon, and Person/WebSite structured data. Update `content/site.ts` when moving domains.

### Migration verification

The completed migration uses Next.js 16.3.5, React/React DOM 19.2.8, TypeScript 5.9.3 and matching Next ESLint configuration. Sharp is updated to 0.35.4. The dependency graph and npm lockfile are coherent, and the production build succeeds.

Next.js 16.3.5 was verified as the current stable release on September 14, 2026. The dependency audit reports zero known vulnerabilities after updating Sharp and compatible transitive tooling dependencies. Repeat the audit when deploying, since advisories change over time.

Lint, TypeScript, eight contact unit tests, the production build and all fourteen Chromium browser tests pass. Browser coverage includes seven widths from 320 to 1920px, navigation, image loading, keyboard/reduced-motion behavior, form validation and failure preservation, no-JavaScript fallback, 404 recovery and SEO routes. Axe reports no violations of the tested WCAG A/AA rules at 375 and 1440px; this is an automated check, not an accessibility certification. Responsive screenshots were also visually reviewed. Actual email delivery requires configured credentials and was not exercised. No Lighthouse score is claimed.

The pre-redesign Git commit is `ecb7bd9391e221c3c507b151b34a2e3ec622f542`. A complete tracked-file checkpoint was also saved locally at `/private/tmp/portfolio-before-redesign.tar`; Git history is the durable recovery source.
