# Quick Start Guide

## 1 Minute Setup

### Start the Development Server
\`\`\`bash
npm run dev
# or
yarn dev
# or
pnpm dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### First Time Setup (5 minutes)

1. **Execute SQL Scripts** (Supabase Dashboard)
   - Run `/scripts/001_create_tables.sql`
   - Run `/scripts/002_seed_products.sql`

2. **Test the Site**
   - Visit home page
   - Create account at `/auth/sign-up`
   - Sign in at `/auth/login`
   - Browse products at `/products`

3. **Test Checkout**
   - Add items to cart
   - Go to `/cart`
   - Click "Proceed to Checkout"
   - Use test card: `4242 4242 4242 4242`

## File Structure

\`\`\`
jewelry-website/
├── app/
│   ├── page.tsx                 # Home page
│   ├── layout.tsx              # Root layout
│   ├── globals.css             # Global styles
│   ├── products/
│   │   ├── page.tsx            # Products catalog
│   │   └── [id]/page.tsx       # Product detail
│   ├── cart/page.tsx           # Shopping cart
│   ├── checkout/page.tsx       # Stripe checkout
│   ├── order-success/page.tsx  # Success page
│   ├── about/page.tsx          # About page
│   ├── contact/page.tsx        # Contact page
│   ├── auth/
│   │   ├── login/page.tsx
│   │   ├── sign-up/page.tsx
│   │   └── callback/route.ts
│   ├── api/
│   │   └── webhooks/
│   │       └── stripe/route.ts # Webhook handler
│   └── actions/
│       └── checkout.ts         # Checkout server actions
├── components/
│   ├── navbar.tsx
│   ├── footer.tsx
│   ├── product-card.tsx
│   └── ui/                     # shadcn/ui components
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   └── server.ts
│   ├── stripe.ts
│   └── products.ts
├── hooks/
│   └── use-cart.ts             # Shopping cart hook
├── scripts/
│   ├── 001_create_tables.sql
│   ├── 002_seed_products.sql
│   └── 003_create_profile_trigger.sql
└── public/
    └── images/                 # Product images
\`\`\`

## Key Technologies

- **Framework**: Next.js 16 with App Router
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Payments**: Stripe
- **UI**: Tailwind CSS + shadcn/ui
- **Styling**: Custom CSS with design tokens

## Available Routes

| Route | Purpose |
|-------|---------|
| `/` | Home page |
| `/products` | Product catalog |
| `/products/[id]` | Product details |
| `/cart` | Shopping cart |
| `/checkout` | Stripe checkout |
| `/order-success` | Success page |
| `/about` | About page |
| `/contact` | Contact page |
| `/auth/login` | Login page |
| `/auth/sign-up` | Sign up page |
| `/protected` | Protected (auth required) |

## Environment Variables Needed

Create or update your environment variables in the Vercel project settings:

\`\`\`
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=
\`\`\`

## Common Tasks

### Add a New Product
1. Go to Supabase Dashboard
2. Insert row in `products` table
3. Product appears on `/products` page

### Update Product Price
1. Edit product in Supabase
2. Changes appear instantly in Stripe checkout

### View Orders
1. Go to Supabase Dashboard
2. Check `orders` and `order_items` tables
3. See payment status and order history

### Debug Checkout Issues
1. Check browser console for errors
2. Check Vercel logs for server errors
3. Verify Stripe API keys in environment variables

---

**Need help?** Check SETUP_GUIDE.md or DEPLOYMENT_CHECKLIST.md
