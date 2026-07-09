"use client";

import React from "react";
import { ArrowLeft, Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { mockProjects, mockChangeOrders, mockRisks, mockInvoices } from "@/lib/mock-data";

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = mockProjects.find(p => p.id === params.id) || mockProjects[0];
  const pct = (project.actual_costs / project.current_budget) * 100;

  const budgetItems = [
    { cat: "Soft Costs", items: [{ desc: "Architect Fees", budgeted: 45000, committed: 45000, actual: 42000 }, { desc: "Engineering", budgeted: 25000, committed: 25000, actual: 22000 }, { desc: "Permits & Fees", budgeted: 15000, committed: 15000, actual: 14500 }] },
    { cat: "Hard Costs", items: [{ desc: "Demo & Prep", budgeted: 35000, committed: 35000, actual: 32000 }, { desc: "Framing & Drywall", budgeted: 65000, committed: 60000, actual: 55000 }, { desc: "Plumbing", budgeted: 40000, committed: 38000, actual: 30000 }, { desc: "Electrical", budgeted: 45000, committed: 42000, actual: 35000 }] },
    { cat: "FF&E", items: [{ desc: "Kitchen Equipment", budgeted: 85000, committed: 75000, actual: 50000 }, { desc: "Furniture", budgeted: 35000, committed: 20000, actual: 15000 }, { desc: "AV/IT", budgeted: 20000, committed: 10000, actual: 5000 }] },
    { cat: "Pre-Opening", items: [{ desc: "Staff Training", budgeted: 12000, committed: 0, actual: 0 }, { desc: "Marketing Launch", budgeted: 8000, committed: 0, actual: 0 }] },
  ];

  const vendors = [
    { name: "Turner Construction", contact: "John Smith", amount: 285000, paid: 195000 },
    { name: "Apex Plumbing", contact: "Sarah Jones", amount: 40000, paid: 30000 },
    { name: "Metro Electric", contact: "Mike Davis", amount: 45000, paid: 35000 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/projects"><Button variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button></Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold tracking-tight">{project.name}</h1>
          <p className="text-muted-foreground">{project.location_name} · PM: {project.project_manager}</p>
        </div>
        <Badge variant={project.status === "under_construction" ? "warning" : "default"} className="text-sm">{project.status.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase())}</Badge>
      </div>

      <Tabs defaultValue="summary">
        <TabsList>
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="requirements">Dev Requirements</TabsTrigger>
          <TabsTrigger value="budget">Budget</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="changes">Change Orders</TabsTrigger>
          <TabsTrigger value="vendors">Vendors</TabsTrigger>
        </TabsList>

        <TabsContent value="summary">
          <Card>
            <CardContent className="pt-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div><Label className="text-muted-foreground">Project ID</Label><p className="font-mono">{project.id}</p></div>
                  <div><Label className="text-muted-foreground">Status</Label>
                    <Select defaultValue={project.status}><SelectTrigger className="w-48"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="initial">Initial</SelectItem><SelectItem value="detailed_budget">Detailed Budget</SelectItem><SelectItem value="under_construction">Under Construction</SelectItem><SelectItem value="complete">Complete</SelectItem></SelectContent></Select>
                  </div>
                  <div><Label className="text-muted-foreground">Delivery Date</Label><p>{project.delivery_date}</p></div>
                  <div><Label className="text-muted-foreground">Square Footage</Label><p>{project.sq_ft?.toLocaleString()} sq ft</p></div>
                </div>
                <div className="space-y-4">
                  <div><Label className="text-muted-foreground">Initial Budget</Label><p className="text-lg font-bold">${project.initial_budget.toLocaleString()}</p></div>
                  <div><Label className="text-muted-foreground">Current Budget</Label><p className="text-lg font-bold">${project.current_budget.toLocaleString()}</p></div>
                  <div><Label className="text-muted-foreground">Actual Costs</Label><p className="text-lg font-bold">${project.actual_costs.toLocaleString()}</p></div>
                  <div><Label className="text-muted-foreground">Budget Utilization</Label><Progress value={pct} className="mt-1 h-3" /><p className="text-xs text-muted-foreground mt-1">{pct.toFixed(1)}% spent</p></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="requirements">
          <Card>
            <CardContent className="pt-6 space-y-6">
              <div><h3 className="font-semibold mb-3">HVAC</h3><div className="grid gap-3 md:grid-cols-3"><div className="flex items-center gap-2"><Checkbox /><Label>Additional Load Required</Label></div><div className="flex items-center gap-2"><Checkbox defaultChecked /><Label>Landlord Provided</Label></div></div><div className="mt-2"><Label>Additional Requirements</Label><Textarea placeholder="Describe additional HVAC requirements..." className="mt-1" /></div></div>
              <Separator />
              <div><h3 className="font-semibold mb-3">Plumbing</h3><div className="grid gap-3 md:grid-cols-2"><div className="flex items-center gap-2"><Checkbox defaultChecked /><Label>Coring Required</Label></div><div className="flex items-center gap-2"><Checkbox /><Label>Relocating Bathrooms</Label></div><div className="flex items-center gap-2"><Checkbox defaultChecked /><Label>Existing Kitchen</Label></div><div className="flex items-center gap-2"><Checkbox /><Label>Existing Grease Trap</Label></div></div></div>
              <Separator />
              <div><h3 className="font-semibold mb-3">Electrical</h3><div className="grid gap-3 md:grid-cols-3"><div className="flex items-center gap-2"><Checkbox defaultChecked /><Label>Additional Load Required</Label></div><div className="flex items-center gap-2"><Checkbox /><Label>Landlord Provided Utility</Label></div><div className="flex items-center gap-2"><Checkbox defaultChecked /><Label>Submeter Required</Label></div></div></div>
              <Separator />
              <div><Label>Special Site Conditions</Label><Textarea placeholder="Describe any special conditions..." className="mt-1" /></div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="budget">
          <Card>
            <CardContent className="pt-6">
              <Accordion type="multiple" defaultValue={["Soft Costs", "Hard Costs"]}>
                {budgetItems.map(cat => (
                  <AccordionItem key={cat.cat} value={cat.cat}>
                    <AccordionTrigger className="font-semibold">{cat.cat}</AccordionTrigger>
                    <AccordionContent>
                      <Table>
                        <TableHeader><TableRow><TableHead>Description</TableHead><TableHead className="text-right">Budgeted</TableHead><TableHead className="text-right">Committed</TableHead><TableHead className="text-right">Actual</TableHead><TableHead className="text-right">Variance</TableHead></TableRow></TableHeader>
                        <TableBody>
                          {cat.items.map(item => (
                            <TableRow key={item.desc}>
                              <TableCell>{item.desc}</TableCell>
                              <TableCell className="text-right">${item.budgeted.toLocaleString()}</TableCell>
                              <TableCell className="text-right">${item.committed.toLocaleString()}</TableCell>
                              <TableCell className="text-right">${item.actual.toLocaleString()}</TableCell>
                              <TableCell className="text-right text-green-600">${(item.budgeted - item.actual).toLocaleString()}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                      <Button variant="outline" size="sm" className="mt-2"><Plus className="mr-2 h-3 w-3" />Add Line Item</Button>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="invoices">
          <Card>
            <CardContent className="pt-6">
              <Table>
                <TableHeader><TableRow><TableHead>Invoice</TableHead><TableHead>Vendor</TableHead><TableHead>Date</TableHead><TableHead className="text-right">Amount</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
                <TableBody>
                  {mockInvoices.slice(0, 4).map(inv => (
                    <TableRow key={inv.id}><TableCell className="font-mono">{inv.id}</TableCell><TableCell>{inv.vendor_name}</TableCell><TableCell>{inv.invoice_date}</TableCell><TableCell className="text-right">${inv.amount.toLocaleString()}</TableCell><TableCell><Badge variant={inv.status === "approved" ? "success" : "default"}>{inv.status.replace("_", " ")}</Badge></TableCell></TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="changes">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Change Orders</CardTitle>
              <Dialog><DialogTrigger asChild><Button size="sm"><Plus className="mr-2 h-4 w-4" />Create CO</Button></DialogTrigger>
                <DialogContent><DialogHeader><DialogTitle>Create Change Order</DialogTitle></DialogHeader>
                  <div className="space-y-4"><div className="space-y-2"><Label>Description</Label><Textarea /></div><div className="space-y-2"><Label>Amount</Label><Input type="number" placeholder="$0.00" /></div><div className="space-y-2"><Label>Justification</Label><Textarea /></div></div>
                  <DialogFooter><Button>Submit CO</Button></DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>CO #</TableHead><TableHead>Description</TableHead><TableHead className="text-right">Amount</TableHead><TableHead>Status</TableHead><TableHead>Created</TableHead></TableRow></TableHeader>
                <TableBody>
                  {mockChangeOrders.map(co => (
                    <TableRow key={co.id}><TableCell className="font-mono">{co.id}</TableCell><TableCell>{co.description}</TableCell><TableCell className="text-right">${co.amount.toLocaleString()}</TableCell><TableCell><Badge variant={co.status === "approved" ? "success" : co.status === "pending_approval" ? "warning" : "secondary"}>{co.status.replace("_", " ")}</Badge></TableCell><TableCell>{co.created_at}</TableCell></TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vendors">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between"><CardTitle>Vendors</CardTitle><Button size="sm"><Plus className="mr-2 h-4 w-4" />Add Vendor</Button></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Vendor</TableHead><TableHead>Contact</TableHead><TableHead className="text-right">Contract</TableHead><TableHead className="text-right">Paid</TableHead><TableHead className="text-right">Remaining</TableHead></TableRow></TableHeader>
                <TableBody>
                  {vendors.map(v => (
                    <TableRow key={v.name}><TableCell className="font-medium">{v.name}</TableCell><TableCell>{v.contact}</TableCell><TableCell className="text-right">${v.amount.toLocaleString()}</TableCell><TableCell className="text-right">${v.paid.toLocaleString()}</TableCell><TableCell className="text-right text-green-600">${(v.amount - v.paid).toLocaleString()}</TableCell></TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
