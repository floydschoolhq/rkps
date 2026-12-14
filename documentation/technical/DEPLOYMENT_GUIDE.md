# Build and Deployment Guide — RKPS Website

**Document Version:** 1.0.0  
**Generation Date:** 2026-12-15  
**Source Documentation:** Companion to [TECHNICAL_DOCUMENTATION.md](./TECHNICAL_DOCUMENTATION.md)

---

## 1. Build System & Verified Output

- **Build Tool:** Vite `8.3.8` (Rolldown bundler)
- **Build Command:** `npm run build` (run inside `main/`)
- **Output Directory:** `main/dist/`

### Observed Production Build Metrics (Verified 2026-12-15)
Running `npm run build` inside `main/` completed in **`4.02s`** (`2170` modules transformed, exit code `0`):
- **Entry HTML:** `dist/index.html` — `0.96 kB` (`0.55 kB` gzip)
- **Entry JS Bundle:** `dist/assets/index-*.js` — `523.09 kB` (`170.22 kB` gzip) *(triggers Vite's `> 500 kB` warning)*
- **Main CSS:** `dist/assets/index-*.css` — `88.08 kB` (`15.14 kB` gzip)
- **Gallery CSS:** `dist/assets/GalleryPage-*.css` — `2.98 kB` (`1.07 kB` gzip)
- **11 Lazy-Loaded Route Chunks:** `5.10 kB` (`SchoolLegacyPage`) to `25.11 kB` (`AdmissionsPage`)
- **Total `dist/` Footprint:** `160.17 MB` (includes `152.61 MB` copied verbatim from `main/public/` plus `5.30 MB` hero video `1.mp4` and WebP assets from `src/assets/`).

---

## 2. Hosting & Vercel Configuration

The repository includes `main/vercel.json`:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Verified vs. Dashboard-Dependent Items

| Item | Status | Details |
| :--- | :--- | :--- |
| **Hosting Provider** | Verified in Config | **Vercel** (`main/vercel.json`). |
| **SPA Routing Fallback** | Verified in Config | `/(.*) -> /index.html` rewrite ensures direct navigation to `/admissions`, `/gallery`, etc. does not return HTTP 404. |
| **GitHub Integration** | Partially Verified | Repo remote is `https://github.com/floydschoolhq/rkps.git` (`main` branch). Automatic Vercel webhook triggers require dashboard verification. |
| **Vercel Root Directory** | Requires Dashboard Access | Must be configured to `main` in Vercel Project Settings because `package.json` and `vercel.json` sit under `main/`. |
| **Production URL / Custom Domain** | Requires Dashboard Access | Not specified anywhere in repository config or source code. |
| **SSL / HTTPS & Security Headers** | Requires Dashboard Access | Vercel provides automatic SSL for connected domains; no custom security headers (`CSP`, `HSTS`) are declared in `vercel.json`. |

---

## 3. Deployment & Redeployment Procedure

1. Make and test changes locally inside `main/`:
   ```powershell
   cd main
   npm run build
   npm run preview
   ```
2. Verify `git status` and commit/push changes to the `main` branch of `https://github.com/floydschoolhq/rkps.git`.
3. If Vercel Git integration is active (with Root Directory = `main`), pushing to `main` automatically runs `npm run build` and deploys `dist/`.
4. Alternatively, deploy manually via Vercel CLI from `main/`:
   ```powershell
   npx vercel --prod
   ```
   *(Note: `.vercel` is listed in `main/.gitignore`.)*

---

## 4. Rollback Procedure

- **Via Vercel Dashboard (Recommended):** Open the project in Vercel Dashboard → **Deployments** → locate the last known healthy production deployment → click **Promote to Production** (instant rollback without rebuilding).
- **Via Git:** Revert the faulty commit on `main` (`git revert <commit-sha>`) and push to `origin/main` to trigger a fresh build.
