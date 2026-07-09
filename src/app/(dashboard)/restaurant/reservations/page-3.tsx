"use client";

import { useState } from "react";
import {
  Calendar, Clock, Users, Phone, Search, Plus,
  CheckCircle2, XCircle, AlarmClock, MoreHorizontal, StickyNote
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

type ReservationStatus = "confirmed" | "seated" | "completed" | "cancelled" | "no_show";

interface Reservation {
  id: string;
  name: string;
  party: number;
  date: string;
  time: string;
  phone: string;
  status: ReservationStatus;
  table?: number;
  notes?: string;
  source: "online" | "phone" | "walkin";
  occasion?: string;
}

interface WaitlistEntry {
  id: string;
  name: string;
  party: number;
  phone: string;
  added_at: string;
  quoted_wait: number;
  status: "waiting" | "notified" | "seated";
}

const reservations: Reservation[] = [
  { id: "r1", name: "Johnson, Mike", party: 4, date: "2026-03-24", time: "6:00 PM", phone: "212-555-0101", status: "seated", table: 5, source: "online", occasion: "Anniversary" },
  { id: "r2", name: "Chen, Sarah", party: 2, date: "2026-03-24", time: "6:30 PM", phone: "212-555-0102", status: "confirmed", source: "phone", notes: "Window seat preferred" },
  { id: "r3", name: "Williams, Tom", party: 6, date: "2026-03-24", time: "7:00 PM", phone: "212-555-0103", status: "confirmed", source: "online", occasion: "Birthday" },
  { id: "r4", name: "Davis, Emma", party: 2, date: "2026-03-24", time: "7:00 PM", phone: "212-555-0104", status: "confirmed", source: "online" },
  { id: "r5", name: "Martinez, Carlos", party: 8, date: "2026-03-24", time: "7:30 PM", phone: "212-555-0105", status: "confirmed", source: "phone", notes: "Private room req." },
  { id: "r6", name: "Brown, Lisa", party: 3, date: "2026-03-24", time: "7:30 PM", phone: "212-555-0106", status: "confirmed", source: "online" },
  { id: "r7", name: "Taylor, James", party: 4, date: "2026-03-24", time: "8:00 PM", phone: "212-555-0107", status: "confirmed", source: "online" },
  { id: "r8", name: "Anderson, Olivia", party: 2, date: "2026-03-24", time: "8:00 PM", phone: "212-555-0108", status: "confirmed", source: "phone", occasion: "Date Night" },
  { id: "r9", name: "Thompson, Robert", party: 5, date: "2026-03-24", time: "8:30 PM", phone: "212-555-0109", status: "confirmed", source: "online" },
  { id: "r10", name: "White, Jennifer", party: 2, date: "2026-03-23", time: "7:00 PM", phone: "212-555-0110", status: "completed", table: 2, source: "online" },
  { id: "r11", name: "Harris, David", party: 4, date: "2026-03-23", time: "7:30 PM", phone: "212-555-0111", status: "no_show", source: "online" },
  { id: "r12", name: "Clark, Jessica", party: 3, date: "2026-03-23", time: "8:00 PM", phone: "212-555-0112", status: "cancelled", source: "phone" },
];

const waitlist: WaitlistEntry[] = [
  { id: "w1", name: "Patel, Raj", party: 2, phone: "212-555-0201", added_at: "6:45 PM", quoted_wait: 20, status: "waiting" },
  { id: "w2", name: "Kim, Grace", party: 4, phone: "212-555-0202", added_at: "6:52 PM", quoted_wait: 30, status: "waiting" },
  { id: "w3", name: "Lee, Jason", party: 2, phone: "212-555-0203", added_at: "7:05 PM", quoted_wait: 15, status: "notified" },
  { id: "w4", name: "Garcia, Maria", party: 3, phone: "212-555-0204", added_at: "7:10 PM", quoted_wait: 35, status: "waiting" },
];

const statusConfig: Record<ReservationStatus, { label: string; variant: "success" | "default" | "outline" | "destructive" | "warning" }> = {
  confirmed:  { label: "Confirmed",  variant: "default" },
  seated:     { label: "Seated",     variant: "success" },
  completed:  { label: "Completed",  variant: "outline" },
  cancelled:  { label: "Cancelled",  variant: "destructive" },
  no_show:    { label: "No Show",    variant: "warning" },
};

const sourceIcon = (source: Reservation["source"]) => {
  if (source === "online") return <span className="text-xs text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">Online</span>;
  if (source === "phone") return <span className="text-xs text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded">Phone</span>;
  return <span className="text-xs text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">Walk-in</span>;
};

export default function ReservationsPage() {
  const [search, setSearch] = useState("");

  const todayRes = reservations.filter(r => r.date === "2026-03-24");
  const pastRes = reservations.filter(r => r.date !== "2026-03-24");

  const filteredToday = todayRes.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.phone.includes(search)
  );

  const totalCovers = todayRes.filter(r => r.status !== "cancelled").reduce((s, r) => s + r.party, 0);
  const seatedNow = todayRes.filter(r => r.status === "seated").reduce((s, r) => s + r.party, 0);
  const upcoming = todayRes.filter(r => r.status === "confirmed").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reservations</h1>
          <p className="text-muted-foreground">Manage bookings and walk-in waitlist</p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" />New Reservation</Button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Today's Covers", value: totalCovers, icon: <Users className="h-4 w-4" />, color: "text-blue-600" },
          { label: "Seated Now", value: seatedNow, icon: <CheckCircle2 className="h-4 w-4" />, color: "text-green-600" },
          { label: "Upcoming", value: upcoming, icon: <Calendar className="h-4 w-4" />, color: "text-purple-600" },
          { label: "Waitlist", value: waitlist.filter(w => w.status !== "seated").length, icon: <AlarmClock className="h-4 w-4" />, color: "text-amber-600" },
        ].map((kpi) => (
          <Card key={kpi.label}>
            <CardContent className="p-5 flex items-center gap-4">
              <div className={cn("rounded-lg p-2 bg-muted", kpi.color)}>{kpi.icon}</div>
              <div>
                <p className="text-xs text-muted-foreground">{kpi.label}</p>
                <p className="text-2xl font-bold">{kpi.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="today">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="today">Today</TabsTrigger>
            <TabsTrigger value="waitlist">Waitlist ({waitlist.filter(w => w.status !== "seated").length})</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search guests..."
              className="pl-9 w-56"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Today Tab */}
        <TabsContent value="today" className="mt-4">
          <Card>
            <CardContent className="p-0">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground">Guest</th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground">Time</th>
                    <th className="text-center px-4 py-3 font-medium text-muted-foreground">Party</th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground">Contact</th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground">Source</th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground">Notes</th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground">Status</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {filteredToday.map((res) => (
                    <tr key={res.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3">
                        <p className="font-medium">{res.name}</p>
                        {res.occasion && (
                          <p className="text-xs text-amber-600">🎉 {res.occasion}</p>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3 text-muted-foreground" />{res.time}</span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="flex items-center justify-center gap-1"><Users className="h-3 w-3 text-muted-foreground" />{res.party}</span>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        <span className="flex items-center gap-1"><Phone className="h-3 w-3" />{res.phone}</span>
                      </td>
                      <td className="px-4 py-3">{sourceIcon(res.source)}</td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {res.notes
                          ? <span className="flex items-center gap-1"><StickyNote className="h-3 w-3" />{res.notes}</span>
                          : "—"
                        }
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant={statusConfig[res.status].variant as any}>{statusConfig[res.status].label}</Badge>
                      </td>
                      <td className="px-4 py-3">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0"><MoreHorizontal className="h-4 w-4" /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem><CheckCircle2 className="mr-2 h-4 w-4" />Seat Now</DropdownMenuItem>
                            <DropdownMenuItem>Edit Reservation</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive"><XCircle className="mr-2 h-4 w-4" />Cancel</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Waitlist Tab */}
        <TabsContent value="waitlist" className="mt-4">
          <div className="space-y-3">
            {waitlist.filter(w => w.status !== "seated").map((entry, i) => (
              <Card key={entry.id}>
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted font-bold text-sm shrink-0">
                    {i + 1}
                  </div>
                  <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
                    <div>
                      <p className="font-medium">{entry.name}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1"><Phone className="h-3 w-3" />{entry.phone}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Party</p>
                      <p className="font-medium flex items-center gap-1"><Users className="h-3 w-3" />{entry.party}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Added</p>
                      <p className="font-medium">{entry.added_at}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Est. Wait</p>
                      <p className="font-medium flex items-center gap-1"><AlarmClock className="h-3 w-3" />~{entry.quoted_wait}m</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={entry.status === "notified" ? "warning" : "outline"}>
                      {entry.status === "notified" ? "Notified" : "Waiting"}
                    </Badge>
                    <Button size="sm">Seat</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            <Button variant="outline" className="w-full gap-2"><Plus className="h-4 w-4" />Add to Waitlist</Button>
          </div>
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Past Reservations</CardTitle>
              <CardDescription>Yesterday and earlier</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground">Guest</th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground">Date</th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground">Time</th>
                    <th className="text-center px-4 py-3 font-medium text-muted-foreground">Party</th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {pastRes.map((res) => (
                    <tr key={res.id} className="border-b last:border-0 hover:bg-muted/30">
                      <td className="px-4 py-3 font-medium">{res.name}</td>
                      <td className="px-4 py-3 text-muted-foreground">{res.date}</td>
                      <td className="px-4 py-3">{res.time}</td>
                      <td className="px-4 py-3 text-center">{res.party}</td>
                      <td className="px-4 py-3">
                        <Badge variant={statusConfig[res.status].variant as any}>{statusConfig[res.status].label}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
