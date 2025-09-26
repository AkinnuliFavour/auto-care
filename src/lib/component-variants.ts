import { cva, type VariantProps } from "class-variance-authority";

// Custom button variants with CarKeep automotive colors
export const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // Primary automotive blue gradient
        automotive:
          "bg-gradient-automotive text-white hover:opacity-90 shadow-lg hover:shadow-automotive",
        // Steel/metallic theme
        steel:
          "bg-gradient-steel text-white hover:opacity-90 shadow-md hover:shadow-steel",
        // Success green theme
        success: "bg-gradient-success text-white hover:opacity-90 shadow-md",
        // Warning amber theme
        warning: "bg-gradient-warning text-white hover:opacity-90 shadow-md",
        // Danger red theme
        danger: "bg-gradient-danger text-white hover:opacity-90 shadow-md",
        // Custom primary solid
        primary: "bg-primary-500 text-white hover:bg-primary-600 shadow-md",
        // Outline with automotive blue
        outline:
          "border-2 border-primary-500 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-950",
        // Secondary solid
        secondary: "bg-secondary-500 text-white hover:bg-secondary-600",
        // Ghost with steel theme
        ghost:
          "text-steel-600 hover:bg-steel-100 dark:text-steel-300 dark:hover:bg-steel-800",
        // Link style
        link: "text-primary-600 underline-offset-4 hover:underline dark:text-primary-400",
        // Default - fallback to automotive
        default: "bg-gradient-automotive text-white hover:opacity-90 shadow-lg",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        default: "h-11 px-6",
        lg: "h-12 px-8 text-lg",
        xl: "h-14 px-10 text-xl",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "automotive",
      size: "default",
    },
  }
);

// Custom card variants with automotive themes
export const cardVariants = cva(
  "rounded-xl border shadow-sm transition-all duration-200",
  {
    variants: {
      variant: {
        // Default with subtle steel tinting
        default: "bg-card border-border hover:shadow-md",
        // Automotive themed card
        automotive:
          "bg-gradient-to-br from-steel-50 to-steel-100 border-steel-200 dark:from-steel-800 dark:to-steel-700 dark:border-steel-600",
        // Elevated card with more prominence
        elevated:
          "bg-card border-border shadow-lg hover:shadow-xl hover:-translate-y-1",
        // Glass effect for modern look
        glass:
          "bg-white/80 backdrop-blur-sm border-white/20 dark:bg-steel-800/80 shadow-lg",
        // Primary branded card
        primary:
          "bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200 dark:from-primary-950 dark:to-primary-900 dark:border-primary-800",
        // Success themed card
        success:
          "bg-gradient-to-br from-secondary-50 to-secondary-100 border-secondary-200 dark:from-secondary-950 dark:to-secondary-900 dark:border-secondary-800",
        // Warning themed card
        warning:
          "bg-gradient-to-br from-accent-50 to-accent-100 border-accent-200 dark:from-accent-950 dark:to-accent-900 dark:border-accent-800",
        // Danger themed card
        danger:
          "bg-gradient-to-br from-danger-50 to-danger-100 border-danger-200 dark:from-danger-950 dark:to-danger-900 dark:border-danger-800",
      },
      padding: {
        none: "p-0",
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

// Custom badge variants for status indicators
export const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        // Success - completed maintenance
        success: "bg-secondary-500 text-white shadow-sm",
        // Warning - due soon
        warning: "bg-accent-500 text-white shadow-sm",
        // Danger - overdue
        danger: "bg-danger-500 text-white shadow-sm",
        // Primary - upcoming
        primary: "bg-primary-500 text-white shadow-sm",
        // Secondary variants with transparency
        "success-soft":
          "bg-secondary-100 text-secondary-700 dark:bg-secondary-950 dark:text-secondary-300",
        "warning-soft":
          "bg-accent-100 text-accent-700 dark:bg-accent-950 dark:text-accent-300",
        "danger-soft":
          "bg-danger-100 text-danger-700 dark:bg-danger-950 dark:text-danger-300",
        "primary-soft":
          "bg-primary-100 text-primary-700 dark:bg-primary-950 dark:text-primary-300",
        // Steel themed
        steel: "bg-steel-500 text-white shadow-sm",
        "steel-soft":
          "bg-steel-100 text-steel-700 dark:bg-steel-800 dark:text-steel-300",
        // Outline variants
        outline:
          "border border-steel-300 bg-transparent text-steel-700 dark:border-steel-700 dark:text-steel-300",
        // Default
        default:
          "bg-steel-100 text-steel-700 dark:bg-steel-800 dark:text-steel-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

// Custom alert variants for notifications
export const alertVariants = cva(
  "relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground",
  {
    variants: {
      variant: {
        default: "bg-background text-foreground border-border",
        success:
          "border-secondary-200 bg-secondary-50 text-secondary-900 dark:border-secondary-800 dark:bg-secondary-950 dark:text-secondary-100 [&>svg]:text-secondary-600 dark:[&>svg]:text-secondary-400",
        warning:
          "border-accent-200 bg-accent-50 text-accent-900 dark:border-accent-800 dark:bg-accent-950 dark:text-accent-100 [&>svg]:text-accent-600 dark:[&>svg]:text-accent-400",
        danger:
          "border-danger-200 bg-danger-50 text-danger-900 dark:border-danger-800 dark:bg-danger-950 dark:text-danger-100 [&>svg]:text-danger-600 dark:[&>svg]:text-danger-400",
        automotive:
          "border-primary-200 bg-primary-50 text-primary-900 dark:border-primary-800 dark:bg-primary-950 dark:text-primary-100 [&>svg]:text-primary-600 dark:[&>svg]:text-primary-400",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

// Export types for use in components
export type ButtonVariants = VariantProps<typeof buttonVariants>;
export type CardVariants = VariantProps<typeof cardVariants>;
export type BadgeVariants = VariantProps<typeof badgeVariants>;
export type AlertVariants = VariantProps<typeof alertVariants>;
