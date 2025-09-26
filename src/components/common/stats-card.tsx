"use client";

import * as React from "react";
import { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface StatsCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
    label?: string;
  };
  className?: string;
  variant?: "default" | "success" | "warning" | "destructive" | "automotive";
  loading?: boolean;
}

const variantStyles = {
  default: "border-steel-200 dark:border-steel-700",
  success:
    "border-emerald-300 bg-emerald-50 shadow-emerald-100 dark:border-emerald-600 dark:bg-emerald-900/10", // Deep emerald
  warning:
    "border-orange-300 bg-orange-50 shadow-orange-100 dark:border-orange-600 dark:bg-orange-900/10", // Deep orange
  destructive:
    "border-red-300 bg-red-50 shadow-red-100 dark:border-red-600 dark:bg-red-900/10", // Deep red
  automotive:
    "border-steel-300 bg-gradient-to-br from-steel-50 to-white dark:from-steel-800 dark:to-steel-900 dark:border-steel-600 shadow-lg",
};

const iconStyles = {
  default: "text-blue-600", // Deep blue instead of primary
  success: "text-emerald-600", // Deep emerald
  warning: "text-orange-600", // Deep orange
  destructive: "text-red-600", // Deep red
  automotive: "text-steel-600 dark:text-steel-300",
};

export function StatsCard({
  // removed stray 'title,'
  title,
  value,
  description,
  icon: Icon,
  trend,
  className,
  variant = "default",
  loading = false,
}: StatsCardProps) {
  return (
    <Card
      variant={variant === "automotive" ? "automotive" : "elevated"}
      className={cn(
        "hover:shadow-xl transition-all duration-300",
        variantStyles[variant],
        className
      )}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex items-center gap-2">
          {Icon && <Icon className={cn("h-5 w-5", iconStyles[variant])} />}
          <span className="text-sm font-medium text-steel-900 dark:text-steel-100">
            {title}
          </span>
        </div>
        {trend && (
          <span
            className={cn(
              "text-xs font-semibold",
              trend.value > 0
                ? "text-emerald-600 dark:text-emerald-400"
                : trend.value < 0
                  ? "text-red-600 dark:text-red-400"
                  : "text-steel-600 dark:text-steel-400"
            )}
          >
            {trend.value > 0
              ? `+${trend.value}%`
              : trend.value < 0
                ? `${trend.value}%`
                : "0%"}
            {trend.label && ` ${trend.label}`}
          </span>
        )}
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-steel-900 dark:text-steel-100 mb-1">
          {value}
        </div>
        {description && (
          <p className="text-sm text-steel-600 dark:text-steel-400">
            {description}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
