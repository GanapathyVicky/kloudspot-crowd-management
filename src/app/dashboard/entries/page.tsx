import {
  CalendarDays,
  Clock3,
  DoorOpen,
  Download,
  Filter,
  Plus,
  ShieldCheck,
  Users,
} from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { TablePlaceholder } from "@/components/dashboard/table-placeholder";
import { PageTitle } from "@/components/layout/page-title";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const stats = [
  { label: "Total entries", hint: "Awaiting data", icon: DoorOpen },
  { label: "Inside venue", hint: "Awaiting data", icon: Users },
  { label: "Avg. processing time", hint: "Awaiting data", icon: Clock3 },
  { label: "Verified passes", hint: "Awaiting data", icon: ShieldCheck, tone: "success" },
] as const;

const gates = ["All gates", "Main gate", "East gate", "VIP"];

export default function EntriesPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageTitle
        eyebrow="Access control"
        title="Crowd Entries"
        description="Review entry activity, gate throughput, and verification status."
        badge="Preview"
        actions={
          <>
            <Button variant="outline" disabled>
              <Download />
              Export
            </Button>
            <Button disabled>
              <Plus />
              New entry
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <Card size="sm">
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2">
              <Filter className="size-4" />
              Entry filters
            </CardTitle>
            <CardDescription>Static controls for the prototype layout</CardDescription>
          </div>
          <Badge variant="outline">No filters applied</Badge>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row">
          <Input className="sm:max-w-xs" placeholder="Search by entry ID" disabled />
          <Button variant="outline" disabled>
            <CalendarDays />
            Date range
          </Button>
          <Button variant="outline" disabled>
            Gate
          </Button>
          <div className="flex flex-wrap gap-2 sm:ml-auto">
            {gates.map((gate) => (
              <Badge
                key={gate}
                variant={gate === "All gates" ? "default" : "outline"}
              >
                {gate}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <TablePlaceholder
        title="Entry log"
        description="Captured entries will be listed here"
        columns={["Entry ID", "Gate", "Direction", "Time", "Status"]}
        rows={7}
      />
    </div>
  );
}
