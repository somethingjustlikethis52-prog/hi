# Waffo Review Fixes - Deployment Guide

## Summary of Changes

All three Waffo Pancake review issues have been fixed:

### ✅ 1. Checkout Database Issue (FIXED)
**Problem:** `/api/checkout` returned "Failed to create order: attempt to write a readonly database"  
**Root Cause:** SQLite database (`better-sqlite3`) writes to local filesystem, which is read-only on Vercel's serverless environment  
**Solution:** Migrated from SQLite to **Neon Postgres** (serverless PostgreSQL that works on Vercel)

**Files Changed:**
- `lib/db.ts` - Replaced SQLite with Neon Postgres
- `app/api/checkout/route.ts` - Updated to use async database functions
- `app/api/webhook/route.ts` - Updated to use async database functions
- `app/api/admin/orders/route.ts` - Updated to use async database functions
- `app/api/admin/retry/route.ts` - Updated to use async database functions
- `package.json` - Added `@neondatabase/serverless` dependency and `setup-db` script
- `.env.example` - Added `DATABASE_URL` configuration

### ✅ 2. AUP NCII Addition (FIXED)
**Problem:** AUP page missing "non-consensual intimate imagery (NCII)" category  
**Solution:** Added NCII to prohibited content list in same style as existing categories

**Files Changed:**
- `app/aup/page.tsx` - Added NCII category after Sexual/NSFW

### ✅ 3. Pre-Generation Prompt Screening (FIXED)
**Problem:** No content safety screening before video generation  
**Solution:** Integrated Waffo's Prompt Screening API to validate all user input before order creation

**Files Changed:**
- `lib/prompt-screening.ts` - New module for content safety screening
- `app/api/checkout/route.ts` - Added content validation before order creation
- `.env.example` - Added `WAFFO_PROMPT_SCREENING_ENABLED` configuration

---

## Deployment Steps

### Step 1: Set Up Neon Postgres Database

1. **Create Neon Account**
   - Go to https://console.neon.tech
   - Sign up or log in

2. **Create Database**
   - Click "New Project"
   - Name it something like "santa-video-store"
   - Choose the closest region to your users
   - Click "Create Project"

3. **Copy Connection String**
   - After creation, you'll see a connection string like:
     ```
     postgresql://username:password@ep-cool-name-123456.us-east-2.aws.neon.tech/db?sslmode=require
     ```
   - Copy this entire string

