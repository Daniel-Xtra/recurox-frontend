import * as React from "react";
import type { BadgeProps } from "./Badge";
import { Badge } from "./Badge";

interface StatusBadgeProps {
  status: "success" | "pending" | "failed" | "overdue" | string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const normalizedStatus = status.toLowerCase();

  let variant: BadgeProps["variant"] = "default";
  let label = status;

  switch (normalizedStatus) {
    case "success":
    case "paid":
    case "active":
      variant = "success";
      break;
    case "pending":
    case "processing":
      variant = "warning";
      break;
    case "failed":
    case "canceled":
      variant = "error";
      break;
    case "overdue":
    case "unpaid":
      variant = "error";
      break;
  }

  return (
    <Badge variant={variant} className={className}>
      {label}
    </Badge>
  );
}
