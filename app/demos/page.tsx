import type { Metadata } from "next"
import { DemosPageClient } from "./demos-client"

export const metadata: Metadata = {
  title: "Interactive Demos | Rahmad Rizki",
  description:
    "Playable mock prototypes of shipped projects: Channelflow, PeopleOS, and Unicorn CMS, plus live links to deployed projects.",
}

export default function DemosPage() {
  return <DemosPageClient />
}
