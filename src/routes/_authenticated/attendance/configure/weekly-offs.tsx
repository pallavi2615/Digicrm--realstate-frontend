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
import { Loader2, RefreshCw, Save, CalendarDays } from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/attendance/configure/weekly-offs")({
  head: () => ({ meta: [{ title: "Weekly Offs — DigiCRM AI" }] }),
  component: WeeklyOffsRoute,
});

type WeeklyOffRule = {
  day: number;
  week_numbers: number[];
};

type WeeklyOffResponse = {
  weekly_off_rules?: WeeklyOffRule[];
};

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function WeeklyOffsPage() {
  const { isAdmin, isSuperAdmin } = useAuth();
  const canConfigure = isAdmin && !isSuperAdmin;
  const [rules, setRules] = useState<WeeklyOffRule[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadWeeklyOffs = useCallback(async () => {
    if (!canConfigure) return;
    setLoading(true);
    try {
      const result = await apiFetch<WeeklyOffResponse>(
        "/api/v1/attendance/calendar/weekly-offs"
      );
      setRules(
        Array.isArray(result?.weekly_off_rules)
          ? result.weekly_off_rules.map((rule) => ({
              day: Number(rule.day),
              week_numbers: Array.isArray(rule.week_numbers)
                ? rule.week_numbers.map(Number)
                : [],
            }))
          : []
      );
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load weekly offs.");
    } finally {
      setLoading(false);
    }
  }, [canConfigure]);

  useEffect(() => {
    if (canConfigure) void loadWeeklyOffs();
  }, [canConfigure, loadWeeklyOffs]);

  const toggleWeeklyOff = (day: number, week: number, checked: boolean) => {
    setRules((current) => {
      const byDay = new Map(current.map((rule) => [rule.day, [...rule.week_numbers]]));
      const weeks = byDay.get(day) ?? [];
      const nextWeeks = checked
        ? [...new Set([...weeks, week])].sort((a, b) => a - b)
        : weeks.filter((item) => item !== week);
      if (nextWeeks.length) byDay.set(day, nextWeeks);
      else byDay.delete(day);
      return [...byDay.entries()]
        .sort(([a], [b]) => a - b)
        .map(([ruleDay, week_numbers]) => ({ day: ruleDay, week_numbers }));
    });
  };

  const saveWeeklyOffs = async () => {
    if (!canConfigure) return;
    if (!rules.length) {
      toast.error("Select at least one weekly off day and occurrence.");
      return;
    }
    setSaving(true);
    try {
      const result = await apiFetch<WeeklyOffResponse>(
        "/api/v1/attendance/calendar/weekly-offs",
        {
          method: "PUT",
          body: JSON.stringify({ weekly_off_rules: rules }),
        }
      );
      if (Array.isArray(result?.weekly_off_rules)) setRules(result.weekly_off_rules);
      toast.success("Weekly offs saved successfully.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to save weekly offs.");
    } finally {
      setSaving(false);
    }
  };

  if (!canConfigure) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Weekly Offs</h1>
          <p className="text-sm text-muted-foreground">Configure recurring weekly non-working days.</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Access unavailable</CardTitle>
            <CardDescription>Your role does not have access to tenant attendance calendar configuration.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-muted-foreground" />
            <h1 className="text-2xl font-semibold tracking-tight">Weekly Offs</h1>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Configure recurring weekly non-working days for the tenant. Select the week occurrences that apply to each day.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Weekly off schedule</CardTitle>
          <CardDescription>
            Choose the weekly off days and the occurrences that apply in each month.
            For example, select Sunday for weeks 1–5 for every Sunday off, or select
            only week 2 and week 4 for alternate Sundays.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {loading ? (
            <div className="flex items-center gap-2 py-4 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" /> Loading weekly offs…
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {DAYS.map((dayName, day) => {
                  const selectedWeeks = rules.find((rule) => rule.day === day)?.week_numbers ?? [];
                  return (
                    <div key={day} className="grid gap-3 rounded-lg border p-3 sm:grid-cols-[120px_1fr] sm:items-center">
                      <div className="text-sm font-medium">{dayName}</div>
                      <div className="flex flex-wrap gap-x-5 gap-y-2">
                        {[1, 2, 3, 4, 5].map((week) => (
                          <label key={week} className="flex items-center gap-2 text-sm">
                            <input
                              type="checkbox"
                              className="h-4 w-4 accent-primary"
                              checked={selectedWeeks.includes(week)}
                              onChange={(event) => toggleWeeklyOff(day, week, event.target.checked)}
                            />
                            Week {week}
                          </label>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex flex-wrap justify-end gap-2">
                <Button variant="outline" onClick={() => void loadWeeklyOffs()} disabled={loading || saving}>
                  <RefreshCw className="mr-2 h-4 w-4" /> Refresh
                </Button>
                <Button onClick={() => void saveWeeklyOffs()} disabled={saving || loading}>
                  {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                  Save weekly offs
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function WeeklyOffsRoute() {
  return <WeeklyOffsPage />;
}
