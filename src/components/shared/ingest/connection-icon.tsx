import {
  UtensilsCrossed,
  Users,
  CalendarClock,
  Wallet,
  Briefcase,
  Database,
} from "lucide-react";
import { cn } from "@/lib/utils";

const vendorConfig: Record<
  string,
  { label: string; className: string; icon: typeof Database }
> = {
  toast: { label: "Toast", className: "bg-orange-500/10 text-orange-600", icon: UtensilsCrossed },
  harri: { label: "harri", className: "bg-blue-500/10 text-blue-600", icon: Users },
  resy: { label: "Resy", className: "bg-red-500/10 text-red-600", icon: CalendarClock },
  sevenrooms: { label: "SevenRooms", className: "bg-purple-500/10 text-purple-600", icon: CalendarClock },
  sage: { label: "Sage", className: "bg-green-500/10 text-green-600", icon: Wallet },
  paylocity: { label: "Paylocity", className: "bg-slate-500/10 text-slate-600", icon: Briefcase },
  aloha: { label: "Aloha", className: "bg-cyan-500/10 text-cyan-600", icon: Database },
};

export function ConnectionIcon({
  vendor,
  className,
}: {
  vendor: string;
  className?: string;
}) {
  const config = vendorConfig[vendor] ?? {
    label: vendor,
    className: "bg-muted text-muted-foreground",
    icon: Database,
  };
  const Icon = config.icon;
  return (
    <div
      className={cn(
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
        config.className,
        className
      )}
    >
      <Icon className="h-4.5 w-4.5" />
    </div>
  );
}
