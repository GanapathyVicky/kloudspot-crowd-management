"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  DoorOpen,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Settings2,
} from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const navItems = [
  {
    label: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Crowd Entries",
    href: "/dashboard/entries",
    icon: DoorOpen,
  },
] as const;

export function Sidebar({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "flex h-full w-full flex-col border-r bg-card text-card-foreground",
        className
      )}
    >
      <div className="flex h-16 shrink-0 items-center gap-3 border-b px-5">
        <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Activity className="size-5" />
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-semibold">Kloudspot</span>
          <span className="truncate text-xs text-muted-foreground">
            Crowd Management
          </span>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5" aria-label="Dashboard navigation">
        <p className="px-2 pb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Workspace
        </p>
        {navItems.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium",
                active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="size-4" />
              <span className="truncate">{item.label}</span>
              {active && (
                <span className="ml-auto size-1.5 rounded-full bg-primary" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-1 border-t p-3">
        <span className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground">
          <Settings2 className="size-4" />
          Settings
        </span>
        <span className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground">
          <LifeBuoy className="size-4" />
          Support
        </span>
        <Button
          variant="ghost"
          disabled
          className="w-full justify-start gap-3 px-3 text-muted-foreground"
        >
          <LogOut className="size-4" />
          Log out
        </Button>
      </div>

      <div className="border-t p-4">
        <div className="rounded-lg bg-muted/60 p-3">
          <Badge variant="outline" className="mb-2">
            System status
          </Badge>
          <p className="text-xs font-medium">Preview mode</p>
          <p className="mt-1 text-xs text-muted-foreground">
            UI layout only. No live data connected.
          </p>
        </div>
      </div>
    </aside>
  );
}
