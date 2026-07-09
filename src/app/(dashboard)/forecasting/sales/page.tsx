"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  CalendarRange,
  DollarSign,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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
import { mockSalesData } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const chartData = mockSalesData.map((d) => ({
  date: d.date.slice(5),
  actual: d.actual,
  forecast: d.forecast,
  lower: d.lower_bound,
  upper: d.upper_bound,
}));

const trendViews = ["6W", "TTM", "PTD", "YTD", "QTD"] as const;
const granularities = ["daily", "weekly", "monthly"] as const;

const staffingPlan = [
  {
    interval: "Mon 3/16",
    projectedSales: 11200,
    reservations: 74,
    covers: 156,
    scheduledHours: 250,
    laborCost: 4200,
    splh: 44.8,
    overtimeRisk: "Low",
    targetLaborPct: 28,
    actualLaborPct: 26.4,
  },
  {
    interval: "Tue 3/17",
    projectedSales: 9800,
    reservations: 61,
    covers: 132,
    scheduledHours: 232,
    laborCost: 3950,
    splh: 42.2,
    overtimeRisk: "Medium",
    targetLaborPct: 28,
    actualLaborPct: 29.1,
  },
  {
    interval: "Wed 3/18",
    projectedSales: 10400,
    reservations: 66,
    covers: 138,
    scheduledHours: 236,
    laborCost: 4010,
    splh: 44.1,
    overtimeRisk: "Low",
    targetLaborPct: 28,
    actualLaborPct: 28.5,
  },
  {
    interval: "Thu 3/19",
    projectedSales: 11800,
    reservations: 72,
    covers: 148,
    scheduledHours: 258,
    laborCost: 4385,
    splh: 45.7,
    overtimeRisk: "Low",
    targetLaborPct: 28,
    actualLaborPct: 27.6,
  },
  {
    interval: "Fri 3/20",
    projectedSales: 14200,
    reservations: 88,
    covers: 186,
    scheduledHours: 314,
    laborCost: 5780,
    splh: 45.2,
    overtimeRisk: "High",
    targetLaborPct: 28,
    actualLaborPct: 30.5,
  },
  {
    interval: "Sat 3/21",
    projectedSales: 15600,
    reservations: 97,
    covers: 208,
    scheduledHours: 340,
    laborCost: 6290,
    splh: 45.9,
    overtimeRisk: "High",
    targetLaborPct: 28,
    actualLaborPct: 30.2,
  },
  {
    interval: "Sun 3/22",
    projectedSales: 13400,
    reservations: 81,
    covers: 170,
    scheduledHours: 286,
    laborCost: 5040,
    splh: 46.9,
    overtimeRisk: "Medium",
    targetLaborPct: 28,
    actualLaborPct: 28.7,
  },
];

const splhSummary = [
  {
    label: "Daily SPLH",
    value: "$44.8",
    benchmark: "Threshold: $43.0",
    status: "healthy",
  },
  {
    label: "Weekly SPLH",
    value: "$45.0",
    benchmark: "Target: $45.5",
    status: "watch",
  },
  {
    label: "Monthly SPLH",
    value: "$46.2",
    benchmark: "Target: $45.0",
    status: "healthy",
  },
];

const alerts = [
  {
    title: "Overtime threshold risk on Friday and Saturday",
    description:
      "The current staffing plan pushes 4 FOH team members over the 38-hour threshold if no adjustments are made.",
    variant: "warning" as const,
  },
  {
    title: "SPLH below threshold on Tuesday lunch",
    description:
      "Projected SPLH falls to $42.2 versus the configured floor of $43.0. AI suggests removing 1 FOH shift block from 12 PM to 3 PM.",
    variant: "warning" as const,
  },
  {
    title: "Budget target maintained for 5 of 7 forecasted days",
    description:
      "Weekend labor cost runs above the labor budget target due to higher forecasted guest traffic and table turns.",
    variant: "default" as const,
  },
];

const forecastAdjustments = [
  { date: "Mon 3/16", reservations: 74, guestsPerReservation: 2.1, aiSales: 11200, finalSales: 11200 },
  { date: "Tue 3/17", reservations: 61, guestsPerReservation: 2.2, aiSales: 9800, finalSales: 9800 },
  { date: "Wed 3/18", reservations: 66, guestsPerReservation: 2.1, aiSales: 10400, finalSales: 10400 },
  { date: "Thu 3/19", reservations: 72, guestsPerReservation: 2.1, aiSales: 11800, finalSales: 11800 },
  { date: "Fri 3/20", reservations: 88, guestsPerReservation: 2.1, aiSales: 14200, finalSales: 14200 },
  { date: "Sat 3/21", reservations: 97, guestsPerReservation: 2.1, aiSales: 15600, finalSales: 15600 },
  { date: "Sun 3/22", reservations: 81, guestsPerReservation: 2.1, aiSales: 13400, finalSales: 13400 },
];

