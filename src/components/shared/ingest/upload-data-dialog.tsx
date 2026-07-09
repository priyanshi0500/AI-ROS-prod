"use client";

import { useState } from "react";
import { Upload, Download, FileSpreadsheet } from "lucide-react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { IngestCategory } from "@/types";

const categories: IngestCategory[] = [
  "POS",
  "Labor",
  "Reservations",
  "Financial",
  "Payroll",
];

interface UploadDataDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUploaded?: (category: IngestCategory, fileName: string) => void;
}

export function UploadDataDialog({
  open,
  onOpenChange,
  onUploaded,
}: UploadDataDialogProps) {
  const [category, setCategory] = useState<IngestCategory | "">("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const reset = () => {
    setCategory("");
    setFileName(null);
    setUploading(false);
    setProgress(0);
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) reset();
    onOpenChange(next);
  };

  const simulateSelectFile = () => {
    if (uploading) return;
    setFileName(`${category || "data"}_export.csv`);
  };

  const handleUpload = () => {
    if (!fileName) return;
    setUploading(true);
    let p = 0;
    const interval = setInterval(() => {
      p += 25;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        if (category) onUploaded?.(category, fileName);
        handleOpenChange(false);
      }
    }, 350);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Upload Data</DialogTitle>
          <DialogDescription>
            Upload a CSV export for processing
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>
              Data Type <span className="text-destructive">*</span>
            </Label>
            <Select value={category} onValueChange={(v) => setCategory(v as IngestCategory)}>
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

          <div
            onClick={simulateSelectFile}
            className={cn(
              "flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 p-8 text-center transition-colors hover:border-primary/50 hover:bg-muted/50",
              !category && "pointer-events-none opacity-50"
            )}
          >
            {fileName ? (
              <>
                <FileSpreadsheet className="mb-2 h-8 w-8 text-green-600" />
                <p className="text-sm font-medium">{fileName}</p>
              </>
            ) : (
              <>
                <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
                <p className="text-sm font-medium">
                  Drag and drop file or click to upload
                </p>
                <p className="text-xs text-muted-foreground">
                  Supports CSV, XLS up to 50MB
                </p>
              </>
            )}
          </div>

          {uploading && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Uploading...</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} />
            </div>
          )}
        </div>
        <DialogFooter className="sm:justify-between">
          <Button variant="link" className="gap-1.5 px-0 text-sm">
            <Download className="h-3.5 w-3.5" />
            Download Template
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => handleOpenChange(false)}>
              Cancel
            </Button>
            <Button disabled={!fileName || uploading} onClick={handleUpload}>
              Upload
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
