# Upstash Redis Setup Guide for Support Page

## Overview
This guide walks you through setting up Upstash Redis to store user comments on the Support page.

## Prerequisites
- Vercel account (free Hobby plan works)
- Project deployed on Vercel

## Step 1: Create Upstash Redis Database

### Option A: Via Vercel Marketplace (Recommended)

1. Go to your Vercel Dashboard: https://vercel.com/dashboard
2. Select your project
3. Navigate to **Storage** tab (left sidebar)
4. Click **Connect Database**
5. Select **Upstash Redis** from the Marketplace
6. Click **Connect**
7. Choose a region (preferably closest to your users)
8. Click **Create Database**
9. Vercel will automatically add the environment variables to your project

### Option B: Direct via Upstash

1. Go to https://console.upstash.io
2. Sign up or log in
3. Click **Create Database**
4. Choose a name and region
5. Select **REST API** access
6. Copy the `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`

## Step 2: Configure Environment Variables

### If using Vercel Marketplace:
Environment variables are automatically added:
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`

### If using direct Upstash:

1. In Vercel Dashboard, go to Project Settings > Environment Variables
2. Add the following:
   - `UPSTASH_REDIS_REST_URL` = (copy from Upstash console)
   - `UPSTASH_REDIS_REST_TOKEN` = (copy from Upstash console)

3. For local development, create a `.env` file in your project root:
   ```env
   UPSTASH_REDIS_REST_URL=your_url_here
   UPSTASH_REDIS_REST_TOKEN=your_token_here
   ```

## Step 3: Update Support Email

In `src/pages/Support.tsx`, replace the placeholder email:

```tsx
// Line ~28
const supportEmail = import.meta.env.VITE_SUPPORT_EMAIL || "your-email@example.com";
```

Either:
- Set `VITE_SUPPORT_EMAIL` in Vercel Environment Variables, OR
- Directly edit the fallback email in the code

## Step 4: Deploy to Vercel

Push your changes and deploy:

```bash
git add .
git commit -m "Add Upstash Redis support for comments"
git push
```

Vercel will automatically deploy. The API route will be available at:
```
https://your-domain.com/api/support
```

## Step 5: Test the Support Page

1. Visit your deployed site: `https://your-domain.vercel.app/support`
2. Submit a test comment
3. Verify it appears in the comments list
4. Test the "Send Email" button

## Troubleshooting

### Comments not loading?
- Check Vercel Function logs: Dashboard > Project > Functions
- Verify environment variables are set correctly
- Check browser console for errors

### API returns 500 error?
- Ensure Upstash database is created and active
- Verify `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are correct
- Check that `ioredis` is installed

### CORS errors in local development?
- This is normal when testing locally against production API
- Deploy to Vercel for full testing

## Free Tier Limits

Upstash Redis Free Tier:
- **10,000 commands/day**
- **250 MB storage**
- **Unlimited databases**

For a support comments page, this is more than enough for thousands of comments per month.

## Security Notes

Current implementation includes:
- ✅ Basic profanity filter
- ✅ Input sanitization
- ✅ CORS headers configured

For production, consider adding:
- Rate limiting (prevent spam)
- Admin moderation panel
- Comment approval workflow
- reCAPTCHA for bot protection

## Managing Comments

### View all comments (via Upstash CLI):
```bash
upstash redis get comments
```

### Clear all comments:
```bash
upstash redis set comments '[]'
```

### Via Upstash Console:
1. Go to https://console.upstash.io
2. Select your database
3. Go to **Data** tab
4. Find the `comments` key
5. Edit or delete as needed

---

## Need Help?

- Upstash Docs: https://upstash.com/docs/redis
- Upstash Discord: https://upstash.com/discord
- Vercel Functions: https://vercel.com/docs/functions
