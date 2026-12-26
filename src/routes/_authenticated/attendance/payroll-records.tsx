import { useCallback, useEffect, useMemo, useState } from "react";
import { defineRoute } from "@/lib/router-compat";
import { useAuth } from "@/hooks/use-auth";
import { payrollApi, type PayrollCycle, type PayrollRecord } from "@/lib/hr-workforce.api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader2, RefreshCw, Search, Wallet, Eye, Calculator } from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/attendance/payroll-records")({
  head: () => ({ meta: [{ title: "Payroll Records — DigiCRM AI" }] }),
  component: PayrollRecordsPage,
});

const RECORD_STATUS: Record<string, string> = {
  draft: "Draft", review: "In review", approved: "Approved",
  finalized: "Finalized", on_hold: "On hold",
};

function money(value: string | number, currency = "INR") {
  const amount = Number(value);
  return Number.isFinite(amount)
    ? new Intl.NumberFormat("en-IN", { style: "currency", currency, maximumFractionDigits: 2 }).format(amount)
    : "—";
}

function PayrollRecordsPage() {
  const { user, isAdmin, isManager, isSuperAdmin } = useAuth();
  const role = String(user?.role || "").toLowerCase().replace(/[\s-]+/g, "_");
  const platformAdmin = Boolean(isSuperAdmin) || role === "super_admin" || role === "superadmin";
  const canCalculate = !platformAdmin && (Boolean(isAdmin) || Boolean(isManager) || role === "admin" || role === "manager");
  const [cycles, setCycles] = useState<PayrollCycle[]>([]);
  const [records, setRecords] = useState<PayrollRecord[]>([]);
  const [cycleId, setCycleId] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [calculatingId, setCalculatingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState<PayrollRecord | null>(null);

  const loadCycles = useCallback(async () => {
    try {
      const result = await payrollApi.listCycles();
      const available = Array.isArray(result) ? result : [];
      setCycles(available);
      if (!cycleId && available.length) setCycleId(String(available[0].id));
      return available;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load payroll cycles.");
      return [];
    }
  }, [cycleId]);

  const loadRecords = useCallback(async (id: number, refresh = false) => {
    if (refresh) setRefreshing(true); else setLoading(true);
    try {
      const result = await payrollApi.listCycleRecords(id);
      setRecords(Array.isArray(result) ? result : []);
    } catch (error) {
      setRecords([]);
      toast.error(error instanceof Error ? error.message : "Unable to load payroll records.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { void loadCycles(); }, [loadCycles]);
  useEffect(() => {
    if (cycleId) void loadRecords(Number(cycleId));
    else { setRecords([]); setLoading(false); }
  }, [cycleId, loadRecords]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return records.filter((record) =>
      (statusFilter === "all" || record.status === statusFilter) &&
      (!term || `${record.user_id} ${record.employee_note || ""} ${record.internal_note || ""}`.toLowerCase().includes(term))
    );
  }, [records, search, statusFilter]);

  const selectedCycle = cycles.find((cycle) => cycle.id === Number(cycleId));
  const totals = useMemo(() => records.reduce((acc, record) => ({
    gross: acc.gross + Number(record.gross_earnings || 0),
    deductions: acc.deductions + Number(record.total_deductions || 0),
    net: acc.net + Number(record.net_pay || 0),
  }), { gross: 0, deductions: 0, net: 0 }), [records]);

  const calculate = async (record: PayrollRecord) => {
    if (!cycleId) return;
    setCalculatingId(record.user_id);
    try {
      await payrollApi.calculateEmployee(Number(cycleId), record.user_id);
      toast.success("Employee payroll recalculated.");
      await loadRecords(Number(cycleId), true);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to calculate employee payroll.");
    } finally {
      setCalculatingId(null);
    }
  };

  if (platformAdmin) return <div className="p-6"><Card><CardHeader><CardTitle>Tenant workspace required</CardTitle><CardDescription>Payroll records are available inside a tenant HR & Workforce workspace.</CardDescription></CardHeader></Card></div>;

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div><div className="flex items-center gap-2"><Wallet className="h-6 w-6 text-primary" /><h1 className="text-2xl font-semibold tracking-tight">Payroll Records</h1></div><p className="mt-1 text-sm text-muted-foreground">Review employee payroll calculations and component-level breakdowns by payroll cycle.</p></div>
        <Button variant="outline" onClick={() => cycleId && void loadRecords(Number(cycleId), true)} disabled={!cycleId || loading || refreshing}><RefreshCw className={`mr-2 h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />Refresh</Button>
      </div>

      <Card><CardContent className="grid gap-3 p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <div className="space-y-2"><label className="text-sm font-medium">Payroll cycle</label><Select value={cycleId} onValueChange={setCycleId}><SelectTrigger><SelectValue placeholder="Select a payroll cycle" /></SelectTrigger><SelectContent>{cycles.map((cycle) => <SelectItem key={cycle.id} value={String(cycle.id)}>{cycle.cycle_name} · {cycle.period_start} to {cycle.period_end}</SelectItem>)}</SelectContent></Select></div>
        {selectedCycle && <Badge variant={selectedCycle.status === "finalized" ? "default" : "secondary"} className="w-fit">{selectedCycle.status}</Badge>}
      </CardContent></Card>

      <div className="grid gap-3 sm:grid-cols-3">
        {[["Gross earnings", totals.gross], ["Deductions", totals.deductions], ["Net payroll", totals.net]].map(([label, value]) => <Card key={label}><CardContent className="p-4"><p className="text-sm text-muted-foreground">{label}</p><p className="mt-1 text-xl font-semibold tabular-nums">{money(Number(value), "INR")}</p></CardContent></Card>)}
      </div>

      <Card><CardHeader><CardTitle className="text-base">Employee payroll register</CardTitle><CardDescription>Amounts are sourced from the payroll calculation snapshots returned by the backend.</CardDescription></CardHeader><CardContent className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row"><div className="relative flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-9" placeholder="Search by employee ID or notes…" value={search} onChange={(e) => setSearch(e.target.value)} /></div><Select value={statusFilter} onValueChange={setStatusFilter}><SelectTrigger className="sm:w-48"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All statuses</SelectItem>{Object.entries(RECORD_STATUS).map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent></Select></div>
        {!cycleId ? <div className="py-12 text-center text-sm text-muted-foreground">Create or select a payroll cycle to view its records.</div> : loading ? <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground"><Loader2 className="h-5 w-5 animate-spin" />Loading payroll records…</div> : filtered.length === 0 ? <div className="py-12 text-center text-sm text-muted-foreground">No payroll records found for this cycle.</div> : <div className="overflow-x-auto"><Table><TableHeader><TableRow><TableHead>Employee</TableHead><TableHead>Working days</TableHead><TableHead>Paid days</TableHead><TableHead>LOP days</TableHead><TableHead className="text-right">Gross</TableHead><TableHead className="text-right">Deductions</TableHead><TableHead className="text-right">Net pay</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader><TableBody>{filtered.map((record) => <TableRow key={record.id}><TableCell className="font-medium">Employee #{record.user_id}<div className="text-xs text-muted-foreground">Record #{record.id}</div></TableCell><TableCell>{record.working_days}</TableCell><TableCell>{record.paid_days}</TableCell><TableCell>{record.lop_days}</TableCell><TableCell className="text-right">{money(record.gross_earnings, record.currency)}</TableCell><TableCell className="text-right">{money(record.total_deductions, record.currency)}</TableCell><TableCell className="text-right font-semibold">{money(record.net_pay, record.currency)}</TableCell><TableCell><Badge variant={record.status === "approved" || record.status === "finalized" ? "default" : record.status === "on_hold" ? "destructive" : "secondary"}>{RECORD_STATUS[record.status] || record.status}</Badge></TableCell><TableCell><div className="flex justify-end gap-1"><Button size="sm" variant="outline" onClick={() => setSelected(record)}><Eye className="mr-1 h-3.5 w-3.5" />Details</Button>{canCalculate && selectedCycle?.status === "draft" && <Button size="sm" variant="outline" disabled={calculatingId === record.user_id} onClick={() => void calculate(record)}><Calculator className="mr-1 h-3.5 w-3.5" />Recalculate</Button>}</div></TableCell></TableRow>)}</TableBody></Table></div>}
      </CardContent></Card>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => { if (!open) setSelected(null); }}><DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl"><DialogHeader><DialogTitle>Payroll record · Employee #{selected?.user_id}</DialogTitle><DialogDescription>Record #{selected?.id} · {selected ? RECORD_STATUS[selected.status] || selected.status : ""}</DialogDescription></DialogHeader>{selected && <div className="space-y-5"><div className="grid gap-3 sm:grid-cols-3">{[["Gross earnings", money(selected.gross_earnings, selected.currency)], ["Deductions", money(selected.total_deductions, selected.currency)], ["Net pay", money(selected.net_pay, selected.currency)]].map(([label, value]) => <div key={label} className="rounded-md border p-3"><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 font-semibold">{value}</p></div>)}</div><div className="grid gap-3 sm:grid-cols-4">{[["Working days", selected.working_days], ["Paid days", selected.paid_days], ["LOP days", selected.lop_days], ["Overtime", `${selected.overtime_minutes} min`]].map(([label, value]) => <div key={label}><p className="text-xs text-muted-foreground">{label}</p><p className="font-medium">{value}</p></div>)}</div><div><h3 className="mb-2 text-sm font-semibold">Component breakdown</h3>{selected.components.length === 0 ? <p className="text-sm text-muted-foreground">No component details returned.</p> : <Table><TableHeader><TableRow><TableHead>Component</TableHead><TableHead>Type</TableHead><TableHead className="text-right">Amount</TableHead></TableRow></TableHeader><TableBody>{selected.components.map((component) => <TableRow key={component.id}><TableCell><div className="font-medium">{component.component_name}</div><div className="text-xs text-muted-foreground">{component.component_code}</div></TableCell><TableCell className="capitalize">{component.component_type}</TableCell><TableCell className="text-right">{money(component.amount, selected.currency)}</TableCell></TableRow>)}</TableBody></Table>}</div>{selected.employee_note && <div><p className="text-xs text-muted-foreground">Employee note</p><p className="whitespace-pre-wrap text-sm">{selected.employee_note}</p></div>}</div>}<DialogFooter><Button variant="outline" onClick={() => setSelected(null)}>Close</Button></DialogFooter></DialogContent></Dialog>
    </div>
  );
}
