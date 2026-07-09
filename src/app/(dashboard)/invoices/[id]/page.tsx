"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ZoomIn,
  ZoomOut,
  RotateCw,
  FileText,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Send,
  UserPlus,
  PencilLine,
  ChevronDown,
  ChevronUp,
  Circle,
  CheckCircle,
  Clock,
  Bot,
  Eye,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { mockInvoices } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import type { Invoice } from "@/types";

const statusConfig: Record<string, { label: string; className: string }> = {
  waiting_approval: {
    label: "Waiting for Approval",
    className: "bg-blue-100 text-blue-800 hover:bg-blue-100",
  },
  waiting_review: {
    label: "Waiting for Review",
    className: "bg-yellow-100 text-yellow-800 hover:bg-yellow-100",
  },
  exception: {
    label: "Exception",
    className: "bg-red-100 text-red-800 hover:bg-red-100",
  },
  approved: {
    label: "Approved",
    className: "bg-green-100 text-green-800 hover:bg-green-100",
  },
  rejected: {
    label: "Rejected",
    className: "bg-gray-100 text-gray-800 hover:bg-gray-100",
  },
};

interface MockLineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
  costCategory: string;
  glCode: string;
}

interface AuditEvent {
  id: string;
  action: string;
  user: string;
  timestamp: string;
  icon: React.ReactNode;
  detail?: string;
}

const mockLineItems: MockLineItem[] = [
  { id: "li-1", description: "USDA Choice Beef Ribeye 12oz", quantity: 24, unitPrice: 18.50, amount: 444.00, costCategory: "Food Cost", glCode: "5010" },
  { id: "li-2", description: "Atlantic Salmon Fillet 8oz", quantity: 36, unitPrice: 12.75, amount: 459.00, costCategory: "Food Cost", glCode: "5010" },
  { id: "li-3", description: "Organic Mixed Greens 5lb", quantity: 12, unitPrice: 8.25, amount: 99.00, costCategory: "Food Cost", glCode: "5010" },
  { id: "li-4", description: "Heavy Cream Half Gallon", quantity: 8, unitPrice: 6.50, amount: 52.00, costCategory: "Food Cost", glCode: "5010" },
  { id: "li-5", description: "Delivery & Fuel Surcharge", quantity: 1, unitPrice: 45.00, amount: 45.00, costCategory: "Supplies", glCode: "6010" },
];

const costCategories = [
  "Food Cost",
  "Beverage Cost",
  "Supplies",
  "Repairs & Maintenance",
  "Utilities",
  "Marketing",
];

const glCodes = [
  { code: "5010", label: "5010 - Food Cost" },
  { code: "5020", label: "5020 - Beverage Cost" },
  { code: "6010", label: "6010 - Supplies" },
  { code: "6020", label: "6020 - R&M" },
  { code: "6030", label: "6030 - Utilities" },
  { code: "6040", label: "6040 - Marketing" },
];

const codingSummary = [
  { category: "Food Cost", glCode: "5010", amount: 1054.00, confidence: "auto" as const },
  { category: "Supplies", glCode: "6010", amount: 45.00, confidence: "manual" as const },
];

