"use client";

import React from "react";
import { Sparkles, TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { mockPLData } from "@/lib/mock-data";

const metrics = [
  { label: "Revenue", actual: "$408K", budget: "$405K", variance: "+0.7%", positive: true },
  { label: "COGS %", actual: "31.2%", budget: "32.0%", variance: "-0.8%", positive: true },
  { label: "Hourly Labor %", actual: "23.8%", budget: "23.0%", variance: "+0.8%", positive: false },
  { label: "SPLH", actual: "$44.20", budget: "$45.00", variance: "-1.8%", positive: false },
  { label: "Total Labor %", actual: "28.5%", budget: "27.2%", variance: "+1.3%", positive: false },
  { label: "Ctrl. Profit", actual: "18.4%", budget: "17.8%", variance: "+0.6%", positive: true },
  { label: "4-Wall EBITDA", actual: "14.2%", budget: "14.5%", variance: "-0.3%", positive: false },
];

const categories = Array.from(new Set(mockPLData.map(r => r.category)));

export default function BudgetPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold tracking-tight">Budget & Financial Performance</h1><p className="text-muted-foreground">YTD performance vs budget with AI insights</p></div>

      {/* Performance Summary */}
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2">Performance Summary — YTD vs Budget <Badge variant="secondary"><Sparkles className="mr-1 h-3 w-3" />AI-Enhanced</Badge></CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-7">
            {metrics.map(m => (
              <div key={m.label} className="text-center">
                <p className="text-xs text-muted-foreground">{m.label}</p>
                <p className="text-lg font-bold">{m.actual}</p>
                <p className="text-xs text-muted-foreground">Budget: {m.budget}</p>
                <p className={cn("text-xs font-medium", m.positive ? "text-green-600" : "text-red-600")}>
                  {m.positive ? <TrendingUp className="inline h-3 w-3 mr-0.5" /> : <TrendingDown className="inline h-3 w-3 mr-0.5" />}
                  {m.variance}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-lg bg-blue-50 p-4">
            <p className="text-sm text-blue-800"><strong>AI Insight:</strong> Revenue is tracking slightly above budget driven by strong weekend performance. Labor costs are 1.3% above target primarily due to overtime in BOH. COGS improvement from renegotiated Sysco pricing is offsetting labor overrun. Focus area: Reduce Tuesday/Wednesday FOH coverage to bring labor % in line with budget.</p>
          </div>
        </CardContent>
      </Card>

      {/* P&L Summary */}
      <Card>
        <CardHeader><CardTitle>P&L Summary — Current Period</CardTitle></CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow><TableHead>Line Item</TableHead><TableHead className="text-right">Actual</TableHead><TableHead className="text-right">Budget</TableHead><TableHead className="text-right">Variance ($)</TableHead><TableHead className="text-right">Variance (%)</TableHead></TableRow>
              </TableHeader>
              <TableBody>
                {categories.map(cat => (
                  <React.Fragment key={cat}>
                    <TableRow className="bg-muted/50"><TableCell colSpan={5} className="font-semibold">{cat}</TableCell></TableRow>
                    {mockPLData.filter(r => r.category === cat).map(row => (
                      <TableRow key={row.line_item}>
                        <TableCell className="pl-8">{row.line_item}</TableCell>
                        <TableCell className="text-right">${row.actual.toLocaleString()}</TableCell>
                        <TableCell className="text-right">${row.budget.toLocaleString()}</TableCell>
                        <TableCell className={cn("text-right font-medium", row.variance >= 0 ? (row.category === "COGS" || row.category === "Labor" || row.category === "OpEx" ? "text-red-600" : "text-green-600") : (row.category === "COGS" || row.category === "Labor" || row.category === "OpEx" ? "text-green-600" : "text-red-600"))}>
                          {row.variance >= 0 ? "+" : ""}${row.variance.toLocaleString()}
                        </TableCell>
                        <TableCell className={cn("text-right", row.variancePct >= 0 ? (row.category === "COGS" || row.category === "Labor" || row.category === "OpEx" ? "text-red-600" : "text-green-600") : (row.category === "COGS" || row.category === "Labor" || row.category === "OpEx" ? "text-green-600" : "text-red-600"))}>
                          {row.variancePct >= 0 ? "+" : ""}{row.variancePct}%
                        </TableCell>
                      </TableRow>
                    ))}
                  </React.Fragment>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
