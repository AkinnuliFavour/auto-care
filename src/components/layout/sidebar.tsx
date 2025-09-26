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
    href: "/vehicles",
    icon: Car,
    children: [
      {
        title: "All Vehicles",
        href: "/vehicles",
        icon: Car,
      },
      {
        title: "Add Vehicle",
        href: "/vehicles/new",
        icon: Plus,
      },
    ],
  },
  {
    title: "Services",
    href: "/services",
    icon: Wrench,
  },
  {
    title: "Reminders",
    href: "/reminders",
    icon: Bell,
    badge: 3,
  },
  {
    title: "Analytics",
    href: "/analytics",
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
}

function NavItem({ item, pathname, onItemClick }: NavItemProps) {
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
                "bg-steel-200 text-steel-900 dark:bg-steel-700 dark:text-steel-100 shadow-sm"
            )}
          >
            <item.icon className="h-5 w-5 shrink-0" />
            <span className="flex-1">{item.title}</span>
            {item.badge && (
              <span className="ml-auto bg-orange-600 text-white px-2 py-0.5 text-xs rounded-full font-medium shadow-sm">
                {item.badge}
              </span>
            )}
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform duration-200",
                isOpen && "transform rotate-180"
              )}
            />
          </Button>
        </CollapsibleTrigger>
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
      </Collapsible>
    );
  }

  return (
    <Button
      variant="ghost"
      className={cn(
        "w-full justify-start gap-3 px-3 py-2 h-auto text-left font-normal text-steel-700 hover:text-steel-900 hover:bg-steel-100 dark:text-steel-300 dark:hover:text-steel-100 dark:hover:bg-steel-800 transition-all duration-200",
        isActive &&
          "bg-steel-200 text-steel-900 dark:bg-steel-700 dark:text-steel-100 shadow-sm"
      )}
      asChild
      onClick={onItemClick}
    >
      <Link href={item.href}>
        <item.icon className="h-5 w-5 shrink-0" />
        <span className="flex-1">{item.title}</span>
        {item.badge && (
          <span className="ml-auto bg-orange-600 text-white px-2 py-0.5 text-xs rounded-full font-medium shadow-sm">
            {item.badge}
          </span>
        )}
      </Link>
    </Button>
  );
}

export function Sidebar({ open = false, onClose, className }: SidebarProps) {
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
          "fixed top-0 left-0 z-50 h-full w-72 transform bg-steel-50 dark:bg-steel-900 border-r border-steel-200 dark:border-steel-700 transition-transform duration-300 ease-in-out md:static md:translate-x-0 shadow-xl md:shadow-none",
          open ? "translate-x-0" : "-translate-x-full",
          className
        )}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex h-16 items-center justify-between px-6 border-b border-steel-200 dark:border-steel-700 bg-gradient-to-r from-steel-100 to-steel-50 dark:from-steel-800 dark:to-steel-900">
            <Link
              href="/"
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
              onClick={onClose}
            >
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-sm">CK</span>
              </div>
              <span className="font-bold text-xl text-steel-900 dark:text-steel-100">
                CarKeep
              </span>
            </Link>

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
          <div className="flex-1 overflow-y-auto py-4">
            <nav className="space-y-1 px-3">
              {navigation.map((item) => (
                <NavItem
                  key={item.href}
                  item={item}
                  pathname={pathname}
                  onItemClick={onClose}
                />
              ))}
            </nav>
          </div>

          {/* Footer */}
          <div className="border-t border-steel-200 dark:border-steel-700 p-4 bg-steel-100/50 dark:bg-steel-800/50">
            <div className="text-xs text-steel-600 dark:text-steel-400 text-center font-medium">
              © 2024 CarKeep
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
