"use client";

import { Download, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

const summaryData = [
  { dept: "FOH", job: "Server", byDay: "Mon-Sun", scheduled: 88, actual: 92, variance: 4, pct: 4.5, suggestion: "Trim Tue lunch by 1 server" },
  { dept: "FOH", job: "Host", byDay: "Mon-Sun", scheduled: 40, actual: 38, variance: -2, pct: -5.0, suggestion: "Maintain schedule" },
  { dept: "BOH", job: "Line Cook", byDay: "Mon-Sun", scheduled: 64, actual: 66, variance: 2, pct: 3.1, suggestion: "Shift prep to Friday" },
  { dept: "BOH", job: "Dishwasher", byDay: "Mon-Sun", scheduled: 32, actual: 34, variance: 2, pct: 6.3, suggestion: "Add Sat close support" },
];

const hourlyData = Array.from({ length: 16 }, (_, index) => {
  const hour = index + 7;
  return {
    hour: `${hour}:00`,
    mon: Math.floor(Math.random() * 6 + 2),
    tue: Math.floor(Math.random() * 6 + 2),
    wed: Math.floor(Math.random() * 6 + 2),
    thu: Math.floor(Math.random() * 6 + 2),
    fri: Math.floor(Math.random() * 8 + 3),
    sat: Math.floor(Math.random() * 10 + 4),
    sun: Math.floor(Math.random() * 7 + 3),
  };
});

const punchData = [
  { employee: "James Martinez", date: "03/16", scheduled: "10:00-18:00", actual: "10:02-18:15", violation: "No" },
  { employee: "Kevin Lee", date: "03/16", scheduled: "11:00-20:00", actual: "11:05-20:32", violation: "Late Out" },
  { employee: "Maria Santos", date: "03/16", scheduled: "16:00-00:00", actual: "15:55-00:18", violation: "Late Out" },
  { employee: "Ashley Thompson", date: "03/16", scheduled: "11:00-19:00", actual: "11:10-19:00", violation: "Late In" },
];

export default function LaborReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Labor Reports</h1>
          <p className="text-muted-foreground">
            Scheduled vs actual, labor by hour, punch details, violations trend,
            and AI-generated operational suggestions.
          </p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Reports
        </Button>
      </div>

      <Tabs defaultValue="summary">
        <TabsList>
          <TabsTrigger value="summary">Labor Summary Report</TabsTrigger>
          <TabsTrigger value="hourly">Labor by Hour / Half Hour</TabsTrigger>
          <TabsTrigger value="punch">Punch Details</TabsTrigger>
          <TabsTrigger value="violations">Violations Trend</TabsTrigger>
        </TabsList>

        <TabsContent value="summary">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Scheduled vs Actual by Department and Job Code</CardTitle>
              <Badge variant="secondary">
                <Sparkles className="mr-1 h-3 w-3" />
                AI Suggestion Included
              </Badge>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Department</TableHead>
                    <TableHead>Job Code</TableHead>
                    <TableHead>By Day</TableHead>
                    <TableHead className="text-right">Scheduled</TableHead>
                    <TableHead className="text-right">Actual</TableHead>
                    <TableHead className="text-right">Variance</TableHead>
                    <TableHead className="text-right">Variance %</TableHead>
                    <TableHead>AI Suggestion</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {summaryData.map((row) => (
                    <TableRow key={`${row.dept}-${row.job}`}>
                      <TableCell>
                        <Badge variant={row.dept === "FOH" ? "default" : "success"}>
                          {row.dept}
                        </Badge>
                      </TableCell>
                      <TableCell>{row.job}</TableCell>
                      <TableCell>{row.byDay}</TableCell>
                      <TableCell className="text-right">{row.scheduled}h</TableCell>
                      <TableCell className="text-right">{row.actual}h</TableCell>
                      <TableCell
                        className={cn(
                          "text-right font-medium",
                          row.variance > 0 ? "text-red-600" : "text-green-600"
                        )}
                      >
                        {row.variance > 0 ? "+" : ""}
                        {row.variance}h
                      </TableCell>
                      <TableCell
                        className={cn(
                          "text-right",
                          row.pct > 0 ? "text-red-600" : "text-green-600"
                        )}
                      >
                        {row.pct > 0 ? "+" : ""}
                        {row.pct}%
                      </TableCell>
                      <TableCell>{row.suggestion}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="hourly">
          <Card>
            <CardHeader>
              <CardTitle>Labor by Hour / Half Hour by Day</CardTitle>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Hour</TableHead>
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                      <TableHead key={day} className="text-center">
                        {day}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {hourlyData.map((row) => (
                    <TableRow key={row.hour}>
                      <TableCell className="font-mono text-sm">{row.hour}</TableCell>
                      {[row.mon, row.tue, row.wed, row.thu, row.fri, row.sat, row.sun].map(
                        (value, index) => (
                          <TableCell key={index} className="text-center">
                            <div
                              className={cn(
                                "mx-auto w-8 rounded px-1 py-0.5 text-xs font-medium",
                                value >= 8
                                  ? "bg-red-100 text-red-700"
                                  : value >= 5
                                    ? "bg-yellow-100 text-yellow-700"
                                    : "bg-green-100 text-green-700"
                              )}
                            >
                              {value}
                            </div>
                          </TableCell>
                        )
                      )}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="punch">
          <Card>
            <CardHeader>
              <CardTitle>Punch Details - AI Highlighted Violations</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Scheduled</TableHead>
                    <TableHead>Actual</TableHead>
                    <TableHead>Violation</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {punchData.map((row) => (
                    <TableRow key={`${row.employee}-${row.date}`}>
                      <TableCell className="font-medium">{row.employee}</TableCell>
                      <TableCell>{row.date}</TableCell>
                      <TableCell className="font-mono text-sm">{row.scheduled}</TableCell>
                      <TableCell className="font-mono text-sm">{row.actual}</TableCell>
                      <TableCell>
                        {row.violation === "No" ? (
                          <Badge variant="success">OK</Badge>
                        ) : (
                          <Badge variant="destructive">{row.violation}</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="violations">
          <Card>
            <CardHeader>
              <CardTitle>Violations Trend Report - 6 Week View</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead className="text-center">W6</TableHead>
                    <TableHead className="text-center">W7</TableHead>
                    <TableHead className="text-center">W8</TableHead>
                    <TableHead className="text-center">W9</TableHead>
                    <TableHead className="text-center">W10</TableHead>
                    <TableHead className="text-center">W11</TableHead>
                    <TableHead className="text-center">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { name: "K. Lee", weeks: [1, 0, 2, 1, 0, 1], total: 5 },
                    { name: "M. Santos", weeks: [0, 1, 1, 0, 1, 1], total: 4 },
                    { name: "A. Thompson", weeks: [0, 0, 1, 1, 1, 0], total: 3 },
                    { name: "J. Martinez", weeks: [0, 0, 0, 1, 0, 0], total: 1 },
                  ].map((row) => (
                    <TableRow key={row.name}>
                      <TableCell className="font-medium">{row.name}</TableCell>
                      {row.weeks.map((value, index) => (
                        <TableCell key={index} className="text-center">
                          {value > 0 ? (
                            <Badge variant="destructive" className="text-xs">
                              {value}
                            </Badge>
                          ) : (
                            <span className="text-muted-foreground">0</span>
                          )}
                        </TableCell>
                      ))}
                      <TableCell className="text-center font-bold">{row.total}</TableCell>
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
