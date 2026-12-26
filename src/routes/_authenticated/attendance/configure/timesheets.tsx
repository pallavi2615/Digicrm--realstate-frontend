import { useCallback, useEffect, useState } from "react";
import { defineRoute } from "@/lib/router-compat";
import { useAuth } from "@/hooks/use-auth";
import { timesheetsApi, type TimesheetPolicy, type TimesheetPolicyInput } from "@/lib/hr-workforce.api";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Clock3, Loader2, RefreshCw, Save, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/attendance/config/timesheets")({
  head: () => ({ meta: [{ title: "Timesheets Settings — DigiCRM AI" }] }),
  component: TimesheetsSettingsPage,
});

const DEFAULT_POLICY: Omit<TimesheetPolicy, "id" | "tenant_id" | "created_by_user_id" | "updated_by_user_id" | "created_at" | "updated_at"> = {
  is_enabled: true,
  is_active: true,
  auto_generate_from_attendance: true,
  allow_manual_entries: true,
  allow_employee_edit_generated_entries: false,
  submission_frequency: "weekly",
  week_starts_on: 1,
  submission_cutoff_days: 3,
  require_manager_approval: true,
  allow_admin_approval: true,
  track_breaks: true,
  overtime_enabled: false,
  overtime_after_minutes: 480,
  overtime_requires_approval: true,
  default_work_start_time: "09:00",
  default_work_end_time: "18:00",
};

