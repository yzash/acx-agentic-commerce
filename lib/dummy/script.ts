import { ScriptStep } from "@/lib/types";

// The pre-baked 6-step journey for "Run scripted journey".
// Every reply is doctrine-compliant: declarative, no emoji, no exclamation marks.
// Actions are applied verbatim so the arc is identical with or without a live API.
export const SCRIPT: ScriptStep[] = [
  {
    id: 1,
    label: "Discover",
    channel: "app",
    userText:
      "Hi — I'm freshening up the living room this month. Can you help me pull a few cozy pieces together?",
    agentReply:
      "Welcome back, Maria. Your Quilted Cotton Bedspread from last month pairs well with a layered living-room refresh, and you're a few steps from Glorietta 2. Tell me your budget and I'll keep the set within it.",
    actions: [
      { type: "suggest", productId: "hw-01" },
      { type: "suggest", productId: "hw-08" },
      { type: "suggest", productId: "hw-10" },
    ],
  },
  {
    id: 2,
    label: "Build cart",
    channel: "app",
    userText:
      "Let's stay under ₱2,500. Something soft and warm — I like neutral tones.",
    agentReply:
      "Here is a neutral, cozy set under ₱2,500. A linen throw pillow and a plush rug to anchor the seating, a soy candle for warmth, and ribbed tumblers for guests. Running total ₱1,576 — room to add one more piece if you'd like.",
    actions: [
      { type: "add_to_cart", productId: "hw-01", qty: 1 },
      { type: "add_to_cart", productId: "hw-10", qty: 1 },
      { type: "add_to_cart", productId: "hw-08", qty: 1 },
      { type: "add_to_cart", productId: "hw-04", qty: 1 },
    ],
  },
  {
    id: 3,
    label: "Continue on web",
    channel: "web",
    userText:
      "Opening this on my laptop to see it on a bigger screen.",
    agentReply:
      "Your cart and our conversation carried over — nothing to re-enter. On the larger view you can see the full set side by side. A Cotton Storage Basket would tidy the throws and keeps you under budget at ₱1,975.",
    actions: [{ type: "add_to_cart", productId: "hw-05", qty: 1 }],
  },
  {
    id: 4,
    label: "Fulfillment",
    channel: "web",
    userText:
      "I'd rather pick these up today than wait for delivery.",
    agentReply:
      "Every item is in stock at Anko · Glorietta 2, 0.4km away. I've reserved the set for in-store pickup under your Anko Club profile. It will hold until close today.",
    actions: [
      { type: "reserve_pickup", storeId: "store-04" },
    ],
  },
  {
    id: 5,
    label: "In-store",
    channel: "store",
    userText:
      "I'm here at Glorietta 2 — picking up the reserved set.",
    agentReply:
      "Maria is in store with a reserved 5-item set. Suggested add-on: the Microfibre Floor Rug coordinates with her bedspread tones. Checkout is ready on her linked GCash wallet.",
    actions: [{ type: "suggest", productId: "hw-09" }],
  },
  {
    id: 6,
    label: "Post-purchase",
    channel: "store",
    userText:
      "Thanks — that was quick. Same time next month maybe?",
    agentReply:
      "Done. Points have posted to your GCash-linked Anko Club balance. Candles and towels are good reorder candidates on a monthly cadence — I can prepare the basket each month and you confirm in one tap.",
    actions: [],
  },
];

export const STEP_LABELS = SCRIPT.map((s) => s.label);
