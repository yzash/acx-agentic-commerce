import { AgentResponse, ClientelingResponse, Channel } from "@/lib/types";

// Deterministic fallbacks so no AI call ever hard-fails on stage.
// Keyed loosely by channel; the route falls back to these on any error.

export const AGENT_FALLBACKS: Record<Channel, AgentResponse> = {
  app: {
    reply:
      "Happy to help, Maria. Tell me a budget and a room, and I'll assemble a set from the Anko range and keep the running total in view.",
    actions: [
      { type: "suggest", productId: "hw-01" },
      { type: "suggest", productId: "hw-08" },
    ],
  },
  web: {
    reply:
      "Your cart and conversation are already here on the web. Want to add a complementary piece, or move to pickup and delivery options?",
    actions: [],
  },
  store: {
    reply:
      "Maria's reserved set is ready at the counter. A coordinating add-on is suggested below, and GCash checkout is one tap away.",
    actions: [],
  },
};

export const CLIENTELING_FALLBACK: ClientelingResponse = {
  talkingPoints: [
    "Gold-tier member — acknowledge the bedspread purchase from last month.",
    "Set stays under her stated ₱2,500 budget; lead with value, not upsell.",
    "Offer the coordinating rug only as a finishing touch, not a hard add.",
    "Checkout on her linked GCash wallet — no card needed.",
  ],
  nextBest: ["hw-09", "hw-02", "lf-08"],
};

// Generic catch-all if a channel key ever misses.
export const GENERIC_FALLBACK: AgentResponse = AGENT_FALLBACKS.app;
