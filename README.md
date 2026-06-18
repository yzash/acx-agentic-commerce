# Anko · AI-Native Omnichannel Commerce Journey

A pitch prototype: **one AI shopping agent that follows the customer across app, web, and store** — grounded in a unified profile and the Ayala ecosystem (GCash identity + wallet, Ayala Malls proximity, Anko Club loyalty). Discovery, purchase, fulfillment, and clienteling feel like one continuous journey, not four disconnected channels.

> Illustrative prototype · 100% synthetic data · **not** a live Anko / Ayala / GCash system.

## What it shows

1. **One identity, one journey** — the same customer (Maria), the same cart, and the same conversation follow her across channels. Switching channels never resets cart or conversation.
2. **Agentic, not chatbot-on-legacy** — the agent *acts*: it builds carts, suggests complements, respects a budget, checks live store stock, and reserves pickup. The conversation visibly drives the UI.
3. **Unified commerce core** — one cart service, one inventory ledger, one customer profile, one order orchestration, feeding all three channels. The **live event log** makes "omnichannel" concrete.

## Run it

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. **The full demo works offline** — every AI call has a deterministic fallback, and the "Run journey" button replays pre-baked agent turns, so nothing hard-fails on stage.

### Optional: live AI turns

Copy `.env.example` to `.env.local` and set your key:

```bash
cp .env.example .env.local
# edit .env.local → ANTHROPIC_API_KEY=sk-ant-...
```

The agent route (`/app/api/agent/route.ts`) proxies Anthropic server-side using the latest Sonnet (`claude-sonnet-4-6`, override with `ANTHROPIC_MODEL`). The key never reaches the browser. Without a key, the deterministic fallbacks in `lib/fallbacks.ts` keep the demo fully functional.

## Deploy (Vercel)

This is a standard Next.js 14 App Router app — deploy as-is:

1. Push the repo and import it in Vercel (framework preset: **Next.js**, no extra config).
2. Optionally add `ANTHROPIC_API_KEY` (and `ANTHROPIC_MODEL`) as an Environment Variable for live agent turns. Omit it and the deployment still runs the full scripted demo on fallbacks.

## 4-minute demo script

Use **Run journey** for a hands-off arc, or **Step** to advance one beat at a time while you narrate. The timeline rail at the top shows where you are; the channel indicator (APP · WEB · IN-STORE) and the live event log are always visible.

1. **Discover (App).** "Maria opens the Anko app. The agent greets her by name, references her bedspread purchase, and knows she's near Glorietta 2." — `cart.updated` events have not fired yet; suggestions appear.
2. **Build cart (App).** "She asks for a cozy living-room set under ₱2,500. The agent assembles a cart and keeps the running total in view — it's *acting*, not just chatting." — watch `cart.updated [app]` stream in the core panel.
3. **Continue on web.** Switch to **WEB**. "Same cart, same conversation — already there. Nothing re-entered." — `session.switched` and `cart.synced [web]` appear; the continuity banner confirms it.
4. **Fulfillment.** "She'd rather pick up today. The agent checks live store stock and reserves the set at Glorietta 2." — `inventory.reserved [store-04]` fires; the cart shows the reservation.
5. **In-store (Store).** Switch to **IN-STORE**. "The associate's tablet shows her 360 profile, the live cart, AI talking points, and next-best add-ons. Checkout is one tap on her linked GCash wallet." — `order.created`, `loyalty.points.accrued [GCash]`, `profile.updated`.
6. **Post-purchase.** "Points post to her GCash-linked balance, the visit logs to her profile, and the agent proposes a monthly reorder cadence."

Close on the **Unified Commerce Core** panel: "One spine — cartx / posx / shopx on a Medusa.js-style core — feeding all three channels. That's what makes this one journey instead of four."

## Architecture

- **Next.js 14** (App Router) + **TypeScript** + **Tailwind CSS**.
- **Shared state** via a single React context (`context/JourneyProvider.tsx`) — no database, no localStorage. Channel switches preserve cart + conversation; every mutation emits a typed `DomainEvent`.
- **One server route** (`app/api/agent/route.ts`) proxies Anthropic. Strict JSON-only responses, code-fence stripping, try/catch, and per-channel canned fallbacks.
- **CSS-tile placeholders** for all product imagery — no external image dependencies, so it works offline on a projector.
- **DevX Doctrine** design system: Inter Tight / Source Serif 4 / JetBrains Mono, hairline rules, sharp corners, no shadows/gradients/emoji, accent used sparingly.

### Dummy data (`lib/dummy/`)

- `catalog.ts` — ~48 synthetic Anko-style products with per-store stock.
- `profile.ts` — "Maria", loyalty tier, GCash flag, recent purchases.
- `stores.ts` — three nearby Ayala-Malls-adjacent stores.
- `script.ts` — the pre-baked 6-step journey (agent turns + actions).
- `lib/fallbacks.ts` — canned agent + clienteling responses.

### Future (not built)

Real deployment can wire `mcp_servers` for live inventory, GCash, and loyalty. See `// TODO(mcp):` in `app/api/agent/route.ts`.
