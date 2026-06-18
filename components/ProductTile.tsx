"use client";

import { Product } from "@/lib/types";
import { IconPlus } from "./Icons";

// CSS-tile placeholder — flat coloured block with the product name. No images.
export function ProductTile({
  product,
  onAdd,
  suggested,
  compact,
}: {
  product: Product;
  onAdd?: (id: string) => void;
  suggested?: boolean;
  compact?: boolean;
}) {
  return (
    <div className={`rule-all bg-paper ${suggested ? "ring-1 ring-accent" : ""}`}>
      <div
        className="relative flex items-end p-3"
        style={{
          background: product.tileColor,
          height: compact ? 64 : 104,
        }}
      >
        {suggested && (
          <span className="absolute top-2 right-2 eyebrow" style={{ color: "var(--ink)" }}>
            Suggested
          </span>
        )}
      </div>
      <div className="rule-t p-3">
        <div className="eyebrow">{product.category}</div>
        <div className="mt-1 text-[13px] leading-tight text-ink">{product.name}</div>
        <div className="mt-2 flex items-center justify-between">
          <span className="mono text-[13px] text-ink-2">
            ₱{product.price.toLocaleString()}
          </span>
          {onAdd && (
            <button
              onClick={() => onAdd(product.id)}
              className="icon-square hover:bg-ink hover:text-paper transition-colors"
              aria-label={`Add ${product.name} to cart`}
            >
              <IconPlus size={15} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
