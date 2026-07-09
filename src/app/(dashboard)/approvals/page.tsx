"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertTriangle, XCircle, Eye, RotateCcw, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockInvoices } from "@/lib/mock-data";

export default function ApprovalsPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const pendingInvoices = mockInvoices.filter(i => i.status === "waiting_approval");
  const ocrFailures = mockInvoices.filter(i => i.coding_status === "failed");
  const exceptions = mockInvoices.filter(i => i.status === "exception");

  const toggleSelect = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Approvals</h1>
        <p className="text-muted-foreground">Review and approve invoices, handle exceptions</p>
      </div>

      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending" className="gap-2">
            <CheckCircle2 className="h-4 w-4" />Pending Approval
            <Badge variant="secondary" className="ml-1">{pendingInvoices.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="ocr" className="gap-2">
            <RotateCcw className="h-4 w-4" />OCR Failures
            <Badge variant="secondary" className="ml-1">{ocrFailures.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="exceptions" className="gap-2">
            <AlertTriangle className="h-4 w-4" />Exceptions
            <Badge variant="secondary" className="ml-1">{exceptions.length}</Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          {selected.length > 0 && (
            <div className="flex items-center gap-3 rounded-lg border bg-muted/50 p-3">
              <span className="text-sm font-medium">{selected.length} selected</span>
              <Button size="sm"><CheckCircle2 className="mr-2 h-4 w-4" />Bulk Approve</Button>
              <Button size="sm" variant="outline" onClick={() => setSelected([])}>Clear Selection</Button>
            </div>
          )}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12"><Checkbox /></TableHead>
                  <TableHead>Invoice</TableHead><TableHead>Vendor</TableHead><TableHead>Location</TableHead>
                  <TableHead className="text-right">Amount</TableHead><TableHead>Coding</TableHead><TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingInvoices.map(inv => (
                  <TableRow key={inv.id}>
                    <TableCell><Checkbox checked={selected.includes(inv.id)} onCheckedChange={() => toggleSelect(inv.id)} /></TableCell>
                    <TableCell className="font-mono text-sm">{inv.id}</TableCell>
                    <TableCell className="font-medium">{inv.vendor_name}</TableCell>
                    <TableCell>{inv.location}</TableCell>
                    <TableCell className="text-right font-medium">${inv.amount.toLocaleString()}</TableCell>
                    <TableCell><Badge variant="success">Auto-Coded</Badge></TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" variant="default"><CheckCircle2 className="mr-1 h-3 w-3" />Approve</Button>
                        <Button size="sm" variant="outline"><Eye className="h-3 w-3" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="ocr" className="space-y-4">
          {ocrFailures.map(inv => (
            <Card key={inv.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{inv.id} — {inv.vendor_name}</CardTitle>
                  <Badge variant="destructive">OCR Failed</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-lg border bg-muted/50 p-4">
                    <p className="mb-2 text-sm font-medium">Extracted Text</p>
                    <p className="font-mono text-xs text-muted-foreground">
                      INVOICE #38291<br />Date: 03/07/2026<br />Vendor: {inv.vendor_name}<br />
                      Total: ${inv.amount}<br />[OCR confidence: 42% - below threshold]
                    </p>
                  </div>
                  <div className="space-y-3">
                    <p className="text-sm font-medium">Manual Entry</p>
                    <p className="text-sm text-muted-foreground">Review the original document and manually code this invoice.</p>
                    <div className="flex gap-2">
                      <Button size="sm"><PenLine className="mr-2 h-4 w-4" />Manual Code</Button>
                      <Button size="sm" variant="outline"><RotateCcw className="mr-2 h-4 w-4" />Re-Process</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="exceptions" className="space-y-4">
          {exceptions.map(inv => (
            <Card key={inv.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{inv.id} — {inv.vendor_name}</CardTitle>
                  <Badge variant="warning">Exception</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4 rounded-lg border-l-4 border-amber-500 bg-amber-50 p-3">
                  <p className="text-sm font-medium text-amber-800">Exception Reason</p>
                  <p className="text-sm text-amber-700">No matching coding rule found. Vendor &quot;{inv.vendor_name}&quot; not in rules engine. Amount: ${inv.amount.toLocaleString()}</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="default"><PenLine className="mr-2 h-4 w-4" />Manual Code</Button>
                  <Button size="sm" variant="outline">Override</Button>
                  <Button size="sm" variant="outline">Create Rule</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
