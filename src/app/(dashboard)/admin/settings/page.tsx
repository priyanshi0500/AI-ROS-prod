"use client";

import React from "react";
import { Upload, Wifi, WifiOff, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const integrations = [
  { name: "NCR Aloha (POS)", status: "connected", lastSync: "2 min ago" },
  { name: "SevenRooms", status: "connected", lastSync: "5 min ago" },
  { name: "Sage Intacct", status: "degraded", lastSync: "2 hours ago" },
  { name: "Harri", status: "connected", lastSync: "3 min ago" },
  { name: "Paylocity", status: "disconnected", lastSync: "Never" },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold tracking-tight">System Settings</h1><p className="text-muted-foreground">Configure tenant, integrations, and system preferences</p></div>

      {/* Tenant Config */}
      <Card>
        <CardHeader><CardTitle>Tenant Configuration</CardTitle><CardDescription>Basic organization settings</CardDescription></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2"><Label>Company Name</Label><Input defaultValue="Acme Restaurant Group" /></div>
            <div className="space-y-2"><Label>Timezone</Label>
              <Select defaultValue="est"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="est">Eastern (EST)</SelectItem><SelectItem value="cst">Central (CST)</SelectItem><SelectItem value="pst">Pacific (PST)</SelectItem></SelectContent></Select>
            </div>
            <div className="space-y-2"><Label>Default Location</Label>
              <Select defaultValue="loc1"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="loc1">Downtown Flagship</SelectItem><SelectItem value="loc2">Midtown Express</SelectItem><SelectItem value="loc3">Brooklyn Heights</SelectItem></SelectContent></Select>
            </div>
            <div className="space-y-2"><Label>Company Logo</Label>
              <div className="flex items-center gap-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-lg border bg-muted"><Upload className="h-6 w-6 text-muted-foreground" /></div>
                <Button variant="outline" size="sm">Upload Logo</Button>
              </div>
            </div>
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      {/* Integration Settings */}
      <Card>
        <CardHeader><CardTitle>Integration Settings</CardTitle><CardDescription>Manage API connections to external services</CardDescription></CardHeader>
        <CardContent className="space-y-4">
          {integrations.map((int, i) => (
            <React.Fragment key={int.name}>
              {i > 0 && <Separator />}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {int.status === "connected" ? <Wifi className="h-5 w-5 text-green-600" /> : int.status === "degraded" ? <Wifi className="h-5 w-5 text-yellow-600" /> : <WifiOff className="h-5 w-5 text-red-600" />}
                  <div>
                    <p className="font-medium">{int.name}</p>
                    <p className="text-xs text-muted-foreground">Last sync: {int.lastSync}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={int.status === "connected" ? "success" : int.status === "degraded" ? "warning" : "destructive"}>{int.status}</Badge>
                  <Input type="password" defaultValue="sk-••••••••••" className="w-48" />
                  <Button variant="outline" size="sm">Test</Button>
                </div>
              </div>
            </React.Fragment>
          ))}
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader><CardTitle>Notification Settings</CardTitle><CardDescription>Configure alert thresholds</CardDescription></CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2"><Label>SPLH Minimum Threshold</Label><Input type="number" defaultValue="42" /><p className="text-xs text-muted-foreground">Alert when SPLH falls below this value</p></div>
            <div className="space-y-2"><Label>Overtime Hours Threshold</Label><Input type="number" defaultValue="40" /><p className="text-xs text-muted-foreground">Alert when employee hours approach this limit</p></div>
            <div className="space-y-2"><Label>Revenue Variance %</Label><Input type="number" defaultValue="10" /><p className="text-xs text-muted-foreground">Alert when actual deviates from forecast</p></div>
          </div>
          <Button className="mt-4">Save Thresholds</Button>
        </CardContent>
      </Card>

      {/* Email & Invoice Settings */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Email Configuration</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2"><Label>AP Email Address</Label><Input type="email" defaultValue="ap@acmerestaurants.com" /></div>
            <div className="space-y-2"><Label>CC Addresses</Label><Input type="email" defaultValue="finance@acmerestaurants.com" /></div>
            <Button size="sm">Save</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Invoice Settings</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2"><Label>Invoice Mailbox</Label><Input type="email" defaultValue="invoices@acmerestaurants.com" /></div>
            <div className="space-y-2"><Label>SharePoint Path</Label><Input defaultValue="/sites/finance/invoices" /></div>
            <Button size="sm">Save</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
