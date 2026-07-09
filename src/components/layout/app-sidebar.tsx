"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  DatabaseZap,
  TrendingUp,
  CalendarClock,
  BarChart3,
  FileText,
  CheckCircle2,
  Wallet,
  PieChart,
  Building2,
  Calculator,
  GitPullRequest,
  AlertTriangle,
  Settings2,
  Users,
  Cog,
  ChevronLeft,
  ChevronRight,
  LogOut,
  ChevronsUpDown,
  UtensilsCrossed,
  CalendarRange,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { mockUser, mockLocations } from "@/lib/mock-data";
import { useSelectedLocation } from "@/lib/location-context";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const navGroups: NavGroup[] = [
  {
    title: "",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "Operations",
    items: [
      { label: "Data Ingest", href: "/ingest", icon: DatabaseZap },
      { label: "Sales Forecasting", href: "/forecasting/sales", icon: TrendingUp },
      { label: "Labor Scheduling", href: "/labor", icon: CalendarClock },
      { label: "Labor Analysis", href: "/labor/analysis", icon: BarChart3 },
    ],
  },
  {
    title: "Restaurant",
    items: [
      { label: "Reservations",     href: "/restaurant/reservations", icon: CalendarRange },
    ],
  },
  {
    title: "Finance",
    items: [
      { label: "Invoice Processing", href: "/invoices", icon: FileText },
      { label: "Approvals", href: "/approvals", icon: CheckCircle2 },
      { label: "Budget & Forecast", href: "/budget", icon: Wallet },
      { label: "P&L / Reports", href: "/reports", icon: PieChart },
    ],
  },
  {
    title: "Construction",
    items: [
      { label: "Projects", href: "/projects", icon: Building2 },
      { label: "Budget Builder", href: "/projects/budget", icon: Calculator },
      { label: "Change Orders", href: "/projects/changes", icon: GitPullRequest },
      { label: "Risk Register", href: "/projects/risks", icon: AlertTriangle },
    ],
  },
  {
    title: "Admin",
    items: [
      { label: "Restaurant Management", href: "/restaurant/locations", icon: UtensilsCrossed },
      { label: "Rules Engine", href: "/rules", icon: Settings2 },
      { label: "User Management", href: "/admin/users", icon: Users },
      { label: "System Settings", href: "/admin/settings", icon: Cog },
    ],
  },
];

interface AppSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function AppSidebar({ collapsed, onToggle }: AppSidebarProps) {
  const pathname = usePathname();
  const { selectedLocationId, setSelectedLocationId } = useSelectedLocation();

  const isActive = (href: string): boolean => {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname === href || pathname.startsWith(href + "/");
  };

  const initials = mockUser.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          "flex h-screen flex-col bg-slate-900 text-white transition-all duration-300",
          collapsed ? "w-16" : "w-64"
        )}
      >
        {/* Logo Section */}
        <div className="flex h-16 items-center justify-between px-4">
          {!collapsed && (
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-bold text-primary-foreground">
                  AI
                </span>
              </div>
              <span className="text-lg font-bold tracking-tight">AI-ROS</span>
            </Link>
          )}
          {collapsed && (
            <Link
              href="/dashboard"
              className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-primary"
            >
              <span className="text-sm font-bold text-primary-foreground">
                AI
              </span>
            </Link>
          )}
        </div>

        {/* Tenant / Location Selector */}
        {!collapsed && (
          <div className="px-3 pb-2">
            <Select
              value={selectedLocationId}
              onValueChange={setSelectedLocationId}
            >
              <SelectTrigger className="h-9 border-slate-700 bg-slate-800 text-sm text-slate-200 hover:bg-slate-700 focus:ring-slate-600">
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                {mockLocations.map((loc) => (
                  <SelectItem key={loc.id} value={loc.id}>
                    {loc.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        <Separator className="bg-slate-700" />

        {/* Navigation */}
        <ScrollArea className="flex-1 py-2">
          <nav className="space-y-1 px-2">
            {navGroups.map((group, groupIdx) => (
              <div key={group.title || groupIdx}>
                {group.title && !collapsed && (
                  <p className="mb-1 mt-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {group.title}
                  </p>
                )}
                {group.title && collapsed && groupIdx > 0 && (
                  <Separator className="my-2 bg-slate-700" />
                )}
                {group.items.map((item) => {
                  const active = isActive(item.href);
                  const Icon = item.icon;

                  if (collapsed) {
                    return (
                      <Tooltip key={item.href}>
                        <TooltipTrigger asChild>
                          <Link
                            href={item.href}
                            className={cn(
                              "flex h-10 w-full items-center justify-center rounded-md transition-colors",
                              active
                                ? "bg-primary text-primary-foreground"
                                : "text-slate-400 hover:bg-slate-800 hover:text-white"
                            )}
                          >
                            <Icon className="h-5 w-5" />
                          </Link>
                        </TooltipTrigger>
                        <TooltipContent side="right" className="font-medium">
                          {item.label}
                        </TooltipContent>
                      </Tooltip>
                    );
                  }

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "text-slate-400 hover:bg-slate-800 hover:text-white"
                      )}
                    >
                      <Icon className="h-5 w-5 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            ))}
          </nav>
        </ScrollArea>

        <Separator className="bg-slate-700" />

        {/* Collapse Toggle */}
        <div className="px-2 py-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className={cn(
              "w-full text-slate-400 hover:bg-slate-800 hover:text-white",
              collapsed ? "justify-center px-0" : "justify-start"
            )}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <>
                <ChevronLeft className="mr-2 h-4 w-4" />
                <span>Collapse</span>
              </>
            )}
          </Button>
        </div>

        <Separator className="bg-slate-700" />

        {/* User Section */}
        <div className="p-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className={cn(
                  "flex w-full items-center gap-3 rounded-md p-2 text-left transition-colors hover:bg-slate-800",
                  collapsed && "justify-center"
                )}
              >
                <Avatar className="h-8 w-8 shrink-0">
                  <AvatarFallback className="bg-primary text-xs font-semibold text-primary-foreground">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                {!collapsed && (
                  <div className="flex flex-1 items-center justify-between overflow-hidden">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-white">
                        {mockUser.name}
                      </p>
                      <p className="truncate text-xs capitalize text-slate-400">
                        {mockUser.role}
                      </p>
                    </div>
                    <ChevronsUpDown className="h-4 w-4 shrink-0 text-slate-400" />
                  </div>
                )}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              side={collapsed ? "right" : "top"}
              align="start"
              className="w-56"
            >
              <DropdownMenuLabel>
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{mockUser.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {mockUser.email}
                  </span>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Cog className="mr-2 h-4 w-4" />
                Account Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive focus:text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>
    </TooltipProvider>
  );
}
