"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IngestCategory } from "@/types";

const vendorsByCategory: Record<IngestCategory, { id: string; label: string }[]> = {
  POS: [
    { id: "toast", label: "Toast" },
    { id: "aloha", label: "NCR Aloha" },
  ],
  Labor: [{ id: "harri", label: "harri" }],
  Reservations: [
    { id: "resy", label: "Resy" },
    { id: "sevenrooms", label: "SevenRooms" },
  ],
  Financial: [{ id: "sage", label: "Sage Intacct" }],
  Payroll: [{ id: "paylocity", label: "Paylocity" }],
};

const categories: IngestCategory[] = [
  "POS",
  "Labor",
  "Reservations",
  "Financial",
  "Payroll",
];

interface ConnectIntegrationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConnected?: (category: IngestCategory, vendorId: string) => void;
}

export function ConnectIntegrationDialog({
  open,
  onOpenChange,
  onConnected,
}: ConnectIntegrationDialogProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [category, setCategory] = useState<IngestCategory | "">("");
  const [vendorId, setVendorId] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [clientSecret, setClientSecret] = useState("");
  const [locationId, setLocationId] = useState("");

  const reset = () => {
    setStep(1);
    setCategory("");
    setVendorId("");
    setApiKey("");
    setClientSecret("");
    setLocationId("");
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) reset();
    onOpenChange(next);
  };

  const vendorOptions = category ? vendorsByCategory[category] : [];
  const systemFieldLabel = category ? `${category} System` : "System";

  const handleConnect = () => {
    if (category) onConnected?.(category, vendorId);
    handleOpenChange(false);
  };

  const dialogTitle = category ? `Connect ${category}` : "Connect New";

  const systemField = (disabled: boolean) => (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label>
          {systemFieldLabel} <span className="text-destructive">*</span>
        </Label>
        {!disabled && (
          <button
            type="button"
            className="text-xs font-medium text-primary hover:underline"
          >
            Don&apos;t see your system? Request it
          </button>
        )}
      </div>
      <Select
        value={vendorId}
        onValueChange={setVendorId}
        disabled={disabled || !category}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select system..." />
        </SelectTrigger>
        <SelectContent>
          {vendorOptions.map((v) => (
            <SelectItem key={v.id} value={v.id}>
              {v.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        {step === 1 ? (
          <>
            <DialogHeader>
              <DialogTitle>{dialogTitle}</DialogTitle>
              <DialogDescription>Step 1 of 2</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>
                  Data Type <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={category}
                  onValueChange={(v) => {
                    setCategory(v as IngestCategory);
                    setVendorId("");
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select data type..." />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {systemField(false)}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => handleOpenChange(false)}>
                Cancel
              </Button>
              <Button disabled={!category || !vendorId} onClick={() => setStep(2)}>
                Continue
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>{dialogTitle}</DialogTitle>
              <DialogDescription>Step 2 of 2</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Data Type</Label>
                <Select value={category} disabled>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {systemField(true)}
              <div className="space-y-2">
                <Label htmlFor="api-key">
                  API Key <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="api-key"
                  placeholder="Enter API key"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="client-secret">
                  Client Secret <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="client-secret"
                  type="password"
                  placeholder="Enter client secret"
                  value={clientSecret}
                  onChange={(e) => setClientSecret(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location-id">Location ID</Label>
                <Input
                  id="location-id"
                  placeholder="Optional"
                  value={locationId}
                  onChange={(e) => setLocationId(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button disabled={!apiKey || !clientSecret} onClick={handleConnect}>
                Save & Connect
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
