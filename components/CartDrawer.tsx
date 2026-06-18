"use client";

import { useJourney } from "@/context/JourneyProvider";
import { storeById } from "@/lib/dummy/stores";

// Live cart — the SAME cart object across all channels.
export function CartDrawer({ dense }: { dense?: boolean }) {
  const { cart, cartTotal, removeFromCart, reservedStoreId, profile } = useJourney();
  const overBudget = profile.budget ? cartTotal > profile.budget : false;
  const store = reservedStoreId ? storeById(reservedStoreId) : undefined;

  return (
    <div className="flex h-full flex-col bg-paper">
      <div className="rule-b flex items-center justify-between px-4 py-3">
        <span className="eyebrow" style={{ color: "var(--ink)" }}>
          Cart · {cart.length} {cart.length === 1 ? "line" : "lines"}
        </span>
        {profile.budget && (
          <span className="mono text-[10px] text-muted-2">
            budget ₱{profile.budget.toLocaleString()}
          </span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        {cart.length === 0 && (
          <p className="px-4 py-8 text-center text-[13px] text-muted-2 body-serif">
            Cart is empty. The agent will fill it as you chat.
          </p>
        )}
        {cart.map((line) => (
          <div key={line.productId} className="rule-b flex items-center gap-3 px-4 py-2.5">
            <div
              className="h-8 w-8 flex-none rule-all"
              style={{ background: line.tileColor }}
            />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[12.5px] text-ink">{line.name}</div>
              <div className="mono text-[10px] text-muted-2">
                {line.qty} × ₱{line.price.toLocaleString()}
              </div>
            </div>
            {!dense && (
              <button
                onClick={() => removeFromCart(line.productId)}
                className="mono text-[10px] text-muted-2 hover:text-warn"
              >
                remove
              </button>
            )}
          </div>
        ))}
      </div>

      {reservedStoreId && (
        <div className="rule-t bg-accent-soft px-4 py-2">
          <span className="mono text-[10px]" style={{ color: "var(--accent)" }}>
            reserved for pickup · {store?.name ?? reservedStoreId}
          </span>
        </div>
      )}

      <div className="rule-t flex items-center justify-between px-4 py-3">
        <span className="eyebrow" style={{ color: "var(--ink)" }}>
          Total
        </span>
        <span
          className="mono text-[15px]"
          style={{ color: overBudget ? "var(--warn)" : "var(--ink)" }}
        >
          ₱{cartTotal.toLocaleString()}
        </span>
      </div>
      {overBudget && (
        <div className="rule-t px-4 py-1.5">
          <span className="mono text-[10px] text-warn">over stated budget</span>
        </div>
      )}
    </div>
  );
}