function TimesheetsSettingsPage() {
  const { isAdmin, isSuperAdmin } = useAuth();
  const canConfigure = isAdmin && !isSuperAdmin;
  const [policy, setPolicy] = useState<TimesheetPolicyInput>(DEFAULT_POLICY);
  const [policyId, setPolicyId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadPolicy = useCallback(async () => {
    if (!canConfigure) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const result = await timesheetsApi.getPolicy();
      if (result) {
        setPolicy({ ...DEFAULT_POLICY, ...result });
        setPolicyId(result.id);
      } else {
        setPolicy(DEFAULT_POLICY);
        setPolicyId(null);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load Timesheets settings.");
    } finally {
      setLoading(false);
    }
  }, [canConfigure]);

  useEffect(() => {
    void loadPolicy();
  }, [loadPolicy]);

  const update = <K extends keyof TimesheetPolicyInput>(key: K, value: TimesheetPolicyInput[K]) => {
    setPolicy((current) => ({ ...current, [key]: value }));
  };

  const save = async () => {
    if (!canConfigure) return;
    const cutoff = Number(policy.submission_cutoff_days ?? 0);
    const weekStart = Number(policy.week_starts_on ?? 1);
    const overtimeAfter = Number(policy.overtime_after_minutes ?? 0);
    if (!Number.isInteger(cutoff) || cutoff < 0 || cutoff > 31) {
      toast.error("Submission cutoff must be a whole number between 0 and 31 days.");
      return;
    }
    if (!Number.isInteger(weekStart) || weekStart < 0 || weekStart > 6) {
      toast.error("Select a valid first day of the week.");
      return;
    }
    if (!Number.isInteger(overtimeAfter) || overtimeAfter < 1 || overtimeAfter > 1440) {
      toast.error("Overtime threshold must be between 1 and 1,440 minutes.");
      return;
    }
    setSaving(true);
    try {
      const payload: TimesheetPolicyInput = {
        ...policy,
        submission_cutoff_days: cutoff,
        week_starts_on: weekStart,
        overtime_after_minutes: overtimeAfter,
      };
      const saved = policyId
        ? await timesheetsApi.updatePolicy(payload)
        : await timesheetsApi.createPolicy(payload);
      setPolicy({ ...DEFAULT_POLICY, ...saved });
      setPolicyId(saved.id);
      toast.success("Timesheets settings saved successfully.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to save Timesheets settings.");
    } finally {
      setSaving(false);
    }
  };

  if (!canConfigure) {
    return (
      <div className="space-y-4 p-4 md:p-6">
        <Card>
          <CardHeader>
            <CardTitle>Access unavailable</CardTitle>
            <CardDescription>Timesheets settings are available to tenant Admins only.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-semibold tracking-tight">Timesheets Settings</h1>
          </div>
          <p className="mt-1 max-w-3xl text-sm text-muted-foreground">
            Configure timesheet generation, employee entries, submission cycles, approvals, breaks and overtime for this tenant.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => void loadPolicy()} disabled={loading || saving}>
            <RefreshCw className="mr-2 h-4 w-4" />Refresh
          </Button>
          <Button onClick={() => void save()} disabled={loading || saving}>
            {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            Save changes
          </Button>
        </div>
      </div>

      {loading ? (
        <Card><CardContent className="flex items-center justify-center gap-2 p-10 text-sm text-muted-foreground"><Loader2 className="h-5 w-5 animate-spin" />Loading Timesheets settings…</CardContent></Card>
      ) : (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">General & entry generation</CardTitle>
              <CardDescription>Control whether Timesheets is enabled and how attendance and manual work entries are added.</CardDescription>
            </CardHeader>
            <CardContent className="divide-y">
              {([
                ["is_enabled", "Enable Timesheets", "Make Timesheets available for this tenant."],
                ["is_active", "Activate this policy", "Apply this policy to timesheet generation and submissions."],
                ["auto_generate_from_attendance", "Generate from attendance", "Create timesheet work records from finalized attendance summaries."],
                ["allow_manual_entries", "Allow manual entries", "Allow employees to add work entries that are not imported from attendance or CRM activity."],
                ["allow_employee_edit_generated_entries", "Allow editing generated entries", "Permit employees to edit entries generated from attendance or CRM activity."],
              ] as const).map(([key, label, description]) => (
                <div key={key} className="flex items-center justify-between gap-4 py-4">
                  <div className="space-y-1">
                    <Label htmlFor={key} className="text-sm font-medium">{label}</Label>
                    <p className="text-xs text-muted-foreground">{description}</p>
                  </div>
                  <Switch id={key} checked={Boolean(policy[key])} onCheckedChange={(checked) => update(key, checked)} />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base"><Clock3 className="h-4 w-4" />Submission schedule</CardTitle>
              <CardDescription>Choose the submission cadence and the period boundary used for weekly timesheets.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-2">
                <Label>Submission frequency</Label>
                <Select value={String(policy.submission_frequency ?? "weekly")} onValueChange={(value) => update("submission_frequency", value as "daily" | "weekly" | "monthly")}>
                  <SelectTrigger><SelectValue placeholder="Choose frequency" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Week starts on</Label>
                <Select value={String(policy.week_starts_on ?? 1)} onValueChange={(value) => update("week_starts_on", Number(value))}>
                  <SelectTrigger><SelectValue placeholder="Choose day" /></SelectTrigger>
                  <SelectContent>
                    {["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((day, index) => <SelectItem key={day} value={String(index)}>{day}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="timesheet-cutoff">Submission cutoff (days)</Label>
                <Input id="timesheet-cutoff" type="number" min="0" max="31" step="1" value={policy.submission_cutoff_days ?? 3} onChange={(event) => update("submission_cutoff_days", Number(event.target.value))} />
                <p className="text-xs text-muted-foreground">Number of days after a period ends to submit the timesheet.</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Review & approval</CardTitle>
              <CardDescription>Set who must review submitted timesheets before they are treated as approved.</CardDescription>
            </CardHeader>
            <CardContent className="divide-y">
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="space-y-1"><Label htmlFor="timesheet-manager-approval">Require Manager approval</Label><p className="text-xs text-muted-foreground">Submitted timesheets are routed to the employee’s assigned Manager.</p></div>
                <Switch id="timesheet-manager-approval" checked={Boolean(policy.require_manager_approval)} onCheckedChange={(checked) => update("require_manager_approval", checked)} />
              </div>
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="space-y-1"><Label htmlFor="timesheet-admin-approval">Allow Admin approval</Label><p className="text-xs text-muted-foreground">Allow tenant Admins to review and decide timesheets within the tenant.</p></div>
                <Switch id="timesheet-admin-approval" checked={Boolean(policy.allow_admin_approval)} onCheckedChange={(checked) => update("allow_admin_approval", checked)} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Breaks & overtime</CardTitle>
              <CardDescription>Configure break-minute tracking and optional overtime calculation.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between gap-4 border-b pb-4">
                <div className="space-y-1"><Label htmlFor="timesheet-track-breaks">Track breaks</Label><p className="text-xs text-muted-foreground">Include recorded break minutes in timesheet summaries.</p></div>
                <Switch id="timesheet-track-breaks" checked={Boolean(policy.track_breaks)} onCheckedChange={(checked) => update("track_breaks", checked)} />
              </div>
              <div className="flex items-center justify-between gap-4 border-b pb-4">
                <div className="space-y-1"><Label htmlFor="timesheet-overtime-enabled">Enable overtime</Label><p className="text-xs text-muted-foreground">Calculate overtime when recorded work exceeds the configured threshold.</p></div>
                <Switch id="timesheet-overtime-enabled" checked={Boolean(policy.overtime_enabled)} onCheckedChange={(checked) => update("overtime_enabled", checked)} />
              </div>
              {Boolean(policy.overtime_enabled) && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="timesheet-overtime-threshold">Overtime after (minutes)</Label>
                    <Input id="timesheet-overtime-threshold" type="number" min="1" max="1440" step="1" value={policy.overtime_after_minutes ?? 480} onChange={(event) => update("overtime_after_minutes", Number(event.target.value))} />
                    <p className="text-xs text-muted-foreground">For example, 480 minutes represents an 8-hour threshold.</p>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t pt-4">
                    <div className="space-y-1"><Label htmlFor="timesheet-overtime-approval">Require overtime approval</Label><p className="text-xs text-muted-foreground">Overtime amounts must be reviewed before acceptance.</p></div>
                    <Switch id="timesheet-overtime-approval" checked={Boolean(policy.overtime_requires_approval)} onCheckedChange={(checked) => update("overtime_requires_approval", checked)} />
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Default work hours</CardTitle>
              <CardDescription>Optional default times used where a work entry needs a standard time window.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2"><Label htmlFor="timesheet-work-start">Default work start</Label><Input id="timesheet-work-start" type="time" value={(policy.default_work_start_time ?? "09:00").slice(0, 5)} onChange={(event) => update("default_work_start_time", event.target.value || null)} /></div>
              <div className="space-y-2"><Label htmlFor="timesheet-work-end">Default work end</Label><Input id="timesheet-work-end" type="time" value={(policy.default_work_end_time ?? "18:00").slice(0, 5)} onChange={(event) => update("default_work_end_time", event.target.value || null)} /></div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
