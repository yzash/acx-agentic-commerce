import type { Metadata } from "next";
import "./globals.css";
import { JourneyProvider } from "@/context/JourneyProvider";

export const metadata: Metadata = {
  title: "Anko · AI-Native Omnichannel Commerce",
  description:
    "Illustrative prototype — a single AI shopping agent across app, web, and store. Synthetic data.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <JourneyProvider>{children}</JourneyProvider>
      </body>
    </html>
  );
}
