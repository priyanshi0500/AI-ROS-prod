"use client";

import { useState } from "react";
import { Users, Clock, RefreshCw, Plus, Armchair } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

type TableStatus = "available" | "occupied" | "reserved" | "dirty";

interface RestaurantTable {
  id: string;
  number: number;
  seats: number;
  status: TableStatus;
  section: string;
  server?: string;
  party?: number;
  seated_at?: string;
  reservation_name?: string;
  reservation_time?: string;
  x: number;
  y: number;
  shape: "round" | "rect";
  w?: number;
  h?: number;
}

const tables: RestaurantTable[] = [
  { id: "t1",  number: 1,  seats: 2, status: "occupied",  section: "Main",  server: "Alex",  party: 2, seated_at: "6:30 PM", x: 8,  y: 8,  shape: "round" },
  { id: "t2",  number: 2,  seats: 4, status: "available", section: "Main",  x: 22, y: 8,  shape: "rect", w: 3, h: 2 },
  { id: "t3",  number: 3,  seats: 4, status: "reserved",  section: "Main",  reservation_name: "Johnson", reservation_time: "7:30 PM", x: 38, y: 8,  shape: "rect", w: 3, h: 2 },
  { id: "t4",  number: 4,  seats: 2, status: "dirty",     section: "Main",  x: 54, y: 8,  shape: "round" },
  { id: "t5",  number: 5,  seats: 6, status: "occupied",  section: "Main",  server: "Maria", party: 5, seated_at: "7:00 PM", x: 68, y: 8,  shape: "rect", w: 4, h: 2 },
  { id: "t6",  number: 6,  seats: 2, status: "available", section: "Main",  x: 8,  y: 28, shape: "round" },
  { id: "t7",  number: 7,  seats: 4, status: "occupied",  section: "Main",  server: "Sam",   party: 3, seated_at: "6:45 PM", x: 22, y: 28, shape: "rect", w: 3, h: 2 },
  { id: "t8",  number: 8,  seats: 4, status: "reserved",  section: "Main",  reservation_name: "Chen", reservation_time: "8:00 PM", x: 38, y: 28, shape: "rect", w: 3, h: 2 },
  { id: "t9",  number: 9,  seats: 8, status: "available", section: "Private", x: 8,  y: 60, shape: "rect", w: 5, h: 3 },
  { id: "t10", number: 10, seats: 8, status: "occupied",  section: "Private", server: "Maria", party: 7, seated_at: "6:15 PM", x: 30, y: 60, shape: "rect", w: 5, h: 3 },
  { id: "t11", number: 11, seats: 4, status: "available", section: "Bar",   x: 8,  y: 48, shape: "rect", w: 3, h: 1.5 },
  { id: "t12", number: 12, seats: 4, status: "occupied",  section: "Bar",   server: "Alex",  party: 2, seated_at: "7:15 PM", x: 20, y: 48, shape: "rect", w: 3, h: 1.5 },
  { id: "t13", number: 13, seats: 2, status: "available", section: "Patio", x: 60, y: 55, shape: "round" },
  { id: "t14", number: 14, seats: 2, status: "available", section: "Patio", x: 72, y: 55, shape: "round" },
  { id: "t15", number: 15, seats: 4, status: "reserved",  section: "Patio", reservation_name: "Williams", reservation_time: "7:00 PM", x: 60, y: 68, shape: "rect", w: 3, h: 2 },
];

const statusConfig: Record<TableStatus, { color: string; bg: string; label: string }> = {
  available: { color: "text-green-700",  bg: "fill-green-100 stroke-green-400",   label: "Available" },
  occupied:  { color: "text-blue-700",   bg: "fill-blue-100 stroke-blue-400",     label: "Occupied" },
  reserved:  { color: "text-amber-700",  bg: "fill-amber-100 stroke-amber-400",   label: "Reserved" },
  dirty:     { color: "text-slate-500",  bg: "fill-slate-100 stroke-slate-300",   label: "Needs Clean" },
};

