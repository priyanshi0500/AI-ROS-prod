"use client";

import React from "react";
import { FileText, PieChart, TrendingUp, Award, Receipt, Building2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";

const reports = [
  { icon: FileText, title: "General Ledger Report", desc: "Complete GL detail with account balances" },
  { icon: PieChart, title: "P&L Statement", desc: "Period, Quarter, YTD Trend, YTD + Budget" },
  { icon: TrendingUp, title: "Annual Forecast Statement", desc: "Actuals + Forecast combined view" },
  { icon: Award, title: "Bonus Tracker", desc: "Performance-based bonus calculations" },
  { icon: Receipt, title: "Invoice Reports", desc: "All, approved, auto-processed, manual" },
  { icon: Building2, title: "Project Budget-to-Actual", desc: "Construction project financial reports" },
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold tracking-tight">P&L / Reports</h1><p className="text-muted-foreground">Generate and export financial and operational reports</p></div>

      <div className="flex flex-wrap items-center gap-3">
        <Input type="date" className="w-40" defaultValue="2026-01-01" />
        <span className="text-muted-foreground">to</span>
        <Input type="date" className="w-40" defaultValue="2026-03-10" />
        <Select defaultValue="all"><SelectTrigger className="w-48"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All Locations</SelectItem><SelectItem value="loc1">Downtown Flagship</SelectItem><SelectItem value="loc2">Midtown Express</SelectItem></SelectContent></Select>
        <Select defaultValue="pdf"><SelectTrigger className="w-36"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="pdf">PDF</SelectItem><SelectItem value="csv">CSV</SelectItem><SelectItem value="xlsx">Excel</SelectItem></SelectContent></Select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reports.map(report => (
          <Card key={report.title} className="cursor-pointer transition-all hover:shadow-md hover:border-primary/50">
            <CardHeader>
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-primary/10 p-2"><report.icon className="h-5 w-5 text-primary" /></div>
                <div>
                  <CardTitle className="text-base">{report.title}</CardTitle>
                  <CardDescription>{report.desc}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full"><Download className="mr-2 h-4 w-4" />Generate Report</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
