import { useCallback, useEffect, useMemo, useState } from "react";
import { defineRoute } from "@/lib/router-compat";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/hooks/use-auth";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Activity,
  AlertTriangle,
  Clock3,
  Coffee,
  RefreshCw,
  Users,
  BriefcaseBusiness,
} from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/attendance/activity-monitor")({
  head: () => ({ meta: [{ title: "Activity Monitor — DigiCRM AI" }] }),
  component: ActivityMonitorPage,
});

type ActivitySession = {
  id: number;
  employee_id: number;
  employee_name: string | null;
  business_date: string;
  current_status: string;
  state_started_at: string | null;
  work_started_at: string | null;
  last_crm_activity_at: string | null;
  worked_minutes: number;
  break_minutes: number;
  current_state_elapsed_minutes: number;
  inactive_signal: boolean;
  minutes_since_crm_activity: number | null;
  ended_at: string | null;
  last_event_id: number | null;
};

type ActivitySessionsResponse = {
  business_date: string;
  items: ActivitySession[];
};

function localDateValue() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatMinutes(value: number | null | undefined) {
  const minutes = Math.max(0, Math.floor(Number(value) || 0));
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return hours > 0 ? `${hours}h ${remainder}m` : `${remainder}m`;
}

function formatTimestamp(value: string | null) {
  if (!value) return "—";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "—";
  return parsed.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function statusLabel(status: string) {
  if (!status) return "Unknown";
  return status
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function statusVariant(status: string): "default" | "secondary" | "destructive" | "outline" {
  if (status === "working") return "default";
  if (status === "not_started" || status === "ended") return "secondary";
  if (status.toLowerCase().includes("break")) return "outline";
  return "secondary";
}

function ActivityMonitorPage() {
  const { user, roles, isAdmin, isManager, isSuperAdmin } = useAuth();
  const normalizedRole = String(user?.role || "").trim().toLowerCase().replace(/[\s-]+/g, "_");
  const roleSet = new Set((roles || []).map((role) => String(role).trim().toLowerCase()));
  const canOpenPage =
    !isSuperAdmin &&
    (isAdmin || isManager || normalizedRole === "admin" ||
      normalizedRole === "manager" || normalizedRole === "sales_manager" ||
      roleSet.has("admin") || roleSet.has("manager") || roleSet.has("sales_manager"));

  const [businessDate, setBusinessDate] = useState(localDateValue);
  const [items, setItems] = useState<ActivitySession[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");

  const loadSessions = useCallback(async (showSpinner = true) => {
    if (!canOpenPage) {
      setItems([]);
      setLoading(false);
      return;
    }

    if (showSpinner) setLoading(true);
    else setRefreshing(true);

    try {
      const response = await apiFetch<ActivitySessionsResponse>(
        `/api/v1/attendance/activity/sessions?business_date=${encodeURIComponent(businessDate)}`,
      );
      setItems(Array.isArray(response?.items) ? response.items : []);
    } catch (error: any) {
      console.error("Failed to load Activity Monitor:", error);
      toast.error(error?.message || "Unable to load activity sessions.");
      setItems([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [businessDate, canOpenPage]);

  useEffect(() => {
    void loadSessions(true);
  }, [loadSessions]);

  const visibleItems = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return items;
    return items.filter((item) =>
      `${item.employee_name || ""} ${item.employee_id}`.toLowerCase().includes(term),
    );
  }, [items, search]);

  const summary = useMemo(() => ({
    employees: items.length,
    working: items.filter((item) => item.current_status === "working").length,
    onBreak: items.filter((item) => item.current_status.toLowerCase().includes("break")).length,
    inactive: items.filter((item) => item.inactive_signal).length,
  }), [items]);

  if (!canOpenPage) {
    return (
      <div className="mx-auto max-w-3xl p-6">
        <Card>
          <CardHeader>
            <CardTitle>Activity Monitor unavailable</CardTitle>
            <CardDescription>
              This page is available to tenant Admins and Managers when Activity & Break is enabled.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold tracking-tight">Activity Monitor</h1>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            View employee work sessions, breaks, and CRM activity signals for the selected business date.
          </p>
        </div>
        <Button variant="outline" onClick={() => void loadSessions(false)} disabled={loading || refreshing}>
          <RefreshCw className={`mr-2 h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="w-full max-w-xs space-y-2">
          <label htmlFor="activity-business-date" className="text-sm font-medium">Business date</label>
          <Input
            id="activity-business-date"
            type="date"
            value={businessDate}
            onChange={(event) => setBusinessDate(event.target.value)}
          />
        </div>
        <div className="w-full max-w-sm space-y-2">
          <label htmlFor="activity-employee-search" className="text-sm font-medium">Search employee</label>
          <Input
            id="activity-employee-search"
            placeholder="Search by employee name or ID"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard title="Employees with sessions" value={summary.employees} icon={<Users className="h-4 w-4" />} />
        <SummaryCard title="Working" value={summary.working} icon={<BriefcaseBusiness className="h-4 w-4" />} />
        <SummaryCard title="On break" value={summary.onBreak} icon={<Coffee className="h-4 w-4" />} />
        <SummaryCard title="Inactive signals" value={summary.inactive} icon={<AlertTriangle className="h-4 w-4" />} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Employee activity</CardTitle>
          <CardDescription>
            Session totals are calculated by the backend. Inactive signals are based only on recorded CRM activity events, not keyboard, mouse, or foreground-app monitoring.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
              <RefreshCw className="h-4 w-4 animate-spin" /> Loading activity sessions…
            </div>
          ) : visibleItems.length === 0 ? (
            <div className="py-12 text-center">
              <Activity className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
              <p className="font-medium">No activity sessions found</p>
              <p className="mt-1 text-sm text-muted-foreground">
                No recorded sessions match this date and search.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-sm">
                <thead>
                  <tr className="border-b text-left text-muted-foreground">
                    <th className="px-3 py-3 font-medium">Employee</th>
                    <th className="px-3 py-3 font-medium">Status</th>
                    <th className="px-3 py-3 font-medium">Work started</th>
                    <th className="px-3 py-3 font-medium">Current state</th>
                    <th className="px-3 py-3 font-medium">Worked</th>
                    <th className="px-3 py-3 font-medium">Breaks</th>
                    <th className="px-3 py-3 font-medium">Last CRM activity</th>
                    <th className="px-3 py-3 font-medium">Signal</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleItems.map((item) => (
                    <tr key={item.id} className="border-b last:border-0 hover:bg-muted/40">
                      <td className="px-3 py-3">
                        <div className="font-medium">{item.employee_name || `Employee ${item.employee_id}`}</div>
                        <div className="text-xs text-muted-foreground">ID: {item.employee_id}</div>
                      </td>
                      <td className="px-3 py-3">
                        <Badge variant={statusVariant(item.current_status)}>
                          {statusLabel(item.current_status)}
                        </Badge>
                      </td>
                      <td className="px-3 py-3 tabular-nums">{formatTimestamp(item.work_started_at)}</td>
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-1.5">
                          <Clock3 className="h-3.5 w-3.5 text-muted-foreground" />
                          {formatMinutes(item.current_state_elapsed_minutes)}
                        </div>
                      </td>
                      <td className="px-3 py-3 tabular-nums">{formatMinutes(item.worked_minutes)}</td>
                      <td className="px-3 py-3 tabular-nums">{formatMinutes(item.break_minutes)}</td>
                      <td className="px-3 py-3 tabular-nums">{formatTimestamp(item.last_crm_activity_at)}</td>
                      <td className="px-3 py-3">
                        {item.inactive_signal ? (
                          <span className="inline-flex items-center gap-1 text-amber-600">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            {item.minutes_since_crm_activity == null
                              ? "Review"
                              : `${formatMinutes(item.minutes_since_crm_activity)} without CRM activity`}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">No alert</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between p-5">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="mt-1 text-2xl font-bold tabular-nums">{value}</p>
        </div>
        <div className="rounded-lg bg-muted p-3 text-muted-foreground">{icon}</div>
      </CardContent>
    </Card>
  );
}
