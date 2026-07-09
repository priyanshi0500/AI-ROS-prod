"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Search, Bell, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { mockNotifications } from "@/lib/mock-data";

const routeLabels: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/ingest": "Data Ingest",
  "/forecasting/sales": "Sales Forecasting",
  "/labor": "Labor Scheduling",
  "/labor/analysis": "Labor Analysis",
  "/restaurant/locations": "Restaurant Management",
  "/restaurant/floor-plan": "Floor Plan",
  "/restaurant/reservations": "Reservations",
  "/restaurant/kitchen": "Kitchen Display",
  "/invoices": "Invoice Processing",
  "/approvals": "Approvals",
  "/budget": "Budget & Forecast",
  "/reports": "P&L / Reports",
  "/projects": "Projects",
  "/projects/budget": "Budget Builder",
  "/projects/changes": "Change Orders",
  "/projects/risks": "Risk Register",
  "/rules": "Rules Engine",
  "/admin/users": "User Management",
  "/admin/settings": "System Settings",
};

interface TopBarProps {
  onToggleAIPanel: () => void;
  aiPanelOpen: boolean;
}

export function TopBar({ onToggleAIPanel, aiPanelOpen }: TopBarProps) {
  const pathname = usePathname();
  const unreadCount = mockNotifications.filter((n) => !n.read).length;

  const currentPageName =
    routeLabels[pathname] ||
    pathname
      .split("/")
      .filter(Boolean)
      .pop()
      ?.replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase()) ||
    "Dashboard";

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-background px-6">
      {/* Left: Breadcrumb */}
      <div className="flex items-center gap-2">
        <nav className="flex items-center text-sm">
          <span className="text-muted-foreground">AI-ROS</span>
          <span className="mx-2 text-muted-foreground">/</span>
          <span className="font-medium text-foreground">{currentPageName}</span>
        </nav>
      </div>

      {/* Right: Search, Notifications, AI Chat */}
      <div className="flex items-center gap-3">
        {/* Global Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search..."
            className="h-9 w-64 pl-9 pr-12 text-sm"
            readOnly
          />
          <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
            Cmd+K
          </kbd>
        </div>

        {/* Notification Bell */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                  {unreadCount}
                </span>
              )}
              <span className="sr-only">Notifications</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel className="flex items-center justify-between">
              <span>Notifications</span>
              <Badge variant="secondary" className="text-xs">
                {unreadCount} new
              </Badge>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {mockNotifications.slice(0, 5).map((notification) => (
              <DropdownMenuItem
                key={notification.id}
                className="flex flex-col items-start gap-1 p-3"
              >
                <div className="flex w-full items-start justify-between">
                  <p
                    className={cn(
                      "text-sm",
                      !notification.read && "font-semibold"
                    )}
                  >
                    {notification.title}
                  </p>
                  {!notification.read && (
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  {notification.description}
                </p>
                <p className="text-xs text-muted-foreground">
                  {new Date(notification.timestamp).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="justify-center text-sm font-medium text-primary">
              View all notifications
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* AI Chat Toggle */}
        <Button
          variant={aiPanelOpen ? "default" : "ghost"}
          size="icon"
          onClick={onToggleAIPanel}
          aria-label="Toggle AI Assistant"
        >
          <MessageSquare className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}
