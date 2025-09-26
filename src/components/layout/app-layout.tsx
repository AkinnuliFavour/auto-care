"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";
import { cn } from "@/lib/utils";

interface AppLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function AppLayout({ children, className }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const { theme } = useTheme();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);
  const handleSidebarCollapse = () => setSidebarCollapsed((c) => !c);

  const isDark = theme === "dark";
  const bgColor = isDark ? "#0f172a" : "#ffffff";
  const textColor = isDark ? "#f8fafc" : "#0f172a";

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: bgColor,
        color: textColor,
      }}
    >
      {/* Header */}
      <Header onMenuClick={toggleSidebar} />

      <div className="flex">
        {/* Sidebar */}
        <Sidebar
          open={sidebarOpen}
          onClose={closeSidebar}
          collapsed={sidebarCollapsed}
          onCollapseToggle={handleSidebarCollapse}
        />

        {/* Main content */}
        <main
          className={cn(
            "flex-1 min-h-[calc(100vh-4rem)] transition-all duration-300 ease-in-out",
            sidebarCollapsed ? "md:ml-20" : "md:ml-72",
            className
          )}
          style={{
            backgroundColor: bgColor,
            color: textColor,
          }}
        >
          <div className="container max-w-screen-2xl py-6">{children}</div>
        </main>
      </div>
    </div>
  );
}

interface PageContainerProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function PageContainer({
  children,
  title,
  description,
  action,
  className,
}: PageContainerProps) {
  return (
    <div className={cn("space-y-6", className)}>
      {(title || description || action) && (
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            {title && <h1 className="text-heading">{title}</h1>}
            {description && (
              <p className="text-body text-steel-600 dark:text-steel-400">
                {description}
              </p>
            )}
          </div>
          {action && <div className="flex items-center gap-2">{action}</div>}
        </div>
      )}
      <div>{children}</div>
    </div>
  );
}
