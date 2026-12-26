import { useCallback, useEffect, useState } from "react";
import { defineRoute } from "@/lib/router-compat";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { CalendarDays, Clock3, Loader2, Plus, RefreshCw, Save, Trash2, Users } from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/attendance/configure/shifts")({
  head: () => ({ meta: [{ title: "Shifts & Work Hours — DigiCRM AI" }] }),
  component: AttendanceShiftConfigurationPage,
});

type ShiftBreakRule = { name: string; duration_minutes: number; paid: boolean };
type ShiftTemplate = {
  id: number; name: string; description?: string | null; version: number;
  start_time: string; end_time: string; crosses_midnight: boolean;
  grace_period_minutes: number; minimum_working_minutes: number;
  break_rules: ShiftBreakRule[]; is_active?: boolean;
};
type ShiftAssignment = {
  id: number; employee_id: number; employee_name: string; employee_email: string;
  department: string | null; shift_template_id: number; shift_name: string;
  shift_version: number; start_time: string; end_time: string; crosses_midnight: boolean;
  effective_from: string; effective_to: string | null; is_active: boolean; notes: string | null;
};
type ShiftEmployee = {
  id: number; full_name: string; email: string; role: string; status: string;
  manager_id: number | null; department: string | null;
};
type TemplateForm = {
  name: string; description: string; start_time: string; end_time: string;
  crosses_midnight: boolean; grace_period_minutes: string;
  minimum_working_minutes: string; break_rules: ShiftBreakRule[];
};
type AssignmentForm = {
  employee_id: string; shift_template_id: string; effective_from: string;
  effective_to: string; notes: string;
};
const EMPTY_TEMPLATE: TemplateForm = {
  name: "", description: "", start_time: "09:00", end_time: "18:00",
  crosses_midnight: false, grace_period_minutes: "0", minimum_working_minutes: "0", break_rules: [],
};
const EMPTY_ASSIGNMENT: AssignmentForm = {
  employee_id: "", shift_template_id: "", effective_from: new Date().toISOString().slice(0, 10),
  effective_to: "", notes: "",
};
function minutesFromTime(value: string) {
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}
function formatDuration(total: number) {
  const safe = Math.max(0, Math.round(total));
  return `${Math.floor(safe / 60)}h ${safe % 60}m`;
}

function normalizeRole(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[\\s-]+/g, "_");
}

