import { useCallback, useEffect, useMemo, useState } from "react";
import { defineRoute } from "@/lib/router-compat";
import { apiFetch, apiDownload } from "@/lib/api";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarDays, FileSpreadsheet, FileText, Loader2, RefreshCw, Users } from "lucide-react";
import { toast } from "sonner";
import { HRWorkforceGuard } from "@/components/hr-workforce-guard";

export const Route = defineRoute("/_authenticated/attendance/register")({
  head: () => ({ meta: [{ title: "Attendance Register — DigiCRM AI" }] }),
  component: AttendanceRegisterRoute,
});

type Employee = {
  id: number;
  full_name?: string;
  name?: string;
  email?: string;
  department?: string | null;
  role?: string;
};

type AttendanceRow = {
  summary_id: number;
  employee: {
    id: number;
    name: string;
    email: string;
    department: string | null;
    designation: string | null;
    role: string;
  };
  business_date: string;
  status: string;
  first_check_in_at: string | null;
  last_check_out_at: string | null;
  scheduled_working_minutes: number;
  worked_minutes: number;
  break_minutes: number;
  late_minutes: number;
  overtime_minutes: number;
  is_late: boolean;
  is_half_day: boolean;
  missing_check_out: boolean;
  review_required: boolean;
  review_reason: string | null;
};

type RegisterResponse = {
  page: number;
  page_size: number;
  total: number;
  total_pages: number;
  rows: AttendanceRow[];
};

type DatePreset = "today" | "week" | "month" | "custom";

const toLocalDateString = (value: Date) => {
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, "0");
  const day = String(value.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};


const getDateRange = (preset: Exclude<DatePreset, "custom">) => {
  const now = new Date();
  const end = toLocalDateString(now);

  if (preset === "today") {
    return { startDate: end, endDate: end };
  }

  if (preset === "week") {
    const monday = new Date(now);
    const day = monday.getDay();
    const daysSinceMonday = (day + 6) % 7;
    monday.setDate(monday.getDate() - daysSinceMonday);
    return { startDate: toLocalDateString(monday), endDate: end };
  }

  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
  return { startDate: toLocalDateString(firstDay), endDate: end };
};

const minutesLabel = (value?: number | null) => {
  const mins = Number(value || 0);
  return `${Math.floor(mins / 60)}h ${mins % 60}m`;
};

const statusLabel = (value: string) =>
  value.replaceAll("_", " ").replace(/\b\w/g, (character) => character.toUpperCase());

const attendanceStatuses = [
  "present",
  "half_day",
  "pending",
  "absent",
  "on_leave",
  "holiday",
  "week_off",
];

const statusBadgeVariant = (status: string): "default" | "secondary" | "outline" | "destructive" => {
  if (status === "present") return "default";
  if (status === "half_day") return "secondary";
  if (status === "absent") return "destructive";
  return "outline";
};

