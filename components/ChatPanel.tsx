"use client";

import { useEffect, useRef, useState } from "react";
import { useJourney } from "@/context/JourneyProvider";
import { Channel, Message } from "@/lib/types";
import { IconSend, IconSpark, IconUser } from "./Icons";

const CHANNEL_TAG: Record<Channel, string> = {
  app: "APP",
  web: "WEB",
  store: "STORE",
};

function Bubble({ m }: { m: Message }) {
  const isUser = m.role === "user";
  return (
    <div className="rule-b">
      <div className="flex gap-3 px-4 py-3">
        <div className="icon-square" style={{ borderColor: isUser ? "var(--muted)" : "var(--ink)" }}>
          {isUser ? <IconUser size={15} /> : <IconSpark size={15} />}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="eyebrow" style={{ color: "var(--ink)" }}>
              {isUser ? "Maria" : "Anko Agent"}
            </span>
            <span className="mono text-[10px] text-muted-2">{m.ts}</span>
            <span className="mono text-[10px] text-muted-2">· {CHANNEL_TAG[m.channel]}</span>
          </div>
          <p
            className={`mt-1 text-[13.5px] leading-relaxed ${
              isUser ? "text-muted" : "text-ink-2 body-serif"
            }`}
          >
            {m.text}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ChatPanel({ placeholder }: { placeholder?: string }) {
  const { conversation, sendUserMessage, busy, channel } = useJourney();
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [conversation.length, busy]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || busy) return;
    setDraft("");
    void sendUserMessage(text, channel);
  };

  return (
    <div className="flex h-full flex-col bg-paper">
      <div ref={scrollRef} className="flex-1 overflow-y-auto">
        {conversation.length === 0 && (
          <div className="px-4 py-10 text-center">
            <div className="eyebrow">Anko shopping assistant</div>
            <p className="mt-2 mx-auto max-w-xs text-[13px] text-muted body-serif">
              Ask in natural language. The agent builds your cart, checks store stock, and
              reserves pickup — it acts, it doesn&apos;t just answer.
            </p>
          </div>
        )}
        {conversation.map((m) => (
          <Bubble key={m.id} m={m} />
        ))}
        {busy && (
          <div className="flex gap-3 px-4 py-3">
            <div className="icon-square">
              <IconSpark size={15} />
            </div>
            <span className="mono mt-1 text-[11px] text-muted-2">agent is composing…</span>
          </div>
        )}
      </div>

      <form onSubmit={submit} className="rule-t flex items-center gap-2 bg-paper-2 p-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={placeholder ?? "Message the Anko agent"}
          className="flex-1 bg-transparent px-2 py-2 text-[13px] text-ink outline-none placeholder:text-muted-2"
        />
        <button
          type="submit"
          disabled={busy || !draft.trim()}
          className="icon-square bg-ink text-paper disabled:opacity-30"
          aria-label="Send message"
        >
          <IconSend size={15} />
        </button>
      </form>
    </div>
  );
}
