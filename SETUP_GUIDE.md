# Jewelry Website Setup Guide - 4 Steps to Launch

## Prerequisites
- Supabase account connected in the Vars section
- Stripe account connected in the Vars section
- GitHub account for deployment

---

## STEP 1: Run SQL Scripts to Set Up Database

### Option A: Using Supabase Dashboard (Recommended for beginners)

1. **Go to Supabase Dashboard**
   - Visit your project at supabase.com/dashboard
   - Click on "SQL Editor" in the left sidebar

2. **Create Tables**
   - Click "New Query"
   - Copy the entire content from `/scripts/001_create_tables.sql`
   - Click "Run" or press Ctrl+Enter
   - Wait for success confirmation

3. **Seed Products**
   - Click "New Query"
   - Copy the entire content from `/scripts/002_seed_products.sql`
   - Click "Run"
   - You should see "10 rows inserted" confirmation

4. **Create Trigger (optional but recommended)**
   - Click "New Query"
   - Copy content from `/scripts/003_create_profile_trigger.sql`
   - Click "Run"

### Option B: Using Command Line (Advanced)

\`\`\`bash
# Install Supabase CLI
npm install -g supabase

# Link your project
supabase link --project-ref your-project-ref

# Run migrations
supabase migration up
\`\`\`

### Verification
- Go to Table Editor in Supabase
- You should see these tables:
  - `products` (with 10 sample bracelets)
  - `cart_items`
  - `orders`
  - `order_items`
  - `profiles`

---

## STEP 2: Test Authentication Flow with Supabase

### Test Sign-Up

1. **Navigate to Sign-Up Page**
   - Go to `http://localhost:3000/auth/sign-up` (or your deployed URL)

2. **Create Test Account**
   - Email: `test@example.com`
   - Password: Any secure password (minimum 6 characters)
   - Confirm Password: Same as above
   - Click "Create Account"

3. **Expected Behavior**
   - You should be redirected to success page
   - Confirmation email will be sent (check spam folder)
   - Click link in email to verify account

### Test Login

1. **Navigate to Login Page**
   - Go to `http://localhost:3000/auth/login`

2. **Sign In**
   - Email: Your test account email
   - Password: Your password
   - Click "Sign In"

3. **Expected Behavior**
   - You should be redirected to `/protected`
   - Page displays your email
   - Authentication is working

### Verify in Supabase

1. Go to Supabase Dashboard
2. Click "Authentication" > "Users"
3. You should see your test account listed

### Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| Email not received | Check spam/junk folder. Verify email in Supabase settings. |
| Password too weak | Use at least 6 characters, mix of letters and numbers |
| Redirect loops | Clear cookies and try again, or check NEXT_PUBLIC_SUPABASE_URL |
| RLS errors | Verify Row Level Security policies were created (Step 1) |

---

## STEP 3: Configure Stripe Products and Webhooks

### Part A: Create Stripe Products

1. **Go to Stripe Dashboard**
   - Visit https://dashboard.stripe.com

2. **Create Products**
   - Click "Products" in left sidebar
   - For each bracelet product, click "Add Product"
   - Fill in details:
     - Name: Match product name from database
     - Description: Material type
     - Price: Use pricing in database (convert cents to dollars)
   - Repeat for all 10 products

### Part B: Set Up Webhook

1. **Get Webhook Secret**
   - Go to Stripe Dashboard > Developers > Webhooks
   - Click "Add endpoint"
   - Endpoint URL: `https://yourdomain.com/api/webhooks/stripe`
     - For local testing: Use ngrok tunnel
     - For production: Use your actual domain
   - Select events: 
     - `checkout.session.completed`
     - `charge.refunded`
   - Click "Add endpoint"
   - Copy the Signing Secret

2. **Add to Environment Variables**
   - In v0 Vars section, add:
     - Key: `STRIPE_WEBHOOK_SECRET`
     - Value: Paste the signing secret

3. **Test Webhook**
   - In Stripe > Webhooks, find your endpoint
   - Click "Send test webhook"
   - Check application logs for confirmation

### Part C: Test Stripe Checkout

1. **Add Items to Cart**
   - Go to `/products`
   - Click "Add to Cart" on any bracelet

2. **Proceed to Checkout**
   - Go to `/cart`
   - Click "Proceed to Checkout"
   - You'll be prompted to sign in if not logged in

