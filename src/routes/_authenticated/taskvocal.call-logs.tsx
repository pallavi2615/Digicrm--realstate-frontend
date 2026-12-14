import { defineRoute } from "@/lib/router-compat";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Activity, Bot, Clock3, Loader2, Phone, RefreshCw, Search, X, FileText, PhoneCall } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { apiFetch } from "@/lib/api";
import { getTaskVocalCall, getTaskVocalCallLogs } from "@/lib/communication.api";

export const Route = defineRoute("/_authenticated/taskvocal/call-logs")({
  head: () => ({ meta: [{ title: "Call Logs — TaskVocal | DigiCRM AI" }] }),
  component: TaskVocalCallLogsPage,
});

type CallRow = Record<string, unknown> & {
  activity_id?: number;
  id?: number;
  lead_id?: number;
  provider?: string;
  status?: string;
  provider_status?: string | null;
  recipient?: string | null;
  duration_seconds?: number | null;
  call_disposition?: string | null;
  error_message?: string | null;
  attempted_at?: string | null;
  connected_at?: string | null;
  completed_at?: string | null;
  created_at?: string | null;
};

type CallListResponse = {
  items?: CallRow[];
  pagination?: { page?: number; limit?: number; total?: number; total_pages?: number };
};

const PAGE_SIZE = 25;

function callId(row: CallRow): number {
  return Number(row.activity_id ?? row.id ?? 0);
}

function formatDate(value: unknown): string {
  if (typeof value !== "string" || !value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
}

function formatDuration(value: unknown): string {
  const seconds = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(seconds) || seconds < 0) return "—";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return mins ? `${mins}m ${secs}s` : `${secs}s`;
}

function statusVariant(status: string): "default" | "secondary" | "destructive" | "outline" {
  const normalized = status.toLowerCase();
  if (["completed", "success", "answered", "connected"].includes(normalized)) return "default";
  if (["failed", "error", "cancelled", "canceled"].includes(normalized)) return "destructive";
  if (["initiated", "queued", "ringing", "in_progress", "processing"].includes(normalized)) return "secondary";
  return "outline";
}

