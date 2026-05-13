import * as React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const variants = {
      primary: "bg-ink-500 text-paper-0 hover:bg-ink-600 active:bg-ink-700 shadow-e1 hover:shadow-e2 border-t border-ink-400/20",
      secondary: "bg-paper-0 text-paper-900 border border-paper-300 hover:bg-paper-50 shadow-e1",
      ghost: "bg-transparent text-paper-700 hover:bg-paper-100",
      danger: "bg-danger text-paper-0 hover:opacity-90",
    };

    const sizes = {
      sm: "h-8 px-4 text-sm",
      md: "h-10 px-5 text-base",
      lg: "h-12 px-6 text-lg font-medium",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-md transition-all focus:outline-none focus:ring-2 focus:ring-ink-300 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
