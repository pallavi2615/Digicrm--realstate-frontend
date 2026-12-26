import { useCallback, useEffect, useMemo, useState } from "react";
import { defineRoute } from "@/lib/router-compat";
import { useAuth } from "@/hooks/use-auth";
import { payrollApi, type PayrollAuditLog } from "@/lib/hr-workforce.api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Activity, Eye, Loader2, RefreshCw, Search, ShieldAlert } from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/attendance/payroll-audit-logs")({
  head: () => ({ meta: [{ title: "Payroll Audit Logs — DigiCRM AI" }] }),
  component: PayrollAuditLogsPage,
});

function pretty(value: unknown) {
  if (value === null || value === undefined) return "—";
  try { return JSON.stringify(value, null, 2); }
  catch { return String(value); }
}

function PayrollAuditLogsPage() {
  const { user, isAdmin, isSuperAdmin } = useAuth();
  const role = String(user?.role || "").toLowerCase().replace(/[\s-]+/g, "_");
  const platformAdmin = Boolean(isSuperAdmin) || role === "super_admin" || role === "superadmin";
  const canView = !platformAdmin && (Boolean(isAdmin) || role === "admin");
  const [logs, setLogs] = useState<PayrollAuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [entityFilter, setEntityFilter] = useState("all");
  const [selected, setSelected] = useState<PayrollAuditLog | null>(null);

  const load = useCallback(async (refresh = false) => {
    if (!canView) { setLoading(false); return; }
    refresh ? setRefreshing(true) : setLoading(true);
    try {
      const result = await payrollApi.listAuditLogs({ limit: 200 });
      setLogs(Array.isArray(result) ? result : []);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load payroll audit logs.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [canView]);

  useEffect(() => { void load(); }, [load]);

  const entityTypes = useMemo(() => [...new Set(logs.map((log) => log.entity_type).filter(Boolean))].sort(), [logs]);
  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return logs.filter((log) =>
      (entityFilter === "all" || log.entity_type === entityFilter) &&
      (!term || `${log.action} ${log.entity_type} ${log.entity_id || ""} ${log.details || ""} ${log.actor_user_id || ""}`.toLowerCase().includes(term))
    );
  }, [logs, entityFilter, search]);

  if (platformAdmin || !canView) {
    return <div className="p-4 md:p-6"><Card><CardHeader><CardTitle className="flex items-center gap-2"><ShieldAlert className="h-5 w-5" />Access restricted</CardTitle><CardDescription>Payroll audit logs are available to tenant Admins only. Access is also enforced by the backend.</CardDescription></CardHeader></Card></div>;
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div><div className="flex items-center gap-2"><Activity className="h-6 w-6 text-primary" /><h1 className="text-2xl font-semibold tracking-tight">Payroll Audit Logs</h1></div><p className="mt-1 text-sm text-muted-foreground">Review payroll configuration changes, approvals and processing activity for this tenant.</p></div>
        <Button variant="outline" onClick={() => void load(true)} disabled={loading || refreshing}><RefreshCw className={`mr-2 h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />Refresh</Button>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {[["Events loaded", logs.length], ["Distinct actions", new Set(logs.map((log) => log.action)).size], ["Entity types", entityTypes.length]].map(([label, value]) => <Card key={label}><CardContent className="p-4"><p className="text-sm text-muted-foreground">{label}</p><p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p></CardContent></Card>)}
      </div>
      <Card><CardHeader><CardTitle className="text-base">Audit history</CardTitle><CardDescription>Showing the latest audit events returned by the server. Sensitive values remain subject to backend permissions.</CardDescription></CardHeader><CardContent className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row"><div className="relative flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-9" placeholder="Search action, entity, actor or details…" value={search} onChange={(e) => setSearch(e.target.value)} /></div><Select value={entityFilter} onValueChange={setEntityFilter}><SelectTrigger className="sm:w-56"><SelectValue placeholder="Filter entity" /></SelectTrigger><SelectContent><SelectItem value="all">All entity types</SelectItem>{entityTypes.map((entity) => <SelectItem key={entity} value={entity}>{entity.replace(/_/g, " ")}</SelectItem>)}</SelectContent></Select></div>
        {loading ? <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground"><Loader2 className="h-5 w-5 animate-spin" />Loading audit history…</div> : filtered.length === 0 ? <div className="py-12 text-center text-sm text-muted-foreground">No audit events found.</div> : <div className="overflow-x-auto"><Table><TableHeader><TableRow><TableHead>Date & time</TableHead><TableHead>Action</TableHead><TableHead>Entity</TableHead><TableHead>Entity ID</TableHead><TableHead>Actor</TableHead><TableHead>Details</TableHead></TableRow></TableHeader><TableBody>{filtered.map((log) => <TableRow key={log.id}><TableCell className="whitespace-nowrap">{new Date(log.created_at).toLocaleString("en-IN")}</TableCell><TableCell><Badge variant="secondary">{log.action}</Badge></TableCell><TableCell className="capitalize">{log.entity_type.replace(/_/g, " ")}</TableCell><TableCell>{log.entity_id || "—"}</TableCell><TableCell>{log.actor_user_id ? `User #${log.actor_user_id}` : "System"}</TableCell><TableCell><div className="flex items-center gap-2"><span className="max-w-xs truncate text-sm text-muted-foreground">{log.details || "—"}</span><Button size="icon" variant="ghost" aria-label="View audit event details" onClick={() => setSelected(log)}><Eye className="h-4 w-4" /></Button></div></TableCell></TableRow>)}</TableBody></Table></div>}
      </CardContent></Card>
      <Dialog open={Boolean(selected)} onOpenChange={(open) => { if (!open) setSelected(null); }}><DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl"><DialogHeader><DialogTitle>Audit event #{selected?.id}</DialogTitle><DialogDescription>{selected ? `${selected.action} · ${selected.entity_type} · ${new Date(selected.created_at).toLocaleString("en-IN")}` : ""}</DialogDescription></DialogHeader>{selected && <div className="space-y-4 text-sm"><div className="grid gap-3 sm:grid-cols-2"><div><p className="text-xs text-muted-foreground">Actor</p><p>{selected.actor_user_id ? `User #${selected.actor_user_id}` : "System"}</p></div><div><p className="text-xs text-muted-foreground">Entity</p><p>{selected.entity_type} {selected.entity_id ? `#${selected.entity_id}` : ""}</p></div><div><p className="text-xs text-muted-foreground">IP address</p><p>{selected.ip_address || "—"}</p></div><div><p className="text-xs text-muted-foreground">Timestamp</p><p>{new Date(selected.created_at).toLocaleString("en-IN")}</p></div></div>{selected.details && <div><p className="mb-1 font-medium">Details</p><p className="whitespace-pre-wrap text-muted-foreground">{selected.details}</p></div>}<div><p className="mb-1 font-medium">Previous values</p><pre className="max-h-56 overflow-auto rounded-md bg-muted p-3 text-xs">{pretty(selected.old_values)}</pre></div><div><p className="mb-1 font-medium">New values</p><pre className="max-h-56 overflow-auto rounded-md bg-muted p-3 text-xs">{pretty(selected.new_values)}</pre></div><div><p className="mb-1 font-medium">User agent</p><p className="break-all text-xs text-muted-foreground">{selected.user_agent || "—"}</p></div></div>}<DialogFooter><Button variant="outline" onClick={() => setSelected(null)}>Close</Button></DialogFooter></DialogContent></Dialog>
    </div>
  );
}
