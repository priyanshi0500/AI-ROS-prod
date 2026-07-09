"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Sparkles,
  Clock,
  DollarSign,
  FileText,
  AlertCircle,
  ChevronRight,
  Users,
  BarChart3,
  Activity,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
  mockAlerts,
  mockKPIs,
  mockSalesData,
  mockPLData,
  mockInvoices,
} from "@/lib/mock-data";

// ---------- Schedule preview mock data ----------
const schedulePreviewData = [
  { day: "Mon", date: "3/10", scheduled: 142, needed: 138 },
  { day: "Tue", date: "3/11", scheduled: 118, needed: 124 },
  { day: "Wed", date: "3/12", scheduled: 120, needed: 126 },
  { day: "Thu", date: "3/13", scheduled: 135, needed: 132 },
  { day: "Fri", date: "3/14", scheduled: 160, needed: 155 },
  { day: "Sat", date: "3/15", scheduled: 172, needed: 170 },
  { day: "Sun", date: "3/16", scheduled: 148, needed: 145 },
];

// ---------- Alert icon helper ----------
function getAlertIcon(type: string) {
  switch (type) {
    case "overtime_risk":
      return <Clock className="h-4 w-4" />;
    case "revenue_shortfall":
      return <DollarSign className="h-4 w-4" />;
    case "splh_below":
      return <Activity className="h-4 w-4" />;
    case "invoice_attention":
      return <FileText className="h-4 w-4" />;
    default:
      return <AlertCircle className="h-4 w-4" />;
  }
}

function getSeverityColor(severity: string) {
  switch (severity) {
    case "critical":
      return "border-l-red-500 bg-red-500/5";
    case "warning":
      return "border-l-amber-500 bg-amber-500/5";
    case "info":
      return "border-l-blue-500 bg-blue-500/5";
    default:
      return "border-l-muted";
  }
}

function getSeverityIconColor(severity: string) {
  switch (severity) {
    case "critical":
      return "text-red-500";
    case "warning":
      return "text-amber-500";
    case "info":
      return "text-blue-500";
    default:
      return "text-muted-foreground";
  }
}

// ---------- Invoice queue counts ----------
const waitingApproval = mockInvoices.filter((i) => i.status === "waiting_approval").length;
const waitingReview = mockInvoices.filter((i) => i.status === "waiting_review").length;
const exceptions = mockInvoices.filter((i) => i.status === "exception").length;

// ---------- P&L grouping ----------
const plCategories = Array.from(new Set(mockPLData.map((r) => r.category)));

function getCategoryTotals(category: string) {
  const rows = mockPLData.filter((r) => r.category === category);
  const actual = rows.reduce((s, r) => s + r.actual, 0);
  const budget = rows.reduce((s, r) => s + r.budget, 0);
  const variance = rows.reduce((s, r) => s + r.variance, 0);
  const variancePct = budget !== 0 ? (variance / Math.abs(budget)) * 100 : 0;
  return { actual, budget, variance, variancePct };
}

