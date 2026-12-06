"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { DemoShell } from "@/components/demos/demo-shell";
import { PosShell, type PosModule } from "@/components/demos/peopleos/shell-demo";
import { useLanguage } from "@/components/language-provider";

const DashboardDemo = dynamic(
  () => import("@/components/demos/peopleos/dashboard-demo").then((m) => m.DashboardDemo),
  { ssr: false }
);
const LeaveDemo = dynamic(
  () => import("@/components/demos/peopleos/leave-demo").then((m) => m.LeaveDemo),
  { ssr: false }
);
const ScheduleDemo = dynamic(
  () => import("@/components/demos/peopleos/schedule-demo").then((m) => m.ScheduleDemo),
  { ssr: false }
);
const HiringDemo = dynamic(
  () => import("@/components/demos/peopleos/hiring-demo").then((m) => m.HiringDemo),
  { ssr: false }
);

export function PeopleOsClient() {
  const { t } = useLanguage();
  const [active, setActive] = useState<PosModule>("dashboard");

  return (
    <main>
      <DemoShell
        title="PeopleOS"
        description={t.demos.peopleos.shellDescription}
      >
        <PosShell active={active} onNav={setActive}>
          {active === "dashboard" && <DashboardDemo />}
          {active === "approvals" && <LeaveDemo />}
          {active === "schedule" && <ScheduleDemo />}
          {active === "candidates" && <HiringDemo />}
        </PosShell>
      </DemoShell>
    </main>
  );
}
