"use client";

import { useJourney } from "@/context/JourneyProvider";
import { DomainEvent } from "@/lib/types";
import { IconLayers } from "./Icons";

const VERB: Record<DomainEvent["kind"], string> = {
  "cart.updated": "cart.updated",
  "cart.synced": "cart.synced",
  "inventory.reserved": "inventory.reserved",
  "loyalty.points.accrued": "loyalty.points.accrued",
  "order.created": "order.created",
  "profile.updated": "profile.updated",
  "session.channel.switched": "session.switched",
};

const MODULES = [
  { id: "cartx", label: "cartx", desc: "cart service" },
  { id: "shopx", label: "shopx", desc: "inventory / stock ledger" },
  { id: "posx", label: "posx", desc: "order + POS orchestration" },
  { id: "core", label: "core", desc: "customer profile" },
];

export function CorePanel() {
  const { events } = useJourney();

  return (
    <aside className="flex h-full flex-col bg-paper">
      <div className="rule-b px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="icon-square">
            <IconLayers size={15} />
          </div>
          <div>
            <div className="eyebrow" style={{ color: "var(--ink)" }}>
              Unified Commerce Core
            </div>
            <div className="mono text-[9px] text-muted-2">retailOS · Medusa.js core · AWS</div>
          </div>
        </div>
      </div>

      {/* Architecture: one spine, three channels */}
      <div className="rule-b bg-paper-2 px-4 py-3">
        <div className="mono mb-2 text-[9px] uppercase tracking-wider text-muted-2">
          one spine → three channels
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {["app", "web", "store"].map((c) => (
            <div
              key={c}
              className="rule-all bg-paper py-1 text-center mono text-[9px] uppercase tracking-wider text-muted"
            >
              {c}
            </div>
          ))}
        </div>
        <div className="my-1.5 text-center mono text-[10px] text-muted-2">↑ ↑ ↑</div>
        <div className="grid grid-cols-2 gap-1.5">
          {MODULES.map((m) => (
            <div key={m.id} className="rule-all bg-paper px-2 py-1.5">
              <div className="mono text-[11px] text-ink">{m.label}</div>
              <div className="text-[9px] text-muted-2">{m.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Live event log — newest first */}
      <div className="flex items-center justify-between px-4 py-2 rule-b">
        <span className="mono text-[9px] uppercase tracking-wider text-muted-2">
          live event log
        </span>
        <span className="mono text-[9px] text-muted-2">{events.length} events</span>
      </div>
      <div className="flex-1 overflow-y-auto bg-paper-3">
        {events.length === 0 && (
          <p className="px-4 py-6 text-[11px] text-muted-2 body-serif">
            Acting in any channel emits domain events here — this is what makes
            &ldquo;omnichannel&rdquo; concrete.
          </p>
        )}
        {events.map((ev) => (
          <div key={ev.id} className="rule-b flex items-baseline gap-2 px-4 py-1.5 flash">
            <span className="mono text-[9px] text-muted-2">{ev.ts}</span>
            <span className="mono text-[10px]" style={{ color: "var(--accent)" }}>
              {VERB[ev.kind]}
            </span>
            <span className="mono text-[9px] text-muted-2">[{ev.channel}]</span>
            <span className="ml-auto mono text-[9px] text-muted-2">{ev.module}</span>
          </div>
        ))}
      </div>
      {events.length > 0 && (
        <div className="rule-t bg-paper-3 px-4 py-1.5">
          {events[0] && (
            <span className="text-[10px] text-muted body-serif">{events[0].detail}</span>
          )}
        </div>
      )}
    </aside>
  );
}
