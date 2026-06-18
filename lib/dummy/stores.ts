import { Store } from "@/lib/types";

// Three nearby Ayala-Malls-adjacent stores (synthetic).
export const STORES: Store[] = [
  {
    id: "store-04",
    name: "Anko · Glorietta 2",
    location: "Ayala Center, Makati",
    distanceKm: 0.4,
  },
  {
    id: "store-09",
    name: "Anko · Greenbelt 3",
    location: "Ayala Center, Makati",
    distanceKm: 1.1,
  },
  {
    id: "store-12",
    name: "Anko · Ayala Malls Manila Bay",
    location: "Aseana, Parañaque",
    distanceKm: 7.8,
  },
];

export const storeById = (id: string): Store | undefined =>
  STORES.find((s) => s.id === id);
