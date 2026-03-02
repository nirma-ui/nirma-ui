import { forwardRef } from "react";
import { cn } from "@/utils/cn";
import type { ButtonProps } from "./button.types";

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      className,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const base =
      "inline-flex items-center justify-center font-medium transition-all duration-200 rounded-[--radius-md] focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
      primary:
        "bg-[theme(colors.primary.500)] text-white hover:bg-[theme(colors.primary.600)] focus:ring-[theme(colors.primary.500)]",
      secondary:
        "bg-[theme(colors.neutral.100)] text-neutral-900 hover:bg-[theme(colors.neutral.200)] focus:ring-[theme(colors.neutral.300)]",
      outline:
        "border border-[theme(colors.neutral.300)] text-[theme(colors.neutral.900)] hover:bg-[theme(colors.neutral.100)] focus:ring-[theme(colors.neutral.300)]",
      ghost:
        "text-[theme(colors.neutral.900)] hover:bg-[theme(colors.neutral.100)] focus:ring-[theme(colors.neutral.300)]",
      danger:
        "bg-[theme(colors.danger)] text-white hover:opacity-90 focus:ring-[theme(colors.danger)]",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2 text-sm",
      lg: "px-6 py-3 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? "Loading..." : children}
      </button>
    );
  }
);

Button.displayName = "Button";