function getSeatedMinutes(seated_at?: string) {
  if (!seated_at) return null;
  const [h, m] = seated_at.split(":").map(Number);
  const now = new Date();
  const then = new Date();
  then.setHours(h, m, 0);
  const diff = Math.floor((now.getTime() - then.getTime()) / 60000);
  return diff > 0 ? diff : null;
}

export default function FloorPlanPage() {
  const [selected, setSelected] = useState<RestaurantTable | null>(null);
  const [section, setSection] = useState("All");

  const sections = ["All", "Main", "Bar", "Private", "Patio"];
  const visible = section === "All" ? tables : tables.filter(t => t.section === section);

  const stats = {
    available: tables.filter(t => t.status === "available").length,
    occupied:  tables.filter(t => t.status === "occupied").length,
    reserved:  tables.filter(t => t.status === "reserved").length,
    dirty:     tables.filter(t => t.status === "dirty").length,
  };
  const totalSeats = tables.reduce((s, t) => s + t.seats, 0);
  const occupiedSeats = tables.filter(t => t.status === "occupied").reduce((s, t) => s + (t.party || 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Floor Plan</h1>
          <p className="text-muted-foreground">Live table status — Downtown Flagship</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <RefreshCw className="h-3.5 w-3.5" />Refresh
          </Button>
          <Button size="sm" className="gap-1.5">
            <Plus className="h-3.5 w-3.5" />Add Table
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {(Object.entries(stats) as [TableStatus, number][]).map(([s, count]) => (
          <Card key={s}>
            <CardContent className="p-4 flex items-center gap-3">
              <div className={cn("h-3 w-3 rounded-full",
                s === "available" ? "bg-green-400" :
                s === "occupied"  ? "bg-blue-400" :
                s === "reserved"  ? "bg-amber-400" : "bg-slate-300"
              )} />
              <div>
                <p className="text-xs text-muted-foreground capitalize">{statusConfig[s].label}</p>
                <p className="text-xl font-bold">{count}</p>
              </div>
            </CardContent>
          </Card>
        ))}
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <Users className="h-4 w-4 text-purple-500" />
            <div>
              <p className="text-xs text-muted-foreground">Occupancy</p>
              <p className="text-xl font-bold">{Math.round((occupiedSeats / totalSeats) * 100)}%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Floor Map */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
              <CardTitle className="text-base">Floor Map</CardTitle>
              <Tabs value={section} onValueChange={setSection}>
                <TabsList className="h-8">
                  {sections.map(s => <TabsTrigger key={s} value={s} className="text-xs px-2">{s}</TabsTrigger>)}
                </TabsList>
              </Tabs>
            </CardHeader>
            <CardContent>
              <div className="relative bg-muted/30 rounded-lg border-2 border-dashed border-muted overflow-hidden" style={{ paddingBottom: "70%" }}>
                <svg
                  viewBox="0 0 88 88"
                  className="absolute inset-0 w-full h-full"
                  style={{ fontFamily: "inherit" }}
                >
                  {/* Section labels */}
                  <text x="4" y="5" fontSize="2.5" fill="currentColor" className="fill-muted-foreground" opacity="0.6">MAIN</text>
                  <text x="4" y="44" fontSize="2.5" fill="currentColor" className="fill-muted-foreground" opacity="0.6">BAR</text>
                  <text x="4" y="56" fontSize="2.5" fill="currentColor" className="fill-muted-foreground" opacity="0.6">PRIVATE</text>
                  <text x="55" y="51" fontSize="2.5" fill="currentColor" className="fill-muted-foreground" opacity="0.6">PATIO</text>

                  {/* Dividers */}
                  <line x1="0" y1="42" x2="58" y2="42" stroke="currentColor" strokeWidth="0.2" strokeDasharray="1 1" className="stroke-muted-foreground" opacity="0.4" />
                  <line x1="58" y1="42" x2="58" y2="88" stroke="currentColor" strokeWidth="0.2" strokeDasharray="1 1" className="stroke-muted-foreground" opacity="0.4" />

                  {visible.map((table) => {
                    const cfg = statusConfig[table.status];
                    const isSelected = selected?.id === table.id;
                    const r = table.shape === "round";
                    const w = r ? 6 : (table.w || 3) * 2.5;
                    const h = r ? 6 : (table.h || 2) * 2.5;
                    const cx = table.x + w / 2;
                    const cy = table.y + h / 2;

                    return (
                      <g key={table.id} onClick={() => setSelected(table)} style={{ cursor: "pointer" }}>
                        {r ? (
                          <circle
                            cx={cx} cy={cy} r={w / 2}
                            className={cn(cfg.bg, isSelected && "stroke-2")}
                            strokeWidth={isSelected ? 0.8 : 0.4}
                          />
                        ) : (
                          <rect
                            x={table.x} y={table.y} width={w} height={h} rx="0.8"
                            className={cn(cfg.bg, isSelected && "stroke-2")}
                            strokeWidth={isSelected ? 0.8 : 0.4}
                          />
                        )}
                        <text x={cx} y={cy - 0.5} textAnchor="middle" fontSize="1.8" fontWeight="600" className="fill-current">
                          {table.number}
                        </text>
                        <text x={cx} y={cy + 2} textAnchor="middle" fontSize="1.4" className="fill-muted-foreground">
                          {table.seats}p
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
              {/* Legend */}
              <div className="flex flex-wrap gap-4 mt-3 text-xs text-muted-foreground">
                {(Object.entries(statusConfig) as [TableStatus, typeof statusConfig[TableStatus]][]).map(([s, cfg]) => (
                  <span key={s} className="flex items-center gap-1.5">
                    <span className={cn("inline-block h-2.5 w-2.5 rounded-sm border", cfg.bg)} />
                    {cfg.label}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detail Panel */}
        <div>
          {selected ? (
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-base">Table {selected.number}</CardTitle>
                    <p className="text-sm text-muted-foreground">{selected.section} Section · {selected.seats} seats</p>
                  </div>
                  <Badge variant={
                    selected.status === "available" ? "success" :
                    selected.status === "occupied"  ? "default" :
                    selected.status === "reserved"  ? "warning" : "outline"
                  }>
                    {statusConfig[selected.status].label}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {selected.status === "occupied" && (
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-muted-foreground">Party</span><span className="font-medium">{selected.party} guests</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Server</span><span className="font-medium">{selected.server}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Seated</span><span className="font-medium">{selected.seated_at}</span></div>
                    {getSeatedMinutes(selected.seated_at) && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Time</span>
                        <span className="font-medium flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {getSeatedMinutes(selected.seated_at)}m
                        </span>
                      </div>
                    )}
                  </div>
                )}
                {selected.status === "reserved" && (
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-muted-foreground">Name</span><span className="font-medium">{selected.reservation_name}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Time</span><span className="font-medium">{selected.reservation_time}</span></div>
                  </div>
                )}
                {selected.status === "available" && (
                  <p className="text-sm text-muted-foreground">This table is ready to seat guests.</p>
                )}
                {selected.status === "dirty" && (
                  <p className="text-sm text-muted-foreground">Waiting for bussing / cleaning.</p>
                )}
                <div className="flex flex-col gap-2 pt-2">
                  {selected.status === "available" && <Button size="sm" className="w-full">Seat Guests</Button>}
                  {selected.status === "occupied" && <Button size="sm" variant="outline" className="w-full">Transfer Table</Button>}
                  {selected.status === "dirty" && <Button size="sm" className="w-full">Mark Clean</Button>}
                  {selected.status === "reserved" && <Button size="sm" className="w-full">Check In</Button>}
                  <Button size="sm" variant="ghost" className="w-full" onClick={() => setSelected(null)}>Close</Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="h-full">
              <CardContent className="flex flex-col items-center justify-center h-full py-16 text-center text-muted-foreground gap-2">
                <Armchair className="h-10 w-10 opacity-30" />
                <p className="text-sm">Click a table on the floor plan to see details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
