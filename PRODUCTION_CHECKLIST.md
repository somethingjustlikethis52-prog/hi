# Production Deployment Checklist

## Environment Variables Required

Copy these to your Vercel/production environment:

```bash
# Waffo Pancake (Payment)
WAFFO_MERCHANT_ID=MER_1oeSLmPcbm9vF4COQXepxd
WAFFO_STORE_ID=STO_2fMoZ2rDtmSF5njzUZmtyT
WAFFO_PRIVATE_KEY=your_production_private_key_here
WAFFO_ENVIRONMENT=prod  # Change from 'test' to 'prod'

# Product IDs (same as test)
BASE_VIDEO_ID=PROD_11WDWv8wPxS03kfyb1YXel
PHONE_CALL_ID=PROD_0i4diWvHzkcyJmAZsfGV9e
SECOND_CHILD_ID=PROD_1uykmTOZGMdPZe8U9jQWAd

# Base URL (your production domain)
NEXT_PUBLIC_BASE_URL=https://your-domain.vercel.app

# Order Limits
MAX_ORDERS_PER_DAY=10
ORDERS_PAUSED=false

# Admin
ADMIN_PASSWORD=your_secure_password_here
```

## Steps to Go Live

1. **Get production Waffo keys**
   - Go to https://app.waffo.ai
   - Switch to Production mode
   - Create new API key for production
   - Update `WAFFO_PRIVATE_KEY` above

2. **Deploy to Vercel**
   - Push code to GitHub
   - Import in Vercel
   - Add all environment variables above
   - Deploy

3. **Update Waffo webhook URL**
   - In Waffo dashboard, set webhook URL to:
     `https://your-domain.vercel.app/api/webhook`

4. **Test with real payment**
   - Place a test order with real card
   - Verify payment succeeds
   - Verify order appears in admin
   - Request refund after testing

5. **Monitor first orders**
   - Check admin dashboard daily
   - Process videos manually for now
   - Watch for failed payments

## Security Notes

- ✅ `.env.local` is in `.gitignore` - never commit secrets
- ✅ All API keys are environment variables only
- ✅ Webhook signature verification enabled in production
- ✅ No secrets in client-side code

## Order Management

- **Pause orders:** Set `ORDERS_PAUSED=true`
- **Daily limit:** Adjust `MAX_ORDERS_PER_DAY`
- **Manual retry:** Use admin dashboard "Generate Video" button

## While Traveling (Dec 19-23)

Recommended settings:
```bash
MAX_ORDERS_PER_DAY=5
ORDERS_PAUSED=false
```

Or pause completely:
```bash
ORDERS_PAUSED=true
```

Update delivery time on website to 48-72 hours during this period.
