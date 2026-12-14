import { CheckCircle2 } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { env } from "@/lib/env";

const checks = [
  {
    title: "App Router + TypeScript",
    description: "src/app with strict compiler options",
  },
  {
    title: "Tailwind CSS + shadcn/ui",
    description: "Theme tokens and reusable UI primitives",
  },
  {
    title: "Axios + Zod",
    description: "Validated environment and typed HTTP client",
  },
  {
    title: "Recharts + Socket.IO Client",
    description: "Dependencies ready for future features",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-muted/30">
      <AppHeader />

      <section className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-12">
        <div className="flex flex-col gap-2">
          <Badge className="w-fit">Frontend initialized</Badge>
          <h1 className="text-3xl font-semibold tracking-tight">
            Kloudspot setup verified
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            The application shell, styling, environment validation, and shared
            directories are ready. Feature work can start from this baseline.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Configured layers</CardTitle>
              <CardDescription>Core setup checks</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {checks.map((check) => (
                <div key={check.title} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-4 text-emerald-600" />
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{check.title}</span>
                    <span className="text-xs text-muted-foreground">
                      {check.description}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Runtime environment</CardTitle>
              <CardDescription>Validated with Zod at startup</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">API base URL</span>
                <span className="font-mono text-xs">
                  {env.NEXT_PUBLIC_API_BASE_URL ?? "Not configured"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">Mock data</span>
                <Badge variant="secondary">
                  {env.NEXT_PUBLIC_USE_MOCK_DATA ? "Enabled" : "Disabled"}
                </Badge>
              </div>
              <div className="mt-2 rounded-lg bg-muted/60 p-3 text-xs text-muted-foreground">
                No login or dashboard features are wired up yet. Add them under
                src/components and src/app when ready.
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
