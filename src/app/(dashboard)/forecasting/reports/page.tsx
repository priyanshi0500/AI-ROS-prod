"use client";

import React, { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const periods = ["6W Trailing", "TTM", "PTD", "YTD", "QTD"];
const reportData = [
  { period: "Week 6", forecast: 82000, actual: 84500, variance: 2500, pct: 3.0, accuracy: 97.0 },
  { period: "Week 7", forecast: 85000, actual: 83200, variance: -1800, pct: -2.1, accuracy: 97.9 },
  { period: "Week 8", forecast: 88000, actual: 90100, variance: 2100, pct: 2.4, accuracy: 97.6 },
  { period: "Week 9", forecast: 84000, actual: 82500, variance: -1500, pct: -1.8, accuracy: 98.2 },
  { period: "Week 10", forecast: 87000, actual: 89200, variance: 2200, pct: 2.5, accuracy: 97.5 },
  { period: "Week 11", forecast: 86400, actual: 87800, variance: 1400, pct: 1.6, accuracy: 98.4 },
];

export default function ForecastReportsPage() {
  const [active, setActive] = useState("6W Trailing");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold tracking-tight">Sales Reports</h1><p className="text-muted-foreground">Forecast vs Actual performance analysis</p></div>
        <Button variant="outline"><Download className="mr-2 h-4 w-4" />Export</Button>
      </div>

      <div className="flex gap-1">
        {periods.map(p => (
          <Button key={p} size="sm" variant={active === p ? "default" : "outline"} onClick={() => setActive(p)}>{p}</Button>
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle>Forecast vs Actual</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={reportData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="period" />
              <YAxis tickFormatter={(v) => `$${(Number(v) / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, ""]} />
              <Legend />
              <Bar dataKey="forecast" fill="hsl(221, 83%, 53%)" name="Forecast" radius={[4, 4, 0, 0]} />
              <Bar dataKey="actual" fill="hsl(142, 76%, 36%)" name="Actual" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Period</TableHead><TableHead className="text-right">Forecast</TableHead><TableHead className="text-right">Actual</TableHead>
                  <TableHead className="text-right">Variance ($)</TableHead><TableHead className="text-right">Variance (%)</TableHead><TableHead className="text-right">Accuracy</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reportData.map(row => (
                  <TableRow key={row.period}>
                    <TableCell className="font-medium">{row.period}</TableCell>
                    <TableCell className="text-right">${row.forecast.toLocaleString()}</TableCell>
                    <TableCell className="text-right">${row.actual.toLocaleString()}</TableCell>
                    <TableCell className={cn("text-right font-medium", row.variance >= 0 ? "text-green-600" : "text-red-600")}>
                      {row.variance >= 0 ? "+" : ""}${row.variance.toLocaleString()}
                    </TableCell>
                    <TableCell className={cn("text-right", row.pct >= 0 ? "text-green-600" : "text-red-600")}>
                      {row.pct >= 0 ? "+" : ""}{row.pct}%
                    </TableCell>
                    <TableCell className="text-right">{row.accuracy}%</TableCell>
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
