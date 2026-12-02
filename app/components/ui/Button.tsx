import { ReactNode, ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "button-interactive relative isolate inline-flex items-center justify-center overflow-hidden rounded-xl font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer active:scale-[0.97]",
  {
    variants: {
      variant: {
        default:
          "bg-emerald-300 text-slate-950 shadow-[0_12px_35px_rgba(71,245,139,0.16)] hover:-translate-y-0.5 hover:bg-emerald-200 hover:shadow-[0_16px_42px_rgba(71,245,139,0.24)]",
        outline:
          "border border-emerald-300/40 text-emerald-200 bg-emerald-300/[0.03] hover:-translate-y-0.5 hover:border-emerald-200/70 hover:bg-emerald-300/10",
        ghost: "text-emerald-200 hover:bg-emerald-300/10",
        secondary:
          "bg-slate-900/90 text-white border border-slate-700 hover:-translate-y-0.5 hover:border-slate-500 hover:bg-slate-800",
      },
      size: {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  children: ReactNode;
  isLoading?: boolean;
}

export function Button({
  className,
  variant,
  size,
  isLoading,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      disabled={isLoading || disabled}
      aria-busy={isLoading || undefined}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <span className="button-spinner" aria-hidden="true" />
          {children}
        </span>
      ) : (
        children
      )}
    </button>
  );
}
