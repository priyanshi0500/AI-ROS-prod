"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ConnectionIcon } from "@/components/shared/ingest/connection-icon";
import { ConnectionStatusBadge } from "@/components/shared/ingest/status-badge";
import { IngestConnection } from "@/types";

const syncFrequencies = ["Every hour", "Every 6 hrs", "Every 24 hrs", "Manual only"];
const fieldMappings = ["None", "Default Mapping", "Custom Mapping"];

interface ManageConnectionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  connection: IngestConnection | null;
  onSave?: (updates: { syncFrequency: string; alertOnFailedSync: boolean }) => void;
  onDisconnect?: () => void;
}

export function ManageConnectionDialog({
  open,
  onOpenChange,
  connection,
  onSave,
  onDisconnect,
}: ManageConnectionDialogProps) {
  const [syncFrequency, setSyncFrequency] = useState("Every 24 hrs");
  const [fieldMapping, setFieldMapping] = useState("None");
  const [alertOnFailedSync, setAlertOnFailedSync] = useState(true);

  useEffect(() => {
    if (connection) setSyncFrequency(connection.syncFrequency);
  }, [connection]);

  if (!connection) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Manage {connection.name}</DialogTitle>
        </DialogHeader>

        <div className="flex items-center gap-3 rounded-lg border p-3">
          <ConnectionIcon vendor={connection.vendor} />
          <div className="flex-1">
            <p className="text-sm font-medium">{connection.name}</p>
            <p className="text-xs text-muted-foreground">{connection.maskedAccount}</p>
          </div>
          <ConnectionStatusBadge status={connection.status} />
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>
              Sync Frequency <span className="text-destructive">*</span>
            </Label>
            <Select value={syncFrequency} onValueChange={setSyncFrequency}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {syncFrequencies.map((f) => (
                  <SelectItem key={f} value={f}>
                    {f}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Field Mapping</Label>
            <Select value={fieldMapping} onValueChange={setFieldMapping}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {fieldMappings.map((f) => (
                  <SelectItem key={f} value={f}>
                    {f}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between rounded-lg border p-3">
            <div>
              <p className="text-sm font-medium">Alert on Failed Sync</p>
              <p className="text-xs text-muted-foreground">
                Notify admins when a sync fails or partially completes
              </p>
            </div>
            <Switch checked={alertOnFailedSync} onCheckedChange={setAlertOnFailedSync} />
          </div>
        </div>

        <DialogFooter className="sm:justify-between">
          <Button
            variant="ghost"
            className="text-destructive hover:text-destructive"
            onClick={() => {
              onDisconnect?.();
              onOpenChange(false);
            }}
          >
            Disconnect
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                onSave?.({ syncFrequency, alertOnFailedSync });
                onOpenChange(false);
              }}
            >
              Save Changes
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
