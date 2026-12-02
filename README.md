# Chairul Rozikin

A concise personal profile built with Svelte 5, SvelteKit 3, TypeScript, and scoped CSS. The dark design includes selected experience, expertise, credentials, and contact links. Fonts are self-hosted; the site makes no third-party font requests.

## Local development

Use Node 24 (see `.nvmrc`) and npm.

```sh
nvm use
npm ci
npm run dev
```

Open the local URL printed by Vite.

```sh
npm run check   # Svelte and TypeScript diagnostics
npm run build   # Prerender the static site to build/
npm run preview # Preview the production build
```

## Content and design

- Edit `src/lib/profile.ts` to update profile facts, expertise, experience, and credentials.
- Edit `src/routes/+page.svelte` to change the page composition and introductory copy.
- Edit `src/routes/site.css` to change the layout, colors, typography, and responsive styles.
- The decorative SVG data-flow diagram is in `src/lib/components/DataFlow.svelte`. It respects reduced-motion preferences.
- Update the current role and credentials when they change. The copyright year reflects the most recent build.

The supplied CV is private reference material. Its filename is ignored by Git, it is outside `static/`, and it is not included in the deployment artifact. The published summary excludes the phone number, exact location, and credential IDs. Contact uses email and LinkedIn links; no backend or form service is required.

## GitHub Pages

This checkout is prepared for the account site at `https://irulchazi.github.io/`, with an empty base path. The `source` branch holds ongoing work; `master` is the default branch and deployment target.

1. Merge website changes from `source` into `master` in the `irulchazi/irulchazi.github.io` repository, retaining `.gitignore` so the CV stays local.
2. In the repository, choose **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Under **Settings → Environments → github-pages**, ensure deployment branch rules allow `master`.
4. Push to `master`, or run **Deploy to GitHub Pages** from the Actions tab with `master` selected.

The workflow installs from the lockfile, checks Svelte/TypeScript, builds the site, and deploys only `build/`. Pull requests run the checks and build without deploying. No personal access token or third-party hosting account is needed; deployment uses the workflow's scoped GitHub token.

The static adapter prerenders the homepage, preserving content when JavaScript is disabled. `static/404.html` provides a standalone error page for GitHub Pages. Search metadata includes the canonical URL, Open Graph tags, robots.txt, and sitemap.xml.

If moving to a different domain, update `profile.url` in `src/lib/profile.ts`, `paths.origin` in `vite.config.ts`, and the URLs in `static/robots.txt` and `static/sitemap.xml`. A project site hosted below a repository path also needs that base path in the SvelteKit configuration and matching 404-page links.