3. **Complete Test Payment**
   - Use Stripe test card: `4242 4242 4242 4242`
   - Expiry: Any future date (e.g., 12/25)
   - CVC: Any 3 digits (e.g., 123)
   - Cardholder: Any name
   - Click "Pay"

4. **Verify Payment**
   - Check Stripe Dashboard > Payments
   - Payment should appear as succeeded
   - In Supabase > orders table, status should be "paid"

### Stripe Test Cards

| Card Number | Use Case |
|-------------|----------|
| 4242 4242 4242 4242 | Successful payment |
| 4000 0000 0000 0002 | Card declined |
| 3782 822463 10005 | American Express |

---

## STEP 4: Deploy to Vercel with GitHub

### Part A: Push to GitHub

1. **Initialize Git Repository** (if not already done)
   \`\`\`bash
   git init
   git add .
   git commit -m "Initial commit: jewelry e-commerce site"
   \`\`\`

2. **Create GitHub Repository**
   - Go to github.com/new
   - Repository name: `jewelry-website`
   - Click "Create repository"

3. **Push Code**
   \`\`\`bash
   git remote add origin https://github.com/yourusername/jewelry-website.git
   git branch -M main
   git push -u origin main
   \`\`\`

### Part B: Deploy to Vercel

1. **Connect GitHub to Vercel**
   - Go to https://vercel.com/new
   - Click "Import Git Repository"
   - Authorize GitHub
   - Select your `jewelry-website` repository

2. **Configure Environment Variables**
   - Vercel will auto-detect framework (Next.js)
   - Click "Environment Variables"
   - Add all required variables:
     \`\`\`
     NEXT_PUBLIC_SUPABASE_URL=<your-supabase-url>
     NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>
     SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>
     NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=<your-stripe-publishable-key>
     STRIPE_SECRET_KEY=<your-stripe-secret-key>
     STRIPE_WEBHOOK_SECRET=<your-webhook-secret>
     \`\`\`

3. **Deploy**
   - Click "Deploy"
   - Wait for build to complete (3-5 minutes)
   - Get your live URL (e.g., jewelry-website.vercel.app)

### Part C: Update Stripe Webhook

1. **Update Webhook URL**
   - Go to Stripe Dashboard > Webhooks
   - Click your endpoint
   - Update URL to: `https://your-vercel-url.vercel.app/api/webhooks/stripe`
   - Click "Update endpoint"

2. **Re-test Webhook**
   - Send test event
   - Verify it reaches Vercel

### Part D: Set Up Custom Domain (Optional)

1. **In Vercel Dashboard**
   - Click your project
   - Go to "Settings" > "Domains"
   - Add your custom domain

2. **Update DNS**
   - Add CNAME record to your domain registrar
   - Verify domain in Vercel

---

## Final Verification Checklist

- [ ] Database tables created and seeded (10 products visible)
- [ ] User can sign up at `/auth/sign-up`
- [ ] User can log in at `/auth/login`
- [ ] User can browse products at `/products`
- [ ] User can add items to cart
- [ ] Checkout page loads with Stripe form
- [ ] Test payment completes successfully
- [ ] Order status updates to "paid" in database
- [ ] Site is live on Vercel domain
- [ ] Webhook secret is configured

---

## Troubleshooting

### Products Not Showing
1. Check database was seeded (Step 1)
2. Verify NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
3. Check browser console for errors

### Checkout Failing
1. Verify STRIPE_SECRET_KEY and NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
2. Check Stripe account is in test mode
3. Verify webhook secret matches

### Webhook Not Firing
1. Check webhook URL is correct and accessible
2. Verify signing secret is correct
3. Check application logs in Vercel

### Email Issues
1. Verify email provider in Supabase Auth settings
2. Check spam folder for confirmation emails
3. Ensure NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL is set correctly

---

## Next Steps After Launch

1. **Add Real Product Images**
   - Replace placeholder images in product cards

2. **Customize Branding**
   - Update colors in `app/globals.css`
   - Update brand text in components

3. **Add More Features**
   - Wishlist functionality
   - Product reviews and ratings
   - Email notifications
   - Admin dashboard

4. **Optimize Performance**
   - Enable image optimization
   - Set up CDN for assets
   - Configure caching headers

---

**Congratulations! Your jewelry e-commerce site is now live!** 🎉
