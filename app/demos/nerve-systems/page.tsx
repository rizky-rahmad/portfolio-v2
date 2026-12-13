import type { Metadata } from "next"
import { NerveSystemsClient } from "./client"

export const metadata: Metadata = {
  title: "The Nerve Systems Demo | Rahmad Rizki",
  description:
    "Interactive mock of The Nerve Systems monitoring portal: live service topology map, problems panel, and AI vendor credit tracking.",
}

export default function NerveSystemsDemoPage() {
  return <NerveSystemsClient />
}
