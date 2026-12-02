import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "success" | "warning" | "error" | "info";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  const variantStyles = {
    default: "bg-emerald-400/10 text-emerald-200 border border-emerald-400/30",
    success: "bg-emerald-400 text-slate-950 border border-emerald-300",
    warning: "bg-yellow-400/10 text-yellow-200 border border-yellow-400/30",
    error: "bg-red-400/10 text-red-200 border border-red-400/30",
    info: "bg-slate-800 text-slate-300 border border-slate-700",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-sm text-xs font-medium tracking-wide",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
