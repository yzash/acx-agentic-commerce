"use client";

import { useState } from "react";
import { useJourney } from "@/context/JourneyProvider";
import { storeById } from "@/lib/dummy/stores";
import { ChatPanel } from "../ChatPanel";
import { CartDrawer } from "../CartDrawer";
import { SuggestionStrip } from "../SuggestionStrip";
import { IconPin } from "../Icons";

// Consumer App view — mobile-framed. Conversational agent IS the home screen.
export function AppView() {
  const { profile, cartCount, cartTotal } = useJourney();
  const nearStore = storeById(profile.nearStore);
  const [showCart, setShowCart] = useState(false);

  return (
    <div className="flex h-full items-center justify-center bg-paper-3 p-4">
      {/* Doctrine-flat phone frame: 1px rectangle bezel, no glassy chrome */}
      <div
        className="flex h-full max-h-[760px] w-full max-w-[392px] flex-col bg-paper"
        style={{ border: "1px solid var(--ink)" }}
      >
        {/* Status / profile header */}
        <div className="rule-b px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="eyebrow">Anko Club · {profile.loyaltyTier.split("·")[1]?.trim()}</div>
              <div className="headline mt-0.5 text-[17px] text-ink">
                Hello, <span className="serif-accent">{profile.name}</span>
              </div>
            </div>
            <div className="mono text-right text-[10px] text-muted-2">
              {profile.points.toLocaleString()} pts
            </div>
          </div>
          <div className="mt-1.5 flex items-center gap-1 text-muted">
            <IconPin size={13} />
            <span className="text-[11px]">Near {nearStore?.name} · {nearStore?.distanceKm}km</span>
          </div>
        </div>

        <SuggestionStrip />

        {/* Chat is the home screen */}
        <div className="min-h-0 flex-1">
          {showCart ? <CartDrawer /> : <ChatPanel placeholder="Ask Maria's Anko agent…" />}
        </div>

        {/* Cart bar / continue affordance */}
        <button
          onClick={() => setShowCart((v) => !v)}
          className="rule-t flex items-center justify-between bg-ink px-4 py-3 text-paper"
        >
          <span className="mono text-[11px] uppercase tracking-wider">
            {showCart ? "Back to chat" : `Cart · ${cartCount} items`}
          </span>
          <span className="mono text-[13px]">₱{cartTotal.toLocaleString()}</span>
        </button>
      </div>
    </div>
  );
}
