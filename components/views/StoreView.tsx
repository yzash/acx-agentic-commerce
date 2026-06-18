"use client";

import { useEffect, useState } from "react";
import { useJourney } from "@/context/JourneyProvider";
import { productById } from "@/lib/dummy/catalog";
import { ClientelingResponse } from "@/lib/types";
import { CLIENTELING_FALLBACK } from "@/lib/fallbacks";
import { PROFILE } from "@/lib/dummy/profile";
import { CartDrawer } from "../CartDrawer";
import { ProductTile } from "../ProductTile";
import { IconUser, IconWallet, IconCheck, IconSpark } from "../Icons";

// Store associate / clienteling view — tablet-framed customer 360.
export function StoreView() {
  const { profile, cart, addToCart, checkoutGCash, gcashPaid, cartTotal, visitLogged } =
    useJourney();
  const [cl, setCl] = useState<ClientelingResponse>(CLIENTELING_FALLBACK);

  // Separate /api/agent clienteling task — talking points + next-best.
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch("/api/agent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            task: "clienteling",
            channel: "store",
            conversation: [],
            cart,
            profile: PROFILE,
          }),
        });
        if (!res.ok) throw new Error();
        const data: ClientelingResponse = await res.json();
        if (alive && Array.isArray(data.talkingPoints)) setCl(data);
      } catch {
        if (alive) setCl(CLIENTELING_FALLBACK);
      }
    })();
    return () => {
      alive = false;
    };
    // Re-fetch when the cart line count changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cart.length]);

  const nextBest = cl.nextBest.map(productById).filter(Boolean);

  return (
    <div className="flex h-full items-center justify-center bg-paper-3 p-4">
      {/* Tablet frame — doctrine-flat 1px rectangle */}
      <div
        className="flex h-full max-h-[760px] w-full max-w-[1000px] flex-col bg-paper"
        style={{ border: "1px solid var(--ink)" }}
      >
        {/* Associate header + presence */}
        <div className="rule-b flex items-center justify-between px-5 py-3">
          <div>
            <div className="eyebrow">Store associate · clienteling</div>
            <div className="headline mt-0.5 text-[16px] text-ink">
              Customer <span className="serif-accent">360</span>
            </div>
          </div>
          <div className="flex items-center gap-2 rule-all bg-ok px-3 py-1.5 text-paper">
            <span className="h-1.5 w-1.5 rounded-full bg-paper" />
            <span className="mono text-[10px] uppercase tracking-wider">Customer in store</span>
          </div>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-3">
          {/* Profile column */}
          <div className="flex min-h-0 flex-col rule-r">
            <div className="rule-b px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="icon-square">
                  <IconUser size={15} />
                </div>
                <div>
                  <div className="text-[14px] text-ink">{profile.name}</div>
                  <div className="mono text-[10px] text-muted-2">{profile.id}</div>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Stat label="Loyalty" value={profile.loyaltyTier.split("·")[1]?.trim() ?? "—"} />
                <Stat label="Points" value={profile.points.toLocaleString()} />
                <Stat label="GCash" value={profile.gcashLinked ? "Linked" : "—"} />
                <Stat label="Home mall" value="Makati" />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-3">
              <div className="eyebrow mb-2">Recent purchases</div>
              {profile.recentPurchases.map((p, i) => (
                <div key={i} className="rule-b flex items-baseline justify-between py-1.5">
                  <span className="text-[12px] text-ink">{p.name}</span>
                  <span className="mono text-[10px] text-muted-2">
                    {p.date.slice(5)} · ₱{p.price}
                  </span>
                </div>
              ))}
              {visitLogged && (
                <div className="mt-3 flex items-center gap-1.5 text-ok">
                  <IconCheck size={14} />
                  <span className="text-[11px]">Today&apos;s in-store visit logged to profile</span>
                </div>
              )}
            </div>
          </div>

          {/* Live cart + checkout */}
          <div className="flex min-h-0 flex-col rule-r">
            <div className="min-h-0 flex-1">
              <CartDrawer dense />
            </div>
            <div className="rule-t p-3">
              {gcashPaid ? (
                <div className="flex items-center justify-center gap-2 bg-ok py-3 text-paper">
                  <IconCheck size={16} />
                  <span className="mono text-[11px] uppercase tracking-wider">
                    Paid via GCash · ₱{cartTotal.toLocaleString()}
                  </span>
                </div>
              ) : (
                <button
                  onClick={checkoutGCash}
                  disabled={cart.length === 0}
                  className="flex w-full items-center justify-center gap-2 bg-ink py-3 text-paper disabled:opacity-30"
                >
                  <IconWallet size={16} />
                  <span className="mono text-[11px] uppercase tracking-wider">
                    Checkout · GCash wallet
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* AI clienteling */}
          <div className="flex min-h-0 flex-col">
            <div className="rule-b flex items-center gap-2 px-4 py-3">
              <div className="icon-square">
                <IconSpark size={15} />
              </div>
              <span className="eyebrow" style={{ color: "var(--ink)" }}>
                AI talking points
              </span>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-3">
              <ul className="space-y-2">
                {cl.talkingPoints.map((t, i) => (
                  <li key={i} className="flex gap-2 text-[12px] text-ink-2 body-serif">
                    <span className="mono text-[10px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>

              {nextBest.length > 0 && (
                <div className="mt-4">
                  <div className="eyebrow mb-2">Next-best add-ons</div>
                  <div className="space-y-2">
                    {nextBest.map((p) => (
                      <ProductTile key={p!.id} product={p!} onAdd={addToCart} compact />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rule-all px-2 py-1.5">
      <div className="mono text-[9px] uppercase tracking-wider text-muted-2">{label}</div>
      <div className="text-[12px] text-ink">{value}</div>
    </div>
  );
}
