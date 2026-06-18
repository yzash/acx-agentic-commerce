"use client";

import { useJourney } from "@/context/JourneyProvider";
import { productById } from "@/lib/dummy/catalog";
import { ProductTile } from "./ProductTile";

// Horizontal strip of agent-suggested products (from `suggest` actions).
export function SuggestionStrip() {
  const { suggestions, addToCart } = useJourney();
  if (suggestions.length === 0) return null;
  const products = suggestions.map(productById).filter(Boolean);
  if (products.length === 0) return null;

  return (
    <div className="rule-b bg-paper-2 px-3 py-2.5">
      <div className="eyebrow mb-1.5">Agent suggestions</div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {products.map((p) => (
          <div key={p!.id} className="w-[128px] flex-none">
            <ProductTile product={p!} onAdd={addToCart} suggested compact />
          </div>
        ))}
      </div>
    </div>
  );
}