function TaskVocalCallLogsPage() {
  const [rows, setRows] = useState<CallRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [selected, setSelected] = useState<CallRow | null>(null);
  const [callDetails, setCallDetails] = useState<unknown>(null);
  const [providerLogs, setProviderLogs] = useState<unknown>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [logsLoading, setLogsLoading] = useState(false);

  const loadCalls = useCallback(async (requestedPage = page) => {
    setLoading(true);
    try {
      // Backend dependency: add GET /api/v1/communications/taskvocal/calls
      // returning { items: TaskVocalCallRecord[], pagination: { page, limit, total, total_pages } }.
      const response = await apiFetch<CallListResponse>(
        `/api/v1/communications/taskvocal/calls?page=${requestedPage}&limit=${PAGE_SIZE}`,
      );
      setRows(Array.isArray(response?.items) ? response.items : []);
      setTotal(Number(response?.pagination?.total ?? 0));
      setTotalPages(Math.max(1, Number(response?.pagination?.total_pages ?? 1)));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load TaskVocal call logs.");
      setRows([]);
      setTotal(0);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => { void loadCalls(page); }, [loadCalls, page]);

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return rows;
    return rows.filter((row) => [
      callId(row), row.lead_id ?? "", row.recipient ?? "", row.status ?? "",
      row.provider_status ?? "", row.call_disposition ?? "",
    ].join(" ").toLowerCase().includes(term));
  }, [rows, search]);

  const openDetails = async (row: CallRow) => {
    const id = callId(row);
    if (!id) { toast.error("This call record does not include an activity ID."); return; }
    setSelected(row);
    setCallDetails(null);
    setProviderLogs(null);
    setDetailLoading(true);
    try {
      setCallDetails(await getTaskVocalCall(id));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load call details.");
    } finally { setDetailLoading(false); }
  };

  const loadLogs = async () => {
    if (!selected) return;
    const id = callId(selected);
    if (!id) return;
    setLogsLoading(true);
    try {
      setProviderLogs(await getTaskVocalCallLogs(id));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load provider call logs.");
    } finally { setLogsLoading(false); }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2"><PhoneCall className="h-6 w-6 text-primary" /></div>
          <div><h1 className="text-2xl font-bold">AI Calling Call Logs</h1><p className="text-sm text-muted-foreground">Review TaskVocal AI calls, outcomes, durations and provider logs.</p></div>
        </div>
        <Button variant="outline" onClick={() => void loadCalls(page)} disabled={loading}><RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />Refresh</Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card><CardContent className="flex items-center gap-3 p-5"><div className="rounded-md bg-muted p-2"><Activity className="h-5 w-5" /></div><div><p className="text-xs text-muted-foreground">Calls in current result set</p><p className="text-2xl font-semibold">{rows.length}</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center gap-3 p-5"><div className="rounded-md bg-muted p-2"><Phone className="h-5 w-5" /></div><div><p className="text-xs text-muted-foreground">Total recorded calls</p><p className="text-2xl font-semibold">{total}</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center gap-3 p-5"><div className="rounded-md bg-muted p-2"><Clock3 className="h-5 w-5" /></div><div><p className="text-xs text-muted-foreground">Page</p><p className="text-2xl font-semibold">{page} <span className="text-sm font-normal text-muted-foreground">of {totalPages}</span></p></div></CardContent></Card>
      </div>

      <Card>
        <CardHeader className="pb-3"><CardTitle className="text-base">Call history</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="relative max-w-sm"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-9" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search lead ID, number, status or call ID…" /></div>
          {loading ? <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading call history…</div> : filteredRows.length === 0 ? <div className="rounded-lg border border-dashed p-10 text-center"><Bot className="mx-auto mb-3 h-9 w-9 text-muted-foreground" /><p className="font-medium">{rows.length ? "No matching calls" : "No AI calls found"}</p><p className="mt-1 text-sm text-muted-foreground">TaskVocal calls will appear here after they are initiated and recorded in DigiCRM AI.</p></div> : (
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full min-w-[850px] text-sm">
                <thead className="bg-muted/50 text-left text-xs text-muted-foreground"><tr><th className="p-3 font-medium">Call / Lead</th><th className="p-3 font-medium">Phone</th><th className="p-3 font-medium">Status</th><th className="p-3 font-medium">Duration</th><th className="p-3 font-medium">Disposition</th><th className="p-3 font-medium">Started</th><th className="p-3 text-right font-medium">Action</th></tr></thead>
                <tbody className="divide-y">{filteredRows.map((row, index) => {
                  const id = callId(row);
                  const status = String(row.status ?? row.provider_status ?? "unknown");
                  return <tr key={id || index} className="hover:bg-muted/30"><td className="p-3"><p className="font-medium">Call #{id || "—"}</p><p className="text-xs text-muted-foreground">Lead #{row.lead_id ?? "—"}</p></td><td className="p-3">{String(row.recipient ?? "—")}</td><td className="p-3"><Badge variant={statusVariant(status)}>{status.replaceAll("_", " ")}</Badge>{row.provider_status && row.provider_status !== status && <p className="mt-1 text-xs text-muted-foreground">Provider: {row.provider_status}</p>}</td><td className="p-3">{formatDuration(row.duration_seconds)}</td><td className="p-3">{String(row.call_disposition ?? "—")}</td><td className="p-3">{formatDate(row.attempted_at ?? row.created_at)}</td><td className="p-3 text-right"><Button size="sm" variant="outline" onClick={() => void openDetails(row)}><FileText className="mr-2 h-3.5 w-3.5" />Details</Button></td></tr>;
                })}</tbody>
              </table>
            </div>
          )}
          <div className="flex items-center justify-between gap-3"><p className="text-xs text-muted-foreground">{total} total records · {PAGE_SIZE} per page</p><div className="flex gap-2"><Button size="sm" variant="outline" disabled={loading || page <= 1} onClick={() => setPage((value) => Math.max(1, value - 1))}>Previous</Button><Button size="sm" variant="outline" disabled={loading || page >= totalPages} onClick={() => setPage((value) => Math.min(totalPages, value + 1))}>Next</Button></div></div>
        </CardContent>
      </Card>

      <Dialog open={!!selected} onOpenChange={(open) => { if (!open) { setSelected(null); setCallDetails(null); setProviderLogs(null); } }}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
          <DialogHeader><DialogTitle>AI call details {selected ? `— Call #${callId(selected)}` : ""}</DialogTitle></DialogHeader>
          {detailLoading ? <div className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading call details…</div> : <div className="space-y-4">
            <div className="grid gap-3 rounded-lg border p-4 sm:grid-cols-2"><div><p className="text-xs text-muted-foreground">Lead</p><p className="font-medium">#{selected?.lead_id ?? "—"}</p></div><div><p className="text-xs text-muted-foreground">Phone</p><p className="font-medium">{String(selected?.recipient ?? "—")}</p></div><div><p className="text-xs text-muted-foreground">Status</p><p className="font-medium">{String(selected?.status ?? "—")}</p></div><div><p className="text-xs text-muted-foreground">Duration</p><p className="font-medium">{formatDuration(selected?.duration_seconds)}</p></div><div><p className="text-xs text-muted-foreground">Connected</p><p className="font-medium">{formatDate(selected?.connected_at)}</p></div><div><p className="text-xs text-muted-foreground">Completed</p><p className="font-medium">{formatDate(selected?.completed_at)}</p></div></div>
            {callDetails != null && <div className="space-y-2"><h3 className="text-sm font-semibold">CRM call record</h3><pre className="max-h-64 overflow-auto rounded-lg bg-muted p-4 text-xs">{JSON.stringify(callDetails, null, 2)}</pre></div>}
            <div className="flex items-center justify-between"><h3 className="text-sm font-semibold">Provider logs / transcript</h3><Button size="sm" variant="outline" onClick={() => void loadLogs()} disabled={logsLoading}><RefreshCw className={`mr-2 h-3.5 w-3.5 ${logsLoading ? "animate-spin" : ""}`} />{providerLogs == null ? "Load logs" : "Reload logs"}</Button></div>
            {logsLoading && <div className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Fetching provider logs…</div>}
            {providerLogs != null && <pre className="max-h-80 overflow-auto rounded-lg bg-muted p-4 text-xs">{JSON.stringify(providerLogs, null, 2)}</pre>}
            {selected?.error_message && <p className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">{String(selected.error_message)}</p>}
          </div>}
          <div className="flex justify-end"><Button variant="outline" onClick={() => { setSelected(null); setCallDetails(null); setProviderLogs(null); }}><X className="mr-2 h-4 w-4" />Close</Button></div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
