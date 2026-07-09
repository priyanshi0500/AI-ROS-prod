"use client";

import React from "react";
import { Calendar, Clock, ArrowRightLeft, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const myShifts = [
  { day: "Mon 3/9", time: "10:00 AM - 6:00 PM", role: "Line Cook", hours: 8, status: "completed" },
  { day: "Tue 3/10", time: "10:00 AM - 6:00 PM", role: "Line Cook", hours: 8, status: "scheduled" },
  { day: "Wed 3/11", time: "10:00 AM - 6:00 PM", role: "Line Cook", hours: 8, status: "scheduled" },
  { day: "Thu 3/12", time: "Off", role: "—", hours: 0, status: "off" },
  { day: "Fri 3/13", time: "10:00 AM - 6:00 PM", role: "Line Cook", hours: 8, status: "scheduled" },
  { day: "Sat 3/14", time: "8:00 AM - 4:00 PM", role: "Line Cook", hours: 8, status: "scheduled" },
  { day: "Sun 3/15", time: "Off", role: "—", hours: 0, status: "off" },
];

const availableShifts = [
  { id: 1, day: "Thu 3/12", time: "11:00 AM - 7:00 PM", role: "Prep Cook", dept: "BOH" },
  { id: 2, day: "Sun 3/15", time: "10:00 AM - 6:00 PM", role: "Line Cook", dept: "BOH" },
];

export default function MySchedulePage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold tracking-tight">My Schedule</h1><p className="text-muted-foreground">View your schedule, request time off, and manage shifts</p></div>

      <Tabs defaultValue="schedule">
        <TabsList>
          <TabsTrigger value="schedule" className="gap-2"><Calendar className="h-4 w-4" />Schedule</TabsTrigger>
          <TabsTrigger value="timeoff" className="gap-2"><Clock className="h-4 w-4" />Time Off</TabsTrigger>
          <TabsTrigger value="trade" className="gap-2"><ArrowRightLeft className="h-4 w-4" />Shift Trade</TabsTrigger>
          <TabsTrigger value="timesheet" className="gap-2"><Clock className="h-4 w-4" />Timesheet</TabsTrigger>
        </TabsList>

        <TabsContent value="schedule">
          <Card>
            <CardHeader><CardTitle>Week of March 9 — 15, 2026</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-2">
                {myShifts.map(shift => (
                  <div key={shift.day} className={`flex items-center justify-between rounded-lg border p-4 ${shift.status === "off" ? "bg-muted/30" : shift.status === "completed" ? "bg-green-50" : ""}`}>
                    <div>
                      <p className="font-semibold">{shift.day}</p>
                      <p className="text-sm text-muted-foreground">{shift.time}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm">{shift.role}</p>
                      <Badge variant={shift.status === "completed" ? "success" : shift.status === "off" ? "secondary" : "default"}>{shift.status === "off" ? "Day Off" : shift.status === "completed" ? "Completed" : `${shift.hours}h`}</Badge>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm text-muted-foreground">Total scheduled: 40 hours this week</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeoff">
          <Card>
            <CardHeader><CardTitle>Request Time Off</CardTitle></CardHeader>
            <CardContent className="space-y-4 max-w-md">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2"><Label>Start Date</Label><Input type="date" /></div>
                <div className="space-y-2"><Label>End Date</Label><Input type="date" /></div>
              </div>
              <div className="space-y-2"><Label>Reason</Label><Textarea placeholder="Reason for time off request..." /></div>
              <Button><Send className="mr-2 h-4 w-4" />Submit Request</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trade">
          <div className="space-y-4">
            <Card>
              <CardHeader><CardTitle>Available Shifts to Pick Up</CardTitle></CardHeader>
              <CardContent>
                {availableShifts.map(shift => (
                  <div key={shift.id} className="flex items-center justify-between rounded-lg border p-4 mb-2">
                    <div>
                      <p className="font-semibold">{shift.day} — {shift.time}</p>
                      <p className="text-sm text-muted-foreground">{shift.role} · {shift.dept}</p>
                    </div>
                    <Button size="sm">Pick Up</Button>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Release a Shift</CardTitle></CardHeader>
              <CardContent><p className="text-sm text-muted-foreground">Select one of your upcoming shifts to release for other team members to pick up. Requires manager approval.</p><Button variant="outline" className="mt-3">Release Shift</Button></CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="timesheet">
          <Card>
            <CardHeader><CardTitle>Current Pay Period — Timesheet</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Clock In</TableHead><TableHead>Clock Out</TableHead><TableHead className="text-right">Hours</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
                <TableBody>
                  {[
                    { date: "03/07", cin: "10:02 AM", cout: "6:08 PM", hours: 8.1, status: "approved" },
                    { date: "03/08", cin: "9:58 AM", cout: "6:00 PM", hours: 8.0, status: "approved" },
                    { date: "03/09", cin: "10:05 AM", cout: "6:12 PM", hours: 8.1, status: "pending" },
                    { date: "03/10", cin: "10:00 AM", cout: "—", hours: 0, status: "active" },
                  ].map((row, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-mono">{row.date}</TableCell>
                      <TableCell>{row.cin}</TableCell><TableCell>{row.cout}</TableCell>
                      <TableCell className="text-right">{row.hours > 0 ? `${row.hours}h` : "—"}</TableCell>
                      <TableCell><Badge variant={row.status === "approved" ? "success" : row.status === "active" ? "default" : "secondary"}>{row.status}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
