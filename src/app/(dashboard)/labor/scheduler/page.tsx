"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CalendarRange,
  ChevronLeft,
  ChevronRight,
  Filter,
  GripVertical,
  Send,
  Sparkles,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const days = ["Mon 3/16", "Tue 3/17", "Wed 3/18", "Thu 3/19", "Fri 3/20", "Sat 3/21", "Sun 3/22"];

const employees = [
  { name: "James Martinez", role: "Line Cook", dept: "BOH" },
  { name: "Kevin Lee", role: "Server", dept: "FOH" },
  { name: "Maria Santos", role: "Bartender", dept: "FOH" },
  { name: "David Kim", role: "Sous Chef", dept: "BOH" },
  { name: "Ashley Thompson", role: "Host", dept: "FOH" },
  { name: "Robert Chen", role: "Dishwasher", dept: "BOH" },
];

const aiTemplates = [
  { label: "Lunch Server Block", time: "11:00 - 3:00", role: "Server", dept: "FOH" },
  { label: "Dinner Line Cook", time: "3:00 - 11:00", role: "Line Cook", dept: "BOH" },
  { label: "Prep Coverage", time: "7:00 - 1:00", role: "Prep Cook", dept: "BOH" },
  { label: "Host Coverage", time: "4:00 - 10:00", role: "Host", dept: "FOH" },
];

const scheduleGrid: Record<string, Record<string, { time: string; role: string; dept: string } | null>> = {
  "James Martinez": {
    "Mon 3/16": { time: "10:00-18:00", role: "Line Cook", dept: "BOH" },
    "Tue 3/17": { time: "10:00-18:00", role: "Line Cook", dept: "BOH" },
    "Wed 3/18": { time: "10:00-18:00", role: "Line Cook", dept: "BOH" },
    "Thu 3/19": null,
    "Fri 3/20": { time: "2:00-11:00", role: "Line Cook", dept: "BOH" },
    "Sat 3/21": { time: "2:00-11:00", role: "Line Cook", dept: "BOH" },
    "Sun 3/22": null,
  },
  "Kevin Lee": {
    "Mon 3/16": { time: "11:00-19:00", role: "Server", dept: "FOH" },
    "Tue 3/17": { time: "11:00-17:00", role: "Server", dept: "FOH" },
    "Wed 3/18": null,
    "Thu 3/19": { time: "3:00-10:00", role: "Server", dept: "FOH" },
    "Fri 3/20": { time: "4:00-11:00", role: "Server", dept: "FOH" },
    "Sat 3/21": { time: "4:00-11:00", role: "Server", dept: "FOH" },
    "Sun 3/22": { time: "11:00-18:00", role: "Server", dept: "FOH" },
  },
  "Maria Santos": {
    "Mon 3/16": null,
    "Tue 3/17": null,
    "Wed 3/18": { time: "4:00-12:00", role: "Bartender", dept: "FOH" },
    "Thu 3/19": { time: "4:00-12:00", role: "Bartender", dept: "FOH" },
    "Fri 3/20": { time: "4:00-1:00", role: "Bartender", dept: "FOH" },
    "Sat 3/21": { time: "4:00-1:00", role: "Bartender", dept: "FOH" },
    "Sun 3/22": { time: "3:00-11:00", role: "Bartender", dept: "FOH" },
  },
  "David Kim": {
    "Mon 3/16": { time: "8:00-16:00", role: "Sous Chef", dept: "BOH" },
    "Tue 3/17": { time: "8:00-16:00", role: "Sous Chef", dept: "BOH" },
    "Wed 3/18": { time: "8:00-16:00", role: "Sous Chef", dept: "BOH" },
    "Thu 3/19": { time: "8:00-16:00", role: "Sous Chef", dept: "BOH" },
    "Fri 3/20": { time: "10:00-18:00", role: "Sous Chef", dept: "BOH" },
    "Sat 3/21": null,
    "Sun 3/22": null,
  },
  "Ashley Thompson": {
    "Mon 3/16": { time: "11:00-19:00", role: "Host", dept: "FOH" },
    "Tue 3/17": { time: "11:00-17:00", role: "Host", dept: "FOH" },
    "Wed 3/18": { time: "11:00-17:00", role: "Host", dept: "FOH" },
    "Thu 3/19": { time: "4:00-10:00", role: "Host", dept: "FOH" },
    "Fri 3/20": { time: "4:00-11:00", role: "Host", dept: "FOH" },
    "Sat 3/21": { time: "4:00-11:00", role: "Host", dept: "FOH" },
    "Sun 3/22": null,
  },
  "Robert Chen": {
    "Mon 3/16": { time: "9:00-17:00", role: "Dishwasher", dept: "BOH" },
    "Tue 3/17": { time: "9:00-17:00", role: "Dishwasher", dept: "BOH" },
    "Wed 3/18": null,
    "Thu 3/19": { time: "1:00-9:00", role: "Dishwasher", dept: "BOH" },
    "Fri 3/20": { time: "3:00-11:00", role: "Dishwasher", dept: "BOH" },
    "Sat 3/21": { time: "3:00-11:00", role: "Dishwasher", dept: "BOH" },
    "Sun 3/22": { time: "12:00-8:00", role: "Dishwasher", dept: "BOH" },
  },
};

