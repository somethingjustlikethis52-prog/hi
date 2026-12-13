# AI Santa Videos 🎅

Personalized AI Christmas video messages for kids. Built with Next.js, Tailwind CSS, and Waffo Pancake payments.

## Features

- 🎄 Beautiful Christmas-themed landing page
- 💳 Waffo Pancake payment integration
- 📱 Mobile-first responsive design
- 🗄️ SQLite database for order storage
- 🔒 Admin dashboard to view orders
- 🎬 Mock checkout for development/testing

## Pricing

- Base video: $19 USD
- Santa phone call: +$5 USD
- Second child in same video: +$8 USD

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your Waffo Pancake credentials:
   - `WAFFO_MERCHANT_ID` - Your merchant ID
   - `WAFFO_PRIVATE_KEY` - Your private key
   - `WAFFO_STORE_SLUG` - Your store slug

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   - Main site: http://localhost:3000
   - Admin dashboard: http://localhost:3000/admin

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Manual Deployment

```bash
npm run build
npm start
```

## Project Structure

```
app/
├── api/
│   └── checkout/route.ts    # Checkout API endpoint
├── admin/page.tsx           # Admin dashboard
├── checkout/mock/page.tsx   # Mock payment page
├── success/page.tsx         # Order success page
├── page.tsx                 # Landing page
└── layout.tsx               # Root layout

lib/
├── db.ts                    # SQLite database
└── waffo.ts                 # Waffo Pancake client
```

## Environment Variables

See `.env.example` for all available options:

- **Waffo Pancake:** Payment processing
- **ElevenLabs:** (Optional) Voice generation
- **Resend:** (Optional) Email delivery
- **Database:** SQLite path configuration

## Development

Without Waffo credentials, the site uses **mock checkout** mode:
- Orders are saved to SQLite database
- Mock payment page simulates successful payment
- Success page confirms order

This lets you test the full flow without real payments.

## TODO

- [ ] Complete Waffo Pancake integration
- [ ] Add video generation pipeline (ElevenLabs + ffmpeg)
- [ ] Email delivery (Resend)
- [ ] Santa video assets
- [ ] Admin authentication
- [ ] Production database (PostgreSQL/Supabase)

## License

MIT
