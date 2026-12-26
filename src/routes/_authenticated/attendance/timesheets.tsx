import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { defineRoute } from "@/lib/router-compat";
import { useAuth } from "@/hooks/use-auth";
import { timesheetsApi } from "@/lib/hr-workforce.api";
import type { Timesheet, TimesheetStatus } from "@/lib/hr-workforce.api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  CalendarDays, Clock3, FileClock, CheckCircle2, XCircle, RefreshCw,
  Loader2, Search, ClipboardList, History, Send, Users, TrendingUp,
  Coffee, Timer, ChartNoAxesCombined,
} from "lucide-react";
import {
  Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/attendance/timesheets")({
  head: () => ({ meta: [{ title: "Timesheets — DigiCRM AI" }] }),
  component: TimesheetsPage,
});

type DecisionState = { timesheet: Timesheet; decision: "approved" | "rejected" } | null;
const CHART_COLORS = ["#2563eb", "#16a34a", "#d97706", "#dc2626"];

function formatMinutes(value: number | null | undefined): string {
  const minutes = Math.max(0, Number(value || 0));
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}
function formatHours(value: number): string { return `${(value / 60).toFixed(1)}h`; }
function formatDate(value: string): string {
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}
function formatDateTime(value: string | null | undefined): string {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
}
function statusVariant(status: TimesheetStatus): "default" | "secondary" | "destructive" | "outline" {
  if (status === "approved") return "default";
  if (status === "rejected") return "destructive";
  if (status === "submitted") return "secondary";
  return "outline";
}

