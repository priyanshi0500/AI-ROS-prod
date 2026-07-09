"use client";

import { useMemo, useState } from "react";
import {
  Briefcase,
  Plus,
  Search,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockEmployees } from "@/lib/mock-data";
import type { Employee } from "@/types";

const departmentMappings = [
  { department: "Front of House", roles: "Server, Host, Bartender, Bar Back", owner: "Operations", active: 18 },
  { department: "Back of House", roles: "Line Cook, Prep Cook, Dishwasher, Sous Chef", owner: "Kitchen", active: 21 },
  { department: "Hospitality", roles: "Reservation Lead, Guest Relations", owner: "Service", active: 4 },
  { department: "Management", roles: "Manager, AGM, GM", owner: "Leadership", active: 6 },
];

export default function TeamPage() {
  const [selected, setSelected] = useState<Employee | null>(null);
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = useMemo(
    () =>
      mockEmployees.filter((employee) => {
        const matchSearch =
          employee.name.toLowerCase().includes(search.toLowerCase()) ||
          employee.role.toLowerCase().includes(search.toLowerCase()) ||
          employee.job_code.toLowerCase().includes(search.toLowerCase());
        const matchDept =
          deptFilter === "all" || employee.department === deptFilter;
        const matchStatus =
          statusFilter === "all" || employee.status === statusFilter;
        return matchSearch && matchDept && matchStatus;
      }),
    [search, deptFilter, statusFilter]
  );

  const activeEmployees = mockEmployees.filter((employee) => employee.status === "active");
  const terminatedEmployees = mockEmployees.filter((employee) => employee.status === "terminated");

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Team Members</h1>
          <p className="text-muted-foreground">
            Manage active vs terminated employees, roles, skills, wage rates,
            job codes, and department mappings.
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Team Member
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Team Member</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>First Name</Label>
                  <Input />
                </div>
                <div className="space-y-2">
                  <Label>Last Name</Label>
                  <Input />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Role</Label>
                <Input placeholder="Line Cook, Server, Bar Back..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Department</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="FOH">FOH</SelectItem>
                      <SelectItem value="BOH">BOH</SelectItem>
                      <SelectItem value="Management">Management</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Job Code</Label>
                  <Input placeholder="BOH-LC" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Wage Rate</Label>
                  <Input placeholder="$22.00" />
                </div>
                <div className="space-y-2">
                  <Label>Paylocity Status</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="terminated">Terminated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button>Create Employee</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 p-6">
            <div className="rounded-lg bg-blue-100 p-2">
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Team Members</p>
              <p className="text-2xl font-bold">{activeEmployees.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-6">
            <div className="rounded-lg bg-slate-100 p-2">
              <Briefcase className="h-5 w-5 text-slate-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Terminated</p>
              <p className="text-2xl font-bold">{terminatedEmployees.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-6">
            <div className="rounded-lg bg-emerald-100 p-2">
              <Wallet className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg Hourly Rate</p>
              <p className="text-2xl font-bold">$19.7</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-6">
            <div className="rounded-lg bg-violet-100 p-2">
              <ShieldCheck className="h-5 w-5 text-violet-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Managed Depts</p>
              <p className="text-2xl font-bold">{departmentMappings.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="members">
        <TabsList>
          <TabsTrigger value="members">Team Members</TabsTrigger>
          <TabsTrigger value="departments">Department Mapping</TabsTrigger>
          <TabsTrigger value="self-service">Employee Self-Service</TabsTrigger>
        </TabsList>

        <TabsContent value="members" className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[250px] max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                className="pl-9"
                placeholder="Search by employee, role, or job code..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <Select value={deptFilter} onValueChange={setDeptFilter}>
              <SelectTrigger className="w-44">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="FOH">FOH</SelectItem>
                <SelectItem value="BOH">BOH</SelectItem>
                <SelectItem value="Management">Management</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-44">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="terminated">Terminated</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Skills</TableHead>
                  <TableHead className="text-right">Wage Rate</TableHead>
                  <TableHead>Job Code</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((employee) => (
                  <TableRow
                    key={employee.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => setSelected(employee)}
                  >
                    <TableCell className="font-medium">{employee.name}</TableCell>
                    <TableCell>{employee.role}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          employee.department === "FOH"
                            ? "default"
                            : employee.department === "BOH"
                              ? "success"
                              : "secondary"
                        }
                      >
                        {employee.department}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {employee.skills.slice(0, 3).map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      {employee.wage_rate ? `$${employee.wage_rate.toFixed(2)}` : "—"}
                    </TableCell>
                    <TableCell className="font-mono text-sm">{employee.job_code}</TableCell>
                    <TableCell>
                      <Badge
                        variant={employee.status === "active" ? "success" : "destructive"}
                      >
                        {employee.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="departments">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Department and Role Mapping</CardTitle>
              <Button size="sm">Create Mapping</Button>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Department</TableHead>
                    <TableHead>Mapped Roles</TableHead>
                    <TableHead>Owner</TableHead>
                    <TableHead className="text-right">Active Members</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {departmentMappings.map((mapping) => (
                    <TableRow key={mapping.department}>
                      <TableCell className="font-medium">{mapping.department}</TableCell>
                      <TableCell>{mapping.roles}</TableCell>
                      <TableCell>{mapping.owner}</TableCell>
                      <TableCell className="text-right">{mapping.active}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="self-service">
          <Card>
            <CardHeader>
              <CardTitle>Employee User Management Context</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border p-4">
                <p className="font-medium">Request Time Off</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Employees can request time off directly from their self-service page.
                </p>
              </div>
              <div className="rounded-lg border p-4">
                <p className="font-medium">Trade / Pick Up Shifts</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Open shifts, shift trade requests, and manager approval workflows.
                </p>
              </div>
              <div className="rounded-lg border p-4">
                <p className="font-medium">Timesheets</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Individual timesheets, punch review, and approval status visibility.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{selected?.name}</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Role</Label>
                  <p className="font-medium">{selected.role}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Department</Label>
                  <p className="font-medium">{selected.department}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Paylocity Status</Label>
                  <p className="font-medium capitalize">{selected.status}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Wage Rate</Label>
                  <p className="font-medium">
                    {selected.wage_rate ? `$${selected.wage_rate.toFixed(2)}/hr` : "—"}
                  </p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Job Code</Label>
                  <p className="font-mono text-sm">{selected.job_code}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Email</Label>
                  <p className="text-sm">{selected.email}</p>
                </div>
              </div>
              <Separator />
              <div>
                <Label className="text-muted-foreground">Skills</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selected.skills.map((skill) => (
                    <Badge key={skill} variant="outline">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelected(null)}>
              Close
            </Button>
            <Button>Edit Employee</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
