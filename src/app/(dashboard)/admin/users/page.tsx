"use client";

import React from "react";
import { Plus, Shield, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const users = [
  { id: "u1", name: "Sarah Chen", email: "sarah.chen@acme.com", role: "Director", locations: ["Downtown", "Midtown", "Brooklyn"], status: "active", lastLogin: "Mar 10, 2026 8:30 AM", twofa: true },
  { id: "u2", name: "Mike Johnson", email: "mike.j@acme.com", role: "Manager+", locations: ["Downtown"], status: "active", lastLogin: "Mar 10, 2026 9:15 AM", twofa: true },
  { id: "u3", name: "Tom Wilson", email: "tom.w@acme.com", role: "Manager+", locations: ["Brooklyn"], status: "active", lastLogin: "Mar 9, 2026 7:45 PM", twofa: false },
  { id: "u4", name: "Lisa Park", email: "lisa.p@acme.com", role: "Corporate", locations: ["All"], status: "active", lastLogin: "Mar 10, 2026 10:00 AM", twofa: true },
  { id: "u5", name: "James Martinez", email: "j.martinez@acme.com", role: "Team Member", locations: ["Downtown"], status: "active", lastLogin: "Mar 10, 2026 10:02 AM", twofa: false },
  { id: "u6", name: "Kevin Lee", email: "k.lee@acme.com", role: "Team Member", locations: ["Downtown"], status: "active", lastLogin: "Mar 10, 2026 11:05 AM", twofa: false },
  { id: "u7", name: "Amy Rodriguez", email: "a.rodriguez@acme.com", role: "View Only", locations: ["Midtown"], status: "inactive", lastLogin: "Feb 15, 2026 3:00 PM", twofa: false },
  { id: "u8", name: "David Kim", email: "d.kim@acme.com", role: "Manager", locations: ["Downtown"], status: "active", lastLogin: "Mar 10, 2026 7:58 AM", twofa: true },
];

const roleColors: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  "Director": "default", "Corporate": "default", "Manager+": "secondary", "Manager": "secondary",
  "Team Member": "outline", "View Only": "outline", "Super Admin": "destructive",
};

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold tracking-tight">User Management</h1><p className="text-muted-foreground">Manage users, roles, and security groups</p></div>
        <Dialog>
          <DialogTrigger asChild><Button><Plus className="mr-2 h-4 w-4" />Create User</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Create New User</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4"><div className="space-y-2"><Label>First Name</Label><Input /></div><div className="space-y-2"><Label>Last Name</Label><Input /></div></div>
              <div className="space-y-2"><Label>Email</Label><Input type="email" /></div>
              <div className="space-y-2"><Label>Temporary Password</Label><Input type="password" /></div>
              <div className="space-y-2"><Label>Role</Label>
                <Select><SelectTrigger><SelectValue placeholder="Select role" /></SelectTrigger><SelectContent><SelectItem value="super_admin">Super Admin</SelectItem><SelectItem value="corporate">Corporate</SelectItem><SelectItem value="director">Director</SelectItem><SelectItem value="manager_plus">Manager+</SelectItem><SelectItem value="manager">Manager</SelectItem><SelectItem value="view_only">View Only</SelectItem><SelectItem value="team_member">Team Member</SelectItem></SelectContent></Select>
              </div>
              <div className="space-y-2"><Label>Locations</Label>
                <div className="space-y-2">{["Downtown Flagship", "Midtown Express", "Brooklyn Heights"].map(loc => (<div key={loc} className="flex items-center gap-2"><Checkbox /><Label className="font-normal">{loc}</Label></div>))}</div>
              </div>
              <div className="flex items-center gap-3"><Label>Enable 2FA</Label><Switch /></div>
            </div>
            <DialogFooter><Button>Create User</Button></DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="users">
        <TabsList><TabsTrigger value="users">Users</TabsTrigger><TabsTrigger value="groups">Security Groups</TabsTrigger></TabsList>

        <TabsContent value="users">
          <div className="rounded-md border">
            <Table>
              <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Email</TableHead><TableHead>Role</TableHead><TableHead>Location(s)</TableHead><TableHead>Status</TableHead><TableHead>Last Login</TableHead><TableHead className="text-center">2FA</TableHead><TableHead></TableHead></TableRow></TableHeader>
              <TableBody>
                {users.map(user => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell className="text-sm">{user.email}</TableCell>
                    <TableCell><Badge variant={roleColors[user.role] || "outline"}>{user.role}</Badge></TableCell>
                    <TableCell className="text-sm">{user.locations.join(", ")}</TableCell>
                    <TableCell><Badge variant={user.status === "active" ? "success" : "secondary"}>{user.status}</Badge></TableCell>
                    <TableCell className="text-sm text-muted-foreground">{user.lastLogin}</TableCell>
                    <TableCell className="text-center">{user.twofa ? <Shield className="mx-auto h-4 w-4 text-green-600" /> : <span className="text-muted-foreground">—</span>}</TableCell>
                    <TableCell>
                      <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                        <DropdownMenuContent align="end"><DropdownMenuItem>Edit</DropdownMenuItem><DropdownMenuItem>Reset Password</DropdownMenuItem><DropdownMenuItem className="text-destructive">Deactivate</DropdownMenuItem></DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="groups">
          <div className="rounded-md border">
            <Table>
              <TableHeader><TableRow><TableHead>Group</TableHead><TableHead>Members</TableHead><TableHead>Permissions</TableHead></TableRow></TableHeader>
              <TableBody>
                {[
                  { group: "Administrators", members: 2, perms: "Full Access" },
                  { group: "Operations Managers", members: 3, perms: "Operations, Labor, Forecasting" },
                  { group: "Finance Team", members: 4, perms: "Invoices, Budget, Reports" },
                  { group: "Read Only", members: 1, perms: "View All (No Edit)" },
                ].map(g => (
                  <TableRow key={g.group}><TableCell className="font-medium">{g.group}</TableCell><TableCell>{g.members}</TableCell><TableCell className="text-muted-foreground">{g.perms}</TableCell></TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
