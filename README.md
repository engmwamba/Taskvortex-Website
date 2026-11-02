# YOUR BRAND — Work from Anywhere (frontend demonstration)

A responsive, multi-page freelance-work platform built with **Next.js App Router**, **React**, **TypeScript**, **Tailwind CSS**, **Lucide**, and **Framer Motion**. Its composition and section order are informed by Eagle Web Commerce, with independent text, independent generated artwork, and a brand configured as `YOUR BRAND`.

> **Status: demonstration frontend only.** No jobs, payments, withdrawals, email subscriptions, KYC workflows, account creation, or messages are operational. Do not use this as a live employment or payment platform without the integrations, legal review, security validation, and operator configuration described below.

## Install and run

Requirements: Node.js 20.9+ (22 LTS recommended), npm, access to npmjs.org.

```bash
cp .env.example .env.local
npm install
npm run dev
# Visit http://localhost:3000 (use -- --port 3001 if port 3000 is occupied)
```

Check production readiness:

```bash
npm run typecheck
npm run build
npm run lint
npm run start
```

Do not assume the dev server's default port is free; check with `lsof -nP -iTCP:3000 -sTCP:LISTEN` (macOS) or `ss -tlnp` (Linux) first. Do not stop unrelated processes. `.env.local` is ignored by Git.

## Pages

| Route | Description |
|---|---|
| `/` | Full landing page, fourteen sections in reference order |
| `/login` | Demo-only login form with client validation |
| `/register` | Demo-only account form, password confirmation and policy links |
| `/membership` | Four configurable example pricing tiers |
| `/jobs` | Example work-category browser; no live job offers |
| `/how-it-works` | Six-step guide and work-process preview |
| `/blog` | Sample articles |
| `/blog/[slug]` | Individual articles, generated statically |
| `/contact` | Validated but unsent demo form |
| `/privacy` | Demonstration privacy notice |
| `/terms` | Demonstration terms |

## Customize

- `src/config/site.ts` — brand name, description, site origin, contact and capability status.
- `src/data/plans.ts` — example membership tiers, descriptions, benefits and sample USD prices. No checkout is implemented.
- `src/data/content.ts` — work cards, steps, FAQ and demo counters.
- `src/data/articles.ts` — announcements and articles.
- `tailwind.config.ts` and `src/app/globals.css` — primary color palette, spacing and components.
- `public/images/` — local optimized WebP assets. Generated independently for this prototype.

Never switch a capability flag to `true` until its real backend is built and authorized; flags currently describe future scope, not operational feature toggles.

## Image provenance

The main freelancer photo was **generated specifically for this project** rather than copied from the reference. The five secondary thumbnail/preview assets are crops of a separate generated original concept image, not source-site assets or third-party hotlinks. All image files live in `public/images/` and are saved as optimized WebP. Replace with separately commissioned, appropriately licensed original photography as needed; confirm any downstream image-generation use rights that apply to your deployment.

## UX and accessibility

Responsive layouts for widths from 320px to 1440px+, keyboard-accessible mobile navigation, labels and inline form errors, `aria-expanded` accordion controls, responsive `next/image` with alt text, motion that respects reduced-motion preference, SEO metadata, and `noindex` until the operator is ready to launch.

## Required before launch

1. Real, secured authentication with server-side validation, CSRF/session controls, password hashing and rate limiting.
2. Verified users, consent-based KYC using an approved provider with adequate protection for identity data.
3. Secure job sourcing and posting, assignment state transitions, review, audit trail and anti-fraud controls.
4. A vetted payment and withdrawal backend; documented providers, fees, settlement rules, reconciliation, refunds and account protections.
5. Verified membership entitlements and commercial terms — no guessed prices or job-access claims.
6. Production support email, social accounts, contact delivery, and opt-in newsletter processing.
7. Approved privacy policy, terms, data retention and marketing language; remove sample counters and placeholder content.
8. Tests (unit, integration, accessibility, browser E2E), performance checks and review of security headers.
9. Set `robots.index` to `true` only after the platform is valid for public discovery.

## Verification in this workspace

Reference site's public section order and textual composition were inspected. The container used for artifact preparation has no outbound DNS access to the npm registry, so dependencies cannot be installed and `next build`/Playwright visual testing **cannot be truthfully confirmed here**. Run the commands above in a networked environment, address any environment-specific issues and compare reference/current screenshots at 1440, 1024, 768, 390 and 320px before deployment.
