import { BarChart3, LineChart } from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const bars = [38, 52, 44, 68, 58, 82, 71, 64, 76, 55, 63, 48];

export function ChartPlaceholder({
  title,
  description,
  variant = "line",
  className,
}: {
  title: string;
  description: string;
  variant?: "line" | "bar";
  className?: string;
}) {
  const Icon = variant === "bar" ? BarChart3 : LineChart;

  return (
    <Card className={cn("min-w-0", className)}>
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <div className="space-y-1">
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
        <Badge variant="outline" className="gap-1">
          <Icon />
          Preview
        </Badge>
      </CardHeader>
      <CardContent className="pb-5">
        <div className="mt-2 flex h-56 items-end gap-2 border-b border-l border-border/70 px-2 pb-2">
          {bars.map((height, index) => (
            <div key={index} className="flex h-full flex-1 items-end">
              <div
                aria-hidden="true"
                className="w-full rounded-t bg-primary/10"
                style={{ height: `${height}%` }}
              />
            </div>
          ))}
        </div>
        <div className="mt-3 flex justify-between text-[11px] text-muted-foreground">
          <span>08:00</span>
          <span>12:00</span>
          <span>16:00</span>
          <span>20:00</span>
        </div>
      </CardContent>
    </Card>
  );
}
