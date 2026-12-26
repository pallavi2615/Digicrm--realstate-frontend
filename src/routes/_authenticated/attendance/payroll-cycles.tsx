import { useCallback, useEffect, useMemo, useState } from "react";
import { defineRoute } from "@/lib/router-compat";
import { useAuth } from "@/hooks/use-auth";
import { payrollApi, type PayrollCycle, type PayrollCycleCreate } from "@/lib/hr-workforce.api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CalendarDays, Loader2, Plus, RefreshCw, Search, Play, Send, Check, Lock, Eye } from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/attendance/payroll-cycles")({
  head: () => ({ meta: [{ title: "Payroll Cycles — DigiCRM AI" }] }),
  component: PayrollCyclesPage,
});

const LABELS: Record<string, string> = {
  draft: "Draft", processing: "Processing", processed: "Processed",
  submitted: "Submitted", approved: "Approved", finalized: "Finalized",
  cancelled: "Cancelled", failed: "Failed",
};

function PayrollCyclesPage() {
  const { user, isAdmin, isManager, isSuperAdmin } = useAuth();
  const role = String(user?.role || "").toLowerCase().replace(/[\s-]+/g, "_");
  const platformAdmin = Boolean(isSuperAdmin) || role === "super_admin" || role === "superadmin";
  const tenantAdmin = !platformAdmin && (Boolean(isAdmin) || role === "admin");
  const manager = !platformAdmin && (Boolean(isManager) || role === "manager");
  const canManage = tenantAdmin || manager;
  const [cycles, setCycles] = useState<PayrollCycle[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [createOpen, setCreateOpen] = useState(false);
  const [selected, setSelected] = useState<PayrollCycle | null>(null);
  const [form, setForm] = useState({
    cycle_name: "",
    period_start: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().slice(0, 10),
    period_end: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).toISOString().slice(0, 10),
    payment_date: "",
    notes: "",
  });

  const load = useCallback(async (refresh = false) => {
    refresh ? setRefreshing(true) : setLoading(true);
    try {
      const result = await payrollApi.listCycles();
      setCycles(Array.isArray(result) ? result : []);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load payroll cycles.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return cycles.filter((cycle) =>
      (statusFilter === "all" || cycle.status === statusFilter) &&
      (!term || `${cycle.cycle_name} ${cycle.period_start} ${cycle.period_end}`.toLowerCase().includes(term))
    );
  }, [cycles, search, statusFilter]);

  const createCycle = async () => {
    if (!form.cycle_name.trim() || !form.period_start || !form.period_end || form.period_end < form.period_start) {
      toast.error("Enter a cycle name and a valid payroll period.");
      return;
    }
    setSaving(true);
    try {
      const payload: PayrollCycleCreate = {
        cycle_name: form.cycle_name.trim(),
        period_start: form.period_start,
        period_end: form.period_end,
        payment_date: form.payment_date || null,
        notes: form.notes.trim() || null,
      };
      await payrollApi.createCycle(payload);
      toast.success("Payroll cycle created as draft.");
      setCreateOpen(false);
      await load(true);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to create payroll cycle.");
    } finally {
      setSaving(false);
    }
  };

  const runAction = async (cycle: PayrollCycle, action: "process" | "submit" | "approve" | "finalize") => {
    const prompts: Record<typeof action, string> = {
      process: "Process this payroll cycle? The system will calculate employee payroll using approved salary structures and finalized attendance/leave data.",
      submit: "Submit this processed payroll cycle for approval?",
      approve: "Approve this payroll cycle?",
      finalize: "Finalize this approved payroll cycle? Finalization should be treated as a payroll lock.",
    };
    if (!window.confirm(prompts[action])) return;
    setSaving(true);
    try {
      if (action === "process") await payrollApi.processCycle(cycle.id);
      if (action === "submit") await payrollApi.submitCycle(cycle.id);
      if (action === "approve") await payrollApi.approveCycle(cycle.id);
      if (action === "finalize") await payrollApi.finalizeCycle(cycle.id);
      toast.success(`Payroll cycle ${action === "process" ? "processed" : action === "submit" ? "submitted" : action === "approve" ? "approved" : "finalized"} successfully.`);
      await load(true);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : `Unable to ${action} payroll cycle.`);
    } finally {
      setSaving(false);
    }
  };

  if (platformAdmin) return <div className="p-6"><Card><CardHeader><CardTitle>Tenant workspace required</CardTitle><CardDescription>Payroll cycles are managed within a tenant HR & Workforce workspace.</CardDescription></CardHeader></Card></div>;

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div><div className="flex items-center gap-2"><CalendarDays className="h-6 w-6 text-primary" /><h1 className="text-2xl font-semibold tracking-tight">Payroll Cycles</h1></div><p className="mt-1 text-sm text-muted-foreground">Create payroll periods, calculate payroll, review results and finalize approved cycles.</p></div>
        <div className="flex gap-2"><Button variant="outline" onClick={() => void load(true)} disabled={loading || refreshing}><RefreshCw className={`mr-2 h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />Refresh</Button>{canManage && <Button onClick={() => setCreateOpen(true)}><Plus className="mr-2 h-4 w-4" />Create cycle</Button>}</div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[["Total cycles", cycles.length], ["Draft", cycles.filter((c) => c.status === "draft").length], ["Awaiting approval", cycles.filter((c) => c.status === "submitted").length], ["Finalized", cycles.filter((c) => c.status === "finalized").length]].map(([label, value]) => <Card key={label}><CardContent className="p-4"><p className="text-sm text-muted-foreground">{label}</p><p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p></CardContent></Card>)}
      </div>
      <Card><CardHeader><CardTitle className="text-base">Payroll cycle register</CardTitle><CardDescription>Payroll processing requires active salary structures and complete, finalized attendance and leave inputs. The backend validates these conditions.</CardDescription></CardHeader><CardContent className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row"><div className="relative flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-9" placeholder="Search payroll cycles…" value={search} onChange={(e) => setSearch(e.target.value)} /></div><Select value={statusFilter} onValueChange={setStatusFilter}><SelectTrigger className="sm:w-48"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All statuses</SelectItem>{Object.entries(LABELS).map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent></Select></div>
        {loading ? <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground"><Loader2 className="h-5 w-5 animate-spin" />Loading payroll cycles…</div> : filtered.length === 0 ? <div className="py-12 text-center text-sm text-muted-foreground">No payroll cycles found.</div> : <div className="overflow-x-auto"><Table><TableHeader><TableRow><TableHead>Cycle</TableHead><TableHead>Period</TableHead><TableHead>Payment date</TableHead><TableHead>Employees</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader><TableBody>{filtered.map((cycle) => {
          const status = String(cycle.status || "draft");
          const canProcess = canManage && status === "draft";
          const canSubmit = canManage && status === "processed";
          const canApprove = tenantAdmin && status === "submitted";
          const canFinalize = tenantAdmin && status === "approved";
          return <TableRow key={cycle.id}><TableCell><div className="font-medium">{cycle.cycle_name}</div><div className="text-xs text-muted-foreground">Cycle #{cycle.id}</div></TableCell><TableCell>{new Date(`${cycle.period_start}T00:00:00`).toLocaleDateString("en-IN")} – {new Date(`${cycle.period_end}T00:00:00`).toLocaleDateString("en-IN")}</TableCell><TableCell>{cycle.payment_date ? new Date(`${cycle.payment_date}T00:00:00`).toLocaleDateString("en-IN") : "—"}</TableCell><TableCell>{cycle.employee_count ?? "—"}</TableCell><TableCell><Badge variant={status === "finalized" || status === "approved" ? "default" : status === "failed" ? "destructive" : "secondary"}>{LABELS[status] || status}</Badge></TableCell><TableCell><div className="flex flex-wrap justify-end gap-1">
            <Button size="sm" variant="outline" onClick={() => setSelected(cycle)}><Eye className="mr-1 h-3.5 w-3.5" />Details</Button>
            {canProcess && <Button size="sm" onClick={() => void runAction(cycle, "process")} disabled={saving}><Play className="mr-1 h-3.5 w-3.5" />Process</Button>}
            {canSubmit && <Button size="sm" variant="outline" onClick={() => void runAction(cycle, "submit")} disabled={saving}><Send className="mr-1 h-3.5 w-3.5" />Submit</Button>}
            {canApprove && <Button size="sm" onClick={() => void runAction(cycle, "approve")} disabled={saving}><Check className="mr-1 h-3.5 w-3.5" />Approve</Button>}
            {canFinalize && <Button size="sm" variant="destructive" onClick={() => void runAction(cycle, "finalize")} disabled={saving}><Lock className="mr-1 h-3.5 w-3.5" />Finalize</Button>}
          </div></TableCell></TableRow>;
        })}</TableBody></Table></div>}
      </CardContent></Card>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}><DialogContent className="sm:max-w-lg"><DialogHeader><DialogTitle>Create payroll cycle</DialogTitle><DialogDescription>Define a payroll period. The new cycle will be created in Draft status.</DialogDescription></DialogHeader><div className="grid gap-4 py-2">
        <div className="space-y-2"><Label>Cycle name</Label><Input value={form.cycle_name} onChange={(e) => setForm((f) => ({ ...f, cycle_name: e.target.value }))} placeholder="e.g. January 2027 Payroll" /></div>
        <div className="grid gap-3 sm:grid-cols-2"><div className="space-y-2"><Label>Period start</Label><Input type="date" value={form.period_start} onChange={(e) => setForm((f) => ({ ...f, period_start: e.target.value }))} /></div><div className="space-y-2"><Label>Period end</Label><Input type="date" value={form.period_end} onChange={(e) => setForm((f) => ({ ...f, period_end: e.target.value }))} /></div></div>
        <div className="space-y-2"><Label>Payment date (optional)</Label><Input type="date" value={form.payment_date} onChange={(e) => setForm((f) => ({ ...f, payment_date: e.target.value }))} /></div>
        <div className="space-y-2"><Label>Notes (optional)</Label><Textarea rows={2} value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} /></div>
      </div><DialogFooter><Button variant="outline" onClick={() => setCreateOpen(false)} disabled={saving}>Cancel</Button><Button onClick={() => void createCycle()} disabled={saving}>{saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Create draft</Button></DialogFooter></DialogContent></Dialog>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => { if (!open) setSelected(null); }}><DialogContent><DialogHeader><DialogTitle>{selected?.cycle_name || "Payroll cycle details"}</DialogTitle><DialogDescription>Payroll period and processing information.</DialogDescription></DialogHeader>{selected && <div className="space-y-3 text-sm"><div className="flex justify-between gap-4"><span className="text-muted-foreground">Period</span><span>{selected.period_start} – {selected.period_end}</span></div><div className="flex justify-between gap-4"><span className="text-muted-foreground">Payment date</span><span>{selected.payment_date || "Not set"}</span></div><div className="flex justify-between gap-4"><span className="text-muted-foreground">Status</span><Badge>{LABELS[selected.status] || selected.status}</Badge></div><div className="flex justify-between gap-4"><span className="text-muted-foreground">Employees</span><span>{selected.employee_count ?? "—"}</span></div>{selected.notes && <div><p className="text-muted-foreground">Notes</p><p className="mt-1 whitespace-pre-wrap">{selected.notes}</p></div>}</div>}<DialogFooter><Button variant="outline" onClick={() => setSelected(null)}>Close</Button></DialogFooter></DialogContent></Dialog>
    </div>
  );
}
