import * as React from "react";

interface DashboardLayoutProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  headerChildren?: React.ReactNode;
}

/**
 * Shared dashboard layout for all dashboard pages.
 * Usage:
 * <DashboardLayout title="..." description="..." actions={<Button>...</Button>}>
 *   ...page content...
 * </DashboardLayout>
 */
export function DashboardLayout({
  title,
  description,
  actions,
  children,
  headerChildren,
}: DashboardLayoutProps) {
  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      {/* Page Header */}
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-heading text-steel-900 dark:text-steel-100">
            {title}
          </h2>
          {description && (
            <p className="text-steel-600 dark:text-steel-400">{description}</p>
          )}
          {headerChildren}
        </div>
        {actions && (
          <div className="flex items-center space-x-2">{actions}</div>
        )}
      </div>
      {children}
    </div>
  );
}

export default DashboardLayout;
