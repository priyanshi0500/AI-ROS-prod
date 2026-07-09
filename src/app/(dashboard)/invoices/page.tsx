"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Download,
  CheckCircle2,
  Filter,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { mockInvoices } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const statusConfig: Record<string, { label: string; variant: string; className: string }> = {
  waiting_approval: {
    label: "Waiting for Approval",
    variant: "default",
    className: "bg-blue-100 text-blue-800 hover:bg-blue-100",
  },
  waiting_review: {
    label: "Waiting for Review",
    variant: "default",
    className: "bg-yellow-100 text-yellow-800 hover:bg-yellow-100",
  },
  exception: {
    label: "Exception",
    variant: "default",
    className: "bg-red-100 text-red-800 hover:bg-red-100",
  },
  approved: {
    label: "Approved",
    variant: "default",
    className: "bg-green-100 text-green-800 hover:bg-green-100",
  },
  rejected: {
    label: "Rejected",
    variant: "default",
    className: "bg-gray-100 text-gray-800 hover:bg-gray-100",
  },
};

const codingStatusConfig: Record<string, { label: string; className: string }> = {
  auto_coded: {
    label: "Auto-Coded",
    className: "bg-emerald-100 text-emerald-800 hover:bg-emerald-100",
  },
  manual: {
    label: "Manual",
    className: "bg-purple-100 text-purple-800 hover:bg-purple-100",
  },
  pending: {
    label: "Pending",
    className: "bg-orange-100 text-orange-800 hover:bg-orange-100",
  },
  failed: {
    label: "Failed",
    className: "bg-red-100 text-red-800 hover:bg-red-100",
  },
};

type TabValue = "all" | "waiting_approval" | "waiting_review" | "exception" | "approved";

export default function InvoicesPage() {
  const [activeTab, setActiveTab] = useState<TabValue>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [locationFilter, setLocationFilter] = useState<string>("all");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const locations = useMemo(() => {
    const locs = new Set(mockInvoices.map((inv) => inv.location));
    return Array.from(locs);
  }, []);

  const tabCounts = useMemo(() => {
    return {
      all: mockInvoices.length,
      waiting_approval: mockInvoices.filter((i) => i.status === "waiting_approval").length,
      waiting_review: mockInvoices.filter((i) => i.status === "waiting_review").length,
      exception: mockInvoices.filter((i) => i.status === "exception").length,
      approved: mockInvoices.filter((i) => i.status === "approved").length,
    };
  }, []);

  const filteredInvoices = useMemo(() => {
    let result = [...mockInvoices];

    if (activeTab !== "all") {
      result = result.filter((inv) => inv.status === activeTab);
    }

    if (statusFilter !== "all") {
      result = result.filter((inv) => inv.status === statusFilter);
    }

    if (locationFilter !== "all") {
      result = result.filter((inv) => inv.location === locationFilter);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (inv) =>
          inv.id.toLowerCase().includes(query) ||
          inv.vendor_name.toLowerCase().includes(query) ||
          inv.location.toLowerCase().includes(query)
      );
    }

    return result;
  }, [activeTab, statusFilter, locationFilter, searchQuery]);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(new Set(filteredInvoices.map((inv) => inv.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    const next = new Set(selectedIds);
    if (checked) {
      next.add(id);
    } else {
      next.delete(id);
    }
    setSelectedIds(next);
  };

  const allSelected =
    filteredInvoices.length > 0 &&
    filteredInvoices.every((inv) => selectedIds.has(inv.id));

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTimestamp = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const renderTable = () => (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <Checkbox
                checked={allSelected}
                onCheckedChange={(checked) => handleSelectAll(!!checked)}
              />
            </TableHead>
            <TableHead className="w-28">Invoice ID</TableHead>
            <TableHead>Vendor Name</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Invoice Date</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Coding Status</TableHead>
            <TableHead>Assigned To</TableHead>
            <TableHead>Last Updated</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredInvoices.length === 0 ? (
            <TableRow>
              <TableCell colSpan={10} className="h-24 text-center text-muted-foreground">
                No invoices found matching your criteria.
              </TableCell>
            </TableRow>
          ) : (
            filteredInvoices.map((invoice) => {
              const status = statusConfig[invoice.status];
              const codingStatus = codingStatusConfig[invoice.coding_status];
              return (
                <TableRow
                  key={invoice.id}
                  className={cn(
                    "cursor-pointer transition-colors hover:bg-muted/50",
                    selectedIds.has(invoice.id) && "bg-muted/30"
                  )}
                >
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={selectedIds.has(invoice.id)}
                      onCheckedChange={(checked) =>
                        handleSelectRow(invoice.id, !!checked)
                      }
                    />
                  </TableCell>
                  <TableCell>
                    <Link
                      href={`/invoices/${invoice.id}`}
                      className="font-mono text-sm font-medium text-primary hover:underline"
                    >
                      {invoice.id}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Link
                      href={`/invoices/${invoice.id}`}
                      className="font-medium hover:underline"
                    >
                      {invoice.vendor_name}
                    </Link>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {invoice.location}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatDate(invoice.invoice_date)}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    ${invoice.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell>
                    <Badge className={cn("font-medium", status?.className)}>
                      {status?.label ?? invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={cn("font-medium", codingStatus?.className)}>
                      {codingStatus?.label ?? invoice.coding_status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {invoice.assigned_to ?? "--"}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {formatTimestamp(invoice.last_updated)}
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );

  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Invoice Processing</h1>
          <p className="text-muted-foreground">
            Manage, review, and approve vendor invoices across all locations.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {selectedIds.size > 0 && (
            <Button variant="default" className="bg-green-600 hover:bg-green-700">
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Bulk Approve ({selectedIds.size})
            </Button>
          )}
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative flex-1 min-w-[250px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by invoice ID, vendor, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="waiting_approval">Waiting for Approval</SelectItem>
                  <SelectItem value="waiting_review">Waiting for Review</SelectItem>
                  <SelectItem value="exception">Exception</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {locations.map((loc) => (
                  <SelectItem key={loc} value={loc}>
                    {loc}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Tabs & Table */}
      <Tabs
        value={activeTab}
        onValueChange={(v) => {
          setActiveTab(v as TabValue);
          setSelectedIds(new Set());
        }}
      >
        <TabsList>
          <TabsTrigger value="all">
            All Invoices ({tabCounts.all})
          </TabsTrigger>
          <TabsTrigger value="waiting_approval">
            Waiting for Approval ({tabCounts.waiting_approval})
          </TabsTrigger>
          <TabsTrigger value="waiting_review">
            Waiting for Review ({tabCounts.waiting_review})
          </TabsTrigger>
          <TabsTrigger value="exception">
            Exceptions ({tabCounts.exception})
          </TabsTrigger>
          <TabsTrigger value="approved">
            Approved ({tabCounts.approved})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4">
          {renderTable()}
        </TabsContent>
        <TabsContent value="waiting_approval" className="mt-4">
          {renderTable()}
        </TabsContent>
        <TabsContent value="waiting_review" className="mt-4">
          {renderTable()}
        </TabsContent>
        <TabsContent value="exception" className="mt-4">
          {renderTable()}
        </TabsContent>
        <TabsContent value="approved" className="mt-4">
          {renderTable()}
        </TabsContent>
      </Tabs>
    </div>
  );
}
