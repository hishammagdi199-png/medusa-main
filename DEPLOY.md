# Deploying to Vercel

## Prerequisites

- A [Vercel account](https://vercel.com/signup) (free tier works)
- Your Medusa backend deployed and accessible via a public URL
- A publishable API key from your Medusa dashboard

---

## Step 1 — Push your code to GitHub

Vercel deploys from Git. If you haven't already:

```bash
git init
git add .
git commit -m "Initial commit with wishlist feature"
```

Create a new repo on GitHub, then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

---

## Step 2 — Import the project on Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"** and select your repo
3. Vercel will auto-detect Next.js — leave Framework as **Next.js**
4. Do **not** click Deploy yet — set environment variables first (Step 3)

---

## Step 3 — Set environment variables

In the Vercel import screen, expand **"Environment Variables"** and add the following:

| Variable | Value | Required |
|---|---|---|
| `MEDUSA_BACKEND_URL` | Your Medusa backend URL, e.g. `https://your-backend.onrender.com` | ✅ |
| `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY` | From Medusa Admin → Settings → Publishable API Keys | ✅ |
| `NEXT_PUBLIC_BASE_URL` | Your Vercel deployment URL, e.g. `https://your-store.vercel.app` | ✅ |
| `NEXT_PUBLIC_DEFAULT_REGION` | Your default region ISO code, e.g. `us` | ✅ |
| `REVALIDATE_SECRET` | Any random string, e.g. `my-secret-123` | ✅ |
| `NEXT_PUBLIC_STRIPE_KEY` | Your Stripe publishable key | Only if using Stripe |
| `MEDUSA_CLOUD_S3_HOSTNAME` | Your S3 hostname | Only if using Medusa Cloud |
| `MEDUSA_CLOUD_S3_PATHNAME` | Your S3 pathname | Only if using Medusa Cloud |

> **Tip:** You can also add these later in **Project → Settings → Environment Variables**.

---

## Step 4 — Update CORS on your Medusa backend

Your Medusa backend must allow requests from your Vercel URL.

In your Medusa backend's `medusa-config.ts` (or `.js`), update:

```ts
module.exports = defineConfig({
  projectConfig: {
    http: {
      storeCors: "https://your-store.vercel.app",
      adminCors: "https://your-admin.vercel.app",
      // ... other settings
    },
  },
})
```

Redeploy your backend after making this change.

---

## Step 5 — Deploy

Click **Deploy** on Vercel. The build takes ~2–3 minutes.

Once done, Vercel gives you a live URL like `https://your-store.vercel.app`.

---

## Step 6 — Update `NEXT_PUBLIC_BASE_URL`

After your first deploy, go to **Project → Settings → Environment Variables**, update `NEXT_PUBLIC_BASE_URL` to your actual Vercel URL, then **redeploy** (Deployments → ⋯ → Redeploy).

---

## Automatic deployments

Every `git push` to `main` triggers a new Vercel deployment automatically. Pull requests get preview deployments at unique URLs.

---

## Custom domain (optional)

In **Project → Settings → Domains**, add your custom domain (e.g. `www.mystore.com`). Vercel provides a free SSL certificate automatically.

---

## Troubleshooting

**Build fails with "missing env variable"**
→ Make sure all required variables in the table above are set in Vercel's environment variables panel.

**Products/cart not loading**
→ Check that `MEDUSA_BACKEND_URL` is correct and your backend is running. Check CORS settings.

**Images not loading**
→ Add your image host to `next.config.js` under `images.remotePatterns`.

**`x-vercel-country` header not working**
→ This is only available on paid Vercel plans. On free tier, `NEXT_PUBLIC_DEFAULT_REGION` is used as the fallback for all visitors.
