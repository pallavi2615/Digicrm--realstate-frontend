import { useEffect, useMemo, useState } from "react";
import { defineRoute } from "@/lib/router-compat";
import { apiFetch } from "@/lib/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Search, Users, RefreshCw, Loader2, Mail, Phone, Building2,
  BriefcaseBusiness, UserRound, CalendarDays,
} from "lucide-react";
import { toast } from "sonner";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";

export const Route = defineRoute("/_authenticated/hr-workforce/employees")({
  head: () => ({ meta: [{ title: "Employee Directory — DigiCRM AI" }] }),
  component: EmployeeDirectoryPage,
});

type Employee = {
  id: number;
  full_name: string;
  email: string;
  role: string;
  status: string;
  tenant_id: number | null;
  manager_id: number | null;
  phone: string | null;
  avatar_url?: string | null;
  department: string | null;
  designation: string | null;
  created_at: string | null;
};

function formatDate(value: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString();
}

function EmployeeDirectoryPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [refreshing, setRefreshing] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);

  const loadEmployees = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      const response = await apiFetch<Employee[]>("/api/v1/users?limit=200", { method: "GET" });
      setEmployees(Array.isArray(response) ? response : []);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to load employees.";
      toast.error(message);
      setEmployees([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    void loadEmployees();
  }, []);

  const departments = useMemo(
    () => Array.from(new Set(employees.map((employee) => employee.department?.trim()).filter(Boolean) as string[])).sort(),
    [employees],
  );

  const filteredEmployees = useMemo(() => {
    const query = search.trim().toLowerCase();
    return employees.filter((employee) => {
      const matchesSearch = !query || [
        employee.full_name,
        employee.email,
        employee.phone,
        employee.designation,
        employee.department,
      ].some((value) => value?.toLowerCase().includes(query));
      const matchesStatus = statusFilter === "all" || (employee.status || "").toLowerCase() === statusFilter;
      const matchesDepartment = departmentFilter === "all" || employee.department === departmentFilter;
      return matchesSearch && matchesStatus && matchesDepartment;
    });
  }, [employees, search, statusFilter, departmentFilter]);

  const employeeById = useMemo(
    () => new Map(employees.map((employee) => [employee.id, employee])),
    [employees],
  );

  const activeCount = employees.filter((employee) => employee.status?.toLowerCase() === "active").length;

  const openEmployeeProfile = async (employee: Employee) => {
    setSelectedEmployee(employee);
    setProfileError(null);
    setProfileLoading(true);
    try {
      const detail = await apiFetch<Employee>(`/api/v1/users/${employee.id}`, { method: "GET" });
      setSelectedEmployee(detail);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to load employee details.";
      setProfileError(message);
      toast.error(message);
    } finally {
      setProfileLoading(false);
    }
  };

  const selectedManager = selectedEmployee?.manager_id
    ? employeeById.get(selectedEmployee.manager_id)
    : undefined;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Users className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold tracking-tight">Employee Directory</h1>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            View employees, their organization details and reporting relationships.
          </p>
        </div>
        <Button variant="outline" onClick={() => void loadEmployees(true)} disabled={loading || refreshing}>
          {refreshing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
          Refresh
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <div className="rounded-lg bg-primary/10 p-3"><Users className="h-5 w-5 text-primary" /></div>
            <div><p className="text-sm text-muted-foreground">Employees in view</p><p className="text-2xl font-semibold">{employees.length}</p></div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <div className="rounded-lg bg-green-500/10 p-3"><UserRound className="h-5 w-5 text-green-600" /></div>
            <div><p className="text-sm text-muted-foreground">Active employees</p><p className="text-2xl font-semibold">{activeCount}</p></div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Employees</CardTitle>
          <CardDescription>Search and filter the employee records available to your role.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 md:grid-cols-[minmax(220px,1fr)_190px_210px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input className="pl-9" placeholder="Search name, email, phone or designation" value={search} onChange={(event) => setSearch(event.target.value)} />
            </div>
            <select className="h-10 rounded-md border border-input bg-background px-3 text-sm" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="invited">Invited</option>
            </select>
            <select className="h-10 rounded-md border border-input bg-background px-3 text-sm" value={departmentFilter} onChange={(event) => setDepartmentFilter(event.target.value)}>
              <option value="all">All departments</option>
              {departments.map((department) => <option key={department} value={department}>{department}</option>)}
            </select>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground"><Loader2 className="h-5 w-5 animate-spin" />Loading employees…</div>
          ) : filteredEmployees.length === 0 ? (
            <div className="rounded-lg border border-dashed py-12 text-center">
              <Users className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
              <p className="font-medium">No employees found</p>
              <p className="mt-1 text-sm text-muted-foreground">Try changing your search or filters.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredEmployees.map((employee) => {
                const manager = employee.manager_id ? employeeById.get(employee.manager_id) : undefined;
                const isActive = employee.status?.toLowerCase() === "active";
                return (
                  <button
                    type="button"
                    key={employee.id}
                    onClick={() => void openEmployeeProfile(employee)}
                    className="flex w-full flex-col gap-3 rounded-lg border p-4 text-left transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex-row sm:items-center"
                  >
                    <Avatar className="h-11 w-11">
                      <AvatarImage src={employee.avatar_url || undefined} alt={employee.full_name} />
                      <AvatarFallback>{(employee.full_name || employee.email || "?").slice(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-medium">{employee.full_name || "Unnamed employee"}</p>
                        <Badge variant={isActive ? "default" : "secondary"} className="capitalize">{employee.status || "Unknown"}</Badge>
                      </div>
                      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1"><Mail className="h-3.5 w-3.5" />{employee.email}</span>
                        {employee.phone && <span className="inline-flex items-center gap-1"><Phone className="h-3.5 w-3.5" />{employee.phone}</span>}
                      </div>
                    </div>
                    <div className="grid gap-2 text-sm sm:min-w-[190px]">
                      <div className="flex items-center gap-2"><BriefcaseBusiness className="h-4 w-4 text-muted-foreground" /><span>{employee.designation || "Designation not set"}</span></div>
                      <div className="flex items-center gap-2"><Building2 className="h-4 w-4 text-muted-foreground" /><span>{employee.department || "Department not set"}</span></div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground"><UserRound className="h-3.5 w-3.5" /><span>Reports to: {manager?.full_name || (employee.manager_id ? `Employee #${employee.manager_id}` : "Not assigned")}</span></div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground sm:min-w-[105px] sm:justify-end">
                      <CalendarDays className="h-3.5 w-3.5" />Joined {formatDate(employee.created_at)}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
          {!loading && <p className="text-xs text-muted-foreground">Showing {filteredEmployees.length} of {employees.length} records returned by the employee API (maximum 200).</p>}
        </CardContent>
      </Card>

      <Dialog open={!!selectedEmployee} onOpenChange={(open) => { if (!open) { setSelectedEmployee(null); setProfileError(null); } }}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Employee Profile</DialogTitle>
            <DialogDescription>Employee information available in the current user record.</DialogDescription>
          </DialogHeader>
          {profileLoading ? (
            <div className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin" />Loading employee details…
            </div>
          ) : profileError ? (
            <p className="py-6 text-sm text-destructive">{profileError}</p>
          ) : selectedEmployee ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarFallback>{(selectedEmployee.full_name || selectedEmployee.email || "?").slice(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="font-semibold">{selectedEmployee.full_name || "Unnamed employee"}</p>
                  <p className="text-sm text-muted-foreground">{selectedEmployee.designation || "Designation not set"}</p>
                </div>
                <Badge className="ml-auto capitalize" variant={selectedEmployee.status?.toLowerCase() === "active" ? "default" : "secondary"}>{selectedEmployee.status || "Unknown"}</Badge>
              </div>
              <div className="grid gap-3 rounded-lg border p-4 sm:grid-cols-2">
                <ProfileField label="Employee ID" value={`#${selectedEmployee.id}`} />
                <ProfileField label="Role" value={selectedEmployee.role} />
                <ProfileField label="Email" value={selectedEmployee.email} />
                <ProfileField label="Phone" value={selectedEmployee.phone} />
                <ProfileField label="Department" value={selectedEmployee.department} />
                <ProfileField label="Designation" value={selectedEmployee.designation} />
                <ProfileField label="Reporting manager" value={selectedManager?.full_name || (selectedEmployee.manager_id ? `Employee #${selectedEmployee.manager_id}` : "Not assigned")} />
                <ProfileField label="Joined" value={formatDate(selectedEmployee.created_at)} />
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ProfileField({ label, value }: { label: string; value?: string | number | null }) {
  return (
    <div className="min-w-0">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 break-words text-sm font-medium">{value || "—"}</p>
    </div>
  );
}
