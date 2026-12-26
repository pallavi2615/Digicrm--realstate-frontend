import { defineRoute } from "@/lib/router-compat";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Activity, Loader2, Plus, RefreshCw, Trash2, Webhook } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { apiFetch } from "@/lib/api";

export const Route = defineRoute("/_authenticated/taskvocal/webhooks")({
  head: () => ({ meta: [{ title: "Webhooks — TaskVocal | DigiCRM AI" }] }),
  component: TaskVocalWebhooksPage,
});

const SUPPORTED_EVENTS = [
  { id: "call.ringing", label: "Call ringing", description: "The outbound call has started ringing." },
  { id: "call.answered", label: "Call answered", description: "The recipient answered the call." },
  { id: "call.completed", label: "Call completed", description: "The call reached a completed state." },
  { id: "call.failed", label: "Call failed", description: "The call failed or could not be completed." },
] as const;

type WebhookRow = Record<string, unknown> & {
  id?: string | number;
  webhook_id?: string | number;
  name?: string;
  url?: string;
  events?: string[];
  status?: string;
  is_active?: boolean;
  enabled?: boolean;
  created_at?: string;
};

function unwrapWebhooks(value: unknown): WebhookRow[] {
  if (Array.isArray(value)) return value.filter((item): item is WebhookRow => !!item && typeof item === "object");
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    for (const key of ["items", "webhooks", "data", "results"]) {
      const candidate = record[key];
      if (Array.isArray(candidate)) return candidate.filter((item): item is WebhookRow => !!item && typeof item === "object");
      if (candidate && typeof candidate === "object") {
        const nested = candidate as Record<string, unknown>;
        for (const nestedKey of ["items", "webhooks", "results"]) {
          if (Array.isArray(nested[nestedKey])) return (nested[nestedKey] as unknown[]).filter((item): item is WebhookRow => !!item && typeof item === "object");
        }
      }
    }
  }
  return [];
}

function webhookId(row: WebhookRow): string {
  const value = row.webhook_id ?? row.id;
  return value == null ? "" : String(value);
}

