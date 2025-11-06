# Luxe Jewelry - Premium Handmade Bracelets E-Commerce

A modern, full-stack e-commerce platform built with Next.js, Supabase, and Stripe. Perfect for selling handmade premium jewelry online.

## Features

- **Product Catalog** - Browse 10+ handmade bracelets across multiple categories
- **User Authentication** - Secure sign-up and login with Supabase Auth
- **Shopping Cart** - Add/remove items with real-time updates
- **Stripe Checkout** - Secure embedded payment processing
- **Order Management** - Track orders and payment status
- **Responsive Design** - Mobile-first luxury UI/UX
- **Row Level Security** - Protected data with RLS policies

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Payments**: Stripe
- **Hosting**: Vercel

## Getting Started

### Prerequisites
- Node.js 18+
- Supabase project
- Stripe account

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/yourusername/jewelry-website.git
   cd jewelry-website
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   - Create `.env.local` file (or use Vercel Vars)
   - Add Supabase and Stripe keys (see SETUP_GUIDE.md)

4. **Run database setup**
   - Execute SQL scripts in Supabase dashboard
   - See SETUP_GUIDE.md Step 1 for details

5. **Start development server**
   \`\`\`bash
   npm run dev
   \`\`\`

6. **Open browser**
   - Navigate to http://localhost:3000

## Quick Links

- **Setup Guide** - [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Complete 4-step setup
- **Deployment Checklist** - [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) - Pre-launch verification
- **Quick Start** - [QUICK_START.md](./QUICK_START.md) - Fast reference guide

## Project Structure

\`\`\`
├── app/                    # Next.js App Router
├── components/            # React components
├── lib/                   # Utility functions & configs
├── hooks/                 # Custom React hooks
├── scripts/              # Database SQL scripts
├── public/               # Static assets
└── SETUP_GUIDE.md       # Detailed setup instructions
\`\`\`

## Key Pages

- **Home** (`/`) - Landing page with hero and featured products
- **Products** (`/products`) - Full product catalog
- **Product Detail** (`/products/[id]`) - Individual product page
- **Cart** (`/cart`) - Shopping cart management
- **Checkout** (`/checkout`) - Stripe payment processing
- **About** (`/about`) - Brand story
- **Contact** (`/contact`) - Contact form
- **Auth** (`/auth/login`, `/auth/sign-up`) - User authentication

## Database Schema

### Products Table
- id, name, description, category, price_in_cents, material, image_url, in_stock, created_at

### Cart Items Table
- id, user_id, product_id, quantity, created_at

### Orders Table
- id, user_id, stripe_session_id, total_price_in_cents, status, created_at

### Order Items Table
- id, order_id, product_id, quantity, price_in_cents

### Profiles Table
- id, first_name, last_name, email, phone, address, city, postal_code, country, created_at

## Setup Steps

1. **Database Setup** - Run SQL scripts (SETUP_GUIDE.md Step 1)
2. **Auth Testing** - Create account and sign in (SETUP_GUIDE.md Step 2)
3. **Stripe Config** - Set up products and webhooks (SETUP_GUIDE.md Step 3)
4. **Deployment** - Deploy to Vercel (SETUP_GUIDE.md Step 4)

## Sample Products

The database includes 10 premium handmade bracelets:
- Gold Leaf Bracelet - 9,999 cents ($99.99)
- Silver Moonlight - 7,499 cents ($74.99)
- Pearl Essence - 14,999 cents ($149.99)
- Gemstone Harmony - 19,999 cents ($199.99)
- Copper Glow - 5,999 cents ($59.99)
- Diamond Spark - 24,999 cents ($249.99)
- Jade Serenity - 11,999 cents ($119.99)
- Rose Gold Romance - 8,999 cents ($89.99)
- Turquoise Dream - 10,999 cents ($109.99)
- Obsidian Power - 12,999 cents ($129.99)

## Development

### Run Development Server
\`\`\`bash
npm run dev
\`\`\`

### Build for Production
\`\`\`bash
npm run build
npm run start
\`\`\`

### Run Tests
\`\`\`bash
npm run test
\`\`\`

## Deployment

Deploy to Vercel with GitHub:

1. Push code to GitHub
2. Go to vercel.com/new
3. Import repository
4. Configure environment variables
5. Deploy

See SETUP_GUIDE.md Step 4 for detailed instructions.

## Security Features

- Row Level Security (RLS) on all tables
- Stripe webhook signature verification
- Protected routes with authentication
- Secure password handling with Supabase
- CORS protection
- Environment variables for sensitive data

## Troubleshooting

### Common Issues

**Products not showing?**
- Verify SQL scripts were executed
- Check Supabase connection

**Checkout failing?**
- Verify Stripe API keys
- Check webhook configuration

**Email issues?**
- Check spam folder
- Verify Supabase email settings

See DEPLOYMENT_CHECKLIST.md for more help.

## Performance

- Optimized images with Next.js Image component
- Server-side rendering for fast initial loads
- Client-side caching with SWR
- Tailwind CSS for minimal CSS output
- Database indexing on common queries

## Customization

### Change Brand Colors
Edit `app/globals.css` design tokens:
\`\`\`css
--primary: #d4af37; /* Gold */
--secondary: #c0c0c0; /* Silver */
\`\`\`

### Add More Products
Insert into Supabase products table:
\`\`\`sql
INSERT INTO products (name, description, category, price_in_cents, material)
VALUES ('New Bracelet', 'Description', 'Category', 9999, 'Material');
\`\`\`

### Update Product Images
Replace image URLs in products table with actual image links.

## Support

For issues or questions:
1. Check SETUP_GUIDE.md
2. Review DEPLOYMENT_CHECKLIST.md
3. Check application logs in Vercel
4. Open issue on GitHub

## License

MIT License - Feel free to use for personal or commercial projects.

## Author

Created with Sheikh

---

**Ready to launch?** Follow the steps in [SETUP_GUIDE.md](./SETUP_GUIDE.md)!
