"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { JetBrains_Mono, Montserrat } from "next/font/google";
import { DemoShell } from "@/components/demos/demo-shell";
import { useLanguage } from "@/components/language-provider";

const jbMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-demo-mono" });
const mont = Montserrat({ subsets: ["latin"], variable: "--font-demo-mont" });

const InboxDemo = dynamic(() => import("@/components/demos/channelflow/inbox-demo").then((m) => m.InboxDemo), { ssr: false });
const BookingDemo = dynamic(() => import("@/components/demos/channelflow/booking-demo").then((m) => m.BookingDemo), { ssr: false });
const MobileDemo = dynamic(() => import("@/components/demos/channelflow/mobile-demo").then((m) => m.MobileDemo), { ssr: false });
const VoiceDemo = dynamic(() => import("@/components/demos/channelflow/voice-demo").then((m) => m.VoiceDemo), { ssr: false });

export function ChannelflowClient() {
  const { t } = useLanguage();
  const [active, setActive] = useState("inbox");
  const tabs = [
    { id: "inbox", label: t.demos.channelflow.tabs.inbox },
    { id: "booking", label: t.demos.channelflow.tabs.booking },
    { id: "mobile", label: t.demos.channelflow.tabs.mobile },
    { id: "voice", label: t.demos.channelflow.tabs.voice },
  ];

  return (
    <main className={`${jbMono.variable} ${mont.variable}`}>
      <DemoShell
        title="Channelflow"
        description={t.demos.channelflow.description}
        tabs={tabs}
        active={active}
        onTab={setActive}
      >
        {active === "inbox" && <InboxDemo />}
        {active === "booking" && <BookingDemo />}
        {active === "mobile" && <MobileDemo />}
        {active === "voice" && <VoiceDemo />}
      </DemoShell>
    </main>
  );
}
