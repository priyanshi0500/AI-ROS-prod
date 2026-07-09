"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, LayoutGrid, List, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockProjects, mockLocations } from "@/lib/mock-data";
import type { Project } from "@/types";

const statusColors: Record<string, "default" | "secondary" | "warning" | "success"> = {
  initial: "secondary", detailed_budget: "default", under_construction: "warning", complete: "success",
};
const statusLabels: Record<string, string> = {
  initial: "Initial", detailed_budget: "Detailed Budget", under_construction: "Under Construction", complete: "Complete",
};

const defaultForm = {
  name: "",
  location_id: "",
  status: "initial" as Project["status"],
  initial_budget: "",
  delivery_date: "",
  project_manager: "",
  sq_ft: "",
};

export default function ProjectsPage() {
  const [view, setView] = useState<"grid" | "table">("grid");
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState<Partial<typeof defaultForm>>({});

  function validate() {
    const e: Partial<typeof defaultForm> = {};
    if (!form.name.trim()) e.name = "Project name is required";
    if (!form.location_id) e.location_id = "Location is required";
    if (!form.initial_budget || isNaN(Number(form.initial_budget)) || Number(form.initial_budget) <= 0)
      e.initial_budget = "Valid budget is required";
    if (!form.delivery_date) e.delivery_date = "Delivery date is required";
    if (!form.project_manager.trim()) e.project_manager = "Project manager is required";
    return e;
  }

  function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    const location = mockLocations.find(l => l.id === form.location_id)!;
    const newProject: Project = {
      id: `p${Date.now()}`,
      tenant_id: "t1",
      location_id: form.location_id,
      location_name: location.name,
      name: form.name.trim(),
      status: form.status,
      initial_budget: Number(form.initial_budget),
      current_budget: Number(form.initial_budget),
      actual_costs: 0,
      change_orders: 0,
      delivery_date: form.delivery_date,
      project_manager: form.project_manager.trim(),
      sq_ft: form.sq_ft ? Number(form.sq_ft) : undefined,
    };
    setProjects(prev => [...prev, newProject]);
    setOpen(false);
    setForm(defaultForm);
    setErrors({});
  }

  function handleOpenChange(val: boolean) {
    setOpen(val);
    if (!val) { setForm(defaultForm); setErrors({}); }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold tracking-tight">Capital Projects</h1><p className="text-muted-foreground">Manage construction and renovation projects</p></div>
        <div className="flex gap-2">
          <div className="flex rounded-md border">
            <Button size="sm" variant={view === "grid" ? "default" : "ghost"} onClick={() => setView("grid")}><LayoutGrid className="h-4 w-4" /></Button>
            <Button size="sm" variant={view === "table" ? "default" : "ghost"} onClick={() => setView("table")}><List className="h-4 w-4" /></Button>
          </div>

          <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
              <Button><Plus className="mr-2 h-4 w-4" />New Project</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader><DialogTitle>New Construction Project</DialogTitle></DialogHeader>
              <div className="space-y-4 py-2">
                <div className="space-y-2">
                  <Label>Project Name</Label>
                  <Input
                    placeholder="e.g. Dining Room Renovation"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  />
                  {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Location</Label>
                    <Select value={form.location_id} onValueChange={v => setForm(f => ({ ...f, location_id: v }))}>
                      <SelectTrigger><SelectValue placeholder="Select location" /></SelectTrigger>
                      <SelectContent>
                        {mockLocations.map(l => <SelectItem key={l.id} value={l.id}>{l.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    {errors.location_id && <p className="text-xs text-destructive">{errors.location_id}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label>Status</Label>
                    <Select value={form.status} onValueChange={v => setForm(f => ({ ...f, status: v as Project["status"] }))}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="initial">Initial</SelectItem>
                        <SelectItem value="detailed_budget">Detailed Budget</SelectItem>
                        <SelectItem value="under_construction">Under Construction</SelectItem>
                        <SelectItem value="complete">Complete</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Initial Budget ($)</Label>
                    <Input
                      type="number"
                      min={0}
                      placeholder="e.g. 250000"
                      value={form.initial_budget}
                      onChange={e => setForm(f => ({ ...f, initial_budget: e.target.value }))}
                    />
                    {errors.initial_budget && <p className="text-xs text-destructive">{errors.initial_budget}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label>Target Delivery Date</Label>
                    <Input
                      type="date"
                      value={form.delivery_date}
                      onChange={e => setForm(f => ({ ...f, delivery_date: e.target.value }))}
                    />
                    {errors.delivery_date && <p className="text-xs text-destructive">{errors.delivery_date}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Project Manager</Label>
                    <Input
                      placeholder="e.g. Sarah Chen"
                      value={form.project_manager}
                      onChange={e => setForm(f => ({ ...f, project_manager: e.target.value }))}
                    />
                    {errors.project_manager && <p className="text-xs text-destructive">{errors.project_manager}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label>Square Footage <span className="text-muted-foreground">(optional)</span></Label>
                    <Input
                      type="number"
                      min={0}
                      placeholder="e.g. 1200"
                      value={form.sq_ft}
                      onChange={e => setForm(f => ({ ...f, sq_ft: e.target.value }))}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => handleOpenChange(false)}>Cancel</Button>
                <Button onClick={handleSubmit}><Plus className="mr-2 h-4 w-4" />Create Project</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {view === "grid" ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(project => {
            const pct = project.current_budget > 0 ? (project.actual_costs / project.current_budget) * 100 : 0;
            return (
              <Link key={project.id} href={`/projects/${project.id}`}>
                <Card className="cursor-pointer transition-all hover:shadow-md hover:border-primary/50">
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-base">{project.name}</CardTitle>
                      <Badge variant={statusColors[project.status]}>{statusLabels[project.status]}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground"><Building2 className="h-4 w-4" />{project.location_name}</div>
                    <div><p className="text-xs text-muted-foreground mb-1">Budget: ${project.current_budget.toLocaleString()}</p><Progress value={pct} className="h-2" /><p className="text-xs text-muted-foreground mt-1">{pct.toFixed(0)}% spent — ${project.actual_costs.toLocaleString()}</p></div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Delivery: {project.delivery_date}</span>
                      {project.change_orders > 0 && <Badge variant="outline">{project.change_orders} CO</Badge>}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader><TableRow><TableHead>Project</TableHead><TableHead>Location</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Budget</TableHead><TableHead className="text-right">Actual</TableHead><TableHead>Progress</TableHead><TableHead>Delivery</TableHead><TableHead className="text-center">COs</TableHead></TableRow></TableHeader>
            <TableBody>
              {projects.map(project => (
                <TableRow key={project.id} className="cursor-pointer hover:bg-muted/50"><Link href={`/projects/${project.id}`} className="contents">
                  <TableCell className="font-medium">{project.name}</TableCell>
                  <TableCell>{project.location_name}</TableCell>
                  <TableCell><Badge variant={statusColors[project.status]}>{statusLabels[project.status]}</Badge></TableCell>
                  <TableCell className="text-right">${project.current_budget.toLocaleString()}</TableCell>
                  <TableCell className="text-right">${project.actual_costs.toLocaleString()}</TableCell>
                  <TableCell><Progress value={(project.actual_costs / project.current_budget) * 100} className="h-2 w-24" /></TableCell>
                  <TableCell>{project.delivery_date}</TableCell>
                  <TableCell className="text-center">{project.change_orders > 0 ? <Badge variant="outline">{project.change_orders}</Badge> : "—"}</TableCell>
                </Link></TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
