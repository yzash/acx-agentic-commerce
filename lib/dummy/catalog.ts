import { Product, Category } from "@/lib/types";

// Synthetic Anko-flavour catalog: value/lifestyle home & general merch.
// tileColor stays within a flat, doctrine-friendly palette (no neon/purple/teal).
const PALETTE: Record<Category, string[]> = {
  Homewares: ["#E7E2D8", "#D8CFC0", "#C9BCA8", "#EAE6DD"],
  Apparel: ["#D5DBE2", "#C2CBD6", "#B6BFCB", "#DDE2E8"],
  Kids: ["#E3DCCB", "#DCD2BE", "#E8E0CE", "#D2C7B0"],
  Lifestyle: ["#DCDCD6", "#CFCFC7", "#E2E2DC", "#C7C7BD"],
  Kitchen: ["#D9D2C7", "#CABFAE", "#E0DACE", "#BFB4A0"],
};

let colorIdx: Record<Category, number> = {
  Homewares: 0,
  Apparel: 0,
  Kids: 0,
  Lifestyle: 0,
  Kitchen: 0,
};

function tile(category: Category): string {
  const arr = PALETTE[category];
  const c = arr[colorIdx[category] % arr.length];
  colorIdx[category]++;
  return c;
}

// stock helper — deterministic-ish spread across the 3 stores
function stock(a: number, b: number, c: number) {
  return [
    { storeId: "store-04", qty: a },
    { storeId: "store-09", qty: b },
    { storeId: "store-12", qty: c },
  ];
}

interface Seed {
  id: string;
  name: string;
  price: number;
  category: Category;
  blurb: string;
  s: [number, number, number];
}

