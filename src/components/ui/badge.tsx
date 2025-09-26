import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        // Automotive themed variants
        default:
          "border-transparent bg-steel-600 text-white hover:bg-steel-700 shadow-sm",
        automotive:
          "border-steel-400 bg-gradient-to-r from-steel-700 to-steel-800 text-white shadow-md hover:shadow-lg",
        steel:
          "border-steel-300 bg-steel-100 text-steel-800 hover:bg-steel-200 dark:border-steel-700 dark:bg-steel-800 dark:text-steel-200",

        // Status variants with automotive styling
        success:
          "border-transparent bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm", // Deep emerald - masculine
        warning:
          "border-transparent bg-orange-600 text-white hover:bg-orange-700 shadow-sm", // Deep orange - masculine
        danger:
          "border-transparent bg-red-600 text-white hover:bg-red-700 shadow-sm", // Deep red - serious
        primary:
          "border-transparent bg-blue-600 text-white hover:bg-blue-700 shadow-sm", // Deep blue

        // Classic variants with steel accents
        secondary:
          "border-steel-200 bg-steel-50 text-steel-700 hover:bg-steel-100 dark:border-steel-700 dark:bg-steel-900 dark:text-steel-300",
        outline:
          "text-steel-700 border-steel-300 hover:bg-steel-50 dark:text-steel-300 dark:border-steel-600 dark:hover:bg-steel-800",

        // Priority/status specific
        high: "border-transparent bg-red-600 text-white shadow-sm animate-pulse", // Deep red - urgent
        medium: "border-transparent bg-orange-600 text-white shadow-sm", // Deep orange - moderate
        low: "border-transparent bg-emerald-600 text-white shadow-sm", // Deep emerald - low priority
        overdue:
          "border-transparent bg-gradient-to-r from-red-700 to-red-800 text-white shadow-md animate-pulse", // Darker red gradient
        completed: "border-transparent bg-emerald-600 text-white shadow-sm", // Deep emerald - success
        pending: "border-transparent bg-slate-500 text-white shadow-sm", // Neutral slate

        // Maintenance specific - masculine automotive colors
        maintenance:
          "border-transparent bg-gradient-to-r from-slate-600 to-slate-700 text-white shadow-sm", // Dark steel
        service:
          "border-transparent bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-sm", // Deep blue
        repair:
          "border-transparent bg-gradient-to-r from-red-600 to-red-700 text-white shadow-sm", // Deep red
        inspection:
          "border-transparent bg-gradient-to-r from-orange-600 to-orange-700 text-white shadow-sm", // Deep orange
      },
      size: {
        default: "px-2.5 py-0.5 text-xs",
        sm: "px-2 py-0.5 text-xs",
        lg: "px-3 py-1 text-sm",
        xl: "px-4 py-1.5 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
