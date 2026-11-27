# RZ Automate

Turborepo monorepo (bun workspaces). The site lives in `apps/web`: Astro with React islands, deployed to Cloudflare. Shared packages go in `packages/`.

```bash
bun install
bun run dev       # local dev server
bun run build     # turbo build; the site outputs to apps/web/dist/
cd apps/web && bun run preview   # serve the build with wrangler
bun run check     # type-check .astro and .ts files
bun run deploy    # turbo build, then wrangler deploy
```

Set `PUBLIC_SITE_URL` to override the production origin used for canonicals, the sitemap and Open Graph URLs.