function TimesheetsPage() {
  const { user } = useAuth();
  const role = String(user?.role || "").trim().toLowerCase().replace(/[\s-]+/g, "_");
  const canReview = role === "admin" || role === "manager" || role === "sales_manager";
  const [timesheets, setTimesheets] = useState<Timesheet[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [decision, setDecision] = useState<DecisionState>(null);
  const [decisionReason, setDecisionReason] = useState("");
  const [decisionBusy, setDecisionBusy] = useState(false);
  const [submitBusyId, setSubmitBusyId] = useState<number | null>(null);

  const loadTimesheets = useCallback(async (refresh = false) => {
    if (refresh) setRefreshing(true); else setLoading(true);
    try {
      const result = await timesheetsApi.list({
        status: statusFilter === "all" ? undefined : statusFilter as TimesheetStatus,
        start_date: startDate || undefined,
        end_date: endDate || undefined,
        limit: 200,
        offset: 0,
      });
      setTimesheets(Array.isArray(result) ? result : []);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load timesheets.");
      setTimesheets([]);
    } finally { setLoading(false); setRefreshing(false); }
  }, [statusFilter, startDate, endDate]);

  useEffect(() => { void loadTimesheets(); }, [loadTimesheets]);

  const filteredTimesheets = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return timesheets;
    return timesheets.filter((sheet) => [
      String(sheet.user_id), sheet.employee_description || "", sheet.decision_reason || "", sheet.business_date,
      ...sheet.entries.map((entry) => `${entry.title} ${entry.description || ""} ${entry.source_module || ""}`),
    ].some((value) => value.toLowerCase().includes(query)));
  }, [timesheets, search]);

  const summary = useMemo(() => ({
    total: timesheets.length,
    draft: timesheets.filter((item) => item.status === "draft").length,
    submitted: timesheets.filter((item) => item.status === "submitted").length,
    approved: timesheets.filter((item) => item.status === "approved").length,
    rejected: timesheets.filter((item) => item.status === "rejected").length,
    attendance: timesheets.reduce((sum, item) => sum + Number(item.attendance_worked_minutes || 0), 0),
    productive: timesheets.reduce((sum, item) => sum + Number(item.productive_minutes || 0), 0),
    breaks: timesheets.reduce((sum, item) => sum + Number(item.break_minutes || 0), 0),
    overtime: timesheets.reduce((sum, item) => sum + Number(item.overtime_minutes || 0), 0),
  }), [timesheets]);

  const dailyChart = useMemo(() => {
    const map = new Map<string, { date: string; attendance: number; productive: number; breaks: number; overtime: number }>();
    for (const item of timesheets) {
      const key = item.business_date;
      const row = map.get(key) || { date: key, attendance: 0, productive: 0, breaks: 0, overtime: 0 };
      row.attendance += Number(item.attendance_worked_minutes || 0);
      row.productive += Number(item.productive_minutes || 0);
      row.breaks += Number(item.break_minutes || 0);
      row.overtime += Number(item.overtime_minutes || 0);
      map.set(key, row);
    }
    return [...map.values()].sort((a, b) => a.date.localeCompare(b.date)).slice(-14).map((row) => ({
      ...row, label: new Date(`${row.date}T00:00:00`).toLocaleDateString(undefined, { day: "numeric", month: "short" }),
    }));
  }, [timesheets]);

  const statusChart = useMemo(() => [
    { name: "Draft", value: summary.draft }, { name: "Submitted", value: summary.submitted },
    { name: "Approved", value: summary.approved }, { name: "Rejected", value: summary.rejected },
  ].filter((item) => item.value > 0), [summary]);

  const employeeChart = useMemo(() => {
    const map = new Map<number, { employee: string; attendance: number; productive: number }>();
    for (const item of timesheets) {
      const id = Number(item.user_id);
      const row = map.get(id) || { employee: item.employee_description?.trim() || `Employee #${id}`, attendance: 0, productive: 0 };
      row.attendance += Number(item.attendance_worked_minutes || 0);
      row.productive += Number(item.productive_minutes || 0);
      map.set(id, row);
    }
    return [...map.values()].sort((a, b) => b.attendance - a.attendance).slice(0, 8).map((row) => ({
      ...row, attendance: Number((row.attendance / 60).toFixed(1)), productive: Number((row.productive / 60).toFixed(1)),
    }));
  }, [timesheets]);

  async function submitTimesheet(sheet: Timesheet) {
    setSubmitBusyId(sheet.id);
    try { await timesheetsApi.submit(sheet.id); toast.success("Timesheet submitted for approval."); await loadTimesheets(true); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Unable to submit timesheet."); }
    finally { setSubmitBusyId(null); }
  }
  async function saveDecision() {
    if (!decision) return;
    setDecisionBusy(true);
    try {
      await timesheetsApi.decide(decision.timesheet.id, { decision: decision.decision, decision_reason: decisionReason.trim() || null });
      toast.success(`Timesheet ${decision.decision}.`); setDecision(null); setDecisionReason(""); await loadTimesheets(true);
    } catch (error) { toast.error(error instanceof Error ? error.message : "Unable to save the timesheet decision."); }
    finally { setDecisionBusy(false); }
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2"><ClipboardList className="h-6 w-6 text-primary" /><h1 className="text-2xl font-semibold tracking-tight">Timesheets</h1></div>
          <p className="mt-1 text-sm text-muted-foreground">Workforce time analytics, attendance-derived hours, CRM activity and approvals.</p>
        </div>
        <Button variant="outline" onClick={() => void loadTimesheets(true)} disabled={loading || refreshing}>
          {refreshing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}Refresh
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard label="Timesheets" value={summary.total} icon={<FileClock className="h-5 w-5 text-primary" />} />
        <SummaryCard label="Attendance time" value={formatMinutes(summary.attendance)} icon={<Clock3 className="h-5 w-5 text-primary" />} />
        <SummaryCard label="Productive time" value={formatMinutes(summary.productive)} icon={<TrendingUp className="h-5 w-5 text-emerald-600" />} />
        <SummaryCard label="Break time" value={formatMinutes(summary.breaks)} icon={<Coffee className="h-5 w-5 text-amber-600" />} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Awaiting review" value={summary.submitted} hint="Submitted timesheets" icon={<Users className="h-4 w-4" />} />
        <MetricCard label="Approved" value={summary.approved} hint="Approved in selected range" icon={<CheckCircle2 className="h-4 w-4" />} />
        <MetricCard label="Overtime" value={formatMinutes(summary.overtime)} hint="Recorded overtime" icon={<Timer className="h-4 w-4" />} />
        <MetricCard label="Rejected" value={summary.rejected} hint="Returned for correction" icon={<XCircle className="h-4 w-4" />} />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader><CardTitle className="flex items-center gap-2 text-base"><ChartNoAxesCombined className="h-4 w-4" />Daily time breakdown</CardTitle><CardDescription>Attendance, productive, break and overtime minutes for the latest 14 dates in the selected range.</CardDescription></CardHeader>
          <CardContent>
            {dailyChart.length === 0 ? <ChartEmpty loading={loading} /> : <div className="h-[300px] w-full"><ResponsiveContainer width="100%" height="100%"><BarChart data={dailyChart} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="label" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `${Math.round(Number(value) / 60)}h`} />
              <Tooltip formatter={(value) => formatMinutes(Number(value))} /><Legend />
              <Bar dataKey="attendance" name="Attendance" fill="#2563eb" radius={[3, 3, 0, 0]} />
              <Bar dataKey="productive" name="Productive" fill="#16a34a" radius={[3, 3, 0, 0]} />
              <Bar dataKey="breaks" name="Breaks" fill="#d97706" radius={[3, 3, 0, 0]} />
              <Bar dataKey="overtime" name="Overtime" fill="#7c3aed" radius={[3, 3, 0, 0]} />
            </BarChart></ResponsiveContainer></div>}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Approval status</CardTitle><CardDescription>Distribution of timesheets in the current view.</CardDescription></CardHeader>
          <CardContent>
            {statusChart.length === 0 ? <ChartEmpty loading={loading} /> : <div className="h-[260px] w-full"><ResponsiveContainer width="100%" height="100%"><PieChart>
              <Pie data={statusChart} dataKey="value" nameKey="name" innerRadius={58} outerRadius={88} paddingAngle={3}>
                {statusChart.map((entry, index) => <Cell key={entry.name} fill={CHART_COLORS[index % CHART_COLORS.length]} />)}
              </Pie><Tooltip /><Legend />
            </PieChart></ResponsiveContainer></div>}
          </CardContent>
        </Card>
      </div>

      {canReview && <Card>
        <CardHeader><CardTitle className="text-base">Employee time comparison</CardTitle><CardDescription>Top 8 employees by recorded attendance hours in your permitted scope.</CardDescription></CardHeader>
        <CardContent>
          {employeeChart.length === 0 ? <ChartEmpty loading={loading} /> : <div className="h-[290px] w-full"><ResponsiveContainer width="100%" height="100%"><BarChart data={employeeChart} layout="vertical" margin={{ top: 4, right: 16, left: 16, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} /><XAxis type="number" tickLine={false} axisLine={false} unit="h" /><YAxis type="category" dataKey="employee" width={120} tickLine={false} axisLine={false} /><Tooltip formatter={(value) => `${Number(value).toFixed(1)}h`} /><Legend />
            <Bar dataKey="attendance" name="Attendance" fill="#2563eb" radius={[0, 4, 4, 0]} /><Bar dataKey="productive" name="Productive" fill="#16a34a" radius={[0, 4, 4, 0]} />
          </BarChart></ResponsiveContainer></div>}
        </CardContent>
      </Card>}

      {canReview && summary.submitted > 0 && <Card className="border-amber-500/30 bg-amber-500/5"><CardContent className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="font-medium">{summary.submitted} timesheet{summary.submitted === 1 ? "" : "s"} awaiting your review</p><p className="text-sm text-muted-foreground">Review submitted timesheets for employees in your permitted scope.</p></div><Badge variant="secondary">Approval queue</Badge></CardContent></Card>}

      <Card>
        <CardHeader className="pb-3"><CardTitle className="text-base">Timesheet register</CardTitle><CardDescription>{canReview ? "Managers see their assigned team; Admins see the tenant. Executives see their own timesheets." : "Your daily timesheets and their approval status."}</CardDescription></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 md:grid-cols-[minmax(220px,1fr)_170px_170px_170px]">
            <div className="relative"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-9" placeholder="Search date, employee ID or activity" value={search} onChange={(event) => setSearch(event.target.value)} /></div>
            <div className="space-y-1"><Label htmlFor="timesheet-status" className="text-xs text-muted-foreground">Status</Label><select id="timesheet-status" className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option value="all">All statuses</option><option value="draft">Draft</option><option value="submitted">Submitted</option><option value="approved">Approved</option><option value="rejected">Rejected</option></select></div>
            <div className="space-y-1"><Label htmlFor="timesheet-start" className="text-xs text-muted-foreground">From date</Label><Input id="timesheet-start" type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} /></div>
            <div className="space-y-1"><Label htmlFor="timesheet-end" className="text-xs text-muted-foreground">To date</Label><Input id="timesheet-end" type="date" value={endDate} min={startDate || undefined} onChange={(event) => setEndDate(event.target.value)} /></div>
          </div>
          {loading ? <div className="flex items-center justify-center gap-2 py-14 text-sm text-muted-foreground"><Loader2 className="h-5 w-5 animate-spin" />Loading timesheets…</div>
            : filteredTimesheets.length === 0 ? <div className="rounded-lg border border-dashed py-12 text-center"><CalendarDays className="mx-auto mb-3 h-8 w-8 text-muted-foreground" /><p className="font-medium">No timesheets found</p><p className="mt-1 text-sm text-muted-foreground">Try another date range or status filter. Daily timesheets are generated from finalized attendance when enabled by policy.</p></div>
            : <div className="space-y-3">{filteredTimesheets.map((sheet) => <div key={sheet.id} className="rounded-lg border">
              <button type="button" className="flex w-full flex-col gap-3 p-4 text-left transition-colors hover:bg-muted/30 sm:flex-row sm:items-center sm:justify-between" onClick={() => setExpandedId((current) => current === sheet.id ? null : sheet.id)} aria-expanded={expandedId === sheet.id}>
                <div className="min-w-0 space-y-1"><div className="flex flex-wrap items-center gap-2"><span className="font-medium">{formatDate(sheet.business_date)}</span><Badge variant={statusVariant(sheet.status)}>{sheet.status.replaceAll("_", " ")}</Badge><Badge variant="outline">{sheet.source_type.replaceAll("_", " ")}</Badge></div><p className="text-xs text-muted-foreground">Timesheet #{sheet.id} · Employee #{sheet.user_id} · {sheet.entries.length} entr{sheet.entries.length === 1 ? "y" : "ies"}</p></div>
                <div className="grid grid-cols-3 gap-4 text-sm sm:min-w-[330px]"><div><p className="text-xs text-muted-foreground">Attendance</p><p className="font-medium">{formatMinutes(sheet.attendance_worked_minutes)}</p></div><div><p className="text-xs text-muted-foreground">Productive</p><p className="font-medium">{formatMinutes(sheet.productive_minutes)}</p></div><div><p className="text-xs text-muted-foreground">Overtime</p><p className="font-medium">{formatMinutes(sheet.overtime_minutes)}</p></div></div>
              </button>
              {expandedId === sheet.id && <div className="space-y-4 border-t bg-muted/10 p-4">
                <div className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4"><Info label="Submitted" value={formatDateTime(sheet.submitted_at)} /><Info label="Reviewed" value={formatDateTime(sheet.reviewed_at)} /><Info label="Break time" value={formatMinutes(sheet.break_minutes)} /><Info label="Manager at submission" value={sheet.assigned_manager_at_submission_id ? `Employee #${sheet.assigned_manager_at_submission_id}` : "—"} /></div>
                {sheet.employee_description && <div className="rounded-md bg-background p-3 text-sm"><p className="mb-1 text-xs font-medium text-muted-foreground">Employee note</p><p className="whitespace-pre-wrap">{sheet.employee_description}</p></div>}
                {sheet.decision_reason && <div className="rounded-md bg-background p-3 text-sm"><p className="mb-1 text-xs font-medium text-muted-foreground">Review decision reason</p><p className="whitespace-pre-wrap">{sheet.decision_reason}</p></div>}
                <div><div className="mb-2 flex items-center gap-2 text-sm font-medium"><History className="h-4 w-4" />Work entries</div>{sheet.entries.length === 0 ? <p className="rounded-md border border-dashed p-4 text-sm text-muted-foreground">No itemized entries are attached to this timesheet.</p> : <div className="space-y-2">{sheet.entries.map((entry) => <div key={entry.id} className="flex flex-col gap-2 rounded-md border bg-background p-3 sm:flex-row sm:items-start sm:justify-between"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><p className="text-sm font-medium">{entry.title}</p><Badge variant="outline">{entry.entry_type.replaceAll("_", " ")}</Badge>{entry.source_module && <Badge variant="secondary">{entry.source_module}</Badge>}</div>{entry.description && <p className="mt-1 whitespace-pre-wrap text-sm text-muted-foreground">{entry.description}</p>}<p className="mt-1 text-xs text-muted-foreground">{formatDateTime(entry.start_at)}{entry.end_at ? ` – ${formatDateTime(entry.end_at)}` : ""}</p></div><div className="shrink-0 text-sm font-medium">{formatMinutes(entry.duration_minutes)}{entry.break_minutes > 0 && <p className="text-xs font-normal text-muted-foreground">{formatMinutes(entry.break_minutes)} break</p>}</div></div>)}</div>}</div>
                <div className="flex flex-wrap justify-end gap-2">{(sheet.status === "draft" || sheet.status === "rejected") && Number(user?.id) === sheet.user_id && <Button size="sm" onClick={() => void submitTimesheet(sheet)} disabled={submitBusyId === sheet.id}>{submitBusyId === sheet.id ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}Submit for approval</Button>}
                  {canReview && sheet.status === "submitted" && <><Button size="sm" variant="outline" onClick={() => { setDecisionReason(""); setDecision({ timesheet: sheet, decision: "rejected" }); }}><XCircle className="mr-2 h-4 w-4" />Reject</Button><Button size="sm" onClick={() => { setDecisionReason(""); setDecision({ timesheet: sheet, decision: "approved" }); }}><CheckCircle2 className="mr-2 h-4 w-4" />Approve</Button></>}</div>
              </div>}
            </div>)}</div>}
        </CardContent>
      </Card>

      <Dialog open={decision !== null} onOpenChange={(open) => { if (!open && !decisionBusy) setDecision(null); }}>
        <DialogContent><DialogHeader><DialogTitle>{decision?.decision === "approved" ? "Approve timesheet" : "Reject timesheet"}</DialogTitle><DialogDescription>{decision ? `Timesheet #${decision.timesheet.id} for ${formatDate(decision.timesheet.business_date)}.` : "Review the selected timesheet."}</DialogDescription></DialogHeader>
          <div className="space-y-2"><Label htmlFor="timesheet-decision-reason">Decision note (optional)</Label><Textarea id="timesheet-decision-reason" value={decisionReason} onChange={(event) => setDecisionReason(event.target.value)} placeholder="Add a note for the employee…" rows={4} /></div>
          <DialogFooter><Button variant="outline" onClick={() => setDecision(null)} disabled={decisionBusy}>Cancel</Button><Button variant={decision?.decision === "rejected" ? "destructive" : "default"} onClick={() => void saveDecision()} disabled={!decision || decisionBusy}>{decisionBusy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Confirm {decision?.decision}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function SummaryCard({ label, value, icon }: { label: string; value: string | number; icon: ReactNode }) {
  return <Card><CardContent className="flex items-center gap-3 p-4"><div className="rounded-lg bg-muted p-2">{icon}</div><div className="min-w-0"><p className="text-xs text-muted-foreground">{label}</p><p className="text-xl font-semibold">{value}</p></div></CardContent></Card>;
}
function MetricCard({ label, value, hint, icon }: { label: string; value: string | number; hint: string; icon: ReactNode }) {
  return <Card><CardContent className="flex items-start justify-between gap-3 p-4"><div><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 text-xl font-semibold">{value}</p><p className="mt-1 text-xs text-muted-foreground">{hint}</p></div><div className="rounded-lg bg-muted p-2 text-muted-foreground">{icon}</div></CardContent></Card>;
}
function Info({ label, value }: { label: string; value: string }) { return <div><p className="text-xs text-muted-foreground">{label}</p><p className="font-medium">{value}</p></div>; }
function ChartEmpty({ loading }: { loading: boolean }) { return <div className="flex h-[260px] items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">{loading ? "Loading analytics…" : "No time data available for this selection."}</div>; }
