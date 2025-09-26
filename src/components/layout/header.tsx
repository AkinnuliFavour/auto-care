"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Bell, Search, Settings, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/common/theme-toggle";

interface HeaderProps {
  onMenuClick?: () => void;
  className?: string;
}

export function Header({ onMenuClick, className }: HeaderProps) {
  const pathname = usePathname();
  const [notifications] = React.useState(3); // Mock notification count

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-steel-200 dark:border-steel-700 bg-steel-50/95 dark:bg-steel-900/95 backdrop-blur supports-[backdrop-filter]:bg-steel-50/60 dark:supports-[backdrop-filter]:bg-steel-900/60 shadow-sm",
        className
      )}
    >
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        {/* Left section */}
        <div className="flex items-center gap-4">
          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-steel-600 hover:text-steel-900 dark:text-steel-400 dark:hover:text-steel-100"
            onClick={onMenuClick}
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </Button>

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-sm">CK</span>
            </div>
            <span className="hidden sm:inline-block md:hidden font-bold text-xl text-steel-900 dark:text-steel-100">
              CarKeep
            </span>
          </Link>
        </div>

        {/* Center section - Search (hidden on mobile) */}
        <div className="hidden md:flex flex-1 max-w-sm mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-steel-500 dark:text-steel-400" />
            <input
              type="search"
              placeholder="Search vehicles, services..."
              className="w-full pl-10 pr-4 py-2 bg-white/80 dark:bg-steel-800/80 border border-steel-300 dark:border-steel-600 rounded-md text-sm text-steel-900 dark:text-steel-100 placeholder:text-steel-500 dark:placeholder:text-steel-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-sm transition-all duration-200"
            />
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-2">
          {/* Search button (mobile only) */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-steel-600 hover:text-steel-900 dark:text-steel-400 dark:hover:text-steel-100"
          >
            <Search className="h-5 w-5" />
          </Button>

          {/* Theme toggle */}
          <ThemeToggle />

          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            className="relative text-steel-600 hover:text-steel-900 dark:text-steel-400 dark:hover:text-steel-100"
          >
            <Bell className="h-5 w-5" />
            {notifications > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-orange-600 text-white text-xs flex items-center justify-center font-semibold shadow-md animate-pulse">
                {notifications > 9 ? "9+" : notifications}
              </span>
            )}
          </Button>

          {/* User menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                <Avatar className="h-9 w-9 border-2 border-steel-200 dark:border-steel-700">
                  <AvatarImage src="/avatars/01.png" alt="@username" />
                  <AvatarFallback className="bg-steel-200 text-steel-800 dark:bg-steel-700 dark:text-steel-200 font-semibold">
                    JD
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="w-56 bg-white dark:bg-steel-900 border-steel-200 dark:border-steel-700 shadow-lg"
              align="end"
              forceMount
            >
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none text-steel-900 dark:text-steel-100">
                    John Doe
                  </p>
                  <p className="text-xs leading-none text-steel-600 dark:text-steel-400">
                    john.doe@example.com
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-steel-200 dark:bg-steel-700" />
              <DropdownMenuItem asChild>
                <Link
                  href="/settings/profile"
                  className="flex items-center text-steel-700 dark:text-steel-300 hover:text-steel-900 dark:hover:text-steel-100"
                >
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link
                  href="/settings"
                  className="flex items-center text-steel-700 dark:text-steel-300 hover:text-steel-900 dark:hover:text-steel-100"
                >
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-steel-200 dark:bg-steel-700" />
              <DropdownMenuItem className="text-danger hover:text-danger/80">
                <LogOut className="mr-2 h-4 w-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