function TaskVocalWebhooksPage() {
  const [rows, setRows] = useState<WebhookRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [selectedEvents, setSelectedEvents] = useState<string[]>(SUPPORTED_EVENTS.map((event) => event.id));

  const loadWebhooks = useCallback(async () => {
    setLoading(true);
    try {
      const response = await apiFetch<unknown>("/api/v1/communications/taskvocal/webhooks");
      setRows(unwrapWebhooks(response));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load TaskVocal webhooks.");
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void loadWebhooks(); }, [loadWebhooks]);

  const eventSummary = useMemo(() => selectedEvents.length === SUPPORTED_EVENTS.length
    ? "All supported call events"
    : `${selectedEvents.length} of ${SUPPORTED_EVENTS.length} events selected`, [selectedEvents]);

  const toggleEvent = (eventId: string, checked: boolean) => {
    setSelectedEvents((current) => checked
      ? [...current, eventId]
      : current.filter((item) => item !== eventId));
  };

  const createWebhook = async () => {
    if (selectedEvents.length === 0) {
      toast.error("Select at least one call event.");
      return;
    }
    setCreating(true);
    try {
      const response = await apiFetch<{ message?: string; signing_secret_saved?: boolean }>(
        "/api/v1/communications/taskvocal/webhooks",
        { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ events: selectedEvents }) },
      );
      toast.success(response?.message || "TaskVocal webhook registration requested.");
      if (response?.signing_secret_saved === false) {
        toast.warning("TaskVocal did not return a signing secret. Confirm webhook signing before relying on delivery.");
      }
      await loadWebhooks();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not register the TaskVocal webhook.");
    } finally {
      setCreating(false);
    }
  };

  const deleteWebhook = async (row: WebhookRow) => {
    const id = webhookId(row);
    if (!id) {
      toast.error("This webhook response does not include a webhook ID.");
      return;
    }
    setDeletingId(id);
    try {
      await apiFetch(`/api/v1/communications/taskvocal/webhooks/${encodeURIComponent(id)}`, { method: "DELETE" });
      toast.success("TaskVocal webhook deletion requested.");
      await loadWebhooks();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not delete the TaskVocal webhook.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2"><Webhook className="h-6 w-6 text-primary" /></div>
          <div><h1 className="text-2xl font-bold">TaskVocal Webhooks</h1><p className="text-sm text-muted-foreground">Manage call-event delivery from TaskVocal to DigiCRM AI.</p></div>
        </div>
        <Button variant="outline" onClick={() => void loadWebhooks()} disabled={loading}><RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />Refresh</Button>
      </div>

      <Alert>
        <Activity className="h-4 w-4" />
        <AlertDescription>The webhook destination is managed by DigiCRM and cannot be edited here. Signing secrets are stored securely by the backend and are never displayed in this page.</AlertDescription>
      </Alert>

      <Card>
        <CardHeader><CardTitle className="text-base">Register call-event webhook</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div><p className="text-sm font-medium">Events to subscribe to</p><p className="text-xs text-muted-foreground">{eventSummary}</p></div>
          <div className="grid gap-3 sm:grid-cols-2">
            {SUPPORTED_EVENTS.map((event) => (
              <label key={event.id} className="flex cursor-pointer items-start gap-3 rounded-lg border p-3">
                <Checkbox checked={selectedEvents.includes(event.id)} onCheckedChange={(checked) => toggleEvent(event.id, checked === true)} />
                <span className="space-y-1"><span className="block text-sm font-medium">{event.label}</span><span className="block text-xs text-muted-foreground">{event.description}</span><code className="block text-xs">{event.id}</code></span>
              </label>
            ))}
          </div>
          <div className="flex justify-end"><Button onClick={() => void createWebhook()} disabled={creating || selectedEvents.length === 0}><Plus className="mr-2 h-4 w-4" />{creating ? "Registering…" : "Register webhook"}</Button></div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-base">Registered webhooks</CardTitle></CardHeader>
        <CardContent>
          {loading ? <div className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading webhooks…</div>
            : rows.length === 0 ? <div className="rounded-lg border border-dashed p-10 text-center"><Webhook className="mx-auto mb-3 h-9 w-9 text-muted-foreground" /><p className="font-medium">No webhooks found</p><p className="mt-1 text-sm text-muted-foreground">Register a webhook above to receive TaskVocal call lifecycle events in DigiCRM.</p></div>
              : <div className="space-y-3">{rows.map((row, index) => {
                const id = webhookId(row);
                const events = Array.isArray(row.events) ? row.events : [];
                const active = row.is_active ?? row.enabled ?? (typeof row.status === "string" ? row.status.toLowerCase() === "active" : undefined);
                return <div key={id || index} className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 space-y-2"><div className="flex flex-wrap items-center gap-2"><p className="font-medium">{String(row.name || `Webhook ${id || index + 1}`)}</p>{active !== undefined && <Badge variant={active ? "default" : "secondary"}>{active ? "Active" : "Inactive"}</Badge>}</div>
                    <p className="break-all text-xs text-muted-foreground">ID: {id || "Not provided"}</p>
                    {typeof row.url === "string" && <p className="break-all text-xs text-muted-foreground">{row.url}</p>}
                    <div className="flex flex-wrap gap-1">{events.length ? events.map((event) => <Badge key={event} variant="outline">{event}</Badge>) : <span className="text-xs text-muted-foreground">Event details not returned by provider.</span>}</div>
                    {typeof row.created_at === "string" && <p className="text-xs text-muted-foreground">Created: {new Date(row.created_at).toLocaleString()}</p>}
                  </div>
                  <Button size="sm" variant="outline" className="shrink-0" onClick={() => void deleteWebhook(row)} disabled={!id || deletingId === id}><Trash2 className="mr-2 h-3.5 w-3.5" />{deletingId === id ? "Deleting…" : "Delete"}</Button>
                </div>;
              })}</div>}
        </CardContent>
      </Card>
    </div>
  );
}
