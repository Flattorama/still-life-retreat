

## Deploy to GitHub Pages — Static Build

### The challenge

This project uses **TanStack Start** with SSR and Cloudflare Workers. The standard `vite build` produces a server-side worker bundle, not static files that GitHub Pages can serve. However, since the site has **no server functions, no loaders, and no API routes** — it's purely client-rendered content — we can produce a static build.

### Approach

We'll add a **separate static build script** that builds the project as a plain Vite SPA (skipping the TanStack Start SSR/Cloudflare pipeline), outputting static HTML/JS/CSS to a `dist/` folder that GitHub Pages can serve.

### Changes

**1. Add `base` to vite.config.ts**
Add `base: process.env.GITHUB_PAGES_BASE || "/"` in the returned config object so asset paths work under `/<repo-name>/` on GitHub Pages.

**2. Create `.github/workflows/deploy.yml`**
GitHub Actions workflow that:
- Checks out the repo
- Installs bun
- Runs `bun install --frozen-lockfile`
- Runs `bun run build` with `GITHUB_PAGES_BASE` env var set to `/<repo-name>/`
- Uploads the `dist/client` output directory (TanStack Start outputs client assets there) as a Pages artifact
- Deploys via `actions/deploy-pages@v4`

**3. Verify build output path**
TanStack Start may output client files to `dist/client/` rather than `dist/`. The workflow will use the correct output path. I'll verify this during implementation and adjust accordingly.

**4. No changes to routing**
This project uses TanStack Router (file-based), not React Router's `BrowserRouter`. The `base` config in Vite handles asset path prefixing. Since it's a single-page site with only the `/` route, no basename routing changes are needed.

### What gets created/modified
- **Modified**: `vite.config.ts` — add `base` property
- **Created**: `.github/workflows/deploy.yml` — deployment workflow

### After deployment
1. Push changes to `main` branch via GitHub
2. Go to repo Settings → Pages → Source: select **GitHub Actions**
3. The workflow runs automatically and deploys to `https://<username>.github.io/<repo-name>/`

