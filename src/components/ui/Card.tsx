import * as React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export function Card({ className, hoverable, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg bg-surface p-6 shadow-e1 border border-border transition-all",
        hoverable && "hover:shadow-e2 hover:translate-y-[-2px]",
        className
      )}
      {...props}
    />
  );
}
