import { CustomerProfile } from "@/lib/types";

// "Maria" — Anko Club member. 100% synthetic.
export const PROFILE: CustomerProfile = {
  id: "cust-maria-0917",
  name: "Maria",
  loyaltyTier: "Anko Club · Gold",
  points: 2480,
  gcashLinked: true,
  homeMall: "Ayala Center, Makati",
  nearStore: "store-04", // Glorietta 2
  budget: 2500,
  recentPurchases: [
    { name: "Quilted Cotton Bedspread", date: "2026-05-22", price: 1299 },
    { name: "Scented Soy Candle", date: "2026-05-22", price: 229 },
    { name: "Organic Cotton Tee", date: "2026-04-30", price: 199 },
  ],
};
