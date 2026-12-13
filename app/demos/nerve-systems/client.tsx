"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { Epilogue, IBM_Plex_Mono } from "next/font/google"
import { DemoShell } from "@/components/demos/demo-shell"
import { useLanguage } from "@/components/language-provider"
import type { NerveTab } from "@/components/demos/nerve-systems/nerve-systems-demo"

const epilogue = Epilogue({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-ns-ui",
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-ns-mono",
})

const NerveSystemsDemo = dynamic(
  () =>
    import("@/components/demos/nerve-systems/nerve-systems-demo").then(
      (m) => m.NerveSystemsDemo
    ),
  { ssr: false }
)

export function NerveSystemsClient() {
  const { t } = useLanguage()
  const [active, setActive] = useState<NerveTab>("map")

  return (
    <main className={`${epilogue.variable} ${ibmPlexMono.variable}`}>
      <DemoShell
        title="The Nerve Systems"
        description={t.demos.nerveSystems.shellDescription}
        tabs={[
          { id: "map", label: t.demos.nerveSystems.tabs.map },
          { id: "credits", label: t.demos.nerveSystems.tabs.credits },
        ]}
        active={active}
        onTab={(id) => setActive(id as NerveTab)}
      >
        <NerveSystemsDemo activeTab={active} onTabChange={setActive} />
      </DemoShell>
    </main>
  )
}
