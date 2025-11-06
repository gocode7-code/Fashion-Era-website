export interface Product {
  id: string
  name: string
  description: string
  priceInCents: number
  material: string
  category: string
  image?: string
}

// This will be fetched from Supabase in the actual app
// This is a backup for reference
export const PRODUCT_CATEGORIES = ["all", "classic", "modern", "minimalist", "gemstone", "luxury", "bohemian"]
