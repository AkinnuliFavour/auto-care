import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const cardVariants = cva(
  "rounded-lg border text-card-foreground shadow-sm transition-all duration-200",
  {
    variants: {
      variant: {
        default:
          "bg-white border-steel-200 shadow-sm hover:shadow-md dark:bg-steel-800 dark:border-steel-700", // Pure white cards
        glass:
          "bg-white/95 backdrop-blur-md border-steel-200/50 shadow-lg dark:bg-steel-900/20 dark:border-steel-700/30",
        elevated:
          "bg-white border-steel-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02] dark:bg-steel-800 dark:border-steel-700",
        branded:
          "bg-gradient-to-br from-white to-steel-50 border-steel-200 shadow-md dark:from-steel-800 dark:to-steel-900 dark:border-steel-700",
        automotive:
          "bg-gradient-to-br from-white via-steel-50 to-white border-steel-200 shadow-lg hover:shadow-xl dark:from-steel-800 dark:to-steel-900 dark:border-steel-600",
        steel:
          "bg-steel-50 border-steel-200 shadow-sm dark:bg-steel-900 dark:border-steel-700",
        success:
          "bg-emerald-50 border-emerald-200 shadow-sm hover:shadow-md dark:bg-emerald-900/10 dark:border-emerald-700",
        warning:
          "bg-orange-50 border-orange-200 shadow-sm hover:shadow-md dark:bg-orange-900/10 dark:border-orange-700",
        danger:
          "bg-red-50 border-red-200 shadow-sm hover:shadow-md dark:bg-red-900/10 dark:border-red-700",
      },
      padding: {
        none: "",
        sm: "p-4",
        default: "p-6",
        lg: "p-8",
      },
    },
    defaultVariants: {
      variant: "default",
      padding: "default",
    },
  }
);

interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, padding, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardVariants({ variant, padding }), className)}
      {...props}
    />
  )
);
Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex flex-col space-y-1.5 p-6 border-b border-steel-100 dark:border-steel-800",
      className
    )}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-2xl font-semibold leading-none tracking-tight text-steel-900 dark:text-steel-100",
      className
    )}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-steel-600 dark:text-steel-400", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex items-center p-6 pt-0 border-t border-steel-100 dark:border-steel-800",
      className
    )}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
  cardVariants,
};
