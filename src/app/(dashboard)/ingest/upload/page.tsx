"use client";

import React, { useState } from "react";
import { Upload, Download, CheckCircle2, FileSpreadsheet, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

const steps = ["Select Data Type", "Download Template", "Upload File", "Validate", "Confirm"];

const sampleRows = [
  { date: "2026-03-10", location: "Downtown Flagship", amount: "12450.00", items: "847", status: "valid" },
  { date: "2026-03-10", location: "Midtown Express", amount: "9380.50", items: "623", status: "valid" },
  { date: "2026-03-10", location: "Brooklyn Heights", amount: "8920.00", items: "589", status: "valid" },
  { date: "2026-03-09", location: "Downtown Flagship", amount: "14200.00", items: "956", status: "valid" },
  { date: "2026-03-09", location: "", amount: "7650.00", items: "510", status: "error" },
];

export default function IngestUploadPage() {
  const [step, setStep] = useState(0);
  const [dataType, setDataType] = useState("");
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleUpload = () => {
    setUploading(true);
    let p = 0;
    const interval = setInterval(() => {
      p += 20;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setUploading(false);
        setStep(3);
      }
    }, 500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Manual Data Upload</h1>
        <p className="text-muted-foreground">Upload CSV data files for processing</p>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center gap-2">
        {steps.map((s, i) => (
          <React.Fragment key={s}>
            <div className={cn("flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium", i === step ? "bg-primary text-primary-foreground" : i < step ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground")}>
              {i < step ? <CheckCircle2 className="h-4 w-4" /> : <span className="flex h-5 w-5 items-center justify-center rounded-full border text-xs">{i + 1}</span>}
              <span className="hidden sm:inline">{s}</span>
            </div>
            {i < steps.length - 1 && <ArrowRight className="h-4 w-4 text-muted-foreground" />}
          </React.Fragment>
        ))}
      </div>

      {/* Step Content */}
      {step === 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Select Data Type</CardTitle>
            <CardDescription>Choose the type of data you want to upload</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select value={dataType} onValueChange={setDataType}>
              <SelectTrigger className="w-full max-w-sm">
                <SelectValue placeholder="Select data type..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pos_sales">POS Sales</SelectItem>
                <SelectItem value="labor">Labor</SelectItem>
                <SelectItem value="reservations">Reservations</SelectItem>
                <SelectItem value="inventory">Inventory</SelectItem>
              </SelectContent>
            </Select>
            <Button disabled={!dataType} onClick={() => setStep(1)}>Continue</Button>
          </CardContent>
        </Card>
      )}

      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Download Template</CardTitle>
            <CardDescription>Download the CSV template for your data type</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 rounded-lg border p-4">
              <FileSpreadsheet className="h-10 w-10 text-green-600" />
              <div className="flex-1">
                <p className="font-medium">{dataType.replace("_", " ").replace(/\b\w/g, c => c.toUpperCase())} Template.csv</p>
                <p className="text-sm text-muted-foreground">CSV template with required columns</p>
              </div>
              <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" />Download</Button>
            </div>
            <Button onClick={() => setStep(2)}>Continue</Button>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Upload File</CardTitle>
            <CardDescription>Drag and drop your CSV file or click to browse</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 p-12 transition-colors hover:border-primary/50 hover:bg-muted/50" onClick={() => !uploading && handleUpload()}>
              <Upload className="mb-4 h-12 w-12 text-muted-foreground" />
              <p className="text-lg font-medium">Drop your CSV file here</p>
              <p className="text-sm text-muted-foreground">or click to browse files</p>
              <p className="mt-2 text-xs text-muted-foreground">Supports .csv files up to 50MB</p>
            </div>
            {uploading && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm"><span>Uploading...</span><span>{progress}%</span></div>
                <Progress value={progress} />
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {step === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>Validation Preview</CardTitle>
            <CardDescription>Review the first rows of your uploaded data</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert><AlertDescription>4 of 5 rows validated successfully. 1 row has errors.</AlertDescription></Alert>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead><TableHead>Location</TableHead><TableHead>Amount</TableHead><TableHead>Items</TableHead><TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sampleRows.map((row, i) => (
                  <TableRow key={i} className={row.status === "error" ? "bg-red-50" : ""}>
                    <TableCell>{row.date}</TableCell>
                    <TableCell>{row.location || <span className="text-red-500 font-medium">Missing</span>}</TableCell>
                    <TableCell>${row.amount}</TableCell>
                    <TableCell>{row.items}</TableCell>
                    <TableCell><Badge variant={row.status === "valid" ? "success" : "destructive"}>{row.status}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="flex gap-2">
              <Button onClick={() => setStep(4)}>Confirm Upload</Button>
              <Button variant="outline" onClick={() => setStep(2)}>Re-upload</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 4 && (
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle>Upload Successful!</CardTitle>
            <CardDescription>4 records have been processed and ingested successfully.</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button variant="outline" onClick={() => { setStep(0); setDataType(""); }}>Upload Another File</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
