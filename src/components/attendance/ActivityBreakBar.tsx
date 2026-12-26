import { useCallback, useEffect, useMemo, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Activity, Coffee, Loader2, Play, Square, Utensils } from "lucide-react";
import { toast } from "sonner";

type BreakRule = {
  break_type: "lunch" | "tea_break_1" | "tea_break_2" | "other";
  label: string;
  duration_minutes: number;
  enabled: boolean;
};

type ActivityStatus = {
  business_date?: string;
  current_status: string;
  state_started_at?: string | null;
  work_started_at?: string | null;
  worked_minutes?: number;
  break_minutes?: number;
  break_rules?: BreakRule[];
  executive_can_manage_breaks?: boolean;
  is_enabled?: boolean;
};

const STATUS_URL = "/api/v1/attendance/activity/status";
const STATE_URL = "/api/v1/attendance/activity/state";

function formatElapsed(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return [hours, minutes, seconds].map((part) => String(part).padStart(2, "0")).join(":");
}

function elapsedSince(value?: string | null): number {
  if (!value) return 0;
  const timestamp = new Date(value).getTime();
  return Number.isFinite(timestamp) ? Math.max(0, Math.floor((Date.now() - timestamp) / 1000)) : 0;
}

function statusLabel(status: string): string {
  if (status === "working") return "Working";
  if (status === "lunch") return "On lunch";
  if (["tea_break_1", "tea_break_2", "other_break"].includes(status)) return "On break";
  return status;
}

export function ActivityBreakBar() {
  const [activity, setActivity] = useState<ActivityStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [clock, setClock] = useState(Date.now());

  const refresh = useCallback(async (quiet = false) => {
    try {
      const result = await apiFetch<ActivityStatus>(STATUS_URL);
      setActivity(result);
    } catch {
      // A disabled policy intentionally returns 403; hide the bar in that case.
      setActivity(null);
    } finally {
      if (!quiet) setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
    const poll = window.setInterval(() => void refresh(true), 60000);
    const ticker = window.setInterval(() => setClock(Date.now()), 1000);
    return () => {
      window.clearInterval(poll);
      window.clearInterval(ticker);
    };
  }, [refresh]);

  const runAction = async (action: string, breakType?: BreakRule["break_type"]) => {
    setBusy(true);
    try {
      const result = await apiFetch<ActivityStatus>(STATE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, break_type: breakType }),
      });
      setActivity(result);
      toast.success(action === "start_break" ? "Break started." : action === "end_break" ? "Break ended." : "Activity session ended.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to update activity status.");
      await refresh(true);
    } finally {
      setBusy(false);
    }
  };

  const status = activity?.current_status || "not_started";
  const breakRules = useMemo(() => (activity?.break_rules || []).filter((rule) => rule.enabled), [activity?.break_rules]);
  const isBreak = ["lunch", "tea_break_1", "tea_break_2", "other_break"].includes(status);
  const isActive = status === "working" || isBreak;
  const canManageBreaks = activity?.executive_can_manage_breaks !== false;
  const stateSeconds = activity?.state_started_at ? elapsedSince(activity.state_started_at) : 0;
  const workingSeconds = Math.max(0, Math.round((activity?.worked_minutes || 0) * 60) + (status === "working" ? stateSeconds : 0));
  const breakSeconds = Math.max(0, Math.round((activity?.break_minutes || 0) * 60) + (isBreak ? stateSeconds : 0));

  // clock drives a local display refresh only; it does not send activity telemetry.
  void clock;
  if (loading || !activity || activity.is_enabled === false || !isActive) return null;

  return (
    <div className="sticky top-0 z-30 border-b bg-card/95 px-4 py-2 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-screen-2xl flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-1">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Activity className="h-4 w-4 text-primary" />
            <span>{statusLabel(status)}</span>
            <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-xs">{formatElapsed(stateSeconds)}</span>
          </div>
          <div className="text-xs text-muted-foreground">Working {formatElapsed(workingSeconds)}</div>
          <div className="text-xs text-muted-foreground">Breaks {formatElapsed(breakSeconds)}</div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {status === "working" && canManageBreaks && breakRules.map((rule) => (
            <Button key={rule.break_type} type="button" size="sm" variant="outline" disabled={busy} onClick={() => void runAction("start_break", rule.break_type)} title={rule.duration_minutes ? `${rule.duration_minutes} minutes` : undefined}>
              {rule.break_type === "lunch" ? <Utensils className="mr-1.5 h-3.5 w-3.5" /> : <Coffee className="mr-1.5 h-3.5 w-3.5" />}
              {rule.label}
            </Button>
          ))}
          {isBreak && canManageBreaks && (
            <Button type="button" size="sm" onClick={() => void runAction("end_break")} disabled={busy}>
              {busy ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <Play className="mr-1.5 h-3.5 w-3.5" />}
              Resume work
            </Button>
          )}
          <Button type="button" size="sm" variant="ghost" onClick={() => void runAction("end")} disabled={busy}>
            {busy ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <Square className="mr-1.5 h-3.5 w-3.5" />}
            End session
          </Button>
        </div>
      </div>
    </div>
  );
}
