"use client";

import React from "react";
import { Plus, Pencil, Trash2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const glCodes = [
  { code: "4010", name: "Food Revenue", category: "Revenue", status: "active" },
  { code: "4020", name: "Beverage Revenue", category: "Revenue", status: "active" },
  { code: "4030", name: "Events Revenue", category: "Revenue", status: "active" },
  { code: "5010", name: "Food Cost of Sales", category: "COGS", status: "active" },
  { code: "5020", name: "Beverage Cost of Sales", category: "COGS", status: "active" },
  { code: "5100", name: "FOH Hourly Wages", category: "Labor", status: "active" },
  { code: "5110", name: "BOH Hourly Wages", category: "Labor", status: "active" },
  { code: "5200", name: "Management Salaries", category: "Labor", status: "active" },
  { code: "5300", name: "Payroll Taxes", category: "Labor", status: "active" },
  { code: "6010", name: "Operating Supplies", category: "OpEx", status: "active" },
  { code: "6020", name: "Repairs & Maintenance", category: "OpEx", status: "active" },
  { code: "6030", name: "Utilities", category: "OpEx", status: "active" },
];

export default function GLCodesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/rules"><Button variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button></Link>
        <div className="flex-1"><h1 className="text-2xl font-bold tracking-tight">GL Mappings</h1><p className="text-muted-foreground">General ledger code mappings for invoice coding</p></div>
        <Dialog>
          <DialogTrigger asChild><Button><Plus className="mr-2 h-4 w-4" />Add GL Code</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Add GL Code</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2"><Label>GL Code</Label><Input placeholder="e.g., 5010" /></div>
              <div className="space-y-2"><Label>Name</Label><Input placeholder="e.g., Food Cost of Sales" /></div>
              <div className="space-y-2"><Label>Category</Label><Select><SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger><SelectContent><SelectItem value="revenue">Revenue</SelectItem><SelectItem value="cogs">COGS</SelectItem><SelectItem value="labor">Labor</SelectItem><SelectItem value="opex">OpEx</SelectItem></SelectContent></Select></div>
            </div>
            <DialogFooter><Button>Save GL Code</Button></DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader><TableRow><TableHead>GL Code</TableHead><TableHead>Name</TableHead><TableHead>Category</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
          <TableBody>
            {glCodes.map(gl => (
              <TableRow key={gl.code}>
                <TableCell className="font-mono font-medium">{gl.code}</TableCell>
                <TableCell>{gl.name}</TableCell>
                <TableCell><Badge variant="outline">{gl.category}</Badge></TableCell>
                <TableCell><Badge variant="success">{gl.status}</Badge></TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button size="sm" variant="ghost"><Pencil className="h-3 w-3" /></Button>
                    <Button size="sm" variant="ghost" className="text-destructive"><Trash2 className="h-3 w-3" /></Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
