import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const alertVariants = cva(
  "relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground transition-all duration-200 shadow-sm",
  {
    variants: {
      variant: {
        default:
          "bg-steel-50 text-steel-800 border-steel-200 dark:bg-steel-900 dark:text-steel-200 dark:border-steel-700",
        destructive:
          "border-red-500/50 text-red-700 bg-red-50 [&>svg]:text-red-600 shadow-md dark:border-red-400/50 dark:text-red-300 dark:bg-red-900/20", // Deep red
        warning:
          "border-orange-500/50 text-orange-800 bg-orange-50 [&>svg]:text-orange-700 shadow-md dark:border-orange-400/50 dark:text-orange-300 dark:bg-orange-900/20", // Deep orange
        success:
          "border-emerald-500/50 text-emerald-800 bg-emerald-50 [&>svg]:text-emerald-700 shadow-md dark:border-emerald-400/50 dark:text-emerald-300 dark:bg-emerald-900/20", // Deep emerald
        info: "border-blue-500/50 text-blue-800 bg-blue-50 [&>svg]:text-blue-700 shadow-md dark:border-blue-400/50 dark:text-blue-300 dark:bg-blue-900/20", // Deep blue

        // Automotive specific alerts - masculine colors
        maintenance:
          "border-slate-400/50 text-slate-800 bg-gradient-to-r from-slate-50 to-slate-100 [&>svg]:text-slate-700 shadow-md dark:from-slate-800 dark:to-slate-900 dark:text-slate-200 dark:border-slate-600/50",
        service:
          "border-blue-500/50 text-blue-800 bg-gradient-to-r from-blue-50 to-blue-100 [&>svg]:text-blue-700 shadow-md dark:border-blue-400/50 dark:text-blue-300 dark:bg-blue-900/20",
        urgent:
          "border-red-600/60 text-red-800 bg-gradient-to-r from-red-50 to-red-100 [&>svg]:text-red-700 shadow-lg animate-pulse dark:border-red-400/60 dark:text-red-300 dark:bg-red-900/30",
        reminder:
          "border-orange-500/50 text-orange-800 bg-gradient-to-r from-orange-50 to-orange-100 [&>svg]:text-orange-700 shadow-md dark:border-orange-400/50 dark:text-orange-300 dark:bg-orange-900/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>
>(({ className, variant, ...props }, ref) => (
  <div
    ref={ref}
    role="alert"
    className={cn(alertVariants({ variant }), className)}
    {...props}
  />
));
Alert.displayName = "Alert";

const AlertTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    className={cn(
      "mb-1 font-semibold leading-none tracking-tight text-steel-900 dark:text-steel-100",
      className
    )}
    {...props}
  />
));
AlertTitle.displayName = "AlertTitle";

const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "text-sm [&_p]:leading-relaxed text-steel-700 dark:text-steel-300",
      className
    )}
    {...props}
  />
));
AlertDescription.displayName = "AlertDescription";

export { Alert, AlertTitle, AlertDescription, alertVariants };
