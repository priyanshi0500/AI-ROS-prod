"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Settings2, Tag, Hash, Layers, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { mockRules } from "@/lib/mock-data";

const sidebarLinks = [
  { href: "/rules/categories", label: "Cost Categories", icon: Tag, count: 7 },
  { href: "/rules/gl-codes", label: "GL Mappings", icon: Hash, count: 12 },
  { href: "/rules/segregation", label: "Cost Segregation", icon: Layers, count: 4 },
  { href: "/rules/depreciation", label: "Depreciation Rules", icon: Clock, count: 3 },
];

export default function RulesPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [step, setStep] = useState(1);

  const formatConditions = (conditions: { field: string; operator: string; value: string }[]) =>
    conditions.map(c => `${c.field} ${c.operator.replace("_", " ")} "${c.value}"`).join(" AND ");

  const formatActions = (actions: { field: string; value: string }[]) =>
    actions.map(a => `${a.field}: ${a.value}`).join(", ");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Rules Engine</h1>
          <p className="text-muted-foreground">Manage automated invoice coding rules</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(o) => { setDialogOpen(o); if (!o) setStep(1); }}>
          <DialogTrigger asChild>
            <Button><Plus className="mr-2 h-4 w-4" />Create Rule</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Create Coding Rule — Step {step} of 4</DialogTitle>
              <DialogDescription>
                {step === 1 && "Name and describe your rule"}
                {step === 2 && "Define trigger conditions"}
                {step === 3 && "Set coding actions"}
                {step === 4 && "Set priority and status"}
              </DialogDescription>
            </DialogHeader>
            {step === 1 && (
              <div className="space-y-4">
                <div className="space-y-2"><Label>Rule Name</Label><Input placeholder="e.g., Sysco Food Purchases" /></div>
                <div className="space-y-2"><Label>Description</Label><Textarea placeholder="Describe when this rule applies..." /></div>
              </div>
            )}
            {step === 2 && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">Add conditions that trigger this rule</p>
                <div className="flex gap-2">
                  <Select><SelectTrigger className="w-32"><SelectValue placeholder="Field" /></SelectTrigger><SelectContent><SelectItem value="vendor">Vendor</SelectItem><SelectItem value="description">Description</SelectItem><SelectItem value="amount">Amount</SelectItem></SelectContent></Select>
                  <Select><SelectTrigger className="w-32"><SelectValue placeholder="Operator" /></SelectTrigger><SelectContent><SelectItem value="equals">equals</SelectItem><SelectItem value="contains">contains</SelectItem><SelectItem value="greater_than">greater than</SelectItem></SelectContent></Select>
                  <Input placeholder="Value" className="flex-1" />
                </div>
                <Button variant="outline" size="sm"><Plus className="mr-2 h-3 w-3" />Add Condition</Button>
              </div>
            )}
            {step === 3 && (
              <div className="space-y-4">
                <div className="space-y-2"><Label>Cost Category</Label><Select><SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger><SelectContent><SelectItem value="food">Food Cost</SelectItem><SelectItem value="bev">Beverage Cost</SelectItem><SelectItem value="supplies">Supplies</SelectItem></SelectContent></Select></div>
                <div className="space-y-2"><Label>GL Code</Label><Select><SelectTrigger><SelectValue placeholder="Select GL code" /></SelectTrigger><SelectContent><SelectItem value="5010">5010 - Food Cost</SelectItem><SelectItem value="5020">5020 - Beverage Cost</SelectItem><SelectItem value="6010">6010 - Supplies</SelectItem></SelectContent></Select></div>
              </div>
            )}
            {step === 4 && (
              <div className="space-y-4">
                <div className="space-y-2"><Label>Priority</Label><Input type="number" defaultValue="1" className="w-24" /></div>
                <div className="flex items-center gap-3"><Label>Active</Label><Switch defaultChecked /></div>
              </div>
            )}
            <DialogFooter>
              {step > 1 && <Button variant="outline" onClick={() => setStep(step - 1)}>Back</Button>}
              {step < 4 ? <Button onClick={() => setStep(step + 1)}>Next</Button> : <Button onClick={() => setDialogOpen(false)}>Create Rule</Button>}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Rule Name</TableHead><TableHead>Conditions</TableHead><TableHead>Actions</TableHead>
                <TableHead className="text-center">Active</TableHead><TableHead className="text-center">Priority</TableHead><TableHead>Last Modified</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockRules.map(rule => (
                <TableRow key={rule.id}>
                  <TableCell className="font-medium">{rule.name}</TableCell>
                  <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">{formatConditions(rule.conditions)}</TableCell>
                  <TableCell className="max-w-[160px] truncate text-sm">{formatActions(rule.actions)}</TableCell>
                  <TableCell className="text-center"><Switch checked={rule.is_active} /></TableCell>
                  <TableCell className="text-center"><Badge variant="outline">{rule.priority}</Badge></TableCell>
                  <TableCell className="text-muted-foreground">{rule.last_modified}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Data Items</h3>
          {sidebarLinks.map(link => (
            <Link key={link.href} href={link.href}>
              <Card className="cursor-pointer transition-colors hover:bg-muted/50">
                <CardContent className="flex items-center gap-3 p-4">
                  <link.icon className="h-5 w-5 text-muted-foreground" />
                  <div className="flex-1"><p className="text-sm font-medium">{link.label}</p></div>
                  <Badge variant="secondary">{link.count}</Badge>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
