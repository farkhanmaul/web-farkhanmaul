# Deployment & Rollback Procedure — farkhanmaul.id

## Architecture
- **Source repository:** `https://github.com/farkhanmaul/web-farkhanmaul` (branch `main`)
- **Hosting:** Cloudflare Pages project `farkhanmaul-web` (`farkhanmaul.id` + `www.farkhanmaul.id`)
- **Quality Gate:** GitHub Actions (`Build, Audit & Deploy`) runs `astro check`, `astro build`, `check-budget.mjs`, `check-site.mjs`, `npm audit`, Lighthouse CI, and post-deploy `audit:live`.

## Standard Production Deployment
```bash
npm ci
npm run verify
set -a && source ~/.config/cloudflare/api.env && set +a
npx wrangler@4 pages deploy dist --project-name=farkhanmaul-web --branch=main
npm run audit:live
```
*(Or push to `main` once `CLOUDFLARE_API_TOKEN` & `CLOUDFLARE_ACCOUNT_ID` are configured in GitHub Actions Secrets.)*

## Rollback Procedures

### Option A — Instant Rollback via Cloudflare Pages Dashboard (< 15 seconds)
1. Open **Cloudflare Dashboard → Workers & Pages → `farkhanmaul-web` → Deployments**.
2. Locate the last known healthy production deployment.
3. Click **`...` → Rollback to this deployment**.
4. Verify production immediately: `npm run audit:live`.

### Option B — Git Revert Rollback (Source-of-Truth Safe)
```bash
git log --oneline -n 5
git revert <BAD_COMMIT_SHA>
git push origin main
npm run verify
npx wrangler@4 pages deploy dist --project-name=farkhanmaul-web --branch=main
npm run audit:live
```

## Backup Procedure
- Primary source & full history: GitHub (`farkhanmaul/web-farkhanmaul`).
- Offline mirror bundle (run periodically if desired):
  ```bash
  git bundle create farkhanmaul-web-backup-$(date +%Y%m%d).bundle --all
  ```
