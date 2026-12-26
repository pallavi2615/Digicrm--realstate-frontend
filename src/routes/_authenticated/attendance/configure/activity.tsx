import { useCallback, useEffect, useState } from "react";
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
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Clock3, Loader2, RefreshCw, Save, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/attendance/configure/activity")({
  head: () => ({ meta: [{ title: "Activity & Break Policy — DigiCRM AI" }] }),
  component: AttendanceActivityPolicyPage,
});

type BreakType = "lunch" | "tea_break_1" | "tea_break_2" | "other";
type ActivityBreakRule = {
  break_type: BreakType;
  label: string;
  duration_minutes: number;
  enabled: boolean;
};
type ActivityPolicy = {
  is_enabled: boolean;
  work_start_time: string;
  work_end_time: string;
  lunch_duration_minutes: number;
  tea_break_duration_minutes: number;
  number_of_tea_breaks: number;
  inactivity_threshold_minutes: number;
  tracking_interval_seconds: number;
  tracking_scope: "all" | "department" | "selected";
  tracking_scope_config: Record<string, unknown>;
  allowed_timing_rules: Record<string, unknown>;
  break_rules: ActivityBreakRule[];
  manager_visibility_enabled: boolean;
  executive_can_manage_breaks: boolean;
};

const DEFAULT_POLICY: ActivityPolicy = {
  is_enabled: false,
  work_start_time: "09:00:00",
  work_end_time: "18:00:00",
  lunch_duration_minutes: 45,
  tea_break_duration_minutes: 15,
  number_of_tea_breaks: 2,
  inactivity_threshold_minutes: 15,
  tracking_interval_seconds: 60,
  tracking_scope: "all",
  tracking_scope_config: {},
  allowed_timing_rules: {},
  break_rules: [
    { break_type: "lunch", label: "Lunch", duration_minutes: 45, enabled: true },
    { break_type: "tea_break_1", label: "Tea Break 1", duration_minutes: 15, enabled: true },
    { break_type: "tea_break_2", label: "Tea Break 2", duration_minutes: 15, enabled: true },
  ],
  manager_visibility_enabled: true,
  executive_can_manage_breaks: true,
};