const reportRows = [
  { dept: "FOH", job: "Server", scheduled: 88, actual: 92, variance: "+4h", suggestion: "Trim Tuesday lunch by 1 server" },
  { dept: "FOH", job: "Host", scheduled: 40, actual: 38, variance: "-2h", suggestion: "Maintain current staffing" },
  { dept: "BOH", job: "Line Cook", scheduled: 64, actual: 66, variance: "+2h", suggestion: "Add Friday prep block" },
  { dept: "BOH", job: "Dishwasher", scheduled: 32, actual: 34, variance: "+2h", suggestion: "Shift 1 hour from Mon to Sat" },
];

const deptColors: Record<string, string> = {
  FOH: "bg-blue-50 border-blue-200 text-blue-800",
  BOH: "bg-green-50 border-green-200 text-green-800",
};

export default function SchedulerPage() {
  const [publishDialogOpen, setPublishDialogOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Labor Scheduler</h1>
          <p className="text-muted-foreground">
            Schedule labor up to 4 weeks out using AI-generated templates,
            schedule filters, and publish controls.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline">
            <Sparkles className="mr-2 h-4 w-4" />
            Generate AI Template
          </Button>
          <Dialog open={publishDialogOpen} onOpenChange={setPublishDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Send className="mr-2 h-4 w-4" />
                Publish Schedule
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-xl">
              <DialogHeader>
                <DialogTitle>Pre-Publish Override Report</DialogTitle>
              </DialogHeader>
              <div className="space-y-3">
                <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                  Friday 5 PM to 8 PM is scheduled 18 labor hours above the AI optimal target.
                </div>
                <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800">
                  Saturday BOH prep labor is under-scheduled by 6 hours for projected cover count.
                </div>
                <div className="rounded-lg border p-4 text-sm">
                  Publishing will email each employee their schedule. Managers can still override
                  the AI recommendation, but the decision will be logged for accountability.
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setPublishDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setPublishDialogOpen(false)}>
                  Force Override and Publish
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Alert className="border-blue-200 bg-blue-50">
        <Sparkles className="h-4 w-4 text-blue-600" />
        <AlertTitle>AI Schedule Recommendation</AlertTitle>
        <AlertDescription>
          Based on actual trend information, minimum baseline labor, and incremental hourly revenue,
          add one BOH prep block for Friday and remove one FOH lunch block on Tuesday.
        </AlertDescription>
      </Alert>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-semibold">Week 12: Mar 16 - 22, 2026</span>
          <Button variant="outline" size="icon">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <Select defaultValue="all">
            <SelectTrigger className="w-40">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              <SelectItem value="FOH">FOH</SelectItem>
              <SelectItem value="BOH">BOH</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Job" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Jobs</SelectItem>
              <SelectItem value="server">Server</SelectItem>
              <SelectItem value="line-cook">Line Cook</SelectItem>
              <SelectItem value="host">Host</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="4w">
            <SelectTrigger className="w-40">
              <CalendarRange className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Horizon" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1w">1 Week</SelectItem>
              <SelectItem value="2w">2 Weeks</SelectItem>
              <SelectItem value="4w">4 Weeks</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs defaultValue="scheduler">
        <TabsList>
          <TabsTrigger value="scheduler">Scheduler</TabsTrigger>
          <TabsTrigger value="reports">Report Tab</TabsTrigger>
        </TabsList>

        <TabsContent value="scheduler" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-[280px_1fr_280px]">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">AI Shift Templates</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {aiTemplates.map((template) => (
                  <div
                    key={template.label}
                    className={cn(
                      "rounded-lg border p-3 text-sm",
                      deptColors[template.dept]
                    )}
                  >
                    <div className="flex items-start gap-2">
                      <GripVertical className="mt-0.5 h-4 w-4 opacity-60" />
                      <div>
                        <p className="font-medium">{template.label}</p>
                        <p className="text-xs opacity-80">
                          {template.time} · {template.role}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                <p className="text-xs text-muted-foreground">
                  The PRD calls for drag-and-drop scheduling from AI-generated templates. This UI
                  shows the template pool and target schedule grid.
                </p>
              </CardContent>
            </Card>

            <div className="overflow-x-auto rounded-md border">
              <table className="w-full min-w-[980px]">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="sticky left-0 z-10 w-44 bg-muted/50 px-4 py-3 text-left text-sm font-semibold">
                      Employee / Job
                    </th>
                    {days.map((day) => (
                      <th key={day} className="w-28 px-2 py-3 text-center text-sm font-semibold">
                        {day}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee.name} className="border-b">
                      <td className="sticky left-0 z-10 bg-background px-4 py-3">
                        <p className="text-sm font-medium">{employee.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {employee.role} · {employee.dept}
                        </p>
                      </td>
                      {days.map((day) => {
                        const shift = scheduleGrid[employee.name][day];
                        return (
                          <td key={day} className="px-1 py-1">
                            {shift ? (
                              <div
                                className={cn(
                                  "rounded border px-2 py-2 text-center text-xs",
                                  deptColors[shift.dept]
                                )}
                              >
                                <p className="font-medium">{shift.time}</p>
                                <p className="text-[10px] opacity-80">{shift.role}</p>
                              </div>
                            ) : (
                              <div className="h-12 rounded border border-dashed border-muted-foreground/25 bg-muted/20" />
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Scheduled vs Budget</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">342h</p>
                  <p className="text-xs text-muted-foreground">Budget target: 350h</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Labor Cost vs Forecast</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">$6,840</p>
                  <p className="text-xs text-muted-foreground">Budget target: $7,000</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Projected SPLH</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">$44.2</p>
                  <p className="text-xs text-yellow-700">Below $45.0 target</p>
                </CardContent>
              </Card>
              <Card className="border-red-200">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                    Overtime Risks
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {[
                    { name: "J. Martinez", hours: "38h / 40h" },
                    { name: "K. Lee", hours: "37h / 40h" },
                    { name: "M. Santos", hours: "36h / 40h" },
                  ].map((risk) => (
                    <div key={risk.name} className="flex justify-between text-sm">
                      <span>{risk.name}</span>
                      <Badge variant="destructive" className="text-xs">
                        {risk.hours}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle>Labor Summary Report - Scheduled vs Actual</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Department</TableHead>
                    <TableHead>Job Code</TableHead>
                    <TableHead className="text-right">Scheduled</TableHead>
                    <TableHead className="text-right">Actual</TableHead>
                    <TableHead className="text-right">Variance</TableHead>
                    <TableHead>AI Suggestion</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reportRows.map((row) => (
                    <TableRow key={`${row.dept}-${row.job}`}>
                      <TableCell>
                        <Badge variant={row.dept === "FOH" ? "default" : "success"}>
                          {row.dept}
                        </Badge>
                      </TableCell>
                      <TableCell>{row.job}</TableCell>
                      <TableCell className="text-right">{row.scheduled}h</TableCell>
                      <TableCell className="text-right">{row.actual}h</TableCell>
                      <TableCell className="text-right">{row.variance}</TableCell>
                      <TableCell>{row.suggestion}</TableCell>
                    </TableRow>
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