// ---------- Page component ----------
export default function DashboardPage() {
  const [salesPeriod, setSalesPeriod] = useState<string>("6W");

  const formatTimestamp = (ts: string) => {
    const d = new Date(ts);
    return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });
  };

  const formatCurrency = (n: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);

  const formatPct = (n: number) => `${n >= 0 ? "+" : ""}${n.toFixed(1)}%`;

  return (
    <div className="space-y-6 p-6">
      {/* Page heading */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Real-time overview across all locations
          </p>
        </div>
        <Badge variant="outline" className="text-xs">
          Live &mdash; {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
        </Badge>
      </div>

      {/* ---- Alert Bar ---- */}
      <div className="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1">
        {mockAlerts.map((alert) => (
          <Link key={alert.id} href={alert.link} className="flex-shrink-0">
            <Card
              className={cn(
                "w-[320px] border-l-4 transition-shadow hover:shadow-md cursor-pointer",
                getSeverityColor(alert.severity)
              )}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className={cn("mt-0.5", getSeverityIconColor(alert.severity))}>
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold truncate">{alert.title}</p>
                      <span className="text-[11px] text-muted-foreground whitespace-nowrap">
                        {formatTimestamp(alert.timestamp)}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {alert.description}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground/50 flex-shrink-0 mt-0.5" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* ---- KPI Cards Row ---- */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {mockKPIs.map((kpi, idx) => {
          const isPositiveGood =
            kpi.title === "SPLH" ||
            kpi.title === "Controllable Profit" ||
            kpi.title === "4-Wall EBITDA" ||
            kpi.title === "Today's Sales";
          const isUp = kpi.change > 0;
          const isGood = isPositiveGood ? isUp : !isUp;
          return (
            <Card key={idx}>
              <CardContent className="p-4">
                <p className="text-xs font-medium text-muted-foreground">{kpi.title}</p>
                <p className="text-2xl font-bold mt-1">{kpi.value}</p>
                <div className="flex items-center gap-1 mt-2">
                  {isUp ? (
                    <TrendingUp className={cn("h-3.5 w-3.5", isGood ? "text-green-600" : "text-red-600")} />
                  ) : (
                    <TrendingDown className={cn("h-3.5 w-3.5", isGood ? "text-green-600" : "text-red-600")} />
                  )}
                  <span className={cn("text-xs font-medium", isGood ? "text-green-600" : "text-red-600")}>
                    {kpi.change > 0 ? "+" : ""}
                    {kpi.change}%
                  </span>
                  <span className="text-[11px] text-muted-foreground">{kpi.changeLabel}</span>
                </div>
                {kpi.target && (
                  <p className="text-[11px] text-muted-foreground mt-1">Target: {kpi.target}</p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* ---- Sales Trend + AI Narrative ---- */}
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
        {/* Sales Trend Chart (70%) */}
        <Card className="lg:col-span-7">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Sales Trend</CardTitle>
                <CardDescription>Actual vs forecast with confidence band</CardDescription>
              </div>
              <div className="flex gap-1">
                {["6W", "TTM", "PTD", "YTD"].map((period) => (
                  <Button
                    key={period}
                    variant={salesPeriod === period ? "default" : "outline"}
                    size="sm"
                    className="h-7 px-2.5 text-xs"
                    onClick={() => setSalesPeriod(period)}
                  >
                    {period}
                  </Button>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={mockSalesData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(220 70% 55%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(220 70% 55%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11 }}
                  tickFormatter={(v) => {
                    const d = new Date(String(v));
                    return `${d.getMonth() + 1}/${d.getDate()}`;
                  }}
                  className="text-muted-foreground"
                />
                <YAxis
                  tick={{ fontSize: 11 }}
                  tickFormatter={(v) => `$${(Number(v) / 1000).toFixed(0)}k`}
                  className="text-muted-foreground"
                />
                <RechartsTooltip
                  formatter={(value) => [`$${Number(value).toLocaleString()}`, ""]}
                  labelFormatter={(label) => new Date(String(label)).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                />
                {/* Confidence band */}
                <Area
                  type="monotone"
                  dataKey="upper_bound"
                  stroke="none"
                  fill="hsl(30 80% 55%)"
                  fillOpacity={0.08}
                  stackId="band"
                  name="Upper Bound"
                />
                <Area
                  type="monotone"
                  dataKey="lower_bound"
                  stroke="none"
                  fill="hsl(0 0% 100%)"
                  fillOpacity={0}
                  stackId="band"
                  name="Lower Bound"
                />
                {/* Forecast line */}
                <Area
                  type="monotone"
                  dataKey="forecast"
                  stroke="hsl(30 80% 55%)"
                  strokeWidth={2}
                  strokeDasharray="6 3"
                  fill="none"
                  name="Forecast"
                />
                {/* Actual area */}
                <Area
                  type="monotone"
                  dataKey="actual"
                  stroke="hsl(220 70% 55%)"
                  strokeWidth={2}
                  fill="url(#colorActual)"
                  name="Actual"
                  connectNulls={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* AI Performance Narrative (30%) */}
        <Card className="lg:col-span-3">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-amber-500" />
                <CardTitle className="text-lg">AI Performance Narrative</CardTitle>
              </div>
              <Button variant="outline" size="sm" className="gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                Refresh Insight
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Revenue is tracking 3.2% above forecast for the current period, driven by strong
              weekend performance. However, Midtown Express SPLH ($38.50) is below the $42.00
              threshold &mdash; consider reducing Tuesday lunch FOH coverage by 1 server. Food
              COGS trending 1.7% above budget; review Sysco pricing on produce items. Overall
              controllable profit at 18.4% exceeds the 17.8% target.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* ---- Two Column: P&L + Schedule/Invoices ---- */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* P&L Summary (wider) */}
        <Card className="lg:col-span-3">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">P&amp;L Summary</CardTitle>
            <CardDescription>Current period performance vs budget</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Line Item</TableHead>
                  <TableHead className="text-right">Actual ($)</TableHead>
                  <TableHead className="text-right">Budget ($)</TableHead>
                  <TableHead className="text-right">Variance ($)</TableHead>
                  <TableHead className="text-right">Variance (%)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {plCategories.map((category) => {
                  const totals = getCategoryTotals(category);
                  const rows = mockPLData.filter((r) => r.category === category);
                  const isCostCategory = category !== "Revenue";
                  return (
                    <>{/* Fragment key on category group */}
                      {/* Category header row */}
                      <TableRow key={`cat-${category}`} className="bg-muted/30">
                        <TableCell className="font-bold">{category}</TableCell>
                        <TableCell className="text-right font-bold">
                          {formatCurrency(totals.actual)}
                        </TableCell>
                        <TableCell className="text-right font-bold">
                          {formatCurrency(totals.budget)}
                        </TableCell>
                        <TableCell
                          className={cn(
                            "text-right font-bold",
                            isCostCategory
                              ? totals.variance <= 0
                                ? "text-red-600"
                                : "text-green-600"
                              : totals.variance >= 0
                              ? "text-green-600"
                              : "text-red-600"
                          )}
                        >
                          {formatCurrency(totals.variance)}
                        </TableCell>
                        <TableCell
                          className={cn(
                            "text-right font-bold",
                            isCostCategory
                              ? totals.variance <= 0
                                ? "text-red-600"
                                : "text-green-600"
                              : totals.variance >= 0
                              ? "text-green-600"
                              : "text-red-600"
                          )}
                        >
                          {formatPct(
                            isCostCategory ? totals.variancePct * -1 : totals.variancePct
                          )}
                        </TableCell>
                      </TableRow>
                      {/* Line item rows */}
                      {rows.map((row) => {
                        const favorable = isCostCategory
                          ? row.variance > 0
                          : row.variance >= 0;
                        const unfavorable = isCostCategory
                          ? row.variance < 0
                          : row.variance < 0;
                        return (
                          <TableRow key={row.line_item}>
                            <TableCell className="pl-6 text-muted-foreground">
                              {row.line_item}
                            </TableCell>
                            <TableCell className="text-right">
                              {formatCurrency(row.actual)}
                            </TableCell>
                            <TableCell className="text-right">
                              {formatCurrency(row.budget)}
                            </TableCell>
                            <TableCell
                              className={cn(
                                "text-right",
                                favorable && "text-green-600",
                                unfavorable && "text-red-600"
                              )}
                            >
                              {formatCurrency(row.variance)}
                            </TableCell>
                            <TableCell
                              className={cn(
                                "text-right",
                                favorable && "text-green-600",
                                unfavorable && "text-red-600"
                              )}
                            >
                              {formatPct(row.variancePct)}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Right column: Schedule Preview + Invoice Queue */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upcoming Schedule Preview */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Upcoming Schedule</CardTitle>
              <CardDescription>Next 7 days &mdash; scheduled vs needed hours</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={schedulePreviewData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 11 }}
                    className="text-muted-foreground"
                  />
                  <YAxis tick={{ fontSize: 11 }} className="text-muted-foreground" />
                  <RechartsTooltip
                    formatter={(value, name) => [`${value}h`, name]}
                  />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="scheduled" fill="hsl(220 70% 55%)" radius={[3, 3, 0, 0]} name="Scheduled" />
                  <Bar dataKey="needed" fill="hsl(220 70% 55% / 0.3)" radius={[3, 3, 0, 0]} name="Needed" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Invoice Queue Summary */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Invoice Queue</CardTitle>
              <CardDescription>Items requiring attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                <Link href="/approvals">
                  <div className="flex flex-col items-center gap-2 rounded-lg border p-4 transition-colors hover:bg-muted/50 cursor-pointer">
                    <div className="rounded-full bg-amber-500/10 p-2">
                      <Clock className="h-5 w-5 text-amber-600" />
                    </div>
                    <Badge variant="warning" className="text-lg font-bold px-3 py-0.5">
                      {waitingApproval}
                    </Badge>
                    <p className="text-[11px] text-center text-muted-foreground font-medium">
                      Waiting for Approval
                    </p>
                  </div>
                </Link>
                <Link href="/approvals">
                  <div className="flex flex-col items-center gap-2 rounded-lg border p-4 transition-colors hover:bg-muted/50 cursor-pointer">
                    <div className="rounded-full bg-blue-500/10 p-2">
                      <FileText className="h-5 w-5 text-blue-600" />
                    </div>
                    <Badge variant="default" className="text-lg font-bold px-3 py-0.5">
                      {waitingReview}
                    </Badge>
                    <p className="text-[11px] text-center text-muted-foreground font-medium">
                      Waiting for Review
                    </p>
                  </div>
                </Link>
                <Link href="/approvals">
                  <div className="flex flex-col items-center gap-2 rounded-lg border p-4 transition-colors hover:bg-muted/50 cursor-pointer">
                    <div className="rounded-full bg-red-500/10 p-2">
                      <AlertTriangle className="h-5 w-5 text-red-600" />
                    </div>
                    <Badge variant="destructive" className="text-lg font-bold px-3 py-0.5">
                      {exceptions}
                    </Badge>
                    <p className="text-[11px] text-center text-muted-foreground font-medium">
                      Exceptions
                    </p>
                  </div>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
