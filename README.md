# Halfday — launch site

The launch site for Halfday, the day rate calculator for freelancers. Design direction F, "Ledger": the calculator is a spreadsheet, the result prints on a receipt, How it works is a ledger, quotes get stamped on an invoice.

Built with Next.js 16, blog content from Sanity, hosted on Cloudflare Workers (via OpenNext).

## Pages

| Route | What |
|---|---|
| `/` | Hero (100vh), calculator, How it works, quote checker, pricing, FAQ |
| `/blog`, `/blog/[slug]` | Blog, from Sanity (shows a sample post until Sanity is connected) |
| `/privacy` | Privacy policy (placeholder) |
| `/studio` | Sanity Studio, where the blog is edited |

## Run it on your computer

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Connect Sanity (the blog)

1. Sign in at sanity.io and create a project (dataset: `production`, public).
2. Put its project ID in `.env.local` as `NEXT_PUBLIC_SANITY_PROJECT_ID`.
3. In sanity.io/manage > API > CORS origins, add `http://localhost:3000` and your live address, with "Allow credentials" ticked.
4. Open `/studio`, sign in, publish a post. It appears on `/blog` straight away.

## Deploy to Cloudflare

Connect the GitHub repo in the Cloudflare dashboard: Workers & Pages > Create > Import a repository.

- Build command: `npx opennextjs-cloudflare build`
- Deploy command: `npx opennextjs-cloudflare deploy`
- Preview command (every branch except `main`): `npx wrangler preview`
- Domain: only `halfday.marciacerejo.me` (set in `wrangler.jsonc`). Branch Previews get `<branch>.halfday.marciacerejo.me`, so `staging` is at https://staging.halfday.marciacerejo.me. The workers.dev address is off.
- Build variables: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SITE_URL`

## Staging

Changes go on the `staging` branch first. Push it, check the change on https://staging.halfday.marciacerejo.me (search engines are told not to index it), then merge into `main`.

## Secrets

`.env.local` and `.dev.vars` are git-ignored. Only `.env.example` (no real values) is committed. The site needs no API tokens: the Sanity project ID and dataset are public.
