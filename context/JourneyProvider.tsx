"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  AgentAction,
  AgentResponse,
  CartLine,
  Channel,
  DomainEvent,
  DomainEventKind,
  Message,
  Product,
  StoreStock,
} from "@/lib/types";
import { CATALOG, productById } from "@/lib/dummy/catalog";
import { PROFILE } from "@/lib/dummy/profile";
import { STORES, storeById } from "@/lib/dummy/stores";
import { SCRIPT } from "@/lib/dummy/script";
import { AGENT_FALLBACKS } from "@/lib/fallbacks";

// ---- helpers ----------------------------------------------------------------

let seq = 0;
const uid = (p: string) => `${p}-${Date.now().toString(36)}-${(seq++).toString(36)}`;

function clock(): string {
  const d = new Date();
  const pad = (n: number) => n.toString().padStart(2, "0");
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

const MODULE_FOR: Record<DomainEventKind, DomainEvent["module"]> = {
  "cart.updated": "cartx",
  "cart.synced": "cartx",
  "inventory.reserved": "shopx",
  "order.created": "posx",
  "loyalty.points.accrued": "posx",
  "profile.updated": "core",
  "session.channel.switched": "core",
};

// Seed per-product store stock from the catalog.
function seedStock(): Record<string, StoreStock[]> {
  const out: Record<string, StoreStock[]> = {};
  for (const p of CATALOG) out[p.id] = p.stock.map((s) => ({ ...s }));
  return out;
}

// ---- context shape ----------------------------------------------------------

interface JourneyValue {
  channel: Channel;
  profile: typeof PROFILE;
  cart: CartLine[];
  conversation: Message[];
  storeStock: Record<string, StoreStock[]>;
  events: DomainEvent[];
  suggestions: string[];
  step: number; // 0 = not started, 1..6 current step
  reservedStoreId: string | null;
  gcashPaid: boolean;
  points: number;
  visitLogged: boolean;
  busy: boolean;

  // derived
  cartTotal: number;
  cartCount: number;

  setChannel: (c: Channel) => void;
  sendUserMessage: (text: string, channel?: Channel) => Promise<void>;
  applyAgentResponse: (r: AgentResponse, channel: Channel) => void;
  addToCart: (productId: string, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  reservePickup: (storeId: string) => void;
  checkoutGCash: () => void;
  runScriptedStep: () => void;
  runWholeJourney: () => Promise<void>;
  reset: () => void;
}

const Ctx = createContext<JourneyValue | null>(null);

export function useJourney(): JourneyValue {
  const v = useContext(Ctx);
  if (!v) throw new Error("useJourney must be used within JourneyProvider");
  return v;
}

// ---- provider ---------------------------------------------------------------

export function JourneyProvider({ children }: { children: React.ReactNode }) {
  const [channel, setChannelState] = useState<Channel>("app");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [conversation, setConversation] = useState<Message[]>([]);
  const [storeStock, setStoreStock] = useState<Record<string, StoreStock[]>>(seedStock);
  const [events, setEvents] = useState<DomainEvent[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [step, setStep] = useState<number>(0);
  const [reservedStoreId, setReservedStoreId] = useState<string | null>(null);
  const [gcashPaid, setGcashPaid] = useState(false);
  const [points, setPoints] = useState(PROFILE.points);
  const [visitLogged, setVisitLogged] = useState(false);
  const [busy, setBusy] = useState(false);

  // Keep a live ref of cart so async agent calls read current state.
  const cartRef = useRef(cart);
  cartRef.current = cart;

  const pushEvent = useCallback(
    (kind: DomainEventKind, ch: string, detail: string) => {
      setEvents((prev) => [
        {
          id: uid("ev"),
          kind,
          channel: ch,
          detail,
          ts: clock(),
          module: MODULE_FOR[kind],
        },
        ...prev,
      ]);
    },
    []
  );

  const addMessage = useCallback((m: Omit<Message, "id" | "ts">) => {
    setConversation((prev) => [
      ...prev,
      { ...m, id: uid("msg"), ts: clock() },
    ]);
  }, []);

  // ---- channel switch (preserves cart + conversation) ----------------------
  const setChannel = useCallback(
    (c: Channel) => {
      setChannelState((prev) => {
        if (prev === c) return prev;
        pushEvent(
          "session.channel.switched",
          c,
          `session handed off ${prev} → ${c}, context preserved`
        );
        if (cartRef.current.length > 0) {
          pushEvent(
            "cart.synced",
            c,
            `cart (${cartRef.current.length} lines) synced to ${c}`
          );
        }
        return c;
      });
    },
    [pushEvent]
  );

  // ---- cart mutations -------------------------------------------------------
  const addToCart = useCallback(
    (productId: string, qty: number = 1) => {
      const p: Product | undefined = productById(productId);
      if (!p) return;
      setCart((prev) => {
        const existing = prev.find((l) => l.productId === productId);
        let next: CartLine[];
        if (existing) {
          next = prev.map((l) =>
            l.productId === productId ? { ...l, qty: l.qty + qty } : l
          );
        } else {
          next = [
            ...prev,
            {
              productId,
              qty,
              name: p.name,
              price: p.price,
              tileColor: p.tileColor,
            },
          ];
        }
        return next;
      });
      pushEvent("cart.updated", channel, `+${qty} ${p.name} → cart`);
    },
    [channel, pushEvent]
  );

  const removeFromCart = useCallback(
    (productId: string) => {
      const p = productById(productId);
      setCart((prev) => prev.filter((l) => l.productId !== productId));
      if (p) pushEvent("cart.updated", channel, `removed ${p.name}`);
    },
    [channel, pushEvent]
  );

  const reservePickup = useCallback(
    (storeId: string) => {
      const store = storeById(storeId);
      const lines = cartRef.current;
      if (lines.length === 0) return;
      // Decrement on-hand at the chosen store.
      setStoreStock((prev) => {
        const next = { ...prev };
        for (const line of lines) {
          const arr = next[line.productId];
          if (!arr) continue;
          next[line.productId] = arr.map((s) =>
            s.storeId === storeId
              ? { ...s, qty: Math.max(0, s.qty - line.qty) }
              : s
          );
        }
        return next;
      });
      setReservedStoreId(storeId);
      pushEvent(
        "inventory.reserved",
        storeId,
        `${lines.length} lines held at ${store?.name ?? storeId}`
      );
    },
    [pushEvent]
  );

  const checkoutGCash = useCallback(() => {
    const lines = cartRef.current;
    const total = lines.reduce((s, l) => s + l.price * l.qty, 0);
    const earned = Math.floor(total / 10);
    setGcashPaid(true);
    setPoints((p) => p + earned);
    setVisitLogged(true);
    pushEvent("order.created", "posx", `order placed · ₱${total.toLocaleString()}`);
    pushEvent(
      "loyalty.points.accrued",
      "GCash",
      `+${earned} pts to Anko Club · GCash-linked`
    );
    pushEvent(
      "profile.updated",
      "core",
      `in-store visit logged to ${PROFILE.name}'s 360 profile`
    );
  }, [pushEvent]);

  // ---- apply agent actions --------------------------------------------------
  const applyActions = useCallback(
    (actions: AgentAction[]) => {
      const newSuggestions: string[] = [];
      for (const a of actions) {
        switch (a.type) {
          case "add_to_cart":
            if (a.productId) addToCart(a.productId, a.qty ?? 1);
            break;
          case "remove":
            if (a.productId) removeFromCart(a.productId);
            break;
          case "reserve_pickup":
            reservePickup(a.storeId ?? PROFILE.nearStore);
            break;
          case "suggest":
            if (a.productId) newSuggestions.push(a.productId);
            break;
        }
      }
      if (newSuggestions.length) setSuggestions(newSuggestions);
    },
    [addToCart, removeFromCart, reservePickup]
  );

  const applyAgentResponse = useCallback(
    (r: AgentResponse, ch: Channel) => {
      addMessage({ role: "assistant", text: r.reply, channel: ch });
      applyActions(r.actions || []);
    },
    [addMessage, applyActions]
  );

  // ---- live agent call (with fallback) -------------------------------------
  const sendUserMessage = useCallback(
    async (text: string, ch?: Channel) => {
      const useChannel = ch ?? channel;
      addMessage({ role: "user", text, channel: useChannel });
      setBusy(true);
      // Build the full conversation snapshot for the stateless API.
      const history = [
        ...conversation.map((m) => ({ role: m.role, text: m.text })),
        { role: "user" as const, text },
      ];
      try {
        const res = await fetch("/api/agent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            task: "shop",
            channel: useChannel,
            conversation: history,
            cart: cartRef.current,
            profile: PROFILE,
          }),
        });
        if (!res.ok) throw new Error(`status ${res.status}`);
        const data: AgentResponse = await res.json();
        applyAgentResponse(data, useChannel);
      } catch {
        // Deterministic fallback — never hard-fail on stage.
        applyAgentResponse(AGENT_FALLBACKS[useChannel], useChannel);
      } finally {
        setBusy(false);
      }
    },
    [channel, conversation, addMessage, applyAgentResponse]
  );

  // ---- scripted journey -----------------------------------------------------
  const runScriptedStep = useCallback(() => {
    setStep((prev) => {
      const nextIdx = prev; // SCRIPT[prev] is the step we're about to run
      if (nextIdx >= SCRIPT.length) return prev;
      const s = SCRIPT[nextIdx];
      // Switch channel for this step (preserves cart + conversation).
      setChannel(s.channel);
      if (s.userText) addMessage({ role: "user", text: s.userText, channel: s.channel });
      // Slight defer so the user turn renders before the agent's.
      setTimeout(() => {
        applyAgentResponse({ reply: s.agentReply, actions: s.actions }, s.channel);
        // Step 5/6 simulate the in-store GCash checkout.
        if (s.id === 6) checkoutGCash();
      }, 220);
      return nextIdx + 1;
    });
  }, [setChannel, addMessage, applyAgentResponse, checkoutGCash]);

  const runWholeJourney = useCallback(async () => {
    // Reset then walk all six steps with gentle pacing for the room.
    setChannelState("app");
    setCart([]);
    setConversation([]);
    setStoreStock(seedStock());
    setEvents([]);
    setSuggestions([]);
    setReservedStoreId(null);
    setGcashPaid(false);
    setPoints(PROFILE.points);
    setVisitLogged(false);
    setStep(0);

    await new Promise((r) => setTimeout(r, 120));
    for (let i = 0; i < SCRIPT.length; i++) {
      const s = SCRIPT[i];
      setChannel(s.channel);
      if (s.userText) addMessage({ role: "user", text: s.userText, channel: s.channel });
      await new Promise((r) => setTimeout(r, 520));
      applyAgentResponse({ reply: s.agentReply, actions: s.actions }, s.channel);
      if (s.id === 6) checkoutGCash();
      setStep(i + 1);
      await new Promise((r) => setTimeout(r, 900));
    }
  }, [setChannel, addMessage, applyAgentResponse, checkoutGCash]);

  const reset = useCallback(() => {
    setChannelState("app");
    setCart([]);
    setConversation([]);
    setStoreStock(seedStock());
    setEvents([]);
    setSuggestions([]);
    setReservedStoreId(null);
    setGcashPaid(false);
    setPoints(PROFILE.points);
    setVisitLogged(false);
    setStep(0);
  }, []);

  const cartTotal = useMemo(
    () => cart.reduce((s, l) => s + l.price * l.qty, 0),
    [cart]
  );
  const cartCount = useMemo(
    () => cart.reduce((s, l) => s + l.qty, 0),
    [cart]
  );

  const value: JourneyValue = {
    channel,
    profile: { ...PROFILE, points },
    cart,
    conversation,
    storeStock,
    events,
    suggestions,
    step,
    reservedStoreId,
    gcashPaid,
    points,
    visitLogged,
    busy,
    cartTotal,
    cartCount,
    setChannel,
    sendUserMessage,
    applyAgentResponse,
    addToCart,
    removeFromCart,
    reservePickup,
    checkoutGCash,
    runScriptedStep,
    runWholeJourney,
    reset,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export { STORES };
