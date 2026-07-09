"use client";

import { useMemo, useState } from "react";
import {
  Sparkles,
  TrendingUp,
  TrendingDown,
  Users,
  ChevronRight,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { mockLocations } from "@/lib/mock-data";
import { useSelectedLocation } from "@/lib/location-context";

type ReservationStatus = "confirmed" | "seated" | "risk" | "vip";

interface UpcomingReservation {
  id: string;
  time: string;
  name: string;
  vip: boolean;
  meta: string;
  party: number;
  status: ReservationStatus;
}

interface DaypartPoint {
  label: string;
  booked: number;
  capacity: number;
}

interface Kpi {
  label: string;
  value: string;
  delta: string;
  direction: "up" | "down";
  isGood: boolean;
  sub: string;
  flagged?: boolean;
}

interface LocationReservationData {
  kpis: Kpi[];
  dayparts: { today: DaypartPoint[]; week: DaypartPoint[] };
  upcoming: UpcomingReservation[];
}

const locationData: Record<string, LocationReservationData> = {
  loc1: {
    kpis: [
      { label: "Covers (WTD)", value: "9,148", delta: "4.2%", direction: "up", isGood: true, sub: "vs last week" },
      { label: "Occupancy", value: "82%", delta: "3.1%", direction: "up", isGood: true, sub: "vs target 78%" },
      { label: "No-show rate", value: "16.4%", delta: "4.4%", direction: "up", isGood: false, sub: "vs target 12%", flagged: true },
      { label: "RevPASH", value: "$18.90", delta: "2.0%", direction: "up", isGood: true, sub: "vs target $18.50" },
      { label: "Avg party", value: "3.4", delta: "0.2", direction: "up", isGood: true, sub: "vs last week" },
      { label: "Res. revenue", value: "$172.9k", delta: "5.6%", direction: "up", isGood: true, sub: "vs last week" },
    ],
    dayparts: {
      today: [
        { label: "Breakfast", booked: 38, capacity: 120 },
        { label: "Brunch", booked: 96, capacity: 140 },
        { label: "Lunch", booked: 132, capacity: 180 },
        { label: "Aftn", booked: 44, capacity: 120 },
        { label: "Early din", booked: 168, capacity: 190 },
        { label: "Prime", booked: 204, capacity: 210 },
        { label: "Late", booked: 78, capacity: 170 },
      ],
      week: [
        { label: "Mon", booked: 640, capacity: 1200 },
        { label: "Tue", booked: 590, capacity: 1200 },
        { label: "Wed", booked: 720, capacity: 1200 },
        { label: "Thu", booked: 910, capacity: 1200 },
        { label: "Fri", booked: 1180, capacity: 1200 },
        { label: "Sat", booked: 1240, capacity: 1260 },
        { label: "Sun", booked: 1010, capacity: 1260 },
      ],
    },
    upcoming: [
      { id: "d1", time: "6:00 PM", name: "Whitman, party", vip: false, meta: "Window · anniversary", party: 2, status: "confirmed" },
      { id: "d2", time: "6:30 PM", name: "Aoki", vip: true, meta: "Chef's table · allergy: shellfish", party: 4, status: "vip" },
      { id: "d3", time: "7:00 PM", name: "Nguyen, party", vip: false, meta: "Main · birthday", party: 8, status: "risk" },
      { id: "d4", time: "7:45 PM", name: "S. Ahmed", vip: false, meta: "Window · dietary: vegan", party: 4, status: "confirmed" },
      { id: "d5", time: "8:15 PM", name: "M. Rossi", vip: false, meta: "Bar · walk-in list", party: 2, status: "seated" },
    ],
  },
  loc2: {
    kpis: [
      { label: "Covers (WTD)", value: "4,820", delta: "2.8%", direction: "up", isGood: true, sub: "vs last week" },
      { label: "Occupancy", value: "74%", delta: "1.5%", direction: "down", isGood: false, sub: "vs target 78%" },
      { label: "No-show rate", value: "11.2%", delta: "0.8%", direction: "down", isGood: true, sub: "vs target 12%" },
      { label: "RevPASH", value: "$15.40", delta: "1.0%", direction: "down", isGood: false, sub: "vs target $18.50" },
      { label: "Avg party", value: "2.6", delta: "0.1", direction: "down", isGood: false, sub: "vs last week" },
      { label: "Res. revenue", value: "$58.3k", delta: "1.2%", direction: "up", isGood: true, sub: "vs last week" },
    ],
    dayparts: {
      today: [
        { label: "Breakfast", booked: 20, capacity: 70 },
        { label: "Brunch", booked: 45, capacity: 80 },
        { label: "Lunch", booked: 68, capacity: 100 },
        { label: "Aftn", booked: 22, capacity: 70 },
        { label: "Early din", booked: 82, capacity: 100 },
        { label: "Prime", booked: 98, capacity: 105 },
        { label: "Late", booked: 35, capacity: 85 },
      ],
      week: [
        { label: "Mon", booked: 310, capacity: 650 },
        { label: "Tue", booked: 290, capacity: 650 },
        { label: "Wed", booked: 350, capacity: 650 },
        { label: "Thu", booked: 430, capacity: 650 },
        { label: "Fri", booked: 560, capacity: 650 },
        { label: "Sat", booked: 590, capacity: 670 },
        { label: "Sun", booked: 480, capacity: 670 },
      ],
    },
    upcoming: [
      { id: "m1", time: "6:15 PM", name: "R. Delgado", vip: false, meta: "Bar top · regular", party: 2, status: "seated" },
      { id: "m2", time: "7:30 PM", name: "Castellano", vip: true, meta: "Main · high spender", party: 2, status: "vip" },
    ],
  },
  loc3: {
    kpis: [
      { label: "Covers (WTD)", value: "5,210", delta: "6.5%", direction: "up", isGood: true, sub: "vs last week" },
      { label: "Occupancy", value: "88%", delta: "5.0%", direction: "up", isGood: true, sub: "vs target 78%" },
      { label: "No-show rate", value: "9.8%", delta: "1.1%", direction: "down", isGood: true, sub: "vs target 12%" },
      { label: "RevPASH", value: "$19.80", delta: "3.4%", direction: "up", isGood: true, sub: "vs target $18.50" },
      { label: "Avg party", value: "3.1", delta: "0.1", direction: "up", isGood: true, sub: "vs last week" },
      { label: "Res. revenue", value: "$71.4k", delta: "4.0%", direction: "up", isGood: true, sub: "vs last week" },
    ],
    dayparts: {
      today: [
        { label: "Breakfast", booked: 26, capacity: 85 },
        { label: "Brunch", booked: 60, capacity: 95 },
        { label: "Lunch", booked: 88, capacity: 120 },
        { label: "Aftn", booked: 30, capacity: 85 },
        { label: "Early din", booked: 110, capacity: 130 },
        { label: "Prime", booked: 135, capacity: 140 },
        { label: "Late", booked: 50, capacity: 110 },
      ],
      week: [
        { label: "Mon", booked: 400, capacity: 780 },
        { label: "Tue", booked: 380, capacity: 780 },
        { label: "Wed", booked: 450, capacity: 780 },
        { label: "Thu", booked: 560, capacity: 780 },
        { label: "Fri", booked: 720, capacity: 800 },
        { label: "Sat", booked: 760, capacity: 820 },
        { label: "Sun", booked: 610, capacity: 820 },
      ],
    },
    upcoming: [
      { id: "b1", time: "6:45 PM", name: "T. Okafor", vip: false, meta: "Patio · first visit", party: 6, status: "confirmed" },
      { id: "b2", time: "8:00 PM", name: "Fischer, party", vip: false, meta: "Patio · no-show ×1", party: 5, status: "risk" },
    ],
  },
};

const statusLabel: Record<ReservationStatus, string> = {
  confirmed: "Confirmed",
  seated: "Seated",
  risk: "No-show risk",
  vip: "VIP",
};

function StatusPill({ status }: { status: ReservationStatus }) {
  if (status === "confirmed") return <Badge variant="success">{statusLabel.confirmed}</Badge>;
  if (status === "seated") return <Badge>{statusLabel.seated}</Badge>;
  if (status === "risk") return <Badge variant="warning">{statusLabel.risk}</Badge>;
  return (
    <Badge variant="secondary" className="bg-purple-50 text-purple-700 dark:bg-purple-500/15 dark:text-purple-400">
      {statusLabel.vip}
    </Badge>
  );
}

function KpiCard({ kpi }: { kpi: Kpi }) {
  const DeltaIcon = kpi.direction === "up" ? TrendingUp : TrendingDown;
  return (
    <Card className={cn(kpi.flagged && "border-red-200 shadow-[inset_3px_0_0_0_theme(colors.red.500)]")}>
      <CardContent className="p-5">
        <p className="text-xs font-medium text-muted-foreground">{kpi.label}</p>
        <p className="mt-2 text-2xl font-bold tracking-tight">{kpi.value}</p>
        <div className="mt-2 flex items-center gap-1 text-xs font-medium">
          <DeltaIcon className={cn("h-3.5 w-3.5", kpi.isGood ? "text-green-600" : "text-red-600")} />
          <span className={kpi.isGood ? "text-green-600" : "text-red-600"}>{kpi.delta}</span>
          <span className="text-muted-foreground">{kpi.sub}</span>
        </div>
      </CardContent>
    </Card>
  );
}

interface TooltipPayloadItem {
  payload: DaypartPoint;
}

function ChartTooltip({ active, payload }: { active?: boolean; payload?: TooltipPayloadItem[] }) {
  if (!active || !payload || payload.length === 0) return null;
  const point = payload[0].payload;
  const pct = Math.round((point.booked / point.capacity) * 100);
  return (
    <div className="rounded-md border bg-popover px-3 py-2 text-xs shadow-md">
      <p className="font-semibold">{point.label}</p>
      <p className="text-muted-foreground">
        {point.booked} / {point.capacity} covers · {pct}%{pct >= 95 ? " · at capacity" : ""}
      </p>
    </div>
  );
}

export default function ReservationsPage() {
  const { selectedLocationId } = useSelectedLocation();
  const [range, setRange] = useState<"today" | "week">("today");
  const [applied, setApplied] = useState<Record<number, boolean>>({});

  const selectedLocationName =
    mockLocations.find((loc) => loc.id === selectedLocationId)?.name ?? "your location";

  const data = locationData[selectedLocationId] ?? locationData.loc1;

  const chartData = useMemo(
    () =>
      data.dayparts[range].map((point) => ({
        ...point,
        remaining: point.capacity - point.booked,
      })),
    [data, range]
  );

  const recommendations = [
    {
      title: "Open 8 ghost-table slots",
      body: `for Fri dinner at ${selectedLocationName} to absorb predicted overflow.`,
    },
    {
      title: "Enable deposit prompts",
      body: "on high-risk bookings to cut no-shows this weekend.",
    },
    {
      title: "Release 5pm & 9:30pm inventory",
      body: "to third-party channels — prime slots stay direct.",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reservations</h1>
          <p className="text-muted-foreground">
            Cross-location demand, pacing, and AI cover forecasts — {selectedLocationName}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">Export</Button>
          <Button className="gap-2">
            <Sparkles className="h-4 w-4" />
            Generate AI Forecast
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {data.kpis.map((kpi) => (
          <KpiCard key={kpi.label} kpi={kpi} />
        ))}
      </div>

      {/* AI Forecast band */}
      <Card className="border-blue-200 bg-gradient-to-b from-blue-50/60 to-blue-50/20">
        <CardContent className="p-6">
          <div className="mb-3 flex items-center gap-3">
            <Badge className="gap-1.5 bg-primary text-primary-foreground">
              <Sparkles className="h-3 w-3" />
              AI Forecast
            </Badge>
            <span className="text-base font-semibold">
              Next week — projected covers &amp; actions
            </span>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              Projected <b className="font-semibold text-blue-700 dark:text-blue-400">4,820 covers next week (+6%)</b>, led by
              strong weekend demand. Friday dinner at {selectedLocationName} is forecast to exceed capacity, while
              no-show risk is trending upward. Acting on the recommendations below protects revenue without turning
              guests away.
            </p>
            <div className="space-y-2.5">
              {recommendations.map((rec, idx) => (
                <div
                  key={rec.title}
                  className="flex items-start gap-3 rounded-lg border border-blue-100 bg-white p-3 dark:border-blue-900/40 dark:bg-slate-900"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-50 text-xs font-bold text-blue-600 dark:bg-blue-500/10">
                    {idx + 1}
                  </div>
                  <p className="text-[13px] leading-snug text-slate-600 dark:text-slate-400">
                    <span className="font-semibold text-foreground">{rec.title}</span> {rec.body}
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                      "ml-auto h-7 shrink-0 px-2 text-xs font-semibold",
                      applied[idx] ? "text-green-600" : "text-blue-600"
                    )}
                    onClick={() => setApplied((prev) => ({ ...prev, [idx]: true }))}
                  >
                    {applied[idx] ? "Applied ✓" : "Apply"}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Working area */}
      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        {/* Daypart pacing */}
        <Card>
          <CardContent className="p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold">Covers by daypart</h3>
                <p className="text-xs text-muted-foreground">
                  Booked vs. capacity — where demand is packed and where it&apos;s thin
                </p>
              </div>
              <Tabs value={range} onValueChange={(v) => setRange(v as "today" | "week")}>
                <TabsList>
                  <TabsTrigger value="today">Today</TabsTrigger>
                  <TabsTrigger value="week">This week</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={chartData}>
                <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis hide />
                <Tooltip content={<ChartTooltip />} cursor={{ fill: "hsl(var(--muted))" }} />
                <Bar dataKey="booked" stackId="a" fill="hsl(221, 83%, 53%)" />
                <Bar dataKey="remaining" stackId="a" fill="#dbe6ff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-2 flex items-center gap-5 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ background: "hsl(221, 83%, 53%)" }} />
                Booked covers
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#dbe6ff]" />
                Remaining capacity
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming reservations */}
        <Card>
          <CardContent className="p-0">
            <div className="p-5 pb-0">
              <h3 className="text-base font-semibold">Upcoming reservations</h3>
              <p className="text-xs text-muted-foreground">Next 3 hours</p>
            </div>
            <div className="mx-5 mb-3 mt-3 flex items-center gap-1.5 rounded-md bg-muted/60 px-3 py-2 text-xs text-muted-foreground">
              <ChevronRight className="h-3.5 w-3.5" />
              Showing reservations for <b className="text-foreground">{selectedLocationName}</b>
            </div>
            <div className="px-2 pb-2">
              {data.upcoming.map((res) => (
                <div
                  key={res.id}
                  className="grid cursor-pointer grid-cols-[52px_1fr_auto] items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-muted/50"
                >
                  <div className="text-center text-sm font-bold leading-tight">
                    {res.time.replace(" PM", "").replace(" AM", "")}
                    <span className="block text-[11px] font-semibold text-muted-foreground">
                      {res.time.includes("AM") ? "AM" : "PM"}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-semibold">{res.name}</p>
                      {res.vip && (
                        <span className="rounded bg-purple-50 px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide text-purple-700 dark:bg-purple-500/15 dark:text-purple-400">
                          VIP
                        </span>
                      )}
                    </div>
                    <p className="truncate text-xs text-muted-foreground">{res.meta}</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="flex items-center gap-1 text-sm font-semibold text-muted-foreground">
                      <Users className="h-3.5 w-3.5" />
                      {res.party}
                    </span>
                    <StatusPill status={res.status} />
                  </div>
                </div>
              ))}
              {data.upcoming.length === 0 && (
                <div className="py-10 text-center text-sm text-muted-foreground">
                  No upcoming reservations for this location.
                </div>
              )}
            </div>
            <div className="border-t p-3 text-center">
              <Button variant="ghost" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
                View full reservation book →
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
