"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { BarChart, Bar, Line, ComposedChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const analysisData = [
  { day: "Mon", scheduled: 48, actual: 46, revenue: 11200, variance: -2 },
  { day: "Tue", scheduled: 44, actual: 48, revenue: 9800, variance: 4 },
  { day: "Wed", scheduled: 46, actual: 45, revenue: 10400, variance: -1 },
  { day: "Thu", scheduled: 50, actual: 52, revenue: 11800, variance: 2 },
  { day: "Fri", scheduled: 56, actual: 58, revenue: 14200, variance: 2 },
  { day: "Sat", scheduled: 58, actual: 62, revenue: 15600, variance: 4 },
  { day: "Sun", scheduled: 52, actual: 49, revenue: 13400, variance: -3 },
];

const varianceDetails = [
  { day: "Tue", dept: "FOH", scheduled: 24, actual: 28, variance: "+4h (16.7%)", flag: true },
  { day: "Sat", dept: "BOH", scheduled: 28, actual: 32, variance: "+4h (14.3%)", flag: true },
  { day: "Sun", dept: "FOH", scheduled: 28, actual: 24, variance: "-4h (14.3%)", flag: true },
];

export default function LaborAnalysisPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold tracking-tight">Labor Analysis</h1><p className="text-muted-foreground">Actual vs Scheduled labor comparison</p></div>

      <div className="flex items-center gap-3">
        <Input type="date" className="w-40" defaultValue="2026-03-03" />
        <span className="text-muted-foreground">to</span>
        <Input type="date" className="w-40" defaultValue="2026-03-09" />
        <Select defaultValue="all"><SelectTrigger className="w-48"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All Locations</SelectItem><SelectItem value="loc1">Downtown Flagship</SelectItem><SelectItem value="loc2">Midtown Express</SelectItem></SelectContent></Select>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card><CardContent className="pt-6"><p className="text-sm text-muted-foreground">Scheduled Hours</p><p className="text-2xl font-bold">354h</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="text-sm text-muted-foreground">Actual Hours</p><p className="text-2xl font-bold">360h</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="text-sm text-muted-foreground">Variance</p><p className="text-2xl font-bold text-red-600">+6h</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="text-sm text-muted-foreground">Variance $</p><p className="text-2xl font-bold text-red-600">+$120</p></CardContent></Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Actual vs Scheduled Labor Hours with Revenue Overlay</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <ComposedChart data={analysisData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis yAxisId="left" label={{ value: "Hours", angle: -90, position: "insideLeft" }} />
              <YAxis yAxisId="right" orientation="right" tickFormatter={(v) => `$${(Number(v)/1000).toFixed(0)}k`} />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="scheduled" fill="hsl(221, 83%, 53%)" name="Scheduled" radius={[4, 4, 0, 0]} />
              <Bar yAxisId="left" dataKey="actual" fill="hsl(142, 76%, 36%)" name="Actual" radius={[4, 4, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#f97316" strokeWidth={2} name="Revenue" />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Significant Variances (&gt;10%)</CardTitle></CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader><TableRow><TableHead>Day</TableHead><TableHead>Department</TableHead><TableHead className="text-right">Scheduled</TableHead><TableHead className="text-right">Actual</TableHead><TableHead className="text-right">Variance</TableHead><TableHead>Flag</TableHead></TableRow></TableHeader>
              <TableBody>
                {varianceDetails.map((row, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-medium">{row.day}</TableCell>
                    <TableCell><Badge variant={row.dept === "FOH" ? "default" : "success"}>{row.dept}</Badge></TableCell>
                    <TableCell className="text-right">{row.scheduled}h</TableCell>
                    <TableCell className="text-right">{row.actual}h</TableCell>
                    <TableCell className={cn("text-right font-medium", row.variance.startsWith("+") ? "text-red-600" : "text-green-600")}>{row.variance}</TableCell>
                    <TableCell>{row.flag && <Badge variant="warning">Review</Badge>}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