export function AttendanceRegisterPanel() {
  const { user, isAdmin, isManager, isSuperAdmin } = useAuth();
  // DigiCRM HR roles use the canonical "manager" value; keep sales_manager compatibility.
  const isAttendanceManager =
    isManager || String(user?.role || "").trim().toLowerCase() === "manager";
  const canView = (isAdmin || isAttendanceManager) && !isSuperAdmin;

  const initialRange = getDateRange("month");
  const [datePreset, setDatePreset] = useState<DatePreset>("month");
  const [startDate, setStartDate] = useState(initialRange.startDate);
  const [endDate, setEndDate] = useState(initialRange.endDate);
  const [status, setStatus] = useState("all");
  const [department, setDepartment] = useState("all");
  const [employeeFilter, setEmployeeFilter] = useState("all");
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [rows, setRows] = useState<AttendanceRow[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState<"csv" | "xlsx" | null>(null);

  useEffect(() => {
    if (!canView) return;

    let active = true;
    apiFetch<any>("/api/v1/users?status=active&limit=200")
      .then((result) => {
        const list = Array.isArray(result) ? result : result?.items || result?.users || [];
        if (active) {
          setEmployees(list.map((user: any) => ({ ...user, id: Number(user.id) })));
        }
      })
      .catch(() => {
        if (active) setEmployees([]);
      });

    return () => {
      active = false;
    };
  }, [canView]);

  const loadRegister = useCallback(async (targetPage = 1) => {
    if (!canView || !startDate || !endDate) return;

    if (endDate < startDate) {
      toast.error("End date must be on or after start date.");
      return;
    }

    setLoading(true);
    try {
      const params = new URLSearchParams({
        start_date: startDate,
        end_date: endDate,
        page: String(targetPage),
        page_size: "50",
      });

      if (status !== "all") params.set("status", status);
      if (department !== "all") params.set("department", department);
      if (employeeFilter !== "all") params.set("employee_id", employeeFilter);

      const result = await apiFetch<RegisterResponse>(
        `/api/v1/attendance/register?${params.toString()}`
      );

      setRows(result.rows || []);
      setTotal(result.total || 0);
      setTotalPages(result.total_pages || 0);
      setPage(result.page || targetPage);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load attendance register.");
      setRows([]);
      setTotal(0);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  }, [canView, startDate, endDate, status, department, employeeFilter]);

  useEffect(() => {
    void loadRegister(1);
  }, [loadRegister]);

  const selectDatePreset = (preset: Exclude<DatePreset, "custom">) => {
    const range = getDateRange(preset);
    setDatePreset(preset);
    setStartDate(range.startDate);
    setEndDate(range.endDate);
    setPage(1);
  };

  const changeStartDate = (value: string) => {
    setDatePreset("custom");
    setStartDate(value);
    setPage(1);
  };

  const changeEndDate = (value: string) => {
    setDatePreset("custom");
    setEndDate(value);
    setPage(1);
  };

  const downloadReport = async (format: "csv" | "xlsx") => {
    if (!canView) return;

    if (!startDate || !endDate || endDate < startDate) {
      toast.error("Please choose a valid date range.");
      return;
    }

    setExporting(format);
    try {
      const params = new URLSearchParams({
        start_date: startDate,
        end_date: endDate,
        file_format: format,
      });

      if (status !== "all") params.set("status", status);
      if (department !== "all") params.set("department", department);
      if (employeeFilter !== "all") params.set("employee_id", employeeFilter);

      const extension = format === "csv" ? "csv" : "xlsx";
      await apiDownload(
        `/api/v1/attendance/export?${params.toString()}`,
        `attendance-${startDate}-to-${endDate}.${extension}`
      );
      toast.success(`${format.toUpperCase()} attendance report downloaded.`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Attendance export failed.");
    } finally {
      setExporting(null);
    }
  };

  const departments = useMemo(
    () =>
      Array.from(
        new Set(employees.map((employee) => employee.department).filter(Boolean) as string[])
      ).sort(),
    [employees]
  );

  if (!canView) {
    return (
      <div className="p-6">
        <Card>
          <CardHeader>
            <CardTitle>Attendance Register</CardTitle>
            <CardDescription>
              This page is available to tenant Admins and Managers.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <CalendarDays className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-semibold">Attendance Register</h1>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Review daily attendance summaries and export reports for your permitted employee scope.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={() => void downloadReport("csv")}
            disabled={!!exporting || loading}
          >
            {exporting === "csv" ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <FileText className="mr-2 h-4 w-4" />
            )}
            {exporting === "csv" ? "Preparing CSV..." : "Export CSV"}
          </Button>
          <Button
            onClick={() => void downloadReport("xlsx")}
            disabled={!!exporting || loading}
          >
            {exporting === "xlsx" ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <FileSpreadsheet className="mr-2 h-4 w-4" />
            )}
            {exporting === "xlsx" ? "Preparing Excel..." : "Export Excel"}
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Attendance period</CardTitle>
          <CardDescription>
            Quickly switch between today, this week and this month, or choose a custom date range.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              variant={datePreset === "today" ? "default" : "outline"}
              onClick={() => selectDatePreset("today")}
            >
              Today
            </Button>
            <Button
              type="button"
              size="sm"
              variant={datePreset === "week" ? "default" : "outline"}
              onClick={() => selectDatePreset("week")}
            >
              This Week
            </Button>
            <Button
              type="button"
              size="sm"
              variant={datePreset === "month" ? "default" : "outline"}
              onClick={() => selectDatePreset("month")}
            >
              This Month
            </Button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium">From date</label>
              <Input type="date" value={startDate} onChange={(event) => changeStartDate(event.target.value)} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium">To date</label>
              <Input type="date" value={endDate} onChange={(event) => changeEndDate(event.target.value)} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium">Attendance status</label>
              <Select value={status} onValueChange={(value) => setStatus(value)}>
                <SelectTrigger>
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  {attendanceStatuses.map((value) => (
                    <SelectItem key={value} value={value}>
                      {statusLabel(value)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium">Department</label>
              <Select value={department} onValueChange={setDepartment}>
                <SelectTrigger>
                  <SelectValue placeholder="All departments" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All departments</SelectItem>
                  {departments.map((value) => (
                    <SelectItem key={value} value={value}>
                      {value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-[220px] flex-1">
              <label className="mb-1.5 block text-sm font-medium">Employee</label>
              <Select value={employeeFilter} onValueChange={(value) => setEmployeeFilter(value)}>
                <SelectTrigger>
                  <SelectValue placeholder="All employees" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All employees</SelectItem>
                  {employees.map((employee) => (
                    <SelectItem key={employee.id} value={String(employee.id)}>
                      {employee.full_name ||
                        employee.name ||
                        employee.email ||
                        `Employee ${employee.id}`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button onClick={() => void loadRegister(1)} disabled={loading}>
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <RefreshCw className="mr-2 h-4 w-4" />
              )}
              Apply filters
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <Users className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Attendance records</p>
              <p className="text-xl font-semibold">{total}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Employees on current page</p>
            <p className="text-xl font-semibold">
              {new Set(rows.map((row) => row.employee.id)).size}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Daily attendance</CardTitle>
          <CardDescription>
            {startDate} to {endDate} · {total} records
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="p-3">Employee</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Check-in</th>
                  <th className="p-3">Check-out</th>
                  <th className="p-3">Worked</th>
                  <th className="p-3">Break</th>
                  <th className="p-3">Late</th>
                  <th className="p-3">Overtime</th>
                  <th className="p-3">Review</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={10} className="p-8 text-center">
                      <Loader2 className="mx-auto h-5 w-5 animate-spin" />
                    </td>
                  </tr>
                ) : rows.length > 0 ? (
                  rows.map((row) => (
                    <tr key={row.summary_id} className="border-b last:border-0">
                      <td className="p-3">
                        <div className="font-medium">{row.employee.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {row.employee.department || row.employee.email || "—"}
                        </div>
                      </td>
                      <td className="whitespace-nowrap p-3">{row.business_date}</td>
                      <td className="p-3">
                        <Badge variant={statusBadgeVariant(row.status)}>
                          {statusLabel(row.status)}
                        </Badge>
                      </td>
                      <td className="whitespace-nowrap p-3">
                        {row.first_check_in_at
                          ? new Date(row.first_check_in_at).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : "—"}
                      </td>
                      <td className="whitespace-nowrap p-3">
                        {row.last_check_out_at
                          ? new Date(row.last_check_out_at).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : "—"}
                      </td>
                      <td className="whitespace-nowrap p-3">{minutesLabel(row.worked_minutes)}</td>
                      <td className="whitespace-nowrap p-3">{minutesLabel(row.break_minutes)}</td>
                      <td className="whitespace-nowrap p-3">
                        {row.is_late ? `${row.late_minutes} min` : "—"}
                      </td>
                      <td className="whitespace-nowrap p-3">{minutesLabel(row.overtime_minutes)}</td>
                      <td className="p-3">
                        {row.review_required || row.missing_check_out ? (
                          <span
                            className="text-amber-600"
                            title={
                              row.review_reason ||
                              (row.missing_check_out ? "Missing check-out" : "Review required")
                            }
                          >
                            Required
                          </span>
                        ) : (
                          "—"
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={10} className="p-8 text-center text-muted-foreground">
                      No attendance records found for these filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              Page {page} of {Math.max(totalPages, 1)}
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={loading || page <= 1}
                onClick={() => void loadRegister(page - 1)}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={loading || page >= totalPages}
                onClick={() => void loadRegister(page + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function AttendanceRegisterRoute() {
  return (
    <HRWorkforceGuard access="admin_manager">
      <AttendanceRegisterPanel />
    </HRWorkforceGuard>
  );
}
