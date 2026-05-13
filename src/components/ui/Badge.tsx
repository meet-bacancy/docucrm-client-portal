import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "brand" | "accent" | "success" | "warning";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default: "bg-paper-100 text-paper-700",
    brand: "bg-ink-50 text-ink-600 border border-ink-100",
    accent: "bg-amber-50 text-amber-600 border border-amber-100",
    success: "bg-green-50 text-success border border-green-100",
    warning: "bg-amber-50 text-warning border border-amber-100",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
