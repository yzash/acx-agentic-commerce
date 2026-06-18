"use client";

import { useState } from "react";
import { useJourney } from "@/context/JourneyProvider";
import { CATALOG, CATEGORIES } from "@/lib/dummy/catalog";
import { Category } from "@/lib/types";
import { ProductTile } from "../ProductTile";
import { ChatPanel } from "../ChatPanel";
import { CartDrawer } from "../CartDrawer";
import { IconCheck } from "../Icons";

// Web storefront — wider layout, same catalog/agent/cart/conversation, faceted search.
export function WebView() {
  const { addToCart, suggestions, conversation, cartCount } = useJourney();
  const [filter, setFilter] = useState<Category | "All">("All");
  const [q, setQ] = useState("");

  const products = CATALOG.filter((p) => {
    const matchCat = filter === "All" || p.category === filter;
    const matchQ = !q || p.name.toLowerCase().includes(q.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div className="flex h-full flex-col bg-paper-3">
      {/* Continuity banner */}
      <div className="rule-b flex items-center gap-2 bg-accent-soft px-5 py-2">
        <IconCheck size={15} className="text-accent" />
        <span className="text-[12px]" style={{ color: "var(--accent)" }}>
          Continued from app — your cart ({cartCount} items) and {conversation.length}-message
          conversation carried over. Nothing re-entered.
        </span>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Faceted catalog */}
        <div className="flex min-w-0 flex-1 flex-col rule-r bg-paper">
          <div className="rule-b flex flex-wrap items-center gap-2 px-5 py-3">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search the Anko range"
              className="rule-all bg-paper-2 px-3 py-1.5 text-[12px] outline-none placeholder:text-muted-2"
            />
            <div className="flex flex-wrap gap-1">
              {(["All", ...CATEGORIES] as (Category | "All")[]).map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={`px-2.5 py-1 mono text-[10px] uppercase tracking-wider transition-colors ${
                    filter === c
                      ? "bg-ink text-paper"
                      : "rule-all bg-paper text-muted hover:text-ink"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((p) => (
                <ProductTile
                  key={p.id}
                  product={p}
                  onAdd={addToCart}
                  suggested={suggestions.includes(p.id)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Agent + cart, carried over */}
        <div className="flex w-[340px] flex-none flex-col">
          <div className="min-h-0 flex-1 rule-b">
            <ChatPanel placeholder="Continue with the agent on web…" />
          </div>
          <div className="h-[44%] min-h-0">
            <CartDrawer />
          </div>
        </div>
      </div>
    </div>
  );
}