export default function InvoiceDetailPage() {
  const params = useParams();
  const invoiceId = params.id as string;

  const invoice: Invoice = useMemo(() => {
    return mockInvoices.find((inv) => inv.id === invoiceId) ?? mockInvoices[0];
  }, [invoiceId]);

  const [auditExpanded, setAuditExpanded] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(100);

  const auditTrail: AuditEvent[] = [
    {
      id: "ae-1",
      action: "Invoice Received",
      user: "System",
      timestamp: "2026-03-08T09:00:00Z",
      icon: <Circle className="h-4 w-4 text-slate-400" />,
      detail: "Invoice received via email integration from " + invoice.vendor_name,
    },
    {
      id: "ae-2",
      action: "OCR Processing Complete",
      user: "AI-ROS OCR Engine",
      timestamp: "2026-03-08T09:02:30Z",
      icon: <Bot className="h-4 w-4 text-blue-500" />,
      detail: "5 line items extracted with 98.5% confidence",
    },
    {
      id: "ae-3",
      action: "Auto-Coded",
      user: "Rules Engine",
      timestamp: "2026-03-08T09:03:00Z",
      icon: <CheckCircle className="h-4 w-4 text-green-500" />,
      detail: "Matched rule: Sysco Food Purchases (Priority 1)",
    },
    {
      id: "ae-4",
      action: "Assigned for Review",
      user: "System",
      timestamp: "2026-03-09T14:00:00Z",
      icon: <UserPlus className="h-4 w-4 text-purple-500" />,
      detail: "Assigned to " + (invoice.assigned_to ?? "Sarah Chen") + " based on location routing",
    },
    {
      id: "ae-5",
      action: "Reviewed",
      user: invoice.assigned_to ?? "Sarah Chen",
      timestamp: "2026-03-09T15:30:00Z",
      icon: <Eye className="h-4 w-4 text-indigo-500" />,
      detail: "All line items verified. Coding approved.",
    },
  ];

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTimestamp = (dateStr: string) => {
    return new Date(dateStr).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const status = statusConfig[invoice.status];
  const lineItemTotal = mockLineItems.reduce((sum, li) => sum + li.amount, 0);

  return (
    <div className="flex flex-col gap-4 p-6">
      {/* Breadcrumb & Back */}
      <div className="flex items-center gap-4">
        <Link href="/invoices">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Invoices
          </Button>
        </Link>
        <Separator orientation="vertical" className="h-6" />
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/invoices" className="hover:underline">
            Invoices
          </Link>
          <span>/</span>
          <span className="font-mono font-medium text-foreground">{invoice.id}</span>
        </div>
      </div>

      {/* Split Pane Layout */}
      <div className="flex gap-6">
        {/* Left Panel - PDF Viewer (60%) */}
        <div className="w-[60%] flex-shrink-0">
          <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-base font-medium">Invoice Document</CardTitle>
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setZoomLevel(Math.max(50, zoomLevel - 10))}
                >
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <span className="min-w-[48px] text-center text-sm text-muted-foreground">
                  {zoomLevel}%
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setZoomLevel(Math.min(200, zoomLevel + 10))}
                >
                  <ZoomIn className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8">
                  <RotateCw className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex min-h-[700px] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 bg-muted/30">
                <FileText className="mb-4 h-16 w-16 text-muted-foreground/40" />
                <p className="text-lg font-medium text-muted-foreground/60">
                  Invoice PDF Preview
                </p>
                <p className="mt-1 text-sm text-muted-foreground/40">
                  {invoice.vendor_name} - {invoice.id}
                </p>
                <p className="mt-4 text-xs text-muted-foreground/30">
                  Zoom: {zoomLevel}% | Document viewer will render here
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Panel (40%) */}
        <div className="flex w-[40%] flex-col gap-4">
          {/* Invoice Header Section */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-bold">{invoice.vendor_name}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {formatDate(invoice.invoice_date)}
                  </p>
                </div>
                <Badge className={cn("text-sm", status?.className)}>
                  {status?.label ?? invoice.status}
                </Badge>
              </div>
              <Separator className="my-4" />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium uppercase text-muted-foreground">
                    Invoice ID
                  </p>
                  <p className="mt-1 font-mono text-sm font-semibold">{invoice.id}</p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase text-muted-foreground">
                    Total Amount
                  </p>
                  <p className="mt-1 text-lg font-bold text-primary">
                    ${invoice.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase text-muted-foreground">
                    Location
                  </p>
                  <p className="mt-1 text-sm">{invoice.location}</p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase text-muted-foreground">
                    Assigned To
                  </p>
                  <p className="mt-1 text-sm">{invoice.assigned_to ?? "Unassigned"}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Line Items Table */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-medium">Line Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-xs">Description</TableHead>
                      <TableHead className="text-xs text-right w-12">Qty</TableHead>
                      <TableHead className="text-xs text-right w-20">Unit Price</TableHead>
                      <TableHead className="text-xs text-right w-20">Amount</TableHead>
                      <TableHead className="text-xs w-28">Cost Category</TableHead>
                      <TableHead className="text-xs w-32">GL Code</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockLineItems.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="text-xs font-medium">
                          {item.description}
                        </TableCell>
                        <TableCell className="text-xs text-right">{item.quantity}</TableCell>
                        <TableCell className="text-xs text-right">
                          ${item.unitPrice.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-xs text-right font-medium">
                          ${item.amount.toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Select defaultValue={item.costCategory}>
                            <SelectTrigger className="h-7 text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {costCategories.map((cat) => (
                                <SelectItem key={cat} value={cat} className="text-xs">
                                  {cat}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <Select defaultValue={item.glCode}>
                            <SelectTrigger className="h-7 text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {glCodes.map((gl) => (
                                <SelectItem key={gl.code} value={gl.code} className="text-xs">
                                  {gl.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                      </TableRow>
                    ))}
                    <TableRow className="bg-muted/50 font-medium">
                      <TableCell className="text-xs font-semibold">Total</TableCell>
                      <TableCell />
                      <TableCell />
                      <TableCell className="text-xs text-right font-bold">
                        ${lineItemTotal.toFixed(2)}
                      </TableCell>
                      <TableCell />
                      <TableCell />
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Coding Summary */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-medium">Coding Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {codingSummary.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "h-2.5 w-2.5 rounded-full",
                          item.confidence === "auto" ? "bg-green-500" : "bg-yellow-500"
                        )}
                      />
                      <div>
                        <p className="text-sm font-medium">{item.category}</p>
                        <p className="text-xs text-muted-foreground">GL {item.glCode}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold">
                        ${item.amount.toFixed(2)}
                      </span>
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-xs",
                          item.confidence === "auto"
                            ? "border-green-200 bg-green-50 text-green-700"
                            : "border-yellow-200 bg-yellow-50 text-yellow-700"
                        )}
                      >
                        {item.confidence === "auto" ? "Auto-Coded" : "Manual"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Audit Trail */}
          <Card>
            <CardHeader className="pb-3">
              <button
                className="flex w-full items-center justify-between"
                onClick={() => setAuditExpanded(!auditExpanded)}
              >
                <CardTitle className="text-base font-medium">Audit Trail</CardTitle>
                {auditExpanded ? (
                  <ChevronUp className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                )}
              </button>
            </CardHeader>
            {auditExpanded && (
              <CardContent>
                <div className="relative space-y-0">
                  {auditTrail.map((event, idx) => (
                    <div key={event.id} className="relative flex gap-4 pb-6 last:pb-0">
                      {/* Vertical line */}
                      {idx < auditTrail.length - 1 && (
                        <div className="absolute left-[11px] top-6 h-full w-px bg-border" />
                      )}
                      {/* Icon */}
                      <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border bg-background">
                        {event.icon}
                      </div>
                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium">{event.action}</p>
                          <span className="text-xs text-muted-foreground">
                            {formatTimestamp(event.timestamp)}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">{event.user}</p>
                        {event.detail && (
                          <p className="mt-1 text-xs text-muted-foreground/80">
                            {event.detail}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            )}
          </Card>

          {/* Actions Bar */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-wrap gap-2">
                <Button className="bg-green-600 hover:bg-green-700">
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Approve
                </Button>
                <Button variant="destructive">
                  <XCircle className="mr-2 h-4 w-4" />
                  Reject
                </Button>
                <Button variant="outline">
                  <PencilLine className="mr-2 h-4 w-4" />
                  Override Coding
                </Button>
                <Button variant="outline">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Re-Process OCR
                </Button>
                <Button variant="outline">
                  <Send className="mr-2 h-4 w-4" />
                  Send for Review
                </Button>
                <Button variant="outline">
                  <UserPlus className="mr-2 h-4 w-4" />
                  Assign
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
