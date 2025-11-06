# Pre-Deployment Checklist

## Database Setup
- [ ] Run `001_create_tables.sql` - Creates all tables
- [ ] Run `002_seed_products.sql` - Adds 10 sample products
- [ ] Run `003_create_profile_trigger.sql` - Auto-creates profile on signup
- [ ] Verify tables exist in Supabase: products, cart_items, orders, order_items, profiles
- [ ] Verify Row Level Security (RLS) policies are enabled

## Authentication
- [ ] Sign up page works: `/auth/sign-up`
- [ ] Test user can create account
- [ ] Confirmation email is received
- [ ] Sign in page works: `/auth/login`
- [ ] Test user can log in
- [ ] Protected route redirects unauthenticated users to login

## Products & Shopping
- [ ] Homepage loads with featured products
- [ ] Products page shows all 10 bracelets
- [ ] Product cards display image, name, price, material
- [ ] Product detail page works
- [ ] Add to cart functionality works
- [ ] Cart persists items across page reloads
- [ ] Cart shows correct totals
- [ ] Remove from cart works
- [ ] Quantity adjustment works

## Checkout & Payments
- [ ] Stripe API keys are configured
- [ ] Checkout page requires authentication
- [ ] Stripe embedded form loads
- [ ] Test payment succeeds with card: 4242 4242 4242 4242
- [ ] Order is created in database after payment
- [ ] Order status updates to "paid"
- [ ] Success page displays after payment
- [ ] Cart clears after successful payment
- [ ] Failed payment shows error message

## Webhooks
- [ ] Webhook endpoint is set up: `/api/webhooks/stripe`
- [ ] Stripe webhook signing secret is configured
- [ ] Webhook events are received and processed
- [ ] Payment status is updated in database

## Environment Variables
- [ ] NEXT_PUBLIC_SUPABASE_URL
- [ ] NEXT_PUBLIC_SUPABASE_ANON_KEY
- [ ] SUPABASE_SERVICE_ROLE_KEY (for webhooks)
- [ ] NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
- [ ] STRIPE_SECRET_KEY
- [ ] STRIPE_WEBHOOK_SECRET
- [ ] NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL (for email callbacks)

## UI/UX
- [ ] Navbar displays correctly on all screen sizes
- [ ] Mobile menu works
- [ ] Cart counter shows correct item count
- [ ] Footer displays on all pages
- [ ] Links between pages work
- [ ] Loading states are visible
- [ ] Error messages are clear
- [ ] Forms have validation

## Performance
- [ ] Page load time is acceptable (< 3 seconds)
- [ ] Images load quickly
- [ ] No console errors
- [ ] Responsive on mobile (< 768px)
- [ ] Responsive on tablet (768px - 1024px)
- [ ] Responsive on desktop (> 1024px)

## Security
- [ ] Password fields are not visible as plain text
- [ ] Sensitive data is not logged
- [ ] RLS policies prevent unauthorized data access
- [ ] CORS is properly configured
- [ ] No API keys exposed in client code

## Deployment Ready
- [ ] Code is pushed to GitHub
- [ ] All environment variables are set in Vercel
- [ ] Build succeeds on Vercel
- [ ] Site is accessible at production URL
- [ ] All functionality works at production URL
- [ ] SSL certificate is valid
- [ ] Email confirmation works on production

## Post-Deployment
- [ ] Monitor error logs in Vercel
- [ ] Test webhook processing on production
- [ ] Monitor Stripe for failed payments
- [ ] Check email delivery logs
- [ ] Monitor database usage
- [ ] Set up automated backups
