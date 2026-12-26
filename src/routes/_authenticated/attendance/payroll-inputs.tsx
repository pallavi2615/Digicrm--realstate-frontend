import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { defineRoute } from "@/lib/router-compat";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/hooks/use-auth";
import { payrollApi, type PayrollComponent, type PayrollComponentInput, type EmployeeSalaryStructure, type PayrollCycle, type PayrollRecord, type PayrollInput, type PayrollAuditLog, type EmployeeSalaryStructureCreate, type PayrollCycleCreate, type PayrollInputCreate } from "@/lib/hr-workforce.api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Plus, RefreshCw, Wallet, Users, CalendarDays, ClipboardList, Check, X, Play, ShieldCheck, CircleAlert } from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/attendance/payroll-inputs")({
  head: () => ({ meta: [{ title: "Payroll Management — DigiCRM AI" }] }),
  component: PayrollManagementPage,
});

type Employee = { id: number; full_name: string; email?: string; role?: string; status?: string };
type TabKey = "overview" | "components" | "structures" | "cycles" | "records" | "inputs" | "audit";
const money = (value: string | number | null | undefined, currency = "INR") => {
  const amount = Number(value ?? 0);
  return Number.isFinite(amount) ? new Intl.NumberFormat("en-IN", { style: "currency", currency, maximumFractionDigits: 0 }).format(amount) : "—";
};
const localDateInput = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const dateLabel = (value?: string | null) => value ? new Date(`${value.slice(0, 10)}T00:00:00`).toLocaleDateString("en-IN") : "—";
const statusVariant = (status: string): "default" | "secondary" | "destructive" | "outline" =>
  ["active", "approved", "finalized", "applied"].includes(status) ? "default" :
  ["rejected", "cancelled", "on_hold"].includes(status) ? "destructive" :
  ["submitted", "review", "processing"].includes(status) ? "secondary" : "outline";

