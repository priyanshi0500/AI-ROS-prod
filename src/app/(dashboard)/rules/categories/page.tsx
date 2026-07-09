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

const categories = [
  { code: "5010", name: "Food Cost", parent: "COGS", status: "active" },
  { code: "5020", name: "Beverage Cost", parent: "COGS", status: "active" },
  { code: "5030", name: "Other COGS", parent: "COGS", status: "active" },
  { code: "5100", name: "FOH Hourly Labor", parent: "Labor", status: "active" },
  { code: "5110", name: "BOH Hourly Labor", parent: "Labor", status: "active" },
  { code: "6010", name: "Supplies", parent: "OpEx", status: "active" },
  { code: "6020", name: "Repairs & Maintenance", parent: "OpEx", status: "active" },
  { code: "6030", name: "Utilities", parent: "OpEx", status: "active" },
  { code: "6040", name: "Marketing", parent: "OpEx", status: "active" },
];

export default function CategoriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/rules"><Button variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button></Link>
        <div className="flex-1"><h1 className="text-2xl font-bold tracking-tight">Cost Categories</h1><p className="text-muted-foreground">Manage cost categories for invoice coding</p></div>
        <Dialog>
          <DialogTrigger asChild><Button><Plus className="mr-2 h-4 w-4" />Add Category</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Add Cost Category</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2"><Label>Code</Label><Input placeholder="e.g., 5010" /></div>
              <div className="space-y-2"><Label>Name</Label><Input placeholder="e.g., Food Cost" /></div>
              <div className="space-y-2"><Label>Parent Category</Label><Input placeholder="e.g., COGS" /></div>
            </div>
            <DialogFooter><Button>Save Category</Button></DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader><TableRow><TableHead>Code</TableHead><TableHead>Name</TableHead><TableHead>Parent</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
          <TableBody>
            {categories.map(cat => (
              <TableRow key={cat.code}>
                <TableCell className="font-mono">{cat.code}</TableCell>
                <TableCell className="font-medium">{cat.name}</TableCell>
                <TableCell><Badge variant="outline">{cat.parent}</Badge></TableCell>
                <TableCell><Badge variant="success">{cat.status}</Badge></TableCell>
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
