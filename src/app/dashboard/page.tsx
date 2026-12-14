import { DoorOpen, Gauge, TriangleAlert, Users } from "lucide-react";
import { ChartPlaceholder } from "@/components/dashboard/chart-placeholder";
import { StatCard } from "@/components/dashboard/stat-card";
import { TablePlaceholder } from "@/components/dashboard/table-placeholder";
import { PageTitle } from "@/components/layout/page-title";
import { Button } from "@/components/ui/button";

const stats = [
  { label: "Current occupancy", hint: "Awaiting data", icon: Users },
  { label: "Entries today", hint: "Awaiting data", icon: DoorOpen, tone: "success" },
  { label: "Capacity usage", hint: "Awaiting data", icon: Gauge },
  { label: "Active alerts", hint: "Awaiting data", icon: TriangleAlert, tone: "warning" },
] as const;

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageTitle
        eyebrow="Live operations"
        title="Overview"
        description="A visual snapshot of crowd activity, entry flow, and operational status."
        badge="Preview"
        actions={
          <Button variant="outline" disabled>
            Export report
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <ChartPlaceholder
          className="lg:col-span-2"
          title="Crowd flow"
          description="Occupancy trend across the operating day"
        />
        <ChartPlaceholder
          variant="bar"
          title="Entry throughput"
          description="Entries grouped by time interval"
        />
      </div>

      <TablePlaceholder
        title="Recent activity"
        description="Latest operational events will appear here"
        columns={["Time", "Gate", "Direction", "Status"]}
        rows={5}
      />
    </div>
  );
}
