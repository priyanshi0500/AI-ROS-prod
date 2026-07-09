"use client";

import React from "react";
import { Upload, Sparkles, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function BudgetSetupPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold tracking-tight">Budget Import & Setup</h1><p className="text-muted-foreground">Import annual budgets and configure KPI definitions</p></div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Import Annual Budget</CardTitle><CardDescription>Upload your budget file in CSV or Excel format</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <Select defaultValue="2026"><SelectTrigger><SelectValue placeholder="Fiscal Year" /></SelectTrigger><SelectContent><SelectItem value="2026">FY 2026</SelectItem><SelectItem value="2025">FY 2025</SelectItem></SelectContent></Select>
            <div className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 hover:border-primary/50 hover:bg-muted/50">
              <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
              <p className="text-sm font-medium">Drop budget file here</p>
              <p className="text-xs text-muted-foreground">CSV or Excel</p>
            </div>
            <Button className="w-full">Import Budget</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-primary" />AI Budget Spread</CardTitle><CardDescription>AI will distribute annual budget across periods using historical patterns</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">The AI engine analyzes historical revenue patterns, seasonality, and day-of-week trends to intelligently spread your annual budget across weekly and monthly periods.</p>
            <div className="rounded-lg border bg-muted/50 p-4 space-y-2">
              <p className="text-sm font-medium">How it works:</p>
              <ul className="list-disc pl-4 space-y-1 text-sm text-muted-foreground">
                <li>Analyzes 2+ years of historical data</li>
                <li>Identifies seasonal patterns and trends</li>
                <li>Applies day-of-week weighting</li>
                <li>Generates weekly/monthly budget targets</li>
              </ul>
            </div>
            <Button className="w-full"><Sparkles className="mr-2 h-4 w-4" />Generate AI Spread</Button>
          </CardContent>
        </Card>
      </div>

      {/* KPI Definitions */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div><CardTitle>KPI Definitions</CardTitle><CardDescription>Configure custom KPIs and their calculation formulas</CardDescription></div>
          <Dialog>
            <DialogTrigger asChild><Button size="sm"><Plus className="mr-2 h-4 w-4" />Add KPI</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Define New KPI</DialogTitle></DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2"><Label>KPI Name</Label><Input placeholder="e.g., SPLH" /></div>
                <div className="space-y-2"><Label>Formula</Label><Input placeholder="e.g., Sales / Labor Hours" /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Target</Label><Input placeholder="e.g., $45.00" /></div>
                  <div className="space-y-2"><Label>Threshold</Label><Input placeholder="e.g., $42.00" /></div>
                </div>
              </div>
              <DialogFooter><Button>Save KPI</Button></DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader><TableRow><TableHead>KPI</TableHead><TableHead>Formula</TableHead><TableHead>Target</TableHead><TableHead>Threshold</TableHead></TableRow></TableHeader>
            <TableBody>
              {[
                { name: "SPLH", formula: "Net Sales / Total Labor Hours", target: "$45.00", threshold: "$42.00" },
                { name: "Labor %", formula: "Total Labor Cost / Net Sales × 100", target: "27.2%", threshold: "30.0%" },
                { name: "COGS %", formula: "(Food + Bev Cost) / Net Sales × 100", target: "32.0%", threshold: "35.0%" },
                { name: "Controllable Profit %", formula: "(Revenue - COGS - Labor - OpEx) / Revenue × 100", target: "17.8%", threshold: "15.0%" },
                { name: "4-Wall EBITDA %", formula: "EBITDA / Revenue × 100", target: "14.5%", threshold: "12.0%" },
              ].map(kpi => (
                <TableRow key={kpi.name}><TableCell className="font-medium">{kpi.name}</TableCell><TableCell className="text-sm text-muted-foreground">{kpi.formula}</TableCell><TableCell>{kpi.target}</TableCell><TableCell>{kpi.threshold}</TableCell></TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
