# Deployment & GitHub Submission Guide — CIN Checker

## Current Status

- **Live Deployment**: Not yet deployed (no `.vercel` project link or hosting URL exists yet).
- **GitHub Repository**: Not yet initialized (`git` repository has not been created yet).
- **Secrets Check**: Verified clean — no `.env` or `.env.local` files exist, and no hardcoded API keys exist in `src/`.

---

## Part 1: Push Source Code to GitHub

1. Create a new empty repository on GitHub (e.g., `cin-checker`) — do **not** initialize it with a README or `.gitignore` since both are already in this project.
2. Run these exact commands from `c:\Users\91985\OneDrive\Documents\CINCHECKER`:

```powershell
git init
git add .
git commit -m "Initial commit: CIN Checker Next.js application and submission docs"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO>.git
git push -u origin main
```

3. Verify on GitHub that `node_modules/`, `.next/`, and `.env.local` are **not** uploaded (excluded by `.gitignore`).

---

## Part 2: Deploy Live Application to Vercel (Recommended — Free)

Because CIN Checker is a Next.js 14 App Router application with both frontend pages and a Node.js API route (`/api/cin/check`), **Vercel** hosts both frontend and backend in a single deployment with zero extra configuration.

### Hosting Requirements
- **Node.js runtime**: Node 20.x (default on Vercel)
- **Database**: None required
- **Build Command**: `npm run build`
- **Output Directory**: `.next` (auto-detected by Vercel)

### Required Environment Variables

| Variable | Required? | Example Value | Description |
| --- | --- | --- | --- |
| `FILESURE_API_KEY` | Recommended (for live MCA data) | `fsk_test_...` or `fsk_live_...` | Server-side FileSure API key from [FileSure Portal](https://api.filesure.in/portal/dashboard/keys) |
| `FILESURE_API_BASE_URL` | Optional | `https://api.filesure.in` | Defaults to `https://api.filesure.in` |
| `FILESURE_REQUEST_TIMEOUT_MS` | Optional | `10000` | Request timeout in ms (defaults to `10000`) |

### Option A: Deploy via Vercel Dashboard (Fastest)
1. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
2. Import your `cin-checker` repository.
3. Under **Environment Variables**, add `FILESURE_API_KEY` (get a free sandbox key `fsk_test_...` from [api.filesure.in/portal/dashboard/keys](https://api.filesure.in/portal/dashboard/keys)).
4. Click **Deploy**.
5. Once deployed, test your live URL (`https://<your-project>.vercel.app`) by clicking a sample CIN and verifying both the decoded breakdown and MCA registration details.

### Option B: Deploy via Vercel CLI
```powershell
npm i -g vercel
vercel login
vercel --prod
```
Add your environment variable via `vercel env add FILESURE_API_KEY production` and redeploy with `vercel --prod`.
