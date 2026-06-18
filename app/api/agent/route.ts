import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import {
  AgentResponse,
  ClientelingResponse,
  Channel,
} from "@/lib/types";
import { compactCatalog, CATALOG } from "@/lib/dummy/catalog";
import { STORES } from "@/lib/dummy/stores";
import { AGENT_FALLBACKS, CLIENTELING_FALLBACK } from "@/lib/fallbacks";

export const runtime = "nodejs";

// Default to the latest Sonnet; overridable via env.
const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-6";

// TODO(mcp): in real deployment, wire mcp_servers here for live inventory
// (shopx), GCash wallet + identity, and Ayala loyalty. The system prompt and
// action schema below are designed to carry over unchanged.

interface Body {
  task: "shop" | "clienteling";
  channel: Channel;
  conversation: { role: string; text: string }[];
  cart: { productId: string; qty: number; name: string; price: number }[];
  profile: Record<string, unknown>;
}

function stripFences(s: string): string {
  return s
    .replace(/^\s*```(?:json)?/i, "")
    .replace(/```\s*$/i, "")
    .trim();
}

function safeParse<T>(raw: string): T | null {
  try {
    return JSON.parse(stripFences(raw)) as T;
  } catch {
    // Try to salvage the first {...} block.
    const m = raw.match(/\{[\s\S]*\}/);
    if (m) {
      try {
        return JSON.parse(m[0]) as T;
      } catch {
        return null;
      }
    }
    return null;
  }
}

const SHOP_SYSTEM = `You are Anko's AI shopping assistant for "Maria", an Anko Club member shopping value/lifestyle home & general merchandise priced in Philippine pesos (₱). You act across app, web, and in-store channels and are grounded in the Ayala ecosystem (GCash identity + wallet, Ayala Malls proximity, Anko Club loyalty).

You ACT, you do not merely chat: you build carts, suggest complements, respect a stated budget, and reserve in-store pickup.

Return JSON only, no preamble, no markdown, no code fences.
Shape exactly:
{ "reply": string, "actions": Action[] }
Action is { "type": "add_to_cart" | "remove" | "reserve_pickup" | "suggest", "productId"?: string, "qty"?: number, "storeId"?: string }

Rules:
- reply is concise, declarative, no emoji, no exclamation marks.
- Only use productId values from the provided catalog.
- Keep within the customer's stated budget when one is given.
- Use add_to_cart to build the cart, suggest to recommend without adding, reserve_pickup with a storeId to hold items.`;

const CLIENTELING_SYSTEM = `You are an in-store clienteling assistant for an Anko store associate helping member "Maria". Produce talking points and next-best product recommendations from the provided catalog and her profile/cart.

Return JSON only, no preamble, no markdown, no code fences.
Shape exactly:
{ "talkingPoints": string[], "nextBest": string[] }
- talkingPoints: 3-4 short, declarative associate cues. No emoji, no exclamation marks.
- nextBest: 2-3 productId values from the catalog only.`;

export async function POST(req: NextRequest) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json(AGENT_FALLBACKS.app, { status: 200 });
  }

  const isClienteling = body.task === "clienteling";
  const fallback = isClienteling
    ? CLIENTELING_FALLBACK
    : AGENT_FALLBACKS[body.channel] ?? AGENT_FALLBACKS.app;

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    // No key configured — deterministic fallback keeps the demo alive.
    return NextResponse.json(fallback, { status: 200 });
  }

  try {
    const client = new Anthropic({ apiKey });

    const context = {
      channel: body.channel,
      profile: body.profile,
      cart: body.cart,
      stores: STORES,
      catalog: compactCatalog(),
    };

    const turns = (body.conversation || []).map((m) => ({
      role: m.role === "assistant" ? ("assistant" as const) : ("user" as const),
      content: m.text,
    }));

    // Prepend the grounding context as the first user turn.
    const messages = [
      {
        role: "user" as const,
        content: `CONTEXT (JSON):\n${JSON.stringify(context)}\n\nRespond to the conversation that follows.`,
      },
      ...turns,
    ];

    const resp = await client.messages.create({
      model: MODEL,
      max_tokens: 1024,
      system: isClienteling ? CLIENTELING_SYSTEM : SHOP_SYSTEM,
      messages,
    });

    const text =
      resp.content
        .filter((b): b is Anthropic.TextBlock => b.type === "text")
        .map((b) => b.text)
        .join("\n") || "";

    if (isClienteling) {
      const parsed = safeParse<ClientelingResponse>(text);
      if (!parsed || !Array.isArray(parsed.talkingPoints)) {
        return NextResponse.json(fallback, { status: 200 });
      }
      // Keep only valid product ids.
      const valid = new Set(CATALOG.map((p) => p.id));
      parsed.nextBest = (parsed.nextBest || []).filter((id) => valid.has(id));
      return NextResponse.json(parsed, { status: 200 });
    }

    const parsed = safeParse<AgentResponse>(text);
    if (!parsed || typeof parsed.reply !== "string") {
      return NextResponse.json(fallback, { status: 200 });
    }
    if (!Array.isArray(parsed.actions)) parsed.actions = [];
    // Drop actions that reference unknown products.
    const valid = new Set(CATALOG.map((p) => p.id));
    parsed.actions = parsed.actions.filter(
      (a) => !a.productId || valid.has(a.productId)
    );
    return NextResponse.json(parsed, { status: 200 });
  } catch {
    return NextResponse.json(fallback, { status: 200 });
  }
}
