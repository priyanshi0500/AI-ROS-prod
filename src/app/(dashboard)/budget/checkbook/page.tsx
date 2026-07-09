"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { mockBudgetCheckbook } from "@/lib/mock-data";

export default function CheckbookPage() {
  const totals = mockBudgetCheckbook.reduce((acc, row) => ({ budget: acc.budget + row.budget, spent: acc.spent + row.spent, committed: acc.committed + row.committed, available: acc.available + row.available }), { budget: 0, spent: 0, committed: 0, available: 0 });

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold tracking-tight">Declining Checkbook</h1><p className="text-muted-foreground">Remaining allowed spending by category</p></div>

      {/* Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card><CardContent className="pt-6"><p className="text-sm text-muted-foreground">Total Budget</p><p className="text-2xl font-bold">${totals.budget.toLocaleString()}</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="text-sm text-muted-foreground">Spent to Date</p><p className="text-2xl font-bold text-red-600">${totals.spent.toLocaleString()}</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="text-sm text-muted-foreground">Committed</p><p className="text-2xl font-bold text-amber-600">${totals.committed.toLocaleString()}</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="text-sm text-muted-foreground">Available</p><p className="text-2xl font-bold text-green-600">${totals.available.toLocaleString()}</p></CardContent></Card>
      </div>

      {/* Category Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {mockBudgetCheckbook.map(cat => {
          const spentPct = (cat.spent / cat.budget) * 100;
          const committedPct = (cat.committed / cat.budget) * 100;
          const availablePct = (cat.available / cat.budget) * 100;
          return (
            <Card key={cat.category}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{cat.category}</CardTitle>
                  <Badge variant={availablePct < 15 ? "destructive" : availablePct < 25 ? "warning" : "success"}>
                    {availablePct.toFixed(0)}% available
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex h-4 w-full overflow-hidden rounded-full bg-muted">
                    <div className="bg-red-400 transition-all" style={{ width: `${spentPct}%` }} />
                    <div className="bg-amber-400 transition-all" style={{ width: `${committedPct}%` }} />
                    <div className="bg-green-400 transition-all" style={{ width: `${availablePct}%` }} />
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Spent: ${cat.spent.toLocaleString()}</span>
                    <span>Committed: ${cat.committed.toLocaleString()}</span>
                    <span>Available: ${cat.available.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-muted-foreground text-right">Budget: ${cat.budget.toLocaleString()}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Table */}
      <Card>
        <CardHeader><CardTitle>Detailed View</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader><TableRow><TableHead>Category</TableHead><TableHead className="text-right">Budget</TableHead><TableHead className="text-right">Spent</TableHead><TableHead className="text-right">Committed</TableHead><TableHead className="text-right">Available</TableHead><TableHead className="text-right">% Used</TableHead></TableRow></TableHeader>
            <TableBody>
              {mockBudgetCheckbook.map(row => (
                <TableRow key={row.category}>
                  <TableCell className="font-medium">{row.category}</TableCell>
                  <TableCell className="text-right">${row.budget.toLocaleString()}</TableCell>
                  <TableCell className="text-right">${row.spent.toLocaleString()}</TableCell>
                  <TableCell className="text-right">${row.committed.toLocaleString()}</TableCell>
                  <TableCell className="text-right font-medium text-green-600">${row.available.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{(((row.spent + row.committed) / row.budget) * 100).toFixed(0)}%</TableCell>
                </TableRow>
              ))}
              <TableRow className="font-bold">
                <TableCell>Total</TableCell>
                <TableCell className="text-right">${totals.budget.toLocaleString()}</TableCell>
                <TableCell className="text-right">${totals.spent.toLocaleString()}</TableCell>
                <TableCell className="text-right">${totals.committed.toLocaleString()}</TableCell>
                <TableCell className="text-right text-green-600">${totals.available.toLocaleString()}</TableCell>
                <TableCell className="text-right">{(((totals.spent + totals.committed) / totals.budget) * 100).toFixed(0)}%</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
