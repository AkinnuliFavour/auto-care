"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Car,
  Wrench,
  Bell,
  TrendingUp,
  Settings,
  Plus,
  X,
  ChevronDown,
  Home,
  ChevronLeft,
  Menu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
  className?: string;
  collapsed?: boolean;
  onCollapseToggle?: () => void;
}

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
  children?: NavItem[];
}

const navigation: NavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Vehicles",
    href: "/dashboard/vehicles",
    icon: Car,
    children: [
      {
        title: "All Vehicles",
        href: "/dashboard/vehicles",
        icon: Car,
      },
      {
        title: "Add Vehicle",
        href: "/dashboard/vehicles/add",
        icon: Plus,
      },
    ],
  },
  {
    title: "Services",
    href: "/dashboard/services",
    icon: Wrench,
  },
  {
    title: "Reminders",
    href: "/dashboard/reminders",
    icon: Bell,
    badge: 3,
  },
  {
    title: "Analytics",
    href: "/dashboard/analytics",
    icon: TrendingUp,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

interface NavItemProps {
  item: NavItem;
  pathname: string;
  onItemClick?: () => void;
  collapsed?: boolean;
}

function NavItem({ item, pathname, onItemClick, collapsed }: NavItemProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const hasChildren = item.children && item.children.length > 0;
  const isActive =
    pathname === item.href || pathname.startsWith(item.href + "/");

  React.useEffect(() => {
    if (
      hasChildren &&
      item.children?.some((child) => pathname.startsWith(child.href))
    ) {
      setIsOpen(true);
    }
  }, [pathname, hasChildren, item.children]);

  if (hasChildren) {
    return (
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            className={cn(
              "w-full justify-start gap-3 px-3 py-2 h-auto text-left font-normal text-steel-700 hover:text-steel-900 hover:bg-steel-100 dark:text-steel-300 dark:hover:text-steel-100 dark:hover:bg-steel-800",
              isActive &&
                "bg-steel-200 text-steel-900 dark:bg-steel-700 dark:text-steel-100 shadow-sm",
              collapsed && "justify-center px-0"
            )}
          >
            <item.icon className="h-5 w-5 shrink-0" />
            {!collapsed && <span className="flex-1">{item.title}</span>}
            {item.badge && !collapsed && (
              <span className="ml-auto bg-orange-600 text-white px-2 py-0.5 text-xs rounded-full font-medium shadow-sm">
                {item.badge}
              </span>
            )}
            {!collapsed && (
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-200",
                  isOpen && "transform rotate-180"
                )}
              />
            )}
          </Button>
        </CollapsibleTrigger>
        {!collapsed && (
          <CollapsibleContent className="space-y-1 pl-6 mt-1">
            {item.children?.map((child) => (
              <Button
                key={child.href}
                variant="ghost"
                className={cn(
                  "w-full justify-start gap-3 px-3 py-2 h-auto text-left font-normal text-sm text-steel-600 hover:text-steel-800 hover:bg-steel-50 dark:text-steel-400 dark:hover:text-steel-200 dark:hover:bg-steel-800",
                  pathname === child.href &&
                    "bg-steel-100 text-steel-800 dark:bg-steel-800 dark:text-steel-200"
                )}
                asChild
                onClick={onItemClick}
              >
                <Link href={child.href}>
                  <child.icon className="h-4 w-4 shrink-0" />
                  <span>{child.title}</span>
                </Link>
              </Button>
            ))}
          </CollapsibleContent>
        )}
      </Collapsible>
    );
  }

  return (
    <Button
      variant="ghost"
      className={cn(
        "w-full justify-start gap-3 px-3 py-2 h-auto text-left font-normal text-steel-700 hover:text-steel-900 hover:bg-steel-100 dark:text-steel-300 dark:hover:text-steel-100 dark:hover:bg-steel-800 transition-all duration-200",
        isActive &&
          "bg-steel-200 text-steel-900 dark:bg-steel-700 dark:text-steel-100 shadow-sm",
        collapsed && "justify-center px-0"
      )}
      asChild
      onClick={onItemClick}
    >
      <Link href={item.href}>
        <item.icon className="h-5 w-5 shrink-0" />
        {!collapsed && <span className="flex-1">{item.title}</span>}
        {item.badge && !collapsed && (
          <span className="ml-auto bg-orange-600 text-white px-2 py-0.5 text-xs rounded-full font-medium shadow-sm">
            {item.badge}
          </span>
        )}
      </Link>
    </Button>
  );
}

export function Sidebar({
  open = false,
  onClose,
  className,
  collapsed = false,
  onCollapseToggle,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-screen transform bg-steel-50 dark:bg-steel-900 border-r border-steel-200 dark:border-steel-700 transition-all duration-300 ease-in-out shadow-xl flex flex-col",
          open ? "translate-x-0" : "-translate-x-full",
          "md:translate-x-0",
          collapsed ? "w-20" : "w-72",
          className
        )}
        style={{ height: "100vh" }}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div
            className={cn(
              "flex h-16 items-center justify-between border-b border-steel-200 dark:border-steel-700 bg-gradient-to-r from-steel-100 to-steel-50 dark:from-steel-800 dark:to-steel-900 transition-all duration-300",
              collapsed ? "px-2" : "px-6"
            )}
          >
            <Link
              href="/"
              className={cn(
                "flex items-center hover:opacity-80 transition-opacity",
                collapsed ? "space-x-0" : "space-x-2"
              )}
              onClick={onClose}
            >
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-sm">CK</span>
              </div>
              {!collapsed && (
                <span className="font-bold text-xl text-steel-900 dark:text-steel-100">
                  CarKeep
                </span>
              )}
            </Link>

            {/* Desktop collapse/expand button */}
            <Button
              variant="ghost"
              size="icon"
              className="hidden md:inline-flex text-steel-600 hover:text-steel-900 dark:text-steel-400 dark:hover:text-steel-100"
              onClick={onCollapseToggle}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? (
                <Menu className="h-5 w-5" />
              ) : (
                <ChevronLeft className="h-5 w-5" />
              )}
            </Button>

            {/* Close button (mobile only) */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-steel-600 hover:text-steel-900 dark:text-steel-400 dark:hover:text-steel-100"
              onClick={onClose}
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <div
            className={cn(
              "flex-1 py-4 transition-all duration-300",
              collapsed ? "px-1" : "px-3"
            )}
          >
            <nav className="space-y-1">
              {navigation.map((item) => (
                <div
                  key={item.href}
                  className={collapsed ? "flex justify-center" : undefined}
                >
                  <NavItem
                    item={item}
                    pathname={pathname}
                    onItemClick={onClose}
                    collapsed={collapsed}
                  />
                </div>
              ))}
            </nav>
          </div>

          {/* Footer */}
          <div
            className={cn(
              "border-t border-steel-200 dark:border-steel-700 p-4 bg-steel-100/50 dark:bg-steel-800/50 transition-all duration-300",
              collapsed ? "px-2 text-center" : "px-4"
            )}
          >
            {!collapsed && (
              <div className="text-xs text-steel-600 dark:text-steel-400 text-center font-medium">
                © 2024 CarKeep
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
