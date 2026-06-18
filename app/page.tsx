"use client";

import { useJourney } from "@/context/JourneyProvider";
import { TimelineRail } from "@/components/TimelineRail";
import { CorePanel } from "@/components/CorePanel";
import { AppView } from "@/components/views/AppView";
import { WebView } from "@/components/views/WebView";
import { StoreView } from "@/components/views/StoreView";

export default function Home() {
  const { channel } = useJourney();

  return (
    <div className="flex h-screen flex-col">
      <TimelineRail />

      <main className="flex min-h-0 flex-1">
        {/* Active channel surface */}
        <section className="min-w-0 flex-1">
          {channel === "app" && <AppView />}
          {channel === "web" && <WebView />}
          {channel === "store" && <StoreView />}
        </section>

        {/* Persistent Unified Commerce Core — event log streams as you act */}
        <section className="hidden w-[360px] flex-none rule-l lg:block">
          <CorePanel />
        </section>
      </main>

      {/* Synthetic-data footer on every screen */}
      <footer className="rule-t bg-paper px-5 py-2">
        <span className="mono text-[9px] text-muted-2">
          Illustrative prototype · synthetic catalog · not a live Anko / Ayala system.
        </span>
      </footer>
    </div>
  );
}
