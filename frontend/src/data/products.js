const make = (n, name, category, metal, purity, price, originalPrice, extra = {}) => ({
  id: `p${n}`, name: name, category: category, metal: metal, purity: purity, price: price, originalPrice: originalPrice,
  image: `/images/products/p${n}.avif`,
  diamond: null, occasions: [], collection: null, gifts: [], tags: [], badge: null,
  popularity: 50, createdAt: `2026-11-${String(n).padStart(2, '0')}`,
  ...extra,
});




export const products = [
  make(1, 'Aurelle Floral Gold Ring', 'rings', 'gold', '22k', 24500, 28000, { occasions: ['daily', 'festive'], collection: 'floral', gifts: ['her', 'birthday'], tags: ['trending', 'bestseller', 'wedding'], badge: 'Best Seller', popularity: 95 }),

  make(2, 'Solitaire Diamond Ring', 'rings', 'gold', '18k', 58000, 64000, { diamond: 'solitaire', occasions: ['engagement', 'anniversary'], collection: 'solitaire-atelier', gifts: ['her', 'anniversary'], tags: ['trending', 'new'], badge: 'New Arrival', popularity: 92 }),

  make(3, 'Temple Gold Necklace', 'necklaces', 'gold', '22k', 125000, 135000, { occasions: ['wedding', 'festive'], collection: 'temple', gifts: ['wedding'], tags: ['bestseller', 'featured', 'wedding'], badge: 'Best Seller', popularity: 90 }),

  make(4, 'Pearl Drop Earrings', 'earrings', 'gold', '18k', 18500, 21000, { occasions: ['party', 'daily'], collection: 'pearl-petal', gifts: ['her', 'birthday'], tags: ['new', 'trending'], badge: 'New Arrival', popularity: 80 }),
  
  make(5, 'Platinum Couple Band', 'rings', 'platinum', '950', 42000, 45000, { occasions: ['couple', 'engagement'], collection: 'platinum-edit', gifts: ['him', 'anniversary'], tags: ['bestseller', 'new'], badge: 'Best Seller', popularity: 85 }),
  make(6, 'Rose Gold Link Bracelet', 'bracelets', 'gold', '18k', 32000, 36000, { occasions: ['party'], collection: 'minimal', gifts: ['her'], tags: ['trending', 'new'], badge: 'New Arrival', popularity: 70 }),
  make(7, 'Classic Gold Bangle Set', 'bangles', 'gold', '22k', 98000, 105000, { occasions: ['wedding', 'festive'], collection: 'heritage-gold', gifts: ['wedding'], tags: ['bestseller', 'featured', 'wedding'], badge: 'Best Seller', popularity: 88 }),
  make(8, 'Black Bead Mangalsutra', 'mangalsutra', 'gold', '22k', 27500, 30000, { occasions: ['daily', 'wedding'], collection: 'everyday-glow', gifts: ['wedding'], tags: ['new', 'bestseller', 'wedding'], badge: 'New Arrival', popularity: 82 }),
  make(9, 'Cluster Diamond Earrings', 'earrings', 'gold', '18k', 47000, 52000, { diamond: 'cluster', occasions: ['party', 'anniversary'], collection: 'noor-signature', gifts: ['her', 'anniversary'], popularity: 78 }),
  make(10, 'Eternity Diamond Ring', 'rings', 'platinum', '950', 76000, 82000, { diamond: 'eternity', occasions: ['anniversary', 'engagement'], collection: 'platinum-edit', gifts: ['her'] }),
  make(11, 'Diamond Halo Pendant', 'pendants', 'gold', '14k', 29000, 33000, { diamond: 'cluster', occasions: ['party', 'daily'], collection: 'everyday-glow', gifts: ['her', 'birthday'], popularity: 75 }),
  make(12, 'Platinum Wedding Band', 'bands', 'platinum', '950', 36000, 39000, { occasions: ['wedding', 'couple'], collection: 'minimal', gifts: ['him', 'wedding'] }),
  make(13, 'Platinum Curb Chain', 'chains', 'platinum', '950', 88000, 92000, { occasions: ['daily'], collection: 'platinum-edit', gifts: ['him'] }),
  make(14, 'Kids Gold Studs', 'earrings', 'gold', '14k', 8500, 9500, { occasions: ['daily'], collection: 'everyday-glow', gifts: ['kids', 'birthday'], popularity: 60 }),
  make(15, 'Little Star Gold Pendant', 'pendants', 'gold', '18k', 9800, 11000, { occasions: ['daily'], collection: 'minimal', gifts: ['kids'] }),
  make(16, 'Bridal Bloom Choker', 'necklaces', 'gold', '22k', 185000, 198000, { occasions: ['wedding'], collection: 'bridal-bloom', gifts: ['wedding'], popularity: 86 }),
  make(17, 'Bridal Bloom Jhumkas', 'earrings', 'gold', '22k', 54000, 59000, { occasions: ['wedding', 'festive'], collection: 'bridal-bloom', gifts: ['wedding'], popularity: 83 }),
  make(18, 'Heritage Kada Bangle', 'bangles', 'gold', '22k', 64000, 69000, { occasions: ['festive'], collection: 'heritage-gold', gifts: ['him'] }),
  make(19, 'Diamond Tennis Bracelet', 'bracelets', 'gold', '18k', 145000, 160000, { diamond: 'eternity', occasions: ['party', 'anniversary'], collection: 'noor-signature', gifts: ['anniversary'] }),
  make(20, 'Solitaire Diamond Studs', 'earrings', 'platinum', '950', 68000, 72000, { diamond: 'solitaire', occasions: ['engagement', 'daily'], collection: 'solitaire-atelier', gifts: ['her'] }),
  make(21, 'Minimal Gold Chain', 'chains', 'gold', '18k', 22000, 22000, { occasions: ['daily'], collection: 'minimal', gifts: ['him', 'birthday'] }),
  make(22, 'Floral Diamond Mangalsutra', 'mangalsutra', 'gold', '18k', 49000, 54000, { diamond: 'cluster', occasions: ['wedding', 'anniversary'], collection: 'floral', gifts: ['wedding'] }),
  make(23, 'Pearl Petal Necklace', 'necklaces', 'gold', '14k', 39000, 43000, { occasions: ['party'], collection: 'pearl-petal', gifts: ['her'] }),
  make(24, 'Mens Gold Signet Ring', 'rings', 'gold', '22k', 45000, 48000, { occasions: ['festive'], collection: 'heritage-gold', gifts: ['him', 'birthday'] }),
  make(25, 'Platinum Charm Pendant', 'pendants', 'platinum', '950', 22000, 24000, { occasions: ['daily'], collection: 'minimal', gifts: ['her'], popularity: 55 }),
];

// console.log(products);
// console.log(JSON.stringify(products, null, 2));