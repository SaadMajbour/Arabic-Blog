# Deploying to Cloudflare Pages

The site is fully static. Cloudflare builds it from GitHub on every push.

## 1. Put the code on GitHub

If the repo is not on GitHub yet, create an **empty public repo** (this project uses `SaadMajbour/Arabic-Blog`) at <https://github.com/new>, then from this folder:

```
git remote add origin https://github.com/SaadMajbour/Arabic-Blog.git
git push -u origin main
```

## 2. Connect it to Cloudflare Pages

1. Sign in at <https://dash.cloudflare.com> → **Workers & Pages** → **Create** → **Pages** tab → **Connect to Git**.
2. Authorise GitHub and pick the `Arabic-Blog` repository → **Begin setup**.
3. Build settings:
   - **Project name:** `arabic-blog` (this gives `https://arabic-blog.pages.dev`)
   - **Production branch:** `main`
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variable (optional but recommended):** `NODE_VERSION` = `22`
4. **Save and Deploy.** The first build takes about a minute. Every later `git push` redeploys automatically.

## 3. Optional: custom domain

1. In the Pages project → **Custom domains** → **Set up a custom domain** → enter it (e.g. `almidad.example.com`) and follow the DNS prompt.
2. Update the URL in **two places** so canonical links, Open Graph and the sitemap point at it, then push:
   - `astro.config.mjs` → `site`
   - `src/site.config.ts` → `site.url`
   - and the `Sitemap:` line in `public/robots.txt`

If you chose a different Pages project name, update those same three places to `https://<name>.pages.dev`.

## Notes

- pandoc is **not** needed on Cloudflare: the Markdown in `src/content/articles/` is committed. Only re-run `npm run convert` locally if a .docx changes.
- The 404 page (`dist/404.html`) is picked up by Cloudflare Pages automatically.
