import * as React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../../lib/utils";

export interface ButtonProps extends Omit<
  HTMLMotionProps<"button">,
  "children"
> {
  variant?:
    | "primary"
    | "secondary"
    | "ghost"
    | "outline"
    | "danger"
    | "premium";
  size?: "sm" | "md" | "lg" | "icon";
  children?: React.ReactNode;
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = "primary", size = "md", asChild = false, ...props },
    ref,
  ) => {
    const variants = {
      primary:
        "bg-brand-600 text-white hover:bg-brand-700 shadow-lg shadow-brand-500/20",
      secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200",
      ghost:
        "bg-transparent hover:bg-brand-50 text-slate-700 hover:text-brand-700",
      outline:
        "border border-slate-200 bg-transparent hover:bg-slate-50 text-slate-700",
      danger:
        "bg-rose-500 text-white hover:bg-rose-600 shadow-lg shadow-rose-500/20",
      premium:
        "bg-brand-600 text-white shadow-lg shadow-brand-500/30 border-none",
    };

    const sizes = {
      sm: "h-9 px-4 text-xs rounded-lg",
      md: "h-11 px-6 py-2 text-sm rounded-xl",
      lg: "h-14 px-10 text-base rounded-2xl",
      icon: "h-11 w-11 rounded-xl",
    };

    const Comp = asChild ? motion.create(Slot) : motion.button;

    return (
      <Comp
        whileHover={{ scale: 1.02, translateY: -1 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "inline-flex items-center justify-center font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:pointer-events-none disabled:opacity-50 active:translate-y-0",
          variants[variant],
          sizes[size],
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button };
