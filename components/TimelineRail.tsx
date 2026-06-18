"use client";

import { useJourney } from "@/context/JourneyProvider";
import { SCRIPT } from "@/lib/dummy/script";
import { Channel } from "@/lib/types";
import { IconPhone, IconMonitor, IconStore, IconPlay, IconReset, IconPlus } from "./Icons";

const CHANNELS: { id: Channel; label: string; Icon: typeof IconPhone }[] = [
  { id: "app", label: "App", Icon: IconPhone },
  { id: "web", label: "Web", Icon: IconMonitor },
  { id: "store", label: "In-store", Icon: IconStore },
];

export function TimelineRail() {
  const { channel, setChannel, step, runScriptedStep, runWholeJourney, reset, busy } =
    useJourney();

  return (
    <header className="rule-b bg-paper">
      {/* Top row: brand + channel switch + controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
        <div className="flex items-baseline gap-3">
          <span className="headline text-[19px] text-ink">
            Anko <span className="serif-accent text-accent">commerce</span>
          </span>
          <span className="eyebrow hidden sm:inline">AI-native · omnichannel</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Channel indicator / switch */}
          <div className="flex rule-all">
            {CHANNELS.map(({ id, label, Icon }) => {
              const active = channel === id;
              return (
                <button
                  key={id}
                  onClick={() => setChannel(id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-[11px] transition-colors ${
                    active ? "bg-ink text-paper" : "bg-paper text-muted hover:text-ink"
                  } ${id !== "app" ? "rule-l" : ""}`}
                >
                  <Icon size={14} />
                  <span className="mono uppercase tracking-wider">{label}</span>
                </button>
              );
            })}
          </div>

          {/* Demo controls */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => void runWholeJourney()}
              disabled={busy}
              className="flex items-center gap-1.5 bg-accent px-3 py-1.5 text-[11px] text-paper disabled:opacity-40"
            >
              <IconPlay size={13} />
              <span className="mono uppercase tracking-wider">Run journey</span>
            </button>
            <button
              onClick={runScriptedStep}
              disabled={busy || step >= SCRIPT.length}
              className="flex items-center gap-1.5 rule-all px-2.5 py-1.5 text-[11px] text-ink disabled:opacity-30"
              title="Advance one scripted step"
            >
              <IconPlus size={13} />
              <span className="mono uppercase tracking-wider hidden md:inline">Step</span>
            </button>
            <button
              onClick={reset}
              disabled={busy}
              className="icon-square text-muted hover:text-ink disabled:opacity-30"
              aria-label="Reset demo"
            >
              <IconReset size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Step rail */}
      <div className="flex items-stretch overflow-x-auto rule-t">
        {SCRIPT.map((s, i) => {
          const done = step > i;
          const current = step === i || (step === 0 && i === 0 && channel === s.channel);
          return (
            <div
              key={s.id}
              className={`flex min-w-[140px] flex-1 items-center gap-2 px-4 py-2 ${
                i !== 0 ? "rule-l" : ""
              } ${done ? "bg-paper-3" : "bg-paper"}`}
            >
              <span
                className="mono flex h-5 w-5 flex-none items-center justify-center text-[10px]"
                style={{
                  border: `1px solid ${done || current ? "var(--accent)" : "var(--rule)"}`,
                  color: done || current ? "var(--accent)" : "var(--muted-2)",
                }}
              >
                {s.id}
              </span>
              <div className="min-w-0">
                <div
                  className="truncate text-[11.5px]"
                  style={{ color: current ? "var(--ink)" : "var(--muted)" }}
                >
                  {s.label}
                </div>
                <div className="mono text-[9px] uppercase tracking-wider text-muted-2">
                  {s.channel}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </header>
  );
}
