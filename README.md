# __PROJECT_NAME__

Public website for __COMPANY_NAME__. Built with Next.js and deployed to Cloudflare Workers through OpenNext.

## Edit the content

Almost everything a visitor reads is in [`src/data/site.ts`](src/data/site.ts): name, tagline, services, stats, contact details and social links. Brand colours are the variables at the top of [`src/app/globals.css`](src/app/globals.css). Swap `public/favicon.svg` for the real logo.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev          # http://localhost:3000
```

Preview the Cloudflare build before deploying:

```bash
npm run cf:preview
```

## Deploy

Every push to `main` deploys through `.github/workflows/deploy.yml` once these repo secrets exist:

| Secret | Where to find it |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Cloudflare → My Profile → API Tokens → "Edit Cloudflare Workers" template |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare dashboard, right-hand sidebar |

Optionally add a repo **variable** `SITE_URL` (e.g. `https://example.com`) for correct sitemap links.

To deploy by hand: `npx wrangler login` then `npm run cf:deploy`.

### Custom domain

Add the domain to Cloudflare, then uncomment the `routes` block in `wrangler.jsonc`.

## Project layout

```
src/
  app/            pages (home, about, contact), sitemap, robots
  components/     Header, Footer, ContactForm
  data/site.ts    all site copy
public/           images and favicon
```
