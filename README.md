# Songth

AI-native, multi-tenant B2B SaaS. This repo is the foundation on which the
product's vertical slice ships.

- **Live URL (skeleton):** https://will-gabia.github.io/songth/
- **Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · React 19
- **CI:** GitHub Actions — lint + typecheck + build on every push/PR.
- **Deploy:** GitHub Actions → GitHub Pages (interim). Production target is
  Vercel once a token/connect is available — see _Deploy targets_ below.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script             | Does                          |
| ------------------ | ----------------------------- |
| `npm run dev`      | Local dev server              |
| `npm run build`    | Production build              |
| `npm run lint`     | ESLint (next/core-web-vitals) |
| `npm run typecheck`| `tsc --noEmit`                |

## Deploy targets

The app runs on two targets, toggled by `DEPLOY_TARGET`:

- **GitHub Pages** (`DEPLOY_TARGET=pages`) — static export under a repo
  basePath (`/songth`). This is the current interim host so we have a real
  URL + green pipeline today. Static export means **no SSR / API routes /
  server auth** — fine for the skeleton, not for the product.
- **Server / Vercel** (default) — standard Next.js build, no basePath. This
  is the intended production target. Moving there is a config flip in
  `next.config.ts` plus connecting the repo (Vercel GitHub App or a
  `VERCEL_TOKEN` in CI) — no application rewrite.

**Open items for CEO (SON-4):**

1. **Repo privacy** — public today so Pages works without a paid plan. Flip to
   private before real code/secrets land (pairs with the Vercel move).
2. **Vercel connect** — provide a `VERCEL_TOKEN` (or connect the repo in the
   Vercel dashboard) to promote the production deploy off the Pages skeleton.
