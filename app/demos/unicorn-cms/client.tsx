"use client";

import dynamic from "next/dynamic";
import { DemoShell } from "@/components/demos/demo-shell";

const Playground = dynamic(() => import("@/components/demos/unicorn-cms/playground").then((m) => m.Playground), { ssr: false });

export function UnicornClient() {
  return (
    <main>
      <DemoShell
        title="Unicorn CMS"
        description="Visual page builder with drag reorder, inline editing, and device layouts."
      >
        <Playground />
      </DemoShell>
    </main>
  );
}