function AttendanceShiftConfigurationPage() {
  const { user, isAdmin, isManager, isSuperAdmin } = useAuth();

  // Use the authenticated user's canonical role first. Auth flags are fallback
  // values for contexts where user.role is not populated.
  const role = normalizeRole(user?.role);
  const isSuperAdminUser = role === "super_admin" || isSuperAdmin;
  const isTenantAdmin =
    !isSuperAdminUser && (role === "admin" || isAdmin);
  const isManagerUser =
    !isSuperAdminUser &&
    (role === "manager" || role === "sales_manager" || isManager);
  const canManage = !isSuperAdminUser && (isTenantAdmin || isManagerUser);
  const [templates, setTemplates] = useState<ShiftTemplate[]>([]);
  const [employees, setEmployees] = useState<ShiftEmployee[]>([]);
  const [assignments, setAssignments] = useState<ShiftAssignment[]>([]);
  const [templateForm, setTemplateForm] = useState<TemplateForm>(EMPTY_TEMPLATE);
  const [assignmentForm, setAssignmentForm] = useState<AssignmentForm>(EMPTY_ASSIGNMENT);
  const [loadingTemplates, setLoadingTemplates] = useState(false);
  const [loadingAssignments, setLoadingAssignments] = useState(false);
  const [savingTemplate, setSavingTemplate] = useState(false);
  const [savingAssignment, setSavingAssignment] = useState(false);

  const loadTemplates = useCallback(async () => {
    if (!canManage) return;
    setLoadingTemplates(true);
    try {
      const result = await apiFetch<{ items?: ShiftTemplate[] }>("/api/v1/attendance/shifts/templates");
      setTemplates(Array.isArray(result?.items) ? result.items : []);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load shift templates.");
    } finally { setLoadingTemplates(false); }
  }, [canManage]);

  const loadAssignments = useCallback(async () => {
    if (!canManage) return;
    setLoadingAssignments(true);
    try {
      const [assignmentResult, employeeResult] = await Promise.all([
        apiFetch<{ items?: ShiftAssignment[] }>("/api/v1/attendance/shifts/assignments?include_inactive=true"),
        apiFetch<ShiftEmployee[]>("/api/v1/users?limit=200"),
      ]);
      setAssignments(Array.isArray(assignmentResult?.items) ? assignmentResult.items : []);
      const active = (Array.isArray(employeeResult) ? employeeResult : []).filter(
        (employee) => (employee.status || "").toLowerCase() === "active"
      );
      setEmployees(isManagerUser && !isTenantAdmin
        ? active.filter((employee) => Number(employee.id) === Number(user?.id) || Number(employee.manager_id) === Number(user?.id))
        : active);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load shift assignments.");
      setAssignments([]); setEmployees([]);
    } finally { setLoadingAssignments(false); }
  }, [canManage, isManagerUser, isTenantAdmin, user?.id]);

  useEffect(() => { if (canManage) { void loadTemplates(); void loadAssignments(); } }, [canManage, loadTemplates, loadAssignments]);

  const addBreak = () => setTemplateForm((current) => ({
    ...current, break_rules: [...current.break_rules, { name: "", duration_minutes: 15, paid: false }],
  }));
  const updateBreak = (index: number, patch: Partial<ShiftBreakRule>) => setTemplateForm((current) => ({
    ...current, break_rules: current.break_rules.map((rule, i) => i === index ? { ...rule, ...patch } : rule),
  }));
  const removeBreak = (index: number) => setTemplateForm((current) => ({
    ...current, break_rules: current.break_rules.filter((_, i) => i !== index),
  }));

  const saveTemplate = async () => {
    const name = templateForm.name.trim();
    if (!name) return toast.error("Enter a shift name.");
    if (!templateForm.start_time || !templateForm.end_time) return toast.error("Select both shift start and end times.");
    if (templateForm.start_time === templateForm.end_time && !templateForm.crosses_midnight) return toast.error("A shift with identical start and end times must be marked as overnight.");
    if (templateForm.crosses_midnight && templateForm.end_time >= templateForm.start_time) return toast.error("For an overnight shift, the end time must be earlier than the start time.");
    if (!templateForm.crosses_midnight && templateForm.end_time <= templateForm.start_time) return toast.error("The shift end time must be later than the start time.");
    const grace = Number(templateForm.grace_period_minutes);
    const minimum = Number(templateForm.minimum_working_minutes);
    if (!Number.isInteger(grace) || grace < 0 || !Number.isInteger(minimum) || minimum < 0) return toast.error("Grace period and minimum working minutes must be non-negative whole numbers.");
    for (const [index, rule] of templateForm.break_rules.entries()) {
      if (!rule.name.trim() || !Number.isInteger(rule.duration_minutes) || rule.duration_minutes <= 0) return toast.error(`Break ${index + 1} needs a name and a positive whole-number duration.`);
    }
    setSavingTemplate(true);
    try {
      await apiFetch<{ item?: ShiftTemplate }>("/api/v1/attendance/shifts/templates", {
        method: "POST", body: JSON.stringify({
          name, description: templateForm.description.trim() || null,
          start_time: `${templateForm.start_time}:00`, end_time: `${templateForm.end_time}:00`,
          crosses_midnight: templateForm.crosses_midnight, grace_period_minutes: grace,
          minimum_working_minutes: minimum,
          break_rules: templateForm.break_rules.map((rule) => ({ name: rule.name.trim(), duration_minutes: rule.duration_minutes, paid: rule.paid })),
        }),
      });
      toast.success("Shift template created."); setTemplateForm(EMPTY_TEMPLATE); await loadTemplates();
    } catch (error) { toast.error(error instanceof Error ? error.message : "Unable to create shift template."); }
    finally { setSavingTemplate(false); }
  };

  const saveAssignment = async () => {
    const employeeId = Number(assignmentForm.employee_id);
    const templateId = Number(assignmentForm.shift_template_id);
    if (!employeeId || !templateId || !assignmentForm.effective_from) return toast.error("Select an employee, shift and effective start date.");
    if (assignmentForm.effective_to && assignmentForm.effective_to < assignmentForm.effective_from) return toast.error("The end date cannot be earlier than the start date.");
    setSavingAssignment(true);
    try {
      await apiFetch("/api/v1/attendance/shifts/assignments", {
        method: "POST", body: JSON.stringify({
          employee_id: employeeId, shift_template_id: templateId,
          effective_from: assignmentForm.effective_from,
          effective_to: assignmentForm.effective_to || null,
          notes: assignmentForm.notes.trim() || null,
        }),
      });
      toast.success("Shift assigned successfully."); setAssignmentForm({ ...EMPTY_ASSIGNMENT, effective_from: new Date().toISOString().slice(0, 10) }); await loadAssignments();
    } catch (error) { toast.error(error instanceof Error ? error.message : "Unable to assign shift."); }
    finally { setSavingAssignment(false); }
  };

  const scheduled = (() => {
    const start = minutesFromTime(templateForm.start_time); const end = minutesFromTime(templateForm.end_time);
    return templateForm.crosses_midnight ? (1440 - start) + end : Math.max(0, end - start);
  })();
  const unpaid = templateForm.break_rules.filter((rule) => !rule.paid).reduce((sum, rule) => sum + (Number(rule.duration_minutes) || 0), 0);
  const paid = templateForm.break_rules.filter((rule) => rule.paid).reduce((sum, rule) => sum + (Number(rule.duration_minutes) || 0), 0);

  if (!canManage) return <div className="p-6 text-sm text-muted-foreground">You do not have permission to configure shifts and work hours.</div>;

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <div className="flex items-center gap-2"><Clock3 className="h-5 w-5 text-muted-foreground" /><h1 className="text-2xl font-semibold">Shifts & Work Hours</h1></div>
        <p className="mt-1 text-sm text-muted-foreground">Create reusable shift schedules, define break rules and assign shifts to employees for effective date ranges.</p>
      </div>

      {isTenantAdmin && <Card>
        <CardHeader><CardTitle>Create shift template</CardTitle><CardDescription>Define scheduled hours, overnight behaviour, late-arrival grace and break deductions. Templates are versioned by the backend when created.</CardDescription></CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2"><Label htmlFor="shift-name">Shift name</Label><Input id="shift-name" maxLength={120} placeholder="e.g. General Shift" value={templateForm.name} onChange={(e) => setTemplateForm((c) => ({ ...c, name: e.target.value }))} /></div>
            <div className="space-y-2"><Label htmlFor="shift-description">Description (optional)</Label><Input id="shift-description" maxLength={500} placeholder="Brief description" value={templateForm.description} onChange={(e) => setTemplateForm((c) => ({ ...c, description: e.target.value }))} /></div>
            <div className="space-y-2"><Label htmlFor="shift-start">Start time</Label><Input id="shift-start" type="time" value={templateForm.start_time} onChange={(e) => setTemplateForm((c) => ({ ...c, start_time: e.target.value }))} /></div>
            <div className="space-y-2"><Label htmlFor="shift-end">End time</Label><Input id="shift-end" type="time" value={templateForm.end_time} onChange={(e) => setTemplateForm((c) => ({ ...c, end_time: e.target.value }))} /></div>
          </div>
          <div className="flex items-center justify-between gap-4 rounded-lg border p-3"><div><Label htmlFor="shift-overnight">Overnight shift</Label><p className="text-xs text-muted-foreground">Enable for shifts that continue past midnight, such as 10 PM–6 AM.</p></div><Switch id="shift-overnight" checked={templateForm.crosses_midnight} onCheckedChange={(checked) => setTemplateForm((c) => ({ ...c, crosses_midnight: checked }))} /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2"><Label htmlFor="shift-grace">Late-arrival grace period (minutes)</Label><Input id="shift-grace" type="number" min="0" step="1" value={templateForm.grace_period_minutes} onChange={(e) => setTemplateForm((c) => ({ ...c, grace_period_minutes: e.target.value }))} /></div>
            <div className="space-y-2"><Label htmlFor="shift-minimum">Minimum working time (minutes)</Label><Input id="shift-minimum" type="number" min="0" step="1" value={templateForm.minimum_working_minutes} onChange={(e) => setTemplateForm((c) => ({ ...c, minimum_working_minutes: e.target.value }))} /><p className="text-xs text-muted-foreground">Optional minimum threshold; leave 0 if not configured.</p></div>
          </div>
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2"><div><h3 className="text-sm font-semibold">Break rules</h3><p className="text-xs text-muted-foreground">Paid breaks count within scheduled time; unpaid breaks are deducted from net working time.</p></div><Button type="button" variant="outline" size="sm" onClick={addBreak}><Plus className="mr-2 h-4 w-4" />Add break</Button></div>
            {templateForm.break_rules.length === 0 ? <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">No breaks added. Add lunch, tea or other break rules for this shift.</p> : templateForm.break_rules.map((rule, index) => <div key={index} className="grid gap-3 rounded-lg border p-3 md:grid-cols-[1fr_150px_140px_auto] md:items-end">
              <div className="space-y-2"><Label htmlFor={`shift-break-name-${index}`}>Break name</Label><Input id={`shift-break-name-${index}`} placeholder="e.g. Lunch" value={rule.name} onChange={(e) => updateBreak(index, { name: e.target.value })} /></div>
              <div className="space-y-2"><Label htmlFor={`shift-break-duration-${index}`}>Duration (minutes)</Label><Input id={`shift-break-duration-${index}`} type="number" min="1" step="1" value={String(rule.duration_minutes)} onChange={(e) => updateBreak(index, { duration_minutes: Number(e.target.value) })} /></div>
              <div className="flex items-center gap-2 pb-2"><Switch id={`shift-break-paid-${index}`} checked={rule.paid} onCheckedChange={(checked) => updateBreak(index, { paid: checked })} /><Label htmlFor={`shift-break-paid-${index}`}>Paid break</Label></div>
              <Button type="button" variant="ghost" size="icon" aria-label="Remove break" onClick={() => removeBreak(index)}><Trash2 className="h-4 w-4" /></Button>
            </div>)}
          </div>
          <div className="grid gap-3 rounded-lg bg-muted/50 p-4 sm:grid-cols-3">
            <div><p className="text-xs text-muted-foreground">Scheduled span</p><p className="text-lg font-semibold">{formatDuration(scheduled)}</p></div>
            <div><p className="text-xs text-muted-foreground">Paid / unpaid breaks</p><p className="text-lg font-semibold">{formatDuration(paid)} / {formatDuration(unpaid)}</p></div>
            <div><p className="text-xs text-muted-foreground">Net working span</p><p className="text-lg font-semibold">{formatDuration(Math.max(0, scheduled - unpaid))}</p></div>
          </div>
          <div className="flex justify-end"><Button onClick={() => void saveTemplate()} disabled={savingTemplate}>{savingTemplate ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}Create shift template</Button></div>
        </CardContent>
      </Card>}

      <Card>
        <CardHeader><div className="flex flex-wrap items-center justify-between gap-2"><div><CardTitle>Existing shift templates</CardTitle><CardDescription>Available tenant shift definitions and their scheduled hours.</CardDescription></div><Button type="button" variant="outline" size="sm" onClick={() => void loadTemplates()} disabled={loadingTemplates}><RefreshCw className="mr-2 h-4 w-4" />Refresh</Button></div></CardHeader>
        <CardContent className="space-y-3">
          {loadingTemplates ? <div className="flex items-center gap-2 py-4 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading shifts…</div> : templates.length === 0 ? <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">No active shift templates have been created for this tenant yet.</p> : templates.map((shift) => {
            const start = shift.start_time.slice(0, 5); const end = shift.end_time.slice(0, 5);
            const span = shift.crosses_midnight ? (1440 - minutesFromTime(start)) + minutesFromTime(end) : Math.max(0, minutesFromTime(end) - minutesFromTime(start));
            const unpaidBreaks = (shift.break_rules || []).filter((rule) => !rule.paid).reduce((sum, rule) => sum + rule.duration_minutes, 0);
            return <div key={shift.id} className="rounded-lg border p-3"><div className="font-medium">{shift.name} <span className="text-xs text-muted-foreground">v{shift.version}</span></div><p className="text-sm text-muted-foreground">{start}–{end}{shift.crosses_midnight ? " (overnight)" : ""} · Net span {formatDuration(Math.max(0, span - unpaidBreaks))}</p>{shift.description ? <p className="mt-1 text-xs text-muted-foreground">{shift.description}</p> : null}<p className="mt-1 text-xs text-muted-foreground">{(shift.break_rules || []).length} break rule(s) · {shift.grace_period_minutes} min grace · {shift.minimum_working_minutes} min minimum work</p></div>;
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Users className="h-4 w-4" />Employee shift assignments</CardTitle><CardDescription>Assign a tenant shift to an employee for an effective date range. Managers are limited to themselves and their directly assigned employees; Admins can assign tenant-wide.</CardDescription></CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2"><Label htmlFor="assignment-employee">Employee</Label><select id="assignment-employee" className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm" value={assignmentForm.employee_id} onChange={(e) => setAssignmentForm((c) => ({ ...c, employee_id: e.target.value }))}><option value="">Select employee</option>{employees.map((employee) => <option key={employee.id} value={employee.id}>{employee.full_name} · {employee.email}</option>)}</select>{employees.length === 0 && !loadingAssignments ? <p className="text-xs text-muted-foreground">No active employees are available in your assignment scope.</p> : null}</div>
            <div className="space-y-2"><Label htmlFor="assignment-shift">Shift template</Label><select id="assignment-shift" className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm" value={assignmentForm.shift_template_id} onChange={(e) => setAssignmentForm((c) => ({ ...c, shift_template_id: e.target.value }))}><option value="">Select shift</option>{templates.map((shift) => <option key={shift.id} value={shift.id}>{shift.name} · {shift.start_time.slice(0, 5)}–{shift.end_time.slice(0, 5)}{shift.crosses_midnight ? " (overnight)" : ""}</option>)}</select>{templates.length === 0 ? <p className="text-xs text-muted-foreground">Create an active shift template before assigning shifts.</p> : null}</div>
            <div className="space-y-2"><Label htmlFor="assignment-from">Effective from</Label><Input id="assignment-from" type="date" value={assignmentForm.effective_from} onChange={(e) => setAssignmentForm((c) => ({ ...c, effective_from: e.target.value }))} /></div>
            <div className="space-y-2"><Label htmlFor="assignment-to">Effective until (optional)</Label><Input id="assignment-to" type="date" min={assignmentForm.effective_from} value={assignmentForm.effective_to} onChange={(e) => setAssignmentForm((c) => ({ ...c, effective_to: e.target.value }))} /></div>
            <div className="space-y-2 md:col-span-2"><Label htmlFor="assignment-notes">Notes (optional)</Label><Input id="assignment-notes" placeholder="Reason or assignment note" value={assignmentForm.notes} onChange={(e) => setAssignmentForm((c) => ({ ...c, notes: e.target.value }))} /></div>
          </div>
          <div className="flex justify-end"><Button onClick={() => void saveAssignment()} disabled={savingAssignment || loadingAssignments || templates.length === 0 || employees.length === 0}>{savingAssignment ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}Assign shift</Button></div>
          <div className="border-t pt-5"><div className="mb-3 flex items-center justify-between gap-2"><h3 className="text-sm font-semibold">Assignment history</h3><Button type="button" variant="outline" size="sm" onClick={() => void loadAssignments()} disabled={loadingAssignments}><RefreshCw className="mr-2 h-4 w-4" />Refresh</Button></div>
            {loadingAssignments ? <div className="flex items-center gap-2 py-4 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading assignments…</div> : assignments.length === 0 ? <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">No shift assignments found in your permitted scope.</p> : <div className="space-y-3">{assignments.map((assignment) => <div key={assignment.id} className="flex flex-col gap-2 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><p className="font-medium">{assignment.employee_name} <span className="text-xs font-normal text-muted-foreground">{assignment.department || "No department"}</span></p><p className="text-sm text-muted-foreground">{assignment.shift_name} · {assignment.start_time.slice(0, 5)}–{assignment.end_time.slice(0, 5)}{assignment.crosses_midnight ? " (overnight)" : ""}</p><p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><CalendarDays className="h-3.5 w-3.5" />{assignment.effective_from} – {assignment.effective_to || "No end date"}</p>{assignment.notes ? <p className="mt-1 text-xs text-muted-foreground">{assignment.notes}</p> : null}</div><span className={`w-fit rounded-full px-2.5 py-1 text-xs font-medium ${assignment.is_active ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : "bg-muted text-muted-foreground"}`}>{assignment.is_active ? "Active" : "Inactive"}</span></div>)}</div>}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
