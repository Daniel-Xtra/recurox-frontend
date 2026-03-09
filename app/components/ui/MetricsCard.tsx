import * as React from "react";
import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "./Card";
import { cn } from "../../lib/utils";

interface MetricsCardProps {
  title: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon: LucideIcon;
  description?: string;
  className?: string;
}

export function MetricsCard({
  title,
  value,
  change,
  trend,
  icon: Icon,
  description,
  className,
}: MetricsCardProps) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between space-y-0 pb-2">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <div className="h-4 w-4 text-slate-400">
            <Icon size={16} />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <div>
            <div className="text-2xl font-bold">{value}</div>
            {description && (
              <p className="text-xs text-slate-500 mt-1">{description}</p>
            )}
          </div>
          {change && (
            <div
              className={cn(
                "text-xs font-medium px-2 py-0.5 rounded-full flex items-center",
                trend === "up" && "bg-emerald-50 text-emerald-600",
                trend === "down" && "bg-rose-50 text-rose-600",
                trend === "neutral" && "bg-slate-50 text-slate-600",
              )}
            >
              {trend === "up" && "↑"}
              {trend === "down" && "↓"}
              <span className="ml-1">{change}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