function AttendanceActivityPolicyPage() {
  const { isAdmin, isSuperAdmin } = useAuth();
  const canConfigure = isAdmin && !isSuperAdmin;
  const [policy, setPolicy] = useState<ActivityPolicy>(DEFAULT_POLICY);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadPolicy = useCallback(async () => {
    if (!canConfigure) return;
    setLoading(true);
    try {
      const result = await apiFetch<{
        configured?: boolean;
        policy?: Partial<ActivityPolicy>;
        defaults?: Partial<ActivityPolicy>;
      }>("/api/v1/attendance/activity/policy");
      const source = result?.policy || result?.defaults || {};
      setPolicy({
        ...DEFAULT_POLICY,
        ...source,
        break_rules:
          Array.isArray(source.break_rules) && source.break_rules.length > 0
            ? (source.break_rules as ActivityBreakRule[])
            : DEFAULT_POLICY.break_rules,
        tracking_scope_config: source.tracking_scope_config || {},
        allowed_timing_rules: source.allowed_timing_rules || {},
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load activity and break policy.");
    } finally {
      setLoading(false);
    }
  }, [canConfigure]);

  useEffect(() => {
    if (canConfigure) void loadPolicy();
  }, [canConfigure, loadPolicy]);

  const updateBreakRule = (index: number, patch: Partial<ActivityBreakRule>) => {
    setPolicy((current) => ({
      ...current,
      break_rules: current.break_rules.map((rule, ruleIndex) =>
        ruleIndex === index ? { ...rule, ...patch } : rule,
      ),
    }));
  };

  const savePolicy = async () => {
    if (!canConfigure) return;
    if (!policy.work_start_time || !policy.work_end_time || policy.work_end_time <= policy.work_start_time) {
      toast.error("Work end time must be later than work start time.");
      return;
    }
    const boundedWholeNumbers: Array<[string, number, number, number]> = [
      ["Lunch duration", policy.lunch_duration_minutes, 0, 480],
      ["Tea-break duration", policy.tea_break_duration_minutes, 0, 480],
      ["Number of tea breaks", policy.number_of_tea_breaks, 0, 4],
      ["Inactivity threshold", policy.inactivity_threshold_minutes, 1, 720],
      ["CRM event evaluation interval", policy.tracking_interval_seconds, 15, 3600],
    ];
    for (const [label, value, min, max] of boundedWholeNumbers) {
      if (!Number.isInteger(value) || value < min || value > max) {
        toast.error(`${label} must be a whole number between ${min} and ${max}.`);
        return;
      }
    }
    for (const [index, rule] of policy.break_rules.entries()) {
      if (!rule.label.trim() || !Number.isInteger(rule.duration_minutes) || rule.duration_minutes < 0 || rule.duration_minutes > 480) {
        toast.error(`Break rule ${index + 1} needs a label and a duration between 0 and 480 minutes.`);
        return;
      }
    }
    setSaving(true);
    try {
      const result = await apiFetch<{ policy?: Partial<ActivityPolicy> }>(
        "/api/v1/attendance/activity/policy",
        { method: "PUT", body: JSON.stringify(policy) },
      );
      if (result?.policy) setPolicy({ ...DEFAULT_POLICY, ...result.policy });
      toast.success("Activity and break policy saved.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to save activity and break policy.");
    } finally {
      setSaving(false);
    }
  };

  if (!canConfigure) {
    return (
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Activity & Break Policy</h1>
          <p className="text-sm text-muted-foreground">Configure CRM activity evaluation and employee break rules.</p>
        </div>
        <Card><CardContent className="p-6 text-sm text-muted-foreground">Only tenant Admins can configure this policy.</CardContent></Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Clock3 className="h-5 w-5 text-muted-foreground" />
            <h1 className="text-2xl font-semibold tracking-tight">Activity & Break Policy</h1>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">Set official activity hours, permitted breaks and CRM activity evaluation rules.</p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border px-3 py-2">
          <Label htmlFor="activity-policy-enabled">{policy.is_enabled ? "Enabled" : "Disabled"}</Label>
          <Switch id="activity-policy-enabled" checked={policy.is_enabled} onCheckedChange={(checked) => setPolicy((current) => ({ ...current, is_enabled: checked }))} />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base"><ShieldCheck className="h-4 w-4" /> Activity tracking rules</CardTitle>
          <CardDescription>Activity is evaluated from CRM activity events only. This policy does not enable browser foreground monitoring, keyboard/mouse tracking or heartbeat requests.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {loading ? (
            <div className="flex items-center gap-2 py-6 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> Loading activity policy…</div>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-2"><Label htmlFor="activity-work-start">Official work start</Label><Input id="activity-work-start" type="time" value={policy.work_start_time.slice(0, 5)} onChange={(event) => setPolicy((current) => ({ ...current, work_start_time: event.target.value }))} /></div>
                <div className="space-y-2"><Label htmlFor="activity-work-end">Official work end</Label><Input id="activity-work-end" type="time" value={policy.work_end_time.slice(0, 5)} onChange={(event) => setPolicy((current) => ({ ...current, work_end_time: event.target.value }))} /></div>
                <div className="space-y-2"><Label htmlFor="activity-inactivity">Inactivity threshold (minutes)</Label><Input id="activity-inactivity" type="number" min="1" max="720" step="1" value={policy.inactivity_threshold_minutes} onChange={(event) => setPolicy((current) => ({ ...current, inactivity_threshold_minutes: Number(event.target.value) }))} /></div>
                <div className="space-y-2"><Label htmlFor="activity-interval">CRM event evaluation interval (seconds)</Label><Input id="activity-interval" type="number" min="15" max="3600" step="1" value={policy.tracking_interval_seconds} onChange={(event) => setPolicy((current) => ({ ...current, tracking_interval_seconds: Number(event.target.value) }))} /><p className="text-xs text-muted-foreground">Policy interval only; no browser heartbeat is added.</p></div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2"><Label htmlFor="activity-lunch">Lunch duration (minutes)</Label><Input id="activity-lunch" type="number" min="0" max="480" step="1" value={policy.lunch_duration_minutes} onChange={(event) => setPolicy((current) => ({ ...current, lunch_duration_minutes: Number(event.target.value) }))} /></div>
                <div className="space-y-2"><Label htmlFor="activity-tea">Each tea break (minutes)</Label><Input id="activity-tea" type="number" min="0" max="480" step="1" value={policy.tea_break_duration_minutes} onChange={(event) => setPolicy((current) => ({ ...current, tea_break_duration_minutes: Number(event.target.value) }))} /></div>
                <div className="space-y-2"><Label htmlFor="activity-tea-count">Number of tea breaks</Label><Input id="activity-tea-count" type="number" min="0" max="4" step="1" value={policy.number_of_tea_breaks} onChange={(event) => setPolicy((current) => ({ ...current, number_of_tea_breaks: Number(event.target.value) }))} /></div>
              </div>
              <div className="space-y-3">
                <div><h3 className="text-sm font-semibold">Break definitions</h3><p className="text-xs text-muted-foreground">Enable or adjust the standard lunch and tea-break entries.</p></div>
                {policy.break_rules.map((rule, index) => (
                  <div key={rule.break_type} className="grid items-end gap-3 rounded-lg border p-3 sm:grid-cols-12">
                    <div className="sm:col-span-2"><Label>Break type</Label><p className="py-2 text-sm capitalize">{rule.break_type.replaceAll("_", " ")}</p></div>
                    <div className="space-y-1 sm:col-span-5"><Label htmlFor={`activity-break-label-${index}`}>Label</Label><Input id={`activity-break-label-${index}`} maxLength={80} value={rule.label} onChange={(event) => updateBreakRule(index, { label: event.target.value })} /></div>
                    <div className="space-y-1 sm:col-span-3"><Label htmlFor={`activity-break-duration-${index}`}>Duration (minutes)</Label><Input id={`activity-break-duration-${index}`} type="number" min="0" max="480" step="1" value={rule.duration_minutes} onChange={(event) => updateBreakRule(index, { duration_minutes: Number(event.target.value) })} /></div>
                    <div className="flex items-center gap-2 pb-2 sm:col-span-2"><Switch id={`activity-break-enabled-${index}`} checked={rule.enabled} onCheckedChange={(checked) => updateBreakRule(index, { enabled: checked })} /><Label htmlFor={`activity-break-enabled-${index}`} className="text-xs">Enabled</Label></div>
                  </div>
                ))}
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2"><Label htmlFor="activity-scope">Tracking scope</Label><select id="activity-scope" className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm" value={policy.tracking_scope} onChange={(event) => setPolicy((current) => ({ ...current, tracking_scope: event.target.value as ActivityPolicy["tracking_scope"] }))}><option value="all">All employees</option><option value="department">Selected departments</option><option value="selected">Selected employees</option></select><p className="text-xs text-muted-foreground">Scope selection is stored using the existing policy contract.</p></div>
                <div className="space-y-3 rounded-lg border p-3">
                  <div className="flex items-center justify-between gap-3"><div><p className="text-sm font-medium">Manager visibility</p><p className="text-xs text-muted-foreground">Allow managers to view their team's activity records.</p></div><Switch checked={policy.manager_visibility_enabled} onCheckedChange={(checked) => setPolicy((current) => ({ ...current, manager_visibility_enabled: checked }))} /></div>
                  <div className="flex items-center justify-between gap-3"><div><p className="text-sm font-medium">Executive break controls</p><p className="text-xs text-muted-foreground">Allow executives to mark their own break states.</p></div><Switch checked={policy.executive_can_manage_breaks} onCheckedChange={(checked) => setPolicy((current) => ({ ...current, executive_can_manage_breaks: checked }))} /></div>
                </div>
              </div>
              <div className="flex flex-wrap justify-end gap-2 border-t pt-4">
                <Button type="button" variant="outline" onClick={() => void loadPolicy()} disabled={loading || saving}><RefreshCw className="mr-2 h-4 w-4" />Refresh</Button>
                <Button type="button" onClick={() => void savePolicy()} disabled={loading || saving}>{saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}Save activity policy</Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
