import { Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function AppHeader() {
  return (
    <header className="border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Activity className="size-5" />
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">Kloudspot</span>
            <span className="text-xs text-muted-foreground">
              Crowd Management System
            </span>
          </div>
        </div>
        <Badge variant="outline">Setup check</Badge>
      </div>
    </header>
  );
}
