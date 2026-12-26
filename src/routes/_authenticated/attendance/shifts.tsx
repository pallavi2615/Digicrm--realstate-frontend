import { useCallback, useEffect, useMemo, useState } from "react";
import { defineRoute } from "@/lib/router-compat";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Clock3, Loader2, RefreshCw, Coffee, CalendarClock } from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/hr-workforce/shifts")({
  head: () => ({ meta: [{ title: "My Shifts & Work Hours — DigiCRM AI" }] }),
  component: AttendanceShiftsPage,
});

type ShiftAssignment = {
  id: number;
  employee_id: number;
  employee_name: string;
  employee_email: string;
  department: string | null;
  shift_template_id: number;
  shift_name: string;
  shift_version: number;
  start_time: string;
  end_time: string;
  crosses_midnight: boolean;
  effective_from: string;
  effective_to: string | null;
  is_active: boolean;
  assigned_by: number | null;
  notes: string | null;
};

type AssignmentResponse = { items?: ShiftAssignment[] };
type ViewMode = "today" | "week";

function toLocalDateString(value: Date) {
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, "0");
  const day = String(value.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getRange(mode: ViewMode) {
  const today = new Date();
  const endToday = toLocalDateString(today);
  if (mode === "today") return { startDate: endToday, endDate: endToday };
  const monday = new Date(today);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  return { startDate: toLocalDateString(monday), endDate: toLocalDateString(sunday) };
}

function timeLabel(value: string) {
  if (!value) return "—";
  const [hourText, minuteText] = value.split(":");
  const hour = Number(hourText);
  const minute = Number(minuteText || 0);
  if (!Number.isFinite(hour)) return value;
  const suffix = hour >= 12 ? "PM" : "AM";
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${suffix}`;
}

function dateLabel(value: string | null) {
  if (!value) return "No end date";
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString(undefined, { weekday: "short", day: "2-digit", month: "short", year: "numeric" });
}

function scheduledDuration(start: string, end: string, crossesMidnight: boolean) {
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  if (![sh, sm, eh, em].every(Number.isFinite)) return "—";
  let minutes = eh * 60 + em - (sh * 60 + sm);
  if (crossesMidnight || minutes < 0) minutes += 24 * 60;
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m scheduled`;
}

function AttendanceShiftsPage() {
  const { user, isAdmin, isManager, isExecutive, isSuperAdmin } = useAuth();
  const role = String(user?.role || "").trim().toLowerCase();
  const canView = !isSuperAdmin && (isAdmin || isManager || isExecutive || ["admin", "manager", "executive", "sales_manager", "sales_executive"].includes(role));
  const employeeId = Number(user?.id);
  const [view, setView] = useState<ViewMode>("today");
  const [assignments, setAssignments] = useState<ShiftAssignment[]>([]);
  const [loading, setLoading] = useState(true);
  const range = useMemo(() => getRange(view), [view]);

  const loadAssignments = useCallback(async () => {
    if (!canView || !Number.isInteger(employeeId) || employeeId <= 0) {
      setAssignments([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const params = new URLSearchParams({
        start_date: range.startDate,
        end_date: range.endDate,
        employee_id: String(employeeId),
      });
      const result = await apiFetch<AssignmentResponse>(`/api/v1/attendance/shifts/assignments?${params.toString()}`);
      setAssignments(Array.isArray(result?.items) ? result.items : []);
    } catch (error) {
      setAssignments([]);
      toast.error(error instanceof Error ? error.message : "Unable to load your shift schedule.");
    } finally {
      setLoading(false);
    }
  }, [canView, employeeId, range.startDate, range.endDate]);

  useEffect(() => { void loadAssignments(); }, [loadAssignments]);

  const totalScheduledMinutes = useMemo(() => assignments.reduce((total, item) => {
    const label = scheduledDuration(item.start_time, item.end_time, item.crosses_midnight);
    const match = label.match(/^(\d+)h\s+(\d+)m/);
    return total + (match ? Number(match[1]) * 60 + Number(match[2]) : 0);
  }, 0), [assignments]);

  const periodLabel = view === "today"
    ? `Today · ${dateLabel(range.startDate)}`
    : `${dateLabel(range.startDate)} – ${dateLabel(range.endDate)}`;

  if (!canView) {
    return <div className="p-6 text-sm text-muted-foreground">You do not have permission to view a personal shift schedule.</div>;
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Clock3 className="h-5 w-5 text-muted-foreground" />
            <h1 className="text-2xl font-semibold">My Shifts &amp; Work Hours</h1>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">View your own assigned working hours for today or this week.</p>
        </div>
        <Button type="button" variant="outline" onClick={() => void loadAssignments()} disabled={loading}>
          <RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />Refresh
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant={view === "today" ? "default" : "outline"} onClick={() => setView("today")}>Today</Button>
        <Button type="button" size="sm" variant={view === "week" ? "default" : "outline"} onClick={() => setView("week")}>This Week</Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <CalendarClock className="h-7 w-7 text-muted-foreground" />
            <div><p className="text-xs text-muted-foreground">Assigned shifts in this view</p><p className="text-2xl font-semibold">{loading ? "—" : assignments.length}</p></div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <Clock3 className="h-7 w-7 text-muted-foreground" />
            <div><p className="text-xs text-muted-foreground">Total scheduled time</p><p className="text-2xl font-semibold">{loading ? "—" : `${Math.floor(totalScheduledMinutes / 60)}h ${totalScheduledMinutes % 60}m`}</p></div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{view === "today" ? "Today's shift" : "This week's shifts"}</CardTitle>
          <CardDescription>{periodLabel}</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center gap-2 py-10 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading your shift schedule…</div>
          ) : assignments.length === 0 ? (
            <div className="rounded-lg border border-dashed p-8 text-center">
              <CalendarDays className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
              <p className="font-medium">No shift assigned for this period</p>
              <p className="mt-1 text-sm text-muted-foreground">If a shift is assigned to you, it will appear here.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {assignments.map((assignment) => (
                <div key={assignment.id} className="rounded-lg border p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold">{assignment.shift_name}</span>
                        <Badge variant="outline">Version {assignment.shift_version}</Badge>
                        <Badge variant="default">Assigned to you</Badge>
                      </div>
                      <p className="text-lg font-medium">{timeLabel(assignment.start_time)} – {timeLabel(assignment.end_time)}</p>
                      <p className="text-sm text-muted-foreground">{scheduledDuration(assignment.start_time, assignment.end_time, assignment.crosses_midnight)}{assignment.crosses_midnight ? " · Overnight shift" : ""}</p>
                      <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><CalendarDays className="h-3.5 w-3.5" />Effective {dateLabel(assignment.effective_from)} – {dateLabel(assignment.effective_to)}</p>
                      {assignment.notes && <p className="pt-1 text-xs text-muted-foreground">Note: {assignment.notes}</p>}
                    </div>
                    <Badge variant="outline">{assignment.is_active ? "Active assignment" : "Inactive assignment"}</Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex items-start gap-3 p-4">
          <Coffee className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
          <div><p className="text-sm font-medium">Shift changes</p><p className="mt-1 text-sm text-muted-foreground">If your assigned shift is incorrect or missing, contact your Manager or tenant Admin. Shift configuration and assignments are managed separately.</p></div>
        </CardContent>
      </Card>
    </div>
  );
}
