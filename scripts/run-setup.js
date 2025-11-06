#!/usr/bin/env node
import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase environment variables")
  process.exit(1)
}

const client = createClient(supabaseUrl, supabaseKey)

async function runSetup() {
  console.log("Starting database setup...\n")

  try {
    // Create tables
    console.log("Step 1: Creating tables...")
    const tablesSQL = `
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  price_in_cents INTEGER NOT NULL,
  image_url TEXT,
  material TEXT,
  in_stock BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.cart_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  stripe_session_id TEXT,
  total_price_in_cents INTEGER NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL,
  price_in_cents INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  first_name TEXT,
  last_name TEXT,
  email TEXT,
  phone TEXT,
  address TEXT,
  city TEXT,
  postal_code TEXT,
  country TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public to read products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Allow users to manage their own cart" ON public.cart_items FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Allow users to view their own orders" ON public.orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Allow users to insert their own orders" ON public.orders FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Allow users to view their order items" ON public.order_items FOR SELECT USING (EXISTS (SELECT 1 FROM public.orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid()));
CREATE POLICY "Allow users to view their own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Allow users to update their own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Allow users to insert their own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
    `

    const { error: tablesError } = await client.rpc("exec", { sql: tablesSQL })
    if (tablesError) throw tablesError
    console.log("✓ Tables created successfully\n")

    // Seed products
    console.log("Step 2: Seeding products...")
    const products = [
      {
        name: "Minimalist Gold Bracelet",
        description: "Elegant 14k gold-plated bracelet with sleek design",
        category: "Minimalist",
        price_in_cents: 8999,
        material: "14K Gold Plated",
        image_url: "/gold-minimalist-bracelet.jpg",
      },
      {
        name: "Sterling Silver Chain",
        description: "Timeless sterling silver chain bracelet",
        category: "Classic",
        price_in_cents: 7999,
        material: "Sterling Silver",
        image_url: "/sterling-silver-chain.jpg",
      },
      {
        name: "Gemstone Collection",
        description: "Beautiful bracelet featuring amethyst and rose quartz",
        category: "Gemstone",
        price_in_cents: 12999,
        material: "Gemstone & Silver",
        image_url: "/gemstone-bracelet.png",
      },
      {
        name: "Bohemian Beaded",
        description: "Colorful beaded bracelet with bohemian style",
        category: "Bohemian",
        price_in_cents: 5999,
        material: "Natural Beads",
        image_url: "/bohemian-beaded.jpg",
      },
      {
        name: "Luxury Diamond Line",
        description: "Premium diamond bracelet for special occasions",
        category: "Luxury",
        price_in_cents: 29999,
        material: "18K Gold & Diamonds",
        image_url: "/luxury-diamond-bracelet.jpg",
      },
    ]

    const { error: seedError } = await client.from("products").insert(products)
    if (seedError) throw seedError
    console.log("✓ Products seeded successfully\n")

    console.log("Database setup complete!")
  } catch (error) {
    console.error("Setup failed:", error)
    process.exit(1)
  }
}

runSetup()
