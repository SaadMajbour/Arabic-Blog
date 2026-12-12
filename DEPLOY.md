# Deploying

**Live site:** https://arabic-blog.pages.dev
**Cloudflare:** Pages project `arabic-blog`, deployed by direct upload.

## How updates go live

The site is uploaded from a local machine with Cloudflare's `wrangler` tool rather than built by
Cloudflare from GitHub.

```
git push                # keep GitHub up to date
npm run deploy          # builds the site and uploads dist/ to Cloudflare Pages
```

`npm run deploy` runs `astro build` and then
`npx wrangler pages deploy dist --project-name arabic-blog --branch main`.
The first time on a new computer, wrangler opens a browser to sign in to Cloudflare (`npx wrangler login`).

## Optional: build from GitHub instead

Cloudflare can rebuild on every push if its GitHub app is authorised by the GitHub account that owns this repo.
In Cloudflare, create a Pages project from Git with: framework preset **Astro**, build command
`npm run build`, output directory `dist`, environment variable `NODE_VERSION=22`.

## Custom domain (optional)

Pages project → **Custom domains** → **Set up a custom domain**. Then update the URL in
`astro.config.mjs` (`site`), `src/site.config.ts` (`site.url`) and `public/robots.txt`, and redeploy.

## Notes

- pandoc is only needed to re-convert the .docx files (`npm run convert`); the Markdown in
  `src/content/articles/` is committed.
- Do not run `wrangler deploy` (without `pages`): it converts the project into a Worker and rewrites
  `astro.config.mjs` and `package.json`.
