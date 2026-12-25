# kikta.org

Personal profile site for **Keith Kikta**, built with [Astro](https://astro.build/) and configured for static deployment on **Cloudflare** (Workers Static Assets or Cloudflare Pages).

## Development

```bash
npm install
npm run dev
```

## Build & Type Check

```bash
npm run check
npm run build
```

## Deploying to Cloudflare

### Option 1: GitHub Actions (Recommended)

Pushes to `main` (and manual runs via **Actions → Build & Deploy to Cloudflare**) automatically run `npm run check`, `npm run build`, and deploy `dist/` to Cloudflare Workers Static Assets using `wrangler.jsonc`. Pull requests run the type-check and build without deploying.

Add two repository secrets under **Settings → Secrets and variables → Actions**:

- `CLOUDFLARE_API_TOKEN` — Cloudflare API token created with the **Edit Cloudflare Workers** template (include **Zone → Workers Routes: Edit** for the `kikta.org` custom domain).
- `CLOUDFLARE_ACCOUNT_ID` — Your Cloudflare Account ID (found in the Cloudflare dashboard URL or Workers & Pages sidebar).

### Option 2: Manual Deploy via Wrangler

`wrangler.jsonc` is preconfigured for `kikta.org` and `www.kikta.org`:

```bash
npx wrangler login
npm run deploy
```

### Option 3: Cloudflare Pages (Git integration)

Connect this repo in the Cloudflare dashboard with:

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Custom domain:** `kikta.org`

## Editing Content

All profile copy, accomplishments, companies, stack items, writing links, and social URLs live in `src/data/site.ts`.
