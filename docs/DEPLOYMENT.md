# Deployment — GitHub + Vercel

Repo: https://github.com/jeffarpan/DD_Charlie.git

## First time
```bash
git init && git branch -M main
git remote add origin https://github.com/jeffarpan/DD_Charlie.git
git add . && git commit -m "chore: project docs + setup"
git push -u origin main
```
Then on vercel.com → **Add New Project** → import `jeffarpan/DD_Charlie` → Framework: Next.js (auto) → Deploy.

## Flow
- `main` → Production URL (share with Zoe for review).
- Every push → auto deploy; Zoe sees progress live.
- Feature branches → Preview URLs (optional).

## Before every push
```bash
npm run lint && npm run build
```
