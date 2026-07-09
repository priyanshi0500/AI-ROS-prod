"use client";

import Link from "next/link";
import {
  AlertTriangle,
  Clock3,
  DollarSign,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

const dailySales = [
  { day: "Mon", sales: 11200, laborHours: 252, splh: 44.4, laborPct: 26.7 },
  { day: "Tue", sales: 9800, laborHours: 236, splh: 41.5, laborPct: 29.4 },
  { day: "Wed", sales: 10400, laborHours: 238, splh: 43.7, laborPct: 28.1 },
  { day: "Thu", sales: 11800, laborHours: 254, splh: 46.5, laborPct: 27.2 },
  { day: "Fri", sales: 14200, laborHours: 312, splh: 45.5, laborPct: 29.8 },
  { day: "Sat", sales: 15600, laborHours: 338, splh: 46.2, laborPct: 30.0 },
  { day: "Sun", sales: 13400, laborHours: 286, splh: 46.9, laborPct: 28.6 },
];

const laborBreakdown = [
  { dept: "FOH", regPay: 12400, otPay: 850, specialPay: 0, totalLabor: 13250, hours: 302, splh: 43.6, laborPct: 29.1 },
  { dept: "BOH", regPay: 10800, otPay: 620, specialPay: 200, totalLabor: 11620, hours: 284, splh: 47.0, laborPct: 27.4 },
  { dept: "Other", regPay: 2400, otPay: 0, specialPay: 0, totalLabor: 2400, hours: 42, splh: 59.5, laborPct: 5.4 },
];

const overtimeRisks = [
  { name: "James Martinez", role: "Line Cook", current: 38, projected: 42, link: "/labor/scheduler" },
  { name: "Kevin Lee", role: "Server", current: 37, projected: 41, link: "/labor/scheduler" },
  { name: "Maria Santos", role: "Bartender", current: 36, projected: 40.5, link: "/labor/scheduler" },
];

const nextWeekProjection = [
  { label: "Projected Sales", value: "$89,500", note: "+3.6% vs current week" },
  { label: "Projected Labor $", value: "$25,200", note: "Budget target: $24,900" },
  { label: "Projected SPLH", value: "$44.8", note: "Threshold: $43.0" },
  { label: "Projected Labor %", value: "28.2%", note: "Budget target: 28.0%" },
];

export default function LaborPage() {
  const totalSales = dailySales.reduce((sum, row) => sum + row.sales, 0);
  const totalHours = laborBreakdown.reduce((sum, row) => sum + row.hours, 0);
  const totalLaborDollars = laborBreakdown.reduce(
    (sum, row) => sum + row.totalLabor,
    0
  );
  const weeklySplh = totalSales / totalHours;
  const weeklyLaborPct = (totalLaborDollars / totalSales) * 100;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Labor Summary</h1>
          <p className="text-muted-foreground">
            Week-to-date labor, SPLH, labor %, and AI-driven next week projections
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" asChild>
            <Link href="/labor/reports">Open Report Tab</Link>
          </Button>
          <Button asChild>
            <Link href="/labor/scheduler">
              <Sparkles className="mr-2 h-4 w-4" />
              Build Schedule
            </Link>
          </Button>
        </div>
      </div>

      <Alert className="border-red-200 bg-red-50">
        <AlertTriangle className="h-4 w-4 text-red-600" />
        <AlertTitle>
          Overtime threshold alerts for {overtimeRisks.length} resources
        </AlertTitle>
        <AlertDescription>
          <div className="mt-3 flex flex-wrap gap-2">
            {overtimeRisks.map((risk) => (
              <Link key={risk.name} href={risk.link}>
                <Badge variant="destructive" className="cursor-pointer gap-1">
                  {risk.name} · {risk.role} · {risk.current}h to {risk.projected}h
                </Badge>
              </Link>
            ))}
          </div>
        </AlertDescription>
      </Alert>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 p-6">
            <div className="rounded-lg bg-blue-100 p-2">
              <DollarSign className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">WTD Sales</p>
              <p className="text-2xl font-bold">${totalSales.toLocaleString()}</p>
              <p className="text-xs text-green-600">+3.2% vs forecast</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-6">
            <div className="rounded-lg bg-emerald-100 p-2">
              <Clock3 className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Labor Hours</p>
              <p className="text-2xl font-bold">{totalHours}h</p>
              <p className="text-xs text-muted-foreground">Reg + OT + special coverage</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-yellow-500">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Weekly SPLH</p>
            <p className="text-3xl font-bold">${weeklySplh.toFixed(1)}</p>
            <p className="mt-1 text-sm text-yellow-700">
              Target: $45.0 <TrendingDown className="inline h-3 w-3" />
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Labor %</p>
            <p className="text-3xl font-bold">{weeklyLaborPct.toFixed(1)}%</p>
            <div className="mt-2">
              <Progress value={weeklyLaborPct} className="h-2" />
              <p className="mt-1 text-xs text-muted-foreground">Budget target: 28.0%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Week to Date Sales by Day</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={dailySales}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis
                  tickFormatter={(value) => `$${(Number(value) / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  formatter={(value) => [`$${Number(value).toLocaleString()}`, "Sales"]}
                />
                <Bar dataKey="sales" fill="hsl(221 83% 53%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Week to Date Labor by Department</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Department</TableHead>
                  <TableHead className="text-right">Reg Pay</TableHead>
                  <TableHead className="text-right">OT Pay</TableHead>
                  <TableHead className="text-right">Special Pay</TableHead>
                  <TableHead className="text-right">Labor $</TableHead>
                  <TableHead className="text-right">Hours</TableHead>
                  <TableHead className="text-right">SPLH</TableHead>
                  <TableHead className="text-right">Labor %</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {laborBreakdown.map((row) => (
                  <TableRow key={row.dept}>
                    <TableCell>
                      <Badge
                        variant={
                          row.dept === "FOH"
                            ? "default"
                            : row.dept === "BOH"
                              ? "success"
                              : "secondary"
                        }
                      >
                        {row.dept}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">${row.regPay.toLocaleString()}</TableCell>
                    <TableCell className="text-right">${row.otPay.toLocaleString()}</TableCell>
                    <TableCell className="text-right">${row.specialPay.toLocaleString()}</TableCell>
                    <TableCell className="text-right font-medium">
                      ${row.totalLabor.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">{row.hours}h</TableCell>
                    <TableCell className="text-right">${row.splh.toFixed(1)}</TableCell>
                    <TableCell className="text-right">{row.laborPct.toFixed(1)}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Week to Date Daily SPLH and Labor %</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Day</TableHead>
                <TableHead className="text-right">Sales</TableHead>
                <TableHead className="text-right">Labor Hours</TableHead>
                <TableHead className="text-right">SPLH</TableHead>
                <TableHead className="text-right">Labor %</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dailySales.map((row) => (
                <TableRow key={row.day}>
                  <TableCell className="font-medium">{row.day}</TableCell>
                  <TableCell className="text-right">${row.sales.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{row.laborHours}h</TableCell>
                  <TableCell
                    className={cn(
                      "text-right font-medium",
                      row.splh < 43 ? "text-red-600" : "text-green-600"
                    )}
                  >
                    ${row.splh.toFixed(1)}
                  </TableCell>
                  <TableCell
                    className={cn(
                      "text-right",
                      row.laborPct > 28 ? "text-red-600" : "text-green-600"
                    )}
                  >
                    {row.laborPct.toFixed(1)}%
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Next Week Projections
            <Badge variant="secondary">AI Generated</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {nextWeekProjection.map((item) => (
              <div key={item.label} className="rounded-lg border p-4">
                <p className="text-sm text-muted-foreground">{item.label}</p>
                <p className="mt-2 text-2xl font-bold">{item.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.note}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
            AI suggests reducing one FOH lunch block on Tuesday and adding one BOH prep
            resource on Friday afternoon to hold overtime risk while protecting weekend SPLH.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
