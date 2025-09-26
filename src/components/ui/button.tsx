import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Automotive theme variants
        automotive:
          "bg-gradient-to-r from-steel-700 to-steel-800 text-white border border-steel-600 hover:from-steel-600 hover:to-steel-700 shadow-lg hover:shadow-xl transform hover:scale-105",
        steel:
          "bg-steel-100 text-steel-800 border border-steel-300 hover:bg-steel-200 hover:border-steel-400 dark:bg-steel-800 dark:text-steel-100 dark:border-steel-700 dark:hover:bg-steel-700",
        primary:
          "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg",
        success:
          "bg-emerald-600 text-white hover:bg-emerald-700 shadow-md hover:shadow-lg border border-emerald-500/30", // Deep emerald
        warning:
          "bg-orange-600 text-white hover:bg-orange-700 shadow-md hover:shadow-lg border border-orange-500/30", // Deep orange
        danger:
          "bg-red-600 text-white hover:bg-red-700 shadow-md hover:shadow-lg border border-red-500/30", // Deep red

        // Classic variants with automotive styling
        default:
          "bg-slate-600 text-white hover:bg-slate-700 shadow-md hover:shadow-lg", // Masculine slate
        destructive:
          "bg-red-600 text-white hover:bg-red-700 shadow-md hover:shadow-lg", // Deep red
        outline:
          "border-2 border-steel-300 bg-transparent hover:bg-steel-50 hover:text-steel-900 dark:border-steel-700 dark:hover:bg-steel-900 dark:hover:text-steel-100",
        secondary:
          "bg-steel-200 text-steel-800 hover:bg-steel-300 dark:bg-steel-800 dark:text-steel-200 dark:hover:bg-steel-700",
        ghost:
          "hover:bg-steel-100 hover:text-steel-900 dark:hover:bg-steel-800 dark:hover:text-steel-100",
        link: "text-blue-600 underline-offset-4 hover:underline hover:text-blue-700", // Deep blue links
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3 text-xs",
        lg: "h-12 rounded-lg px-8 text-base",
        xl: "h-14 rounded-lg px-10 text-lg",
        icon: "h-10 w-10",
        "icon-sm": "h-8 w-8",
        "icon-lg": "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
