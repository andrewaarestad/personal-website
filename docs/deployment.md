# Deployment Guide

The site is a statically rendered Next.js app deployed on **Vercel**. There is no database,
no runtime secrets and no migration step.

## How a deploy runs

```
Pull request → GitHub Actions "PR Checks" (format, lint, type-check, build, test)
             → Vercel preview deployment
Merge to main → Vercel production deployment
```

Vercel builds from the `apps/website` directory of the monorepo. The commands are declared in
[`vercel.json`](../vercel.json):

| Step    | Command                                                                                       |
| ------- | --------------------------------------------------------------------------------------------- |
| Install | `pnpm install --frozen-lockfile` (workspace root)                                             |
| Build   | `cd ../.. && pnpm -w run vercel-build` → `turbo run build --filter=@personal-website/website` |

The root `vercel-build` script is the stable entry point: change what the build does there,
not in the Vercel dashboard. If you ever change the command itself, check the project's
**Settings → Build and Deployment** in Vercel too, so the two never disagree.

Other project settings: Framework preset **Next.js**, Node **22.x**, pnpm version taken from
`packageManager` in the root `package.json`.

## Environments

| Environment | Trigger          | URL                                                                   |
| ----------- | ---------------- | --------------------------------------------------------------------- |
| Production  | Push to `main`   | `https://www.andrewaarestad.com` (the apex domain redirects to `www`) |
| Preview     | Any other branch | Unique `*.vercel.app` URL, behind Vercel authentication               |

`https://www.andrewaarestad.com` is the canonical origin; it is hard-coded as `SITE_URL` in
`apps/website/src/lib/site.ts` and used for canonical links, Open Graph, JSON-LD, the sitemap
and the RSS feed.

## Environment variables

| Name                | Required | Purpose                                                       |
| ------------------- | -------- | ------------------------------------------------------------- |
| `NEXT_PUBLIC_GA_ID` | No       | Google Analytics measurement ID. Analytics is off when unset. |

`NEXT_PUBLIC_*` values are inlined at build time, so changing one requires a redeploy.

## CI checks

[`.github/workflows/pr-checks.yml`](../.github/workflows/pr-checks.yml) runs `pnpm pr-check` on
every pull request to `main`. That single Turborepo run covers:

- `//#format:check`: Prettier over the whole repository
- `lint`: ESLint with the Next.js core-web-vitals and TypeScript rules, zero warnings allowed
- `type-check`: `tsc --noEmit`, after `build`, because it reads the route types `next build`
  writes to `.next/types` (run in parallel, the two raced and failed on half-written files)
- `build`: `next build`
- `test`: Vitest

The **All Checks Pass** job succeeds only if that run succeeded; make it the required status
check in branch protection.

Run the same thing locally before pushing:

```bash
pnpm pr-check
```

## Rolling back

Vercel keeps every deployment. To roll back production, open the project's **Deployments**
page, pick the last good production deployment and choose **Promote to Production** (or
**Instant Rollback**). Then revert the offending commit on `main` so the next deploy doesn't
reintroduce it.

## Troubleshooting

- **Build fails on Vercel but passes locally:** run `pnpm install --frozen-lockfile && pnpm -w run vercel-build`
  from a clean checkout; a lockfile out of sync with `package.json` is the usual cause.
- **Content registry error at build time:** `src/content/index.ts` validates
  `src/content/registry.ts` when the module loads and fails the build with a list of problems.
  Fix the entry it names; see [publishing.md](./publishing.md).