function getRiskBadge(risk: string) {
  if (risk === "High") return <Badge variant="destructive">High</Badge>;
  if (risk === "Medium") return <Badge variant="warning">Medium</Badge>;
  return <Badge variant="success">Low</Badge>;
}

function getStatusTone(status: string) {
  if (status === "healthy") return "text-green-600";
  if (status === "watch") return "text-amber-600";
  return "text-red-600";
}

export default function SalesForecastingPage() {
  const [trendView, setTrendView] =
    useState<(typeof trendViews)[number]>("6W");
  const [granularity, setGranularity] =
    useState<(typeof granularities)[number]>("daily");

  const totalProjectedSales = staffingPlan.reduce(
    (sum, row) => sum + row.projectedSales,
    0
  );
  const totalReservations = staffingPlan.reduce(
    (sum, row) => sum + row.reservations,
    0
  );
  const totalCovers = staffingPlan.reduce((sum, row) => sum + row.covers, 0);
  const averageGuestsPerReservation = totalCovers / totalReservations;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Sales Forecasting
          </h1>
          <p className="text-muted-foreground">
            AI-assisted forecasting for reservations, sales, staffing, and SPLH
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline">Export Forecast</Button>
          <Button>
            <Sparkles className="mr-2 h-4 w-4" />
            Generate AI Forecast
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Forecast Inputs</CardTitle>
          <CardDescription>
            Configure the planning horizon, staffing ratios, thresholds, and
            budget targets used by the AI agent.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <div className="space-y-2">
            <p className="text-sm font-medium">Forecast Duration</p>
            <Select defaultValue="2w">
              <SelectTrigger>
                <SelectValue placeholder="Select forecast duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3d">1-3 Days</SelectItem>
                <SelectItem value="2w">1-2 Weeks</SelectItem>
                <SelectItem value="1m">Next Month</SelectItem>
                <SelectItem value="1q">Next Quarter</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium">Historical Duration</p>
            <Select defaultValue="6w">
              <SelectTrigger>
                <SelectValue placeholder="Select lookback window" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="6w">6 Weeks</SelectItem>
                <SelectItem value="ttm">Trailing Twelve Months</SelectItem>
                <SelectItem value="ptd">Period to Date</SelectItem>
                <SelectItem value="ytd">Year to Date</SelectItem>
                <SelectItem value="qtd">Quarter to Date</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium">Location</p>
            <Select defaultValue="all">
              <SelectTrigger>
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="loc1">Downtown Flagship</SelectItem>
                <SelectItem value="loc2">Midtown Express</SelectItem>
                <SelectItem value="loc3">Brooklyn Heights</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium">Tables per Staff Member</p>
            <Input defaultValue="4" />
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium">Guests per Staff Member</p>
            <Input defaultValue="22" />
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium">Overtime Threshold (hours)</p>
            <Input defaultValue="38" />
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium">Budget Labor % Target</p>
            <Input defaultValue="28" />
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium">Minimum SPLH Threshold</p>
            <Input defaultValue="43" />
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium">AI Notes / Business Events</p>
            <Input placeholder="Concert nearby, private event, cancellations..." />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 p-6">
            <div className="rounded-lg bg-blue-100 p-2">
              <CalendarRange className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Forecasted Reservations
              </p>
              <p className="text-2xl font-bold">{totalReservations}</p>
              <p className="text-xs text-muted-foreground">Next 7 days</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-6">
            <div className="rounded-lg bg-violet-100 p-2">
              <Users className="h-5 w-5 text-violet-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Guests / Reservation
              </p>
              <p className="text-2xl font-bold">
                {averageGuestsPerReservation.toFixed(1)}
              </p>
              <p className="text-xs text-muted-foreground">
                Based on AI mix model
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-6">
            <div className="rounded-lg bg-emerald-100 p-2">
              <DollarSign className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Sales Forecast
              </p>
              <p className="text-2xl font-bold">
                ${totalProjectedSales.toLocaleString()}
              </p>
              <p className="text-xs text-green-600">+3.8% vs prior forecast</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-6">
            <div className="rounded-lg bg-amber-100 p-2">
              <TrendingUp className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                AI Staffing Hours
              </p>
              <p className="text-2xl font-bold">
                {staffingPlan
                  .reduce((sum, row) => sum + row.scheduledHours, 0)
                  .toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">
                Generated to ratio + budget targets
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {splhSummary.map((item) => (
          <Card key={item.label}>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">{item.label}</p>
              <p
                className={cn(
                  "mt-2 text-3xl font-bold",
                  getStatusTone(item.status)
                )}
              >
                {item.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {item.benchmark}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="space-y-3">
        {alerts.map((item) => (
          <Alert
            key={item.title}
            className={cn(
              item.variant === "warning" &&
                "border-yellow-200 bg-yellow-50 text-yellow-800",
              item.variant === "default" && "bg-muted/50"
            )}
          >
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>{item.title}</AlertTitle>
            <AlertDescription>{item.description}</AlertDescription>
          </Alert>
        ))}
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <CardTitle>Sales Trend</CardTitle>
            <CardDescription>
              Actual versus forecast with trend views required by the PRD
            </CardDescription>
          </div>
          <div className="flex flex-wrap gap-2">
            {trendViews.map((view) => (
              <Button
                key={view}
                size="sm"
                variant={trendView === view ? "default" : "outline"}
                onClick={() => setTrendView(view)}
              >
                {view}
              </Button>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex flex-wrap gap-2">
            {granularities.map((value) => (
              <Button
                key={value}
                size="sm"
                variant={granularity === value ? "default" : "outline"}
                onClick={() => setGranularity(value)}
                className="capitalize"
              >
                {value}
              </Button>
            ))}
          </div>
          <ResponsiveContainer width="100%" height={380}>
            <ComposedChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis
                tickFormatter={(v) => `$${(Number(v) / 1000).toFixed(0)}k`}
                tick={{ fontSize: 12 }}
              />
              <Tooltip
                formatter={(value) => [`$${Number(value).toLocaleString()}`, ""]}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="upper"
                stackId="band"
                fill="#e2e8f0"
                stroke="none"
                name="Upper Bound"
              />
              <Area
                type="monotone"
                dataKey="lower"
                stackId="band"
                fill="#ffffff"
                stroke="none"
                name="Lower Bound"
              />
              <Area
                type="monotone"
                dataKey="actual"
                fill="hsl(221 83% 53% / 0.15)"
                stroke="hsl(221 83% 53%)"
                strokeWidth={2}
                name="Actual"
              />
              <Line
                type="monotone"
                dataKey="forecast"
                stroke="#f97316"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                name={`Forecast (${trendView})`}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <CardTitle>AI Staffing Schedule</CardTitle>
            <CardDescription>
              Forecast-driven staffing plan using staff-to-guest ratio,
              overtime threshold, and budget labor targets.
            </CardDescription>
          </div>
          <Badge variant="secondary">SPLH calculated daily / weekly / monthly</Badge>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Interval</TableHead>
                <TableHead className="text-right">Reservations</TableHead>
                <TableHead className="text-right">Covers</TableHead>
                <TableHead className="text-right">Sales</TableHead>
                <TableHead className="text-right">Staff Hours</TableHead>
                <TableHead className="text-right">Labor $</TableHead>
                <TableHead className="text-right">SPLH</TableHead>
                <TableHead className="text-right">Labor %</TableHead>
                <TableHead>OT Risk</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {staffingPlan.map((row) => (
                <TableRow key={row.interval}>
                  <TableCell className="font-medium">{row.interval}</TableCell>
                  <TableCell className="text-right">
                    {row.reservations}
                  </TableCell>
                  <TableCell className="text-right">{row.covers}</TableCell>
                  <TableCell className="text-right font-medium">
                    ${row.projectedSales.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">
                    {row.scheduledHours}
                  </TableCell>
                  <TableCell className="text-right">
                    ${row.laborCost.toLocaleString()}
                  </TableCell>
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
                      row.actualLaborPct > row.targetLaborPct
                        ? "text-red-600"
                        : "text-green-600"
                    )}
                  >
                    {row.actualLaborPct.toFixed(1)}%
                  </TableCell>
                  <TableCell>{getRiskBadge(row.overtimeRisk)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Forecast Modification</CardTitle>
            <CardDescription>
              Review AI assumptions for reservations, individuals per reservation,
              and final sales forecast before posting.
            </CardDescription>
          </div>
          <Button size="sm">Post Forecast</Button>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Day</TableHead>
                <TableHead className="text-right">Reservations</TableHead>
                <TableHead className="text-right">Guests / Res</TableHead>
                <TableHead className="text-right">AI Sales</TableHead>
                <TableHead className="text-right">Manual Override</TableHead>
                <TableHead className="text-right">Final Sales</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {forecastAdjustments.map((row) => (
                <TableRow key={row.date}>
                  <TableCell className="font-medium">{row.date}</TableCell>
                  <TableCell className="text-right">
                    {row.reservations}
                  </TableCell>
                  <TableCell className="text-right">
                    {row.guestsPerReservation.toFixed(1)}
                  </TableCell>
                  <TableCell className="text-right">
                    ${row.aiSales.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <Input
                      type="number"
                      className="ml-auto w-28 text-right"
                      placeholder="—"
                    />
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    ${row.finalSales.toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