function PayrollManagementPage() {
  const { user, isAdmin, isSuperAdmin } = useAuth();
  const role = String(user?.role || "").toLowerCase().replace(/[\s-]+/g, "_");
  const isPlatformAdmin = Boolean(isSuperAdmin) || role === "super_admin" || role === "superadmin";
  const isTenantAdmin = !isPlatformAdmin && (Boolean(isAdmin) || role === "admin");
  const [tab, setTab] = useState<TabKey>("overview");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [components, setComponents] = useState<PayrollComponent[]>([]);
  const [structures, setStructures] = useState<EmployeeSalaryStructure[]>([]);
  const [cycles, setCycles] = useState<PayrollCycle[]>([]);
  const [records, setRecords] = useState<PayrollRecord[]>([]);
  const [inputs, setInputs] = useState<PayrollInput[]>([]);
  const [audit, setAudit] = useState<PayrollAuditLog[]>([]);
  const [selectedCycle, setSelectedCycle] = useState("");
  const [search, setSearch] = useState("");
  const [componentDialog, setComponentDialog] = useState(false);
  const [structureDialog, setStructureDialog] = useState(false);
  const [cycleDialog, setCycleDialog] = useState(false);
  const [inputDialog, setInputDialog] = useState(false);
  const [decisionTarget, setDecisionTarget] = useState<PayrollInput | null>(null);
  const [decisionReason, setDecisionReason] = useState("");
  const [componentForm, setComponentForm] = useState({ component_code: "", component_name: "", component_type: "earning" as "earning" | "deduction", calculation_type: "fixed" as "fixed" | "percentage" | "formula", amount: "0", percentage: "", calculation_base: "BASIC", formula_expression: "", is_taxable: true, is_statutory: false, is_active: true, display_order: "0", description: "" });
  const [structureForm, setStructureForm] = useState({ user_id: "", structure_name: "Standard Salary Structure", effective_from: localDateInput(new Date()), monthly_ctc: "", annual_ctc: "", notes: "", component_ids: [] as number[] });
  const [cycleForm, setCycleForm] = useState({ cycle_name: "", period_year: String(new Date().getFullYear()), period_month: String(new Date().getMonth() + 1), period_start: localDateInput(new Date(new Date().getFullYear(), new Date().getMonth(), 1)), period_end: localDateInput(new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0)), payment_date: "", notes: "" });
  const [inputForm, setInputForm] = useState({ user_id: "", payroll_component_id: "none", input_type: "earning" as "earning" | "deduction" | "reimbursement", title: "", amount: "", effective_date: localDateInput(new Date()), description: "" });

  const load = useCallback(async (refresh = false) => {
    if (refresh) setRefreshing(true); else setLoading(true);
    try {
      const [componentRows, structureRows, cycleRows, inputRows, auditRows, employeeRows] = await Promise.all([
        payrollApi.listComponents(true), payrollApi.listSalaryStructures(), payrollApi.listCycles(),
        payrollApi.listInputs(), payrollApi.listAuditLogs({ limit: 200 }),
        apiFetch<Employee[]>("/api/v1/users?limit=200", { method: "GET" }),
      ]);
      setComponents(Array.isArray(componentRows) ? componentRows : []);
      setStructures(Array.isArray(structureRows) ? structureRows : []);
      setCycles(Array.isArray(cycleRows) ? cycleRows : []);
      setInputs(Array.isArray(inputRows) ? inputRows : []);
      setAudit(Array.isArray(auditRows) ? auditRows : []);
      setEmployees(Array.isArray(employeeRows) ? employeeRows : []);
      const current = selectedCycle || (cycleRows?.[0] ? String(cycleRows[0].id) : "");
      if (current) {
        setSelectedCycle(current);
        const rows = await payrollApi.listCycleRecords(Number(current));
        setRecords(Array.isArray(rows) ? rows : []);
      } else setRecords([]);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load payroll management data.");
    } finally { setLoading(false); setRefreshing(false); }
  }, [selectedCycle]);

  useEffect(() => { void load(); }, []); // load once on entry; actions explicitly refresh data
  useEffect(() => {
    if (!selectedCycle) { setRecords([]); return; }
    let active = true;
    payrollApi.listCycleRecords(Number(selectedCycle)).then((rows) => { if (active) setRecords(Array.isArray(rows) ? rows : []); })
      .catch((error) => { if (active) toast.error(error instanceof Error ? error.message : "Unable to load payroll records."); });
    return () => { active = false; };
  }, [selectedCycle]);

  const employeeName = useCallback((id: number) => employees.find((e) => e.id === id)?.full_name || `Employee #${id}`, [employees]);
  const pendingInputs = inputs.filter((i) => i.status === "submitted").length;
  const pendingStructures = structures.filter((s) => s.status === "draft").length;
  const activeStructures = structures.filter((s) => s.status === "active").length;
  const latestCycle = cycles[0];
  const totalNet = records.reduce((sum, row) => sum + Number(row.net_pay || 0), 0);
  const filteredInputs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inputs.filter((i) => !q || `${i.title} ${i.input_code || ""} ${employeeName(i.user_id)}`.toLowerCase().includes(q));
  }, [inputs, search, employeeName]);

  const refresh = () => void load(true);
  const run = async (action: () => Promise<unknown>, success: string) => {
    setSaving(true);
    try { await action(); toast.success(success); await load(true); }
    catch (error) { toast.error(error instanceof Error ? error.message : "The action could not be completed."); }
    finally { setSaving(false); }
  };

  const createComponent = async () => {
    if (!componentForm.component_code.trim() || !componentForm.component_name.trim()) return toast.error("Enter a component code and name.");
    const payload: PayrollComponentInput = { ...componentForm, amount: componentForm.calculation_type === "fixed" ? Number(componentForm.amount || 0) : null, percentage: componentForm.calculation_type === "percentage" ? Number(componentForm.percentage || 0) : null, display_order: Number(componentForm.display_order || 0), calculation_base: componentForm.calculation_type === "percentage" ? componentForm.calculation_base : null, formula_expression: componentForm.calculation_type === "formula" ? componentForm.formula_expression : null };
    await run(async () => { await payrollApi.createComponent(payload); setComponentDialog(false); }, "Payroll component created.");
  };
  const createStructure = async () => {
    const userId = Number(structureForm.user_id);
    if (!userId || !structureForm.monthly_ctc || !structureForm.effective_from) return toast.error("Select an employee and enter monthly CTC and effective date.");
    const payload: EmployeeSalaryStructureCreate = { user_id: userId, structure_name: structureForm.structure_name, effective_from: structureForm.effective_from, monthly_ctc: Number(structureForm.monthly_ctc), annual_ctc: Number(structureForm.annual_ctc || Number(structureForm.monthly_ctc) * 12), notes: structureForm.notes || null, components: structureForm.component_ids.map((id, index) => ({ payroll_component_id: id, display_order: index })) };
    await run(async () => { await payrollApi.createSalaryStructure(payload); setStructureDialog(false); }, "Salary structure created as draft.");
  };
  const createCycle = async () => {
    if (!cycleForm.cycle_name.trim()) return toast.error("Enter a payroll cycle name.");
    const payload: PayrollCycleCreate = { ...cycleForm, period_year: Number(cycleForm.period_year), period_month: Number(cycleForm.period_month), payment_date: cycleForm.payment_date || null };
    await run(async () => { await payrollApi.createCycle(payload); setCycleDialog(false); }, "Payroll cycle created.");
  };
  const createInput = async () => {
    const userId = Number(inputForm.user_id);
    if (!userId || !inputForm.title.trim() || !Number(inputForm.amount) || !inputForm.effective_date) return toast.error("Complete the employee, title, amount and effective date.");
    const payload: PayrollInputCreate = { user_id: userId, payroll_component_id: inputForm.payroll_component_id === "none" ? null : Number(inputForm.payroll_component_id), input_type: inputForm.input_type, title: inputForm.title.trim(), amount: Number(inputForm.amount), effective_date: inputForm.effective_date, description: inputForm.description || null };
    await run(async () => { await payrollApi.createInput(payload); setInputDialog(false); }, "Payroll input saved.");
  };
  const decideInput = async (decision: "approved" | "rejected") => {
    if (!decisionTarget) return;
    await run(async () => { await payrollApi.decideInput(decisionTarget.id, { decision, decision_reason: decisionReason || null }); setDecisionTarget(null); setDecisionReason(""); }, decision === "approved" ? "Payroll input approved." : "Payroll input rejected.");
  };
  const processCycle = (id: number) => run(async () => { const result = await payrollApi.processCycle(id); setSelectedCycle(String(result.cycle.id)); }, "Payroll cycle processed. Review the generated records.");
  const employeeOptions = employees.filter((e) => e.status !== "inactive");

  if (isPlatformAdmin) return <div className="p-6"><Alert><CircleAlert className="h-4 w-4" /><AlertTitle>Tenant workspace required</AlertTitle><AlertDescription>Payroll is configured by each tenant's Admin inside their HR & Workforce workspace.</AlertDescription></Alert></div>;
  if (!isTenantAdmin) return <div className="p-6"><Alert><ShieldCheck className="h-4 w-4" /><AlertTitle>Admin access required</AlertTitle><AlertDescription>Payroll setup and administration are available only to the Tenant Admin. Your personal payroll information belongs in Performance & Appraisals.</AlertDescription></Alert></div>;

  return <div className="space-y-6 p-4 md:p-6">
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div><div className="flex items-center gap-2"><Wallet className="h-6 w-6 text-primary" /><h1 className="text-2xl font-semibold tracking-tight">Payroll Management</h1></div><p className="mt-1 text-sm text-muted-foreground">One workspace to configure salaries, prepare payroll, review inputs and track every payroll run.</p></div>
      <Button variant="outline" onClick={refresh} disabled={loading || refreshing}><RefreshCw className={`mr-2 h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />Refresh data</Button>
    </div>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <Card><CardContent className="flex items-center gap-3 p-4"><Users className="h-8 w-8 text-muted-foreground" /><div><p className="text-xs text-muted-foreground">Employees</p><p className="text-2xl font-semibold">{employees.length}</p></div></CardContent></Card>
      <Card><CardContent className="flex items-center gap-3 p-4"><Wallet className="h-8 w-8 text-muted-foreground" /><div><p className="text-xs text-muted-foreground">Active salary structures</p><p className="text-2xl font-semibold">{activeStructures}</p></div></CardContent></Card>
      <Card><CardContent className="flex items-center gap-3 p-4"><ClipboardList className="h-8 w-8 text-muted-foreground" /><div><p className="text-xs text-muted-foreground">Inputs awaiting review</p><p className="text-2xl font-semibold">{pendingInputs}</p></div></CardContent></Card>
      <Card><CardContent className="flex items-center gap-3 p-4"><CalendarDays className="h-8 w-8 text-muted-foreground" /><div><p className="text-xs text-muted-foreground">Latest payroll cycle</p><p className="text-lg font-semibold">{latestCycle?.cycle_name || "Not created"}</p></div></CardContent></Card>
    </div>
    {pendingInputs > 0 || pendingStructures > 0 ? <Alert><CircleAlert className="h-4 w-4" /><AlertTitle>Items need your attention</AlertTitle><AlertDescription>{pendingInputs} payroll input(s) are awaiting a decision and {pendingStructures} salary structure(s) are still draft and need review/approval.</AlertDescription></Alert> : null}
    <Tabs value={tab} onValueChange={(v) => setTab(v as TabKey)} className="space-y-4">
      <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1">
        <TabsTrigger value="overview">Overview</TabsTrigger><TabsTrigger value="components">Components</TabsTrigger><TabsTrigger value="structures">Salary structures</TabsTrigger><TabsTrigger value="cycles">Payroll cycles</TabsTrigger><TabsTrigger value="records">Payroll records</TabsTrigger><TabsTrigger value="inputs">Variable inputs</TabsTrigger><TabsTrigger value="audit">Audit history</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="space-y-4">
        <div className="grid gap-4 lg:grid-cols-2">
          <Card><CardHeader><CardTitle className="text-base">Payroll setup checklist</CardTitle><CardDescription>Complete these steps before processing a payroll cycle.</CardDescription></CardHeader><CardContent className="space-y-3">
            {[["Configure payroll components", components.some((c) => c.is_active), `${components.filter((c) => c.is_active).length} active components`],["Assign salary structures", activeStructures > 0, `${activeStructures} active structures`],["Create a payroll cycle", cycles.length > 0, `${cycles.length} cycle(s) created`],["Review variable inputs", pendingInputs === 0, pendingInputs ? `${pendingInputs} awaiting decision` : "No pending inputs"]].map(([label, done, detail]) => <div key={String(label)} className="flex items-center justify-between gap-3 rounded-lg border p-3"><div><p className="text-sm font-medium">{label}</p><p className="text-xs text-muted-foreground">{detail}</p></div><Badge variant={done ? "default" : "secondary"}>{done ? "Ready" : "Action needed"}</Badge></div>)}
          </CardContent></Card>
          <Card><CardHeader><CardTitle className="text-base">Latest cycle snapshot</CardTitle><CardDescription>Quick view of the currently selected payroll cycle.</CardDescription></CardHeader><CardContent className="space-y-3">
            <div className="flex items-center justify-between"><span className="text-sm text-muted-foreground">Cycle</span><span className="font-medium">{latestCycle?.cycle_name || "—"}</span></div>
            <div className="flex items-center justify-between"><span className="text-sm text-muted-foreground">Status</span>{latestCycle ? <Badge variant={statusVariant(latestCycle.status)}>{latestCycle.status}</Badge> : "—"}</div>
            <div className="flex items-center justify-between"><span className="text-sm text-muted-foreground">Employees in latest view</span><span className="font-medium">{records.length}</span></div>
            <div className="flex items-center justify-between"><span className="text-sm text-muted-foreground">Net payroll in selected cycle</span><span className="font-semibold">{money(totalNet)}</span></div>
            <Button className="w-full" onClick={() => setTab("cycles")}>Manage payroll cycles</Button>
          </CardContent></Card>
        </div>
        <Card><CardHeader><CardTitle className="text-base">How payroll works</CardTitle><CardDescription>Follow this sequence for a clear, controlled payroll run.</CardDescription></CardHeader><CardContent className="grid gap-3 md:grid-cols-4">{[["1. Set up", "Create earning and deduction components, then assign employee salary structures."],["2. Prepare", "Create a monthly cycle and add approved variable earnings, deductions or reimbursements."],["3. Process", "Calculate payroll using attendance, approved leave and active salary structures."],["4. Review & close", "Review employee records, approve the cycle and finalize only when everything is correct."]].map(([title, desc]) => <div key={title} className="rounded-lg bg-muted/40 p-3"><p className="font-medium">{title}</p><p className="mt-1 text-xs text-muted-foreground">{desc}</p></div>)}</CardContent></Card>
      </TabsContent>
      <TabsContent value="components" className="space-y-3">
        <SectionHeader title="Payroll components" description="Define reusable salary parts such as Basic, HRA, allowances and deductions." action="Add component" onAction={() => setComponentDialog(true)} />
        <DataTable headers={["Code", "Component", "Type", "Calculation", "Value", "Flags", "Status"]} empty="No components configured yet. Add your first earning or deduction component.">
          {components.map((c) => <TableRow key={c.id}><TableCell className="font-mono text-xs">{c.component_code}</TableCell><TableCell><div className="font-medium">{c.component_name}</div><div className="text-xs text-muted-foreground">{c.description}</div></TableCell><TableCell className="capitalize">{c.component_type}</TableCell><TableCell className="capitalize">{c.calculation_type}</TableCell><TableCell>{c.calculation_type === "fixed" ? money(c.amount) : c.calculation_type === "percentage" ? `${c.percentage}% of ${c.calculation_base || "—"}` : c.formula_expression || "Formula"}</TableCell><TableCell className="text-xs">{c.is_taxable ? "Taxable" : "Non-taxable"}{c.is_statutory ? " · Statutory" : ""}</TableCell><TableCell><Badge variant={c.is_active ? "default" : "outline"}>{c.is_active ? "Active" : "Inactive"}</Badge></TableCell></TableRow>)}
        </DataTable>
      </TabsContent>
      <TabsContent value="structures" className="space-y-3">
        <SectionHeader title="Employee salary structures" description="Assign each employee an approved salary structure with an effective date." action="Create structure" onAction={() => setStructureDialog(true)} />
        <DataTable headers={["Employee", "Structure", "Monthly CTC", "Annual CTC", "Effective from", "Version", "Status", "Action"]} empty="No salary structures created yet.">
          {structures.map((s) => <TableRow key={s.id}><TableCell className="font-medium">{employeeName(s.user_id)}</TableCell><TableCell>{s.structure_name}</TableCell><TableCell>{money(s.monthly_ctc, s.currency)}</TableCell><TableCell>{money(s.annual_ctc, s.currency)}</TableCell><TableCell>{dateLabel(s.effective_from)}</TableCell><TableCell>v{s.version_number}</TableCell><TableCell><Badge variant={statusVariant(s.status)}>{s.status}</Badge></TableCell><TableCell>{s.status === "draft" ? <Button size="sm" disabled={saving} onClick={() => void run(() => payrollApi.approveSalaryStructure(s.id), "Salary structure approved.")}><Check className="mr-1 h-3.5 w-3.5" />Approve</Button> : "—"}</TableCell></TableRow>)}
        </DataTable>
      </TabsContent>
      <TabsContent value="cycles" className="space-y-3">
        <SectionHeader title="Payroll cycles" description="Create a pay period, process it, review the generated records and close it." action="Create cycle" onAction={() => setCycleDialog(true)} />
        <DataTable headers={["Cycle", "Period", "Payment date", "Employees", "Status", "Actions"]} empty="No payroll cycles created yet.">
          {cycles.map((c) => <TableRow key={c.id}><TableCell className="font-medium">{c.cycle_name}</TableCell><TableCell>{dateLabel(c.period_start)} – {dateLabel(c.period_end)}</TableCell><TableCell>{dateLabel(c.payment_date)}</TableCell><TableCell>{c.employee_count}</TableCell><TableCell><Badge variant={statusVariant(c.status)}>{c.status}</Badge></TableCell><TableCell><div className="flex flex-wrap gap-1"><Button size="sm" variant="outline" onClick={() => { setSelectedCycle(String(c.id)); setTab("records"); }}>Records</Button>{c.status === "draft" && <Button size="sm" disabled={saving} onClick={() => void processCycle(c.id)}><Play className="mr-1 h-3 w-3" />Process</Button>}{c.status === "review" && <Button size="sm" disabled={saving} onClick={() => void run(() => payrollApi.approveCycle(c.id), "Payroll cycle approved.")}>Approve</Button>}{c.status === "approved" && <Button size="sm" disabled={saving} onClick={() => { if (window.confirm("Finalize this payroll cycle? This should only be done after reviewing all records.")) void run(() => payrollApi.finalizeCycle(c.id), "Payroll cycle finalized."); }}>Finalize</Button>}</div></TableCell></TableRow>)}
        </DataTable>
      </TabsContent>
      <TabsContent value="records" className="space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"><div><h2 className="text-lg font-semibold">Payroll records</h2><p className="text-sm text-muted-foreground">Employee-wise gross pay, deductions and net pay for a selected cycle.</p></div><div className="w-full sm:w-72"><Label>Payroll cycle</Label><Select value={selectedCycle} onValueChange={setSelectedCycle}><SelectTrigger><SelectValue placeholder="Choose cycle" /></SelectTrigger><SelectContent>{cycles.map((c) => <SelectItem key={c.id} value={String(c.id)}>{c.cycle_name}</SelectItem>)}</SelectContent></Select></div></div>
        <div className="grid gap-3 sm:grid-cols-3"><Metric label="Employees" value={records.length} /><Metric label="Gross earnings" value={money(records.reduce((n, r) => n + Number(r.gross_earnings), 0))} /><Metric label="Net pay" value={money(totalNet)} /></div>
        <DataTable headers={["Employee", "Working days", "Paid days", "LOP", "Gross", "Deductions", "Net pay", "Status"]} empty="No payroll records for this cycle. Process a draft cycle to generate records.">
          {records.map((r) => <TableRow key={r.id}><TableCell className="font-medium">{employeeName(r.user_id)}</TableCell><TableCell>{r.working_days}</TableCell><TableCell>{r.paid_days}</TableCell><TableCell>{r.lop_days}</TableCell><TableCell>{money(r.gross_earnings, r.currency)}</TableCell><TableCell>{money(r.total_deductions, r.currency)}</TableCell><TableCell className="font-semibold">{money(r.net_pay, r.currency)}</TableCell><TableCell><Badge variant={statusVariant(r.status)}>{r.status}</Badge></TableCell></TableRow>)}
        </DataTable>
      </TabsContent>
      <TabsContent value="inputs" className="space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"><div><h2 className="text-lg font-semibold">Variable payroll inputs</h2><p className="text-sm text-muted-foreground">Manage incentives, reimbursements, one-time earnings and deductions.</p></div><div className="flex gap-2"><Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search employee or input…" className="w-56" /><Button onClick={() => setInputDialog(true)}><Plus className="mr-2 h-4 w-4" />Add input</Button></div></div>
        <DataTable headers={["Employee", "Input", "Type", "Effective date", "Amount", "Status", "Review"]} empty="No variable inputs found.">
          {filteredInputs.map((i) => <TableRow key={i.id}><TableCell className="font-medium">{employeeName(i.user_id)}</TableCell><TableCell><div>{i.title}</div><div className="text-xs text-muted-foreground">{i.description}</div></TableCell><TableCell className="capitalize">{i.input_type}</TableCell><TableCell>{dateLabel(i.effective_date)}</TableCell><TableCell>{money(i.amount, i.currency)}</TableCell><TableCell><Badge variant={statusVariant(i.status)}>{i.status}</Badge></TableCell><TableCell>{i.status === "submitted" ? <div className="flex gap-1"><Button size="sm" onClick={() => { setDecisionTarget(i); setDecisionReason(""); }}>Review</Button></div> : i.decision_reason || "—"}</TableCell></TableRow>)}
        </DataTable>
      </TabsContent>
      <TabsContent value="audit" className="space-y-3">
        <div><h2 className="text-lg font-semibold">Payroll audit history</h2><p className="text-sm text-muted-foreground">A traceable history of payroll setup, approvals and processing actions.</p></div>
        <DataTable headers={["Date & time", "Action", "Entity", "Record", "Actor", "Details"]} empty="No payroll audit events recorded.">
          {audit.map((a) => <TableRow key={a.id}><TableCell>{new Date(a.created_at).toLocaleString("en-IN")}</TableCell><TableCell><Badge variant="outline">{a.action}</Badge></TableCell><TableCell>{a.entity_type}</TableCell><TableCell>{a.entity_id || "—"}</TableCell><TableCell>{a.actor_user_id ? employeeName(a.actor_user_id) : "System"}</TableCell><TableCell className="max-w-xs truncate">{a.details || "—"}</TableCell></TableRow>)}
        </DataTable>
      </TabsContent>
    </Tabs>

    <Dialog open={componentDialog} onOpenChange={setComponentDialog}><DialogContent className="sm:max-w-xl"><DialogHeader><DialogTitle>Add payroll component</DialogTitle><DialogDescription>Set up a reusable earning or deduction.</DialogDescription></DialogHeader><div className="grid gap-3 sm:grid-cols-2">
      <Field label="Code"><Input value={componentForm.component_code} onChange={(e) => setComponentForm({ ...componentForm, component_code: e.target.value.toUpperCase() })} placeholder="BASIC" /></Field><Field label="Name"><Input value={componentForm.component_name} onChange={(e) => setComponentForm({ ...componentForm, component_name: e.target.value })} placeholder="Basic Salary" /></Field>
      <Field label="Type"><Select value={componentForm.component_type} onValueChange={(v) => setComponentForm({ ...componentForm, component_type: v as "earning" | "deduction" })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="earning">Earning</SelectItem><SelectItem value="deduction">Deduction</SelectItem></SelectContent></Select></Field>
      <Field label="Calculation"><Select value={componentForm.calculation_type} onValueChange={(v) => setComponentForm({ ...componentForm, calculation_type: v as "fixed" | "percentage" | "formula" })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="fixed">Fixed amount</SelectItem><SelectItem value="percentage">Percentage</SelectItem><SelectItem value="formula">Formula</SelectItem></SelectContent></Select></Field>
      {componentForm.calculation_type === "fixed" ? <Field label="Amount (₹)"><Input type="number" value={componentForm.amount} onChange={(e) => setComponentForm({ ...componentForm, amount: e.target.value })} /></Field> : null}
      {componentForm.calculation_type === "percentage" ? <><Field label="Percentage"><Input type="number" value={componentForm.percentage} onChange={(e) => setComponentForm({ ...componentForm, percentage: e.target.value })} /></Field><Field label="Calculation base"><Input value={componentForm.calculation_base} onChange={(e) => setComponentForm({ ...componentForm, calculation_base: e.target.value.toUpperCase() })} /></Field></> : null}
      {componentForm.calculation_type === "formula" ? <Field label="Formula expression"><Input value={componentForm.formula_expression} onChange={(e) => setComponentForm({ ...componentForm, formula_expression: e.target.value })} placeholder="BASIC * 0.1" /></Field> : null}
      <Field label="Display order"><Input type="number" value={componentForm.display_order} onChange={(e) => setComponentForm({ ...componentForm, display_order: e.target.value })} /></Field>
      <Field label="Description"><Input value={componentForm.description} onChange={(e) => setComponentForm({ ...componentForm, description: e.target.value })} /></Field>
    </div><DialogFooter><Button variant="outline" onClick={() => setComponentDialog(false)}>Cancel</Button><Button onClick={() => void createComponent()} disabled={saving}>Save component</Button></DialogFooter></DialogContent></Dialog>

    <Dialog open={structureDialog} onOpenChange={setStructureDialog}><DialogContent className="sm:max-w-xl"><DialogHeader><DialogTitle>Create salary structure</DialogTitle><DialogDescription>Create an employee salary package. It must be approved before payroll processing.</DialogDescription></DialogHeader><div className="grid gap-3 sm:grid-cols-2">
      <Field label="Employee"><Select value={structureForm.user_id} onValueChange={(v) => setStructureForm({ ...structureForm, user_id: v })}><SelectTrigger><SelectValue placeholder="Select employee" /></SelectTrigger><SelectContent>{employeeOptions.map((e) => <SelectItem key={e.id} value={String(e.id)}>{e.full_name} · #{e.id}</SelectItem>)}</SelectContent></Select></Field>
      <Field label="Structure name"><Input value={structureForm.structure_name} onChange={(e) => setStructureForm({ ...structureForm, structure_name: e.target.value })} /></Field>
      <Field label="Monthly CTC (₹)"><Input type="number" value={structureForm.monthly_ctc} onChange={(e) => setStructureForm({ ...structureForm, monthly_ctc: e.target.value, annual_ctc: e.target.value ? String(Number(e.target.value) * 12) : "" })} /></Field>
      <Field label="Annual CTC (₹)"><Input type="number" value={structureForm.annual_ctc} onChange={(e) => setStructureForm({ ...structureForm, annual_ctc: e.target.value })} /></Field>
      <Field label="Effective from"><Input type="date" value={structureForm.effective_from} onChange={(e) => setStructureForm({ ...structureForm, effective_from: e.target.value })} /></Field>
      <Field label="Components"><div className="max-h-36 space-y-2 overflow-y-auto rounded-md border p-2">{components.filter((c) => c.is_active).map((c) => <label key={c.id} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={structureForm.component_ids.includes(c.id)} onChange={(e) => setStructureForm({ ...structureForm, component_ids: e.target.checked ? [...structureForm.component_ids, c.id] : structureForm.component_ids.filter((id) => id !== c.id) })} />{c.component_name}</label>)}</div></Field>
      <div className="sm:col-span-2"><Label>Notes</Label><Textarea value={structureForm.notes} onChange={(e) => setStructureForm({ ...structureForm, notes: e.target.value })} rows={2} /></div>
    </div><DialogFooter><Button variant="outline" onClick={() => setStructureDialog(false)}>Cancel</Button><Button onClick={() => void createStructure()} disabled={saving}>Save draft structure</Button></DialogFooter></DialogContent></Dialog>

    <Dialog open={cycleDialog} onOpenChange={setCycleDialog}><DialogContent><DialogHeader><DialogTitle>Create payroll cycle</DialogTitle><DialogDescription>Set the period and payment date for this payroll run.</DialogDescription></DialogHeader><div className="grid gap-3 sm:grid-cols-2">
      <div className="sm:col-span-2"><Label>Cycle name</Label><Input value={cycleForm.cycle_name} onChange={(e) => setCycleForm({ ...cycleForm, cycle_name: e.target.value })} placeholder="January 2027 Payroll" /></div>
      <Field label="Year"><Input type="number" value={cycleForm.period_year} onChange={(e) => setCycleForm({ ...cycleForm, period_year: e.target.value })} /></Field><Field label="Month"><Input type="number" min="1" max="12" value={cycleForm.period_month} onChange={(e) => setCycleForm({ ...cycleForm, period_month: e.target.value })} /></Field>
      <Field label="Period start"><Input type="date" value={cycleForm.period_start} onChange={(e) => setCycleForm({ ...cycleForm, period_start: e.target.value })} /></Field><Field label="Period end"><Input type="date" value={cycleForm.period_end} onChange={(e) => setCycleForm({ ...cycleForm, period_end: e.target.value })} /></Field><Field label="Payment date"><Input type="date" value={cycleForm.payment_date} onChange={(e) => setCycleForm({ ...cycleForm, payment_date: e.target.value })} /></Field>
      <div className="sm:col-span-2"><Label>Notes</Label><Textarea value={cycleForm.notes} onChange={(e) => setCycleForm({ ...cycleForm, notes: e.target.value })} rows={2} /></div>
    </div><DialogFooter><Button variant="outline" onClick={() => setCycleDialog(false)}>Cancel</Button><Button onClick={() => void createCycle()} disabled={saving}>Create cycle</Button></DialogFooter></DialogContent></Dialog>

    <Dialog open={inputDialog} onOpenChange={setInputDialog}><DialogContent><DialogHeader><DialogTitle>Add variable payroll input</DialogTitle><DialogDescription>Add an incentive, deduction or reimbursement for an employee.</DialogDescription></DialogHeader><div className="space-y-3">
      <Field label="Employee"><Select value={inputForm.user_id} onValueChange={(v) => setInputForm({ ...inputForm, user_id: v })}><SelectTrigger><SelectValue placeholder="Select employee" /></SelectTrigger><SelectContent>{employeeOptions.map((e) => <SelectItem key={e.id} value={String(e.id)}>{e.full_name}</SelectItem>)}</SelectContent></Select></Field>
      <Field label="Type"><Select value={inputForm.input_type} onValueChange={(v) => setInputForm({ ...inputForm, input_type: v as typeof inputForm.input_type })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="earning">Earning</SelectItem><SelectItem value="deduction">Deduction</SelectItem><SelectItem value="reimbursement">Reimbursement</SelectItem></SelectContent></Select></Field>
      <Field label="Component (optional)"><Select value={inputForm.payroll_component_id} onValueChange={(v) => setInputForm({ ...inputForm, payroll_component_id: v })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="none">No component</SelectItem>{components.filter((c) => c.is_active).map((c) => <SelectItem key={c.id} value={String(c.id)}>{c.component_name}</SelectItem>)}</SelectContent></Select></Field>
      <Field label="Title"><Input value={inputForm.title} onChange={(e) => setInputForm({ ...inputForm, title: e.target.value })} placeholder="Sales incentive" /></Field>
      <div className="grid grid-cols-2 gap-3"><Field label="Amount (₹)"><Input type="number" value={inputForm.amount} onChange={(e) => setInputForm({ ...inputForm, amount: e.target.value })} /></Field><Field label="Effective date"><Input type="date" value={inputForm.effective_date} onChange={(e) => setInputForm({ ...inputForm, effective_date: e.target.value })} /></Field></div>
      <Field label="Description"><Textarea value={inputForm.description} onChange={(e) => setInputForm({ ...inputForm, description: e.target.value })} rows={2} /></Field>
    </div><DialogFooter><Button variant="outline" onClick={() => setInputDialog(false)}>Cancel</Button><Button onClick={() => void createInput()} disabled={saving}>Save input</Button></DialogFooter></DialogContent></Dialog>

    <Dialog open={Boolean(decisionTarget)} onOpenChange={(open) => { if (!open) setDecisionTarget(null); }}><DialogContent><DialogHeader><DialogTitle>Review payroll input</DialogTitle><DialogDescription>{decisionTarget?.title} · {decisionTarget ? money(decisionTarget.amount, decisionTarget.currency) : ""}</DialogDescription></DialogHeader><div className="space-y-2"><Label>Decision note</Label><Textarea value={decisionReason} onChange={(e) => setDecisionReason(e.target.value)} rows={3} /></div><DialogFooter><Button variant="outline" onClick={() => setDecisionTarget(null)}>Cancel</Button><Button variant="destructive" onClick={() => void decideInput("rejected")} disabled={saving}><X className="mr-1 h-4 w-4" />Reject</Button><Button onClick={() => void decideInput("approved")} disabled={saving}><Check className="mr-1 h-4 w-4" />Approve</Button></DialogFooter></DialogContent></Dialog>
    {saving && <div className="fixed bottom-5 right-5 flex items-center gap-2 rounded-lg border bg-background px-3 py-2 text-sm shadow"><Loader2 className="h-4 w-4 animate-spin" />Saving changes…</div>}
  </div>;
}

function SectionHeader({ title, description, action, onAction }: { title: string; description: string; action: string; onAction: () => void }) {
  return <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end"><div><h2 className="text-lg font-semibold">{title}</h2><p className="text-sm text-muted-foreground">{description}</p></div><Button onClick={onAction}><Plus className="mr-2 h-4 w-4" />{action}</Button></div>;
}
function Field({ label, children }: { label: string; children: ReactNode }) {
  return <div className="space-y-1.5"><Label>{label}</Label>{children}</div>;
}
function Metric({ label, value }: { label: string; value: React.ReactNode }) {
  return <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 text-xl font-semibold">{value}</p></CardContent></Card>;
}
function DataTable({ headers, empty, children }: { headers: string[]; empty: string; children: ReactNode }) {
  const hasRows = Array.isArray(children) ? children.length > 0 : Boolean(children);
  return <Card><CardContent className="p-0"><div className="overflow-x-auto"><Table><TableHeader><TableRow>{headers.map((h) => <TableHead key={h}>{h}</TableHead>)}</TableRow></TableHeader><TableBody>{hasRows ? children : <TableRow><TableCell colSpan={headers.length} className="h-24 text-center text-muted-foreground">{empty}</TableCell></TableRow>}</TableBody></Table></div></CardContent></Card>;
}
