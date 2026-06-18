// Shared domain types for the agentic commerce demo.
// The whole demo hangs off these — the Journey object in JourneyProvider
// carries the same customer, cart, and conversation across all channels.

export type Channel = "app" | "web" | "store";

export type Category =
  | "Homewares"
  | "Apparel"
  | "Kids"
  | "Lifestyle"
  | "Kitchen";

export interface StoreStock {
  storeId: string;
  qty: number;
}

export interface Product {
  id: string;
  name: string;
  price: number; // in PHP (₱)
  category: Category;
  tileColor: string; // CSS color for the placeholder tile
  blurb: string;
  stock: StoreStock[]; // per-store on-hand
}

export interface CartLine {
  productId: string;
  qty: number;
  // Snapshot fields so the cart renders without re-looking-up the catalog.
  name: string;
  price: number;
  tileColor: string;
}

export interface RecentPurchase {
  name: string;
  date: string;
  price: number;
}

export interface CustomerProfile {
  id: string;
  name: string;
  loyaltyTier: string;
  points: number;
  gcashLinked: boolean;
  homeMall: string;
  nearStore: string; // store id she is currently near
  recentPurchases: RecentPurchase[];
  budget?: number;
}

export interface Store {
  id: string;
  name: string;
  location: string;
  distanceKm: number;
}

export type Role = "user" | "assistant" | "system";

export interface Message {
  id: string;
  role: Role;
  text: string;
  channel: Channel;
  ts: string; // formatted HH:MM:SS for mono timestamps
}

// Actions the agent can emit. The client parses these and mutates UI state —
// this is the "agentic, not chatbot" proof.
export type ActionType =
  | "add_to_cart"
  | "remove"
  | "reserve_pickup"
  | "suggest";

export interface AgentAction {
  type: ActionType;
  productId?: string;
  qty?: number;
  storeId?: string;
}

export interface AgentResponse {
  reply: string;
  actions: AgentAction[];
}

export interface ClientelingResponse {
  talkingPoints: string[];
  nextBest: string[]; // product ids
}

// Derived event stream powering the Unified Commerce Core panel.
export type DomainEventKind =
  | "cart.updated"
  | "cart.synced"
  | "inventory.reserved"
  | "loyalty.points.accrued"
  | "order.created"
  | "profile.updated"
  | "session.channel.switched";

export interface DomainEvent {
  id: string;
  kind: DomainEventKind;
  channel: Channel | string; // e.g. "store-04", "GCash"
  detail: string;
  ts: string; // HH:MM:SS
  module: "cartx" | "posx" | "shopx" | "core";
}

export type StepId = 1 | 2 | 3 | 4 | 5 | 6;

export interface ScriptStep {
  id: StepId;
  label: string;
  channel: Channel;
  // The user prompt that "Maria" sends at this step (shown as a user turn).
  userText?: string;
  // The pre-baked agent reply + actions used when running the scripted journey.
  agentReply: string;
  actions: AgentAction[];
}
