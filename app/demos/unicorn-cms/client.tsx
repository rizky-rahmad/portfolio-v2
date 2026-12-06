"use client";

import dynamic from "next/dynamic";
import { DemoShell } from "@/components/demos/demo-shell";
import { useLanguage } from "@/components/language-provider";

const Playground = dynamic(() => import("@/components/demos/unicorn-cms/playground").then((m) => m.Playground), { ssr: false });

export function UnicornClient() {
  const { t } = useLanguage();
  return (
    <main>
      <DemoShell
        title="Unicorn CMS"
        description={t.demos.unicornCms.shellDescription}
      >
        <Playground />
      </DemoShell>
    </main>
  );
}
