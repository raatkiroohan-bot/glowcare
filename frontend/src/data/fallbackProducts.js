/* Fallback catalogue — identical to backend/data/products.js.
   Used only when the API is unreachable. */

const fallbackProducts = [
  {
    "name": "Gentle Cloud Foaming Cleanser",
    "slug": "gentle-cloud-foaming-cleanser",
    "category": "Cleanser",
    "price": 549,
    "mrp": 699,
    "description": "A cloud-soft foaming cleanser that lifts away dirt, sunscreen and city pollution without stripping your skin. Leaves skin calm, clean and comfortably hydrated.",
    "ingredients": [
      "Glycerin",
      "Oat Extract",
      "Panthenol",
      "Chamomile",
      "Allantoin"
    ],
    "benefits": [
      "Removes dirt and SPF gently",
      "No tight or dry feeling",
      "Soothes sensitive skin",
      "pH-balanced formula"
    ],
    "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=900&auto=format&fit=crop",
    "images": [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=900&auto=format&fit=crop"
    ],
    "stock": 48,
    "rating": 4.6,
    "reviewsCount": 214,
    "skinType": "All skin types",
    "isFeatured": true,
    "isBestSeller": true
  },
  {
    "name": "Hydra Barrier Moisturiser",
    "slug": "hydra-barrier-moisturiser",
    "category": "Moisturizer",
    "price": 899,
    "mrp": 1099,
    "description": "A rich yet fast-absorbing moisturiser that rebuilds the skin barrier and locks in hydration for 48 hours. Skin feels plump, soft and resilient from the first use.",
    "ingredients": [
      "Ceramide NP",
      "Squalane",
      "Shea Butter",
      "Hyaluronic Acid",
      "Niacinamide"
    ],
    "benefits": [
      "48-hour deep hydration",
      "Strengthens the skin barrier",
      "Reduces redness and flaking",
      "Non-greasy finish"
    ],
    "image": "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=900&auto=format&fit=crop",
    "images": [
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=900&auto=format&fit=crop"
    ],
    "stock": 36,
    "rating": 4.8,
    "reviewsCount": 342,
    "skinType": "Dry to normal",
    "isFeatured": true,
    "isBestSeller": true
  },
  {
    "name": "Vitamin C Radiance Serum",
    "slug": "vitamin-c-radiance-serum",
    "category": "Serum",
    "price": 999,
    "mrp": 1299,
    "description": "A stable 15% Vitamin C serum that brightens dull skin, fades dark spots and brings back a healthy glow. Ferulic acid and Vitamin E keep the formula fresh and effective.",
    "ingredients": [
      "15% Ethyl Ascorbic Acid",
      "Ferulic Acid",
      "Vitamin E",
      "Hyaluronic Acid",
      "Orange Extract"
    ],
    "benefits": [
      "Brightens dull skin",
      "Fades dark spots and pigmentation",
      "Boosts collagen",
      "Antioxidant protection"
    ],
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=900&auto=format&fit=crop",
    "images": [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=900&auto=format&fit=crop"
    ],
    "stock": 30,
    "rating": 4.7,
    "reviewsCount": 428,
    "skinType": "All skin types",
    "isFeatured": true,
    "isBestSeller": true
  },
  {
    "name": "Invisible Matte Sunscreen SPF 50",
    "slug": "invisible-matte-sunscreen-spf-50",
    "category": "Sunscreen",
    "price": 699,
    "mrp": 849,
    "description": "A truly invisible SPF 50 that leaves zero white cast and a soft matte finish. Sits beautifully under makeup and never pills, even on humid Indian summer days.",
    "ingredients": [
      "Uvinul A Plus",
      "Tinosorb S",
      "Niacinamide",
      "Green Tea",
      "Aloe Vera"
    ],
    "benefits": [
      "SPF 50 PA++++ protection",
      "Zero white cast",
      "Matte, non-greasy finish",
      "Makeup-friendly"
    ],
    "image": "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=900&auto=format&fit=crop",
    "images": [
      "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=900&auto=format&fit=crop"
    ],
    "stock": 52,
    "rating": 4.5,
    "reviewsCount": 189,
    "skinType": "Oily to combination",
    "isFeatured": true,
    "isBestSeller": false
  },
  {
    "name": "Calming Green Tea Toner",
    "slug": "calming-green-tea-toner",
    "category": "Toner",
    "price": 599,
    "mrp": 749,
    "description": "An alcohol-free green tea toner that calms redness, refines pores and preps skin to absorb the rest of your routine. A gentle reset after every cleanse.",
    "ingredients": [
      "Green Tea Extract",
      "Centella Asiatica",
      "Panthenol",
      "Glycerin",
      "Allantoin"
    ],
    "benefits": [
      "Calms redness and irritation",
      "Refines the look of pores",
      "Balances skin after cleansing",
      "Alcohol-free"
    ],
    "image": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=900&auto=format&fit=crop",
    "images": [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=900&auto=format&fit=crop"
    ],
    "stock": 44,
    "rating": 4.4,
    "reviewsCount": 156,
    "skinType": "Sensitive to combination",
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "name": "Hyaluronic Deep Hydration Serum",
    "slug": "hyaluronic-deep-hydration-serum",
    "category": "Serum",
    "price": 849,
    "mrp": 999,
    "description": "A multi-weight hyaluronic acid serum that drenches every layer of skin in moisture. Fine lines from dehydration soften within days, and skin stays bouncy all day.",
    "ingredients": [
      "Multi-weight Hyaluronic Acid",
      "Vitamin B5",
      "Glycerin",
      "Beta Glucan",
      "Aloe Vera"
    ],
    "benefits": [
      "Instant deep hydration",
      "Plumps fine dehydration lines",
      "Lightweight, non-sticky",
      "Layers well under creams"
    ],
    "image": "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=900&auto=format&fit=crop",
    "images": [
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=900&auto=format&fit=crop"
    ],
    "stock": 40,
    "rating": 4.8,
    "reviewsCount": 301,
    "skinType": "All skin types",
    "isFeatured": true,
    "isBestSeller": true
  },
  {
    "name": "Ceramide Repair Night Cream",
    "slug": "ceramide-repair-night-cream",
    "category": "Moisturizer",
    "price": 1099,
    "mrp": 1399,
    "description": "An overnight repair cream with five ceramides that rebuilds a damaged barrier while you sleep. Wake up to stronger, calmer, deeply nourished skin.",
    "ingredients": [
      "Ceramide NP, AP, EOP",
      "Cholesterol",
      "Squalane",
      "Shea Butter",
      "Peptide Complex"
    ],
    "benefits": [
      "Repairs the skin barrier overnight",
      "Deep nourishment without heaviness",
      "Calms stressed skin",
      "Improves elasticity"
    ],
    "image": "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=900&auto=format&fit=crop",
    "images": [
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=900&auto=format&fit=crop"
    ],
    "stock": 28,
    "rating": 4.9,
    "reviewsCount": 267,
    "skinType": "Dry to sensitive",
    "isFeatured": true,
    "isBestSeller": false
  },
  {
    "name": "Niacinamide 10% Clarifying Serum",
    "slug": "niacinamide-10-clarifying-serum",
    "category": "Serum",
    "price": 799,
    "mrp": 949,
    "description": "A 10% niacinamide serum with zinc that visibly reduces pores, controls excess oil and fades post-acne marks. Gentle enough for daily use, strong enough to show results.",
    "ingredients": [
      "10% Niacinamide",
      "Zinc PCA",
      "Hyaluronic Acid",
      "Panthenol",
      "Green Tea"
    ],
    "benefits": [
      "Minimises the look of pores",
      "Controls excess oil",
      "Fades acne marks",
      "Evens skin tone"
    ],
    "image": "https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?q=80&w=900&auto=format&fit=crop",
    "images": [
      "https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=900&auto=format&fit=crop"
    ],
    "stock": 55,
    "rating": 4.6,
    "reviewsCount": 512,
    "skinType": "Oily to combination",
    "isFeatured": false,
    "isBestSeller": true
  },
  {
    "name": "Rose Water Hydrating Toner",
    "slug": "rose-water-hydrating-toner",
    "category": "Toner",
    "price": 499,
    "mrp": 649,
    "description": "Pure steam-distilled rose water with a touch of glycerin for a refreshing burst of hydration. Mist it on anytime for an instant dewy glow.",
    "ingredients": [
      "Steam-distilled Rose Water",
      "Glycerin",
      "Aloe Vera",
      "Rosehip Extract",
      "Panthenol"
    ],
    "benefits": [
      "Instant refreshing hydration",
      "Gentle dewy glow",
      "Soothes and refreshes",
      "Doubles as a face mist"
    ],
    "image": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=900&auto=format&fit=crop",
    "images": [
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=900&auto=format&fit=crop"
    ],
    "stock": 60,
    "rating": 4.3,
    "reviewsCount": 98,
    "skinType": "All skin types",
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "name": "Mineral Sunscreen SPF 30",
    "slug": "mineral-sunscreen-spf-30",
    "category": "Sunscreen",
    "price": 649,
    "mrp": 799,
    "description": "A gentle mineral sunscreen with zinc oxide, made for sensitive and reactive skin. No fragrance, no sting, no irritation — just reliable everyday sun protection.",
    "ingredients": [
      "Zinc Oxide 20%",
      "Titanium Dioxide",
      "Squalane",
      "Aloe Vera",
      "Vitamin E"
    ],
    "benefits": [
      "Gentle mineral protection",
      "Safe for sensitive skin",
      "Fragrance-free",
      "Reef-friendly formula"
    ],
    "image": "https://images.unsplash.com/photo-1552046122-03184de85e08?q=80&w=900&auto=format&fit=crop",
    "images": [
      "https://images.unsplash.com/photo-1552046122-03184de85e08?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=900&auto=format&fit=crop"
    ],
    "stock": 38,
    "rating": 4.4,
    "reviewsCount": 143,
    "skinType": "Sensitive",
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "name": "AHA Gentle Exfoliating Cleanser",
    "slug": "aha-gentle-exfoliating-cleanser",
    "category": "Cleanser",
    "price": 649,
    "mrp": 799,
    "description": "A low-strength AHA cleanser that gently dissolves dull surface cells as you wash. Skin looks smoother and brighter in two weeks, with no scrubbing and no irritation.",
    "ingredients": [
      "5% Lactic Acid",
      "Glycolic Acid",
      "Glycerin",
      "Chamomile",
      "Allantoin"
    ],
    "benefits": [
      "Gentle daily exfoliation",
      "Smoother, brighter skin",
      "Unclogs pores",
      "No harsh scrubs"
    ],
    "image": "https://images.unsplash.com/photo-1607602132700-068258431c6c?q=80&w=900&auto=format&fit=crop",
    "images": [
      "https://images.unsplash.com/photo-1607602132700-068258431c6c?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=900&auto=format&fit=crop"
    ],
    "stock": 33,
    "rating": 4.5,
    "reviewsCount": 176,
    "skinType": "Normal to combination",
    "isFeatured": false,
    "isBestSeller": false
  },
  {
    "name": "Squalane Nourishing Face Oil",
    "slug": "squalane-nourishing-face-oil",
    "category": "Serum",
    "price": 949,
    "mrp": 1199,
    "description": "A feather-light squalane face oil that seals in moisture and restores a soft, lit-from-within glow. Absorbs in seconds with no greasy residue.",
    "ingredients": [
      "100% Olive Squalane",
      "Jojoba Oil",
      "Vitamin E",
      "Rosehip Oil",
      "Sea Buckthorn"
    ],
    "benefits": [
      "Locks in moisture",
      "Restores natural glow",
      "Non-comedogenic",
      "Absorbs quickly, no grease"
    ],
    "image": "https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=900&auto=format&fit=crop",
    "images": [
      "https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=900&auto=format&fit=crop"
    ],
    "stock": 26,
    "rating": 4.7,
    "reviewsCount": 203,
    "skinType": "Dry to normal",
    "isFeatured": true,
    "isBestSeller": false
  }
];

export default fallbackProducts;