4. **Add to Environment Variables**
   - Open `.env.local` (create if it doesn't exist)
   - Add:
     ```bash
     DATABASE_URL=postgresql://username:password@ep-cool-name-123456.us-east-2.aws.neon.tech/db?sslmode=require
     ```

5. **Initialize Database Schema**
   ```bash
   npm run setup-db
   ```
   This creates the `orders` table with all required columns.

### Step 2: Configure Waffo Settings

1. **Verify Waffo Store Binding**
   - Go to https://app.waffo.ai
   - Check if your store is still bound
   - If revoked (as mentioned in the review), re-bind it:
     - Click "Stores" → Your Store
     - Note the Store ID and Base Video Product ID
     - Add to `.env.local`:
       ```bash
       WAFFO_STORE_ID=your_store_id
       BASE_VIDEO_ID=your_base_video_product_id
       ```

2. **Verify API Keys**
   - Ensure these are in `.env.local`:
     ```bash
     WAFFO_MERCHANT_ID=MER_xxxxx
     WAFFO_PRIVATE_KEY=your_private_key
     WAFFO_STORE_SLUG=your-store-slug
     WAFFO_ENVIRONMENT=test  # or 'prod' for live
     ```

3. **Enable Prompt Screening** (optional but recommended)
   ```bash
   WAFFO_PROMPT_SCREENING_ENABLED=true
   ```

### Step 3: Add to Vercel Environment Variables

1. **Go to Vercel Dashboard**
   - https://vercel.com/dashboard
   - Select your project: santa-video-store

2. **Add Environment Variables**
   - Go to Settings → Environment Variables
   - Add ALL variables from `.env.local`:
     - `DATABASE_URL`
     - `WAFFO_MERCHANT_ID`
     - `WAFFO_PRIVATE_KEY`
     - `WAFFO_STORE_SLUG`
     - `WAFFO_STORE_ID`
     - `BASE_VIDEO_ID`
     - `WAFFO_ENVIRONMENT`
     - `WAFFO_PROMPT_SCREENING_ENABLED`
     - `ADMIN_PASSWORD`
     - Any other variables (ElevenLabs, Resend, etc.)

3. **Deploy**
   ```bash
   git add .
   git commit -m "fix: migrate to Neon Postgres, add NCII to AUP, integrate prompt screening"
   git push
   ```
   Vercel will auto-deploy.

### Step 4: Test Live Checkout

1. **Visit Live Site**
   - Go to https://santa-video-store.vercel.app

2. **Submit Test Order**
   - Fill in the order form with test data:
     - Child Name: Test Child
     - Age: 8
     - Achievement: Been very good this year
     - Email: your-email@example.com
   - Click "Order Now"

3. **Verify Success**
   - Should redirect to Waffo payment page
   - No "readonly database" error
   - Order created successfully

4. **Check Database**
   - Go to Neon Console
   - Click "SQL Editor"
   - Run:
     ```sql
     SELECT * FROM orders ORDER BY created_at DESC LIMIT 5;
     ```
   - Verify your test order appears

### Step 5: Test Prompt Screening

1. **Test with Normal Content**
   - Submit order with normal content
   - Should pass screening and proceed to checkout

2. **Test with Flagged Content** (optional)
   - Submit order with clearly inappropriate content
   - Should receive friendly refusal message
   - Order should NOT be created

### Step 6: Verify AUP Page

1. **Visit AUP Page**
   - Go to https://santa-video-store.vercel.app/aup

2. **Check NCII Category**
   - Scroll to "1. Prohibited Content"
   - Verify "Non-Consensual Intimate Imagery (NCII)" appears after Sexual/NSFW

---

## What Happens After Payment?

**Current Status:** 
- ✅ Payment processing works (Waffo checkout)
- ✅ Webhook receives payment notifications
- ✅ Order status updates to "paid"
- ⚠️ **Video generation NOT automatic** (requires manual implementation)

**Missing for Full Automation:**
1. Video generation integration (ElevenLabs for voice, video AI service)
2. Email delivery automation (Resend integration)
3. Automatic video URL storage in database

**Current Workflow:**
1. Customer pays via Waffo
2. Webhook marks order as "paid"
3. Admin manually triggers video generation via `/api/admin/retry`
4. Admin manually sends video to customer

**To Fully Automate:**
- Implement video generation in `app/api/webhook/route.ts` after `updateOrderStatus(orderId, "paid")`
- Add ElevenLabs API integration for voice generation
- Add video AI service integration
- Add Resend email delivery
- Store video URL in database

---

## Troubleshooting

### "DATABASE_URL not configured" Error
- Ensure `DATABASE_URL` is in `.env.local` for local development
- Ensure it's in Vercel Environment Variables for production
- Run `npm run setup-db` to initialize schema

### "Waffo not configured" Error
- Verify all Waffo env vars are set
- Check Waffo store is bound in console
- Verify API keys are correct

### Checkout Still Fails
- Check Vercel function logs: https://vercel.com/dashboard → Your Project → Functions
- Look for specific error messages
- Verify database connection string is correct

### Prompt Screening Blocks Legitimate Orders
- Screening uses fail-open approach (allows content if service unavailable)
- If too aggressive, set `WAFFO_PROMPT_SCREENING_ENABLED=false` temporarily
- Review Waffo's content safety API documentation for tuning

---

## Security Notes

- ✅ No secrets hardcoded in source code
- ✅ All sensitive values in environment variables
- ✅ Prompt screening integrated before order creation
- ✅ Database uses secure connection (SSL)
- ✅ Waffo webhook signature verification enabled

---

## Next Steps After Deployment

1. **Resubmit to Waffo**
   - Go to Waffo console
   - Resubmit for review (do NOT use email attachments)
   - Wait ~1 business day for reviewer follow-up

2. **Implement Video Generation** (if not already done)
   - Integrate ElevenLabs for voice
   - Integrate video AI service
   - Automate email delivery via Resend

3. **Monitor Production**
   - Watch Vercel function logs for errors
   - Monitor Neon database usage
   - Track order success rate

4. **Enable Production Waffo Environment**
   - Once review passes, change `WAFFO_ENVIRONMENT=prod`
   - Test with real payment (small amount, then refund)

---

## Files Modified

### Core Changes
- `lib/db.ts` - Postgres migration
- `lib/prompt-screening.ts` - New content safety module
- `app/api/checkout/route.ts` - Async DB + prompt screening
- `app/api/webhook/route.ts` - Async DB
- `app/api/admin/orders/route.ts` - Async DB
- `app/api/admin/retry/route.ts` - Async DB
- `app/aup/page.tsx` - NCII addition

### Configuration
- `package.json` - Dependencies + scripts
- `.env.example` - New env vars documented
- `scripts/setup-database.ts` - Database initialization script

### Dependencies Added
- `@neondatabase/serverless` - Serverless Postgres
- `tsx` - TypeScript script runner (dev)

---

## Support

If you encounter issues:
1. Check Vercel function logs
2. Check Neon database logs
3. Review Waffo console for store/API status
4. Verify all environment variables are set correctly

Good luck with the review resubmission! 🎅