const SEEDS: Seed[] = [
  // Homewares
  { id: "hw-01", name: "Linen Blend Throw Pillow", price: 299, category: "Homewares", blurb: "Soft linen-blend cover, hidden zip.", s: [12, 4, 0] },
  { id: "hw-02", name: "Waffle Cotton Bath Towel", price: 349, category: "Homewares", blurb: "Quick-dry waffle weave, 70×140cm.", s: [20, 8, 5] },
  { id: "hw-03", name: "Stoneware Table Lamp", price: 899, category: "Homewares", blurb: "Matte stoneware base, linen shade.", s: [3, 0, 2] },
  { id: "hw-04", name: "Ribbed Glass Tumbler Set", price: 249, category: "Homewares", blurb: "Set of 4, ribbed soda-lime glass.", s: [15, 6, 9] },
  { id: "hw-05", name: "Cotton Storage Basket", price: 399, category: "Homewares", blurb: "Woven cotton rope, collapsible.", s: [9, 3, 4] },
  { id: "hw-06", name: "Brushed Photo Frame 5×7", price: 179, category: "Homewares", blurb: "Brushed-metal look, tabletop or wall.", s: [22, 11, 7] },
  { id: "hw-07", name: "Quilted Cotton Bedspread", price: 1299, category: "Homewares", blurb: "Pre-washed quilted cotton, Queen.", s: [4, 1, 0] },
  { id: "hw-08", name: "Scented Soy Candle", price: 229, category: "Homewares", blurb: "Sandalwood & cedar, 35hr burn.", s: [30, 14, 12] },
  { id: "hw-09", name: "Wall Clock 30cm", price: 449, category: "Homewares", blurb: "Silent sweep, matte rim.", s: [7, 2, 3] },
  { id: "hw-10", name: "Microfibre Floor Rug", price: 799, category: "Homewares", blurb: "Plush microfibre, 120×170cm.", s: [5, 2, 1] },

  // Kitchen
  { id: "kt-01", name: "Non-Stick Frying Pan 24cm", price: 599, category: "Kitchen", blurb: "Triple-layer non-stick, induction-safe.", s: [10, 4, 6] },
  { id: "kt-02", name: "Bamboo Cutting Board", price: 199, category: "Kitchen", blurb: "Solid bamboo, juice groove.", s: [18, 9, 8] },
  { id: "kt-03", name: "Stackable Food Containers", price: 329, category: "Kitchen", blurb: "Set of 5, airtight, BPA-free.", s: [14, 7, 10] },
  { id: "kt-04", name: "Stainless Steel Kettle 1.7L", price: 749, category: "Kitchen", blurb: "Cordless, auto shut-off.", s: [6, 3, 2] },
  { id: "kt-05", name: "Ceramic Dinnerware Set", price: 1099, category: "Kitchen", blurb: "16-piece, reactive glaze.", s: [3, 1, 1] },
  { id: "kt-06", name: "Silicone Utensil Set", price: 279, category: "Kitchen", blurb: "5-piece, heat-safe to 220°C.", s: [16, 8, 5] },
  { id: "kt-07", name: "Glass Meal Prep Jars", price: 359, category: "Kitchen", blurb: "Set of 4 with bamboo lids.", s: [11, 5, 7] },
  { id: "kt-08", name: "Cast-Look Casserole 4L", price: 1299, category: "Kitchen", blurb: "Enamel-coated, oven-to-table.", s: [2, 0, 1] },

  // Apparel
  { id: "ap-01", name: "Organic Cotton Tee", price: 199, category: "Apparel", blurb: "Mid-weight crew, unisex.", s: [40, 22, 18] },
  { id: "ap-02", name: "Everyday Chino Shorts", price: 449, category: "Apparel", blurb: "Stretch cotton twill.", s: [17, 9, 6] },
  { id: "ap-03", name: "Brushed Fleece Hoodie", price: 699, category: "Apparel", blurb: "Brushed-back fleece, kangaroo pocket.", s: [12, 5, 4] },
  { id: "ap-04", name: "Linen Camp Shirt", price: 549, category: "Apparel", blurb: "Breathable linen blend, camp collar.", s: [9, 3, 2] },
  { id: "ap-05", name: "Ankle Sport Socks 5pk", price: 149, category: "Apparel", blurb: "Cushioned sole, breathable mesh.", s: [50, 30, 25] },
  { id: "ap-06", name: "Packable Rain Jacket", price: 899, category: "Apparel", blurb: "Water-repellent, packs to pouch.", s: [6, 2, 1] },
  { id: "ap-07", name: "Ribbed Tank Top", price: 179, category: "Apparel", blurb: "Stretch rib, layering staple.", s: [28, 14, 11] },
  { id: "ap-08", name: "Jersey Lounge Pants", price: 399, category: "Apparel", blurb: "Soft jersey, drawcord waist.", s: [13, 6, 5] },

  // Kids
  { id: "kd-01", name: "Kids Printed Pajama Set", price: 349, category: "Kids", blurb: "Cotton blend, glow-in-the-dark print.", s: [15, 7, 6] },
  { id: "kd-02", name: "Plush Bedtime Bear", price: 299, category: "Kids", blurb: "Super-soft, machine washable.", s: [20, 9, 8] },
  { id: "kd-03", name: "Kids Backpack 12L", price: 499, category: "Kids", blurb: "Padded straps, name tag.", s: [10, 4, 3] },
  { id: "kd-04", name: "Stacking Block Set", price: 259, category: "Kids", blurb: "30 pieces, rounded edges.", s: [18, 8, 7] },
  { id: "kd-05", name: "Kids Water Bottle 500ml", price: 199, category: "Kids", blurb: "Leak-proof flip lid.", s: [25, 12, 10] },
  { id: "kd-06", name: "Toddler Hooded Towel", price: 329, category: "Kids", blurb: "Cotton terry, animal hood.", s: [12, 5, 4] },
  { id: "kd-07", name: "Crayon & Activity Pack", price: 149, category: "Kids", blurb: "24 crayons + 20-page pad.", s: [30, 15, 12] },

  // Lifestyle
  { id: "lf-01", name: "Insulated Water Bottle 750ml", price: 399, category: "Lifestyle", blurb: "Double-wall steel, 12hr cold.", s: [22, 10, 9] },
  { id: "lf-02", name: "Canvas Tote Bag", price: 199, category: "Lifestyle", blurb: "Heavy canvas, inner pocket.", s: [35, 18, 14] },
  { id: "lf-03", name: "Yoga Mat 6mm", price: 599, category: "Lifestyle", blurb: "Non-slip TPE, carry strap.", s: [8, 3, 2] },
  { id: "lf-04", name: "Travel Toiletry Kit", price: 349, category: "Lifestyle", blurb: "Hanging organiser, water-resistant.", s: [11, 5, 4] },
  { id: "lf-05", name: "LED Desk Lamp", price: 749, category: "Lifestyle", blurb: "Dimmable, USB charge port.", s: [6, 2, 1] },
  { id: "lf-06", name: "Acrylic Sunglasses", price: 249, category: "Lifestyle", blurb: "UV400, lightweight frame.", s: [19, 9, 7] },
  { id: "lf-07", name: "Memory Foam Travel Pillow", price: 299, category: "Lifestyle", blurb: "Contoured neck support, washable cover.", s: [14, 6, 5] },
  { id: "lf-08", name: "Reusable Cup 350ml", price: 179, category: "Lifestyle", blurb: "Double-wall, silicone band.", s: [26, 13, 10] },
  { id: "lf-09", name: "Resistance Band Set", price: 329, category: "Lifestyle", blurb: "3 tension levels, mesh bag.", s: [12, 5, 4] },
  { id: "lf-10", name: "Weekender Duffel Bag", price: 999, category: "Lifestyle", blurb: "Water-resistant, shoe compartment.", s: [4, 1, 1] },
];

export const CATALOG: Product[] = SEEDS.map((seed) => ({
  id: seed.id,
  name: seed.name,
  price: seed.price,
  category: seed.category,
  tileColor: tile(seed.category),
  blurb: seed.blurb,
  stock: stock(seed.s[0], seed.s[1], seed.s[2]),
}));

export const productById = (id: string): Product | undefined =>
  CATALOG.find((p) => p.id === id);

export const CATEGORIES: Category[] = [
  "Homewares",
  "Kitchen",
  "Apparel",
  "Kids",
  "Lifestyle",
];

// Compact catalog sent to the model (keeps tokens small).
export function compactCatalog() {
  return CATALOG.map((p) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    category: p.category,
  }));
}
