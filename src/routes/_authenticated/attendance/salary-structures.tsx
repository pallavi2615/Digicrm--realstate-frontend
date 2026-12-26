import { useCallback, useEffect, useMemo, useState } from "react";
import { defineRoute } from "@/lib/router-compat";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/hooks/use-auth";
import { payrollApi, type EmployeeSalaryStructure, type EmployeeSalaryStructureCreate, type PayrollComponent, type SalaryStructureComponentInput } from "@/lib/hr-workforce.api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader2, Plus, RefreshCw, Search, Pencil, BadgeCheck, Wallet } from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/attendance/salary-structures")({
  head: () => ({ meta: [{ title: "Salary Structures — DigiCRM AI" }] }),
  component: SalaryStructuresPage,
});

type Employee = { id: number; full_name: string; email?: string; role?: string; status?: string };
type ComponentLine = SalaryStructureComponentInput & { _key: string; component_name: string; component_type: string };

const blankForm = (userId = "") => ({
  user_id: userId, structure_name: "Standard Salary Structure", currency: "INR",
  effective_from: new Date().toISOString().slice(0, 10), effective_to: "",
  annual_ctc: "", monthly_ctc: "", notes: "",
});

function money(value: string | number | null | undefined, currency = "INR") {
  if (value === null || value === undefined || value === "") return "—";
  const number = Number(value);
  return Number.isFinite(number) ? new Intl.NumberFormat("en-IN", { style: "currency", currency, maximumFractionDigits: 0 }).format(number) : String(value);
}

function SalaryStructuresPage() {
  const { user, isAdmin, isManager, isSuperAdmin } = useAuth();
  const role = String(user?.role || "").toLowerCase().replace(/[\s-]+/g, "_");
  const isPlatformAdmin = Boolean(isSuperAdmin) || role === "super_admin" || role === "superadmin";
  const isTenantAdmin = !isPlatformAdmin && (Boolean(isAdmin) || role === "admin");
  const canManage = isTenantAdmin || (!isPlatformAdmin && (Boolean(isManager) || role === "manager"));
  const [rows, setRows] = useState<EmployeeSalaryStructure[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [components, setComponents] = useState<PayrollComponent[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<EmployeeSalaryStructure | null>(null);
  const [form, setForm] = useState(blankForm(String(user?.id ?? "")));
  const [lines, setLines] = useState<ComponentLine[]>([]);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async (refresh = false) => {
    refresh ? setRefreshing(true) : setLoading(true);
    try {
      const [structures, componentRows, employeeRows] = await Promise.all([
        payrollApi.listSalaryStructures(),
        payrollApi.listComponents(),
        canManage ? apiFetch<Employee[]>("/api/v1/users?limit=200", { method: "GET" }) : Promise.resolve([]),
      ]);
      setRows(Array.isArray(structures) ? structures : []);
      setComponents(Array.isArray(componentRows) ? componentRows : []);
      setEmployees(Array.isArray(employeeRows) ? employeeRows : []);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load salary structures.");
    } finally { setLoading(false); setRefreshing(false); }
  }, [canManage]);

  useEffect(() => { void load(); }, [load]);

  const employeeNames = useMemo(() => new Map(employees.map((e) => [e.id, e.full_name])), [employees]);
  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return rows.filter((item) =>
      (statusFilter === "all" || item.status === statusFilter) &&
      (!term || `${item.structure_name} ${employeeNames.get(item.user_id) || ""} ${item.user_id}`.toLowerCase().includes(term))
    );
  }, [rows, statusFilter, search, employeeNames]);

  const openCreate = () => {
    setEditing(null);
    setForm(blankForm(String(user?.id ?? "")));
    setLines([]);
    setDialogOpen(true);
  };

  const openEdit = (item: EmployeeSalaryStructure) => {
    setEditing(item);
    setForm({
      user_id: String(item.user_id), structure_name: item.structure_name, currency: item.currency,
      effective_from: item.effective_from, effective_to: item.effective_to || "",
      annual_ctc: item.annual_ctc == null ? "" : String(item.annual_ctc),
      monthly_ctc: item.monthly_ctc == null ? "" : String(item.monthly_ctc), notes: item.notes || "",
    });
    setLines((item.components || []).map((line, index) => {
      const component = components.find((c) => c.id === line.payroll_component_id);
      return { _key: `${line.payroll_component_id}-${index}`, payroll_component_id: line.payroll_component_id,
        component_name: component?.component_name || `Component #${line.payroll_component_id}`,
        component_type: component?.component_type || "earning", calculation_type: line.calculation_type,
        amount: line.amount, percentage: line.percentage, calculation_base: line.calculation_base,
        formula_expression: line.formula_expression, display_order: line.display_order };
    }));
    setDialogOpen(true);
  };

  const addLine = (componentId: string) => {
    const id = Number(componentId);
    if (!id || lines.some((line) => line.payroll_component_id === id)) return;
    const component = components.find((c) => c.id === id);
    if (!component) return;
    setLines((current) => [...current, { _key: `${id}-${Date.now()}`, payroll_component_id: id,
      component_name: component.component_name, component_type: component.component_type,
      calculation_type: component.calculation_type, amount: component.amount, percentage: component.percentage,
      calculation_base: component.calculation_base, formula_expression: component.formula_expression,
      display_order: current.length }]);
  };

  const updateLine = (key: string, patch: Partial<ComponentLine>) =>
    setLines((current) => current.map((line) => line._key === key ? { ...line, ...patch } : line));

  const save = async () => {
    const userId = Number(form.user_id);
    if (!Number.isInteger(userId) || userId <= 0 || !form.structure_name.trim() || !form.effective_from) {
      toast.error("Select an employee and provide a structure name and effective date."); return;
    }
    if (form.effective_to && form.effective_to < form.effective_from) {
      toast.error("Effective-to date cannot be earlier than effective-from date."); return;
    }
    setSaving(true);
    try {
      const payload: EmployeeSalaryStructureCreate = {
        user_id: userId, structure_name: form.structure_name.trim(), currency: form.currency,
        effective_from: form.effective_from, effective_to: form.effective_to || null,
        annual_ctc: form.annual_ctc === "" ? null : Number(form.annual_ctc),
        monthly_ctc: form.monthly_ctc === "" ? null : Number(form.monthly_ctc),
        notes: form.notes.trim() || null,
        components: lines.map(({ _key, component_name, component_type, ...line }) => line),
      };
      if (editing) await payrollApi.updateSalaryStructure(editing.id, payload);
      else await payrollApi.createSalaryStructure(payload);
      toast.success(editing ? "Salary structure updated." : "Salary structure created as draft.");
      setDialogOpen(false); await load(true);
    } catch (error) { toast.error(error instanceof Error ? error.message : "Unable to save salary structure."); }
    finally { setSaving(false); }
  };

  const approve = async (item: EmployeeSalaryStructure) => {
    setSaving(true);
    try { await payrollApi.approveSalaryStructure(item.id); toast.success("Salary structure approved."); await load(true); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Unable to approve salary structure."); }
    finally { setSaving(false); }
  };

  if (isPlatformAdmin) return <div className="p-6"><Card><CardHeader><CardTitle>Tenant workspace required</CardTitle><CardDescription>Salary structures are managed within a tenant HR & Workforce workspace.</CardDescription></CardHeader></Card></div>;

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div><div className="flex items-center gap-2"><Wallet className="h-6 w-6 text-primary" /><h1 className="text-2xl font-semibold tracking-tight">Salary Structures</h1></div><p className="mt-1 text-sm text-muted-foreground">Manage employee compensation, salary components and effective dates.</p></div>
        <div className="flex gap-2"><Button variant="outline" onClick={() => void load(true)} disabled={loading || refreshing}><RefreshCw className={`mr-2 h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />Refresh</Button>{canManage && <Button onClick={openCreate}><Plus className="mr-2 h-4 w-4" />Create structure</Button>}</div>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {[["Total structures", rows.length], ["Active", rows.filter((r) => r.status === "active").length], ["Awaiting approval", rows.filter((r) => r.status === "draft").length]].map(([label, value]) => <Card key={label}><CardContent className="p-4"><p className="text-sm text-muted-foreground">{label}</p><p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p></CardContent></Card>)}
      </div>
      <Card><CardHeader><CardTitle className="text-base">Employee salary register</CardTitle><CardDescription>Draft structures require approval before becoming active. Salary history is retained by effective date and version.</CardDescription></CardHeader><CardContent className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row"><div className="relative flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-9" placeholder="Search employee or structure…" value={search} onChange={(e) => setSearch(e.target.value)} /></div><Select value={statusFilter} onValueChange={setStatusFilter}><SelectTrigger className="sm:w-48"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All statuses</SelectItem>{["draft", "active", "superseded", "cancelled"].map((v) => <SelectItem key={v} value={v}>{v[0].toUpperCase() + v.slice(1)}</SelectItem>)}</SelectContent></Select></div>
        {loading ? <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground"><Loader2 className="h-5 w-5 animate-spin" />Loading salary structures…</div> : filtered.length === 0 ? <div className="py-12 text-center text-sm text-muted-foreground">No salary structures found.</div> : <div className="overflow-x-auto"><Table><TableHeader><TableRow><TableHead>Employee</TableHead><TableHead>Structure</TableHead><TableHead>Effective from</TableHead><TableHead>Monthly CTC</TableHead><TableHead>Annual CTC</TableHead><TableHead>Version</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader><TableBody>{filtered.map((item) => <TableRow key={item.id}><TableCell className="font-medium">{employeeNames.get(item.user_id) || `Employee #${item.user_id}`}</TableCell><TableCell>{item.structure_name}</TableCell><TableCell>{new Date(`${item.effective_from}T00:00:00`).toLocaleDateString("en-IN")}</TableCell><TableCell>{money(item.monthly_ctc, item.currency)}</TableCell><TableCell>{money(item.annual_ctc, item.currency)}</TableCell><TableCell>v{item.version_number}</TableCell><TableCell><Badge variant={item.status === "active" ? "default" : item.status === "draft" ? "secondary" : "outline"}>{item.status}</Badge></TableCell><TableCell><div className="flex justify-end gap-1">{canManage && item.status === "draft" && <><Button size="sm" variant="outline" onClick={() => openEdit(item)}><Pencil className="mr-1 h-3.5 w-3.5" />Edit</Button>{isTenantAdmin && <Button size="sm" onClick={() => void approve(item)} disabled={saving}><BadgeCheck className="mr-1 h-3.5 w-3.5" />Approve</Button>}</>}</div></TableCell></TableRow>)}</TableBody></Table></div>}
      </CardContent></Card>
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}><DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl"><DialogHeader><DialogTitle>{editing ? "Edit salary structure" : "Create salary structure"}</DialogTitle><DialogDescription>Configure the employee's compensation and component breakdown. New structures start as drafts.</DialogDescription></DialogHeader>
        <div className="grid gap-4 py-2 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2"><Label>Employee</Label><Select value={form.user_id} onValueChange={(value) => setForm((f) => ({ ...f, user_id: value }))} disabled={Boolean(editing)}><SelectTrigger><SelectValue placeholder="Select employee" /></SelectTrigger><SelectContent>{employees.filter((e) => e.status !== "inactive").map((e) => <SelectItem key={e.id} value={String(e.id)}>{e.full_name} · #{e.id}</SelectItem>)}</SelectContent></Select></div>
          <div className="space-y-2"><Label>Structure name</Label><Input value={form.structure_name} onChange={(e) => setForm((f) => ({ ...f, structure_name: e.target.value }))} /></div>
          <div className="space-y-2"><Label>Currency</Label><Select value={form.currency} onValueChange={(value) => setForm((f) => ({ ...f, currency: value }))}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="INR">INR — Indian Rupee</SelectItem><SelectItem value="USD">USD — US Dollar</SelectItem><SelectItem value="EUR">EUR — Euro</SelectItem></SelectContent></Select></div>
          <div className="space-y-2"><Label>Effective from</Label><Input type="date" value={form.effective_from} onChange={(e) => setForm((f) => ({ ...f, effective_from: e.target.value }))} /></div>
          <div className="space-y-2"><Label>Effective to (optional)</Label><Input type="date" value={form.effective_to} onChange={(e) => setForm((f) => ({ ...f, effective_to: e.target.value }))} /></div>
          <div className="space-y-2"><Label>Monthly CTC</Label><Input type="number" min="0" step="0.01" value={form.monthly_ctc} onChange={(e) => setForm((f) => ({ ...f, monthly_ctc: e.target.value }))} /></div>
          <div className="space-y-2"><Label>Annual CTC</Label><Input type="number" min="0" step="0.01" value={form.annual_ctc} onChange={(e) => setForm((f) => ({ ...f, annual_ctc: e.target.value }))} /></div>
          <div className="space-y-2 sm:col-span-2"><Label>Notes</Label><Textarea rows={2} value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} /></div>
          <div className="space-y-3 sm:col-span-2"><div className="flex items-center justify-between"><div><Label>Salary components</Label><p className="text-xs text-muted-foreground">Select components configured in Payroll Components.</p></div><Select onValueChange={addLine}><SelectTrigger className="w-52"><SelectValue placeholder="Add component" /></SelectTrigger><SelectContent>{components.filter((c) => c.is_active && !lines.some((line) => line.payroll_component_id === c.id)).map((c) => <SelectItem key={c.id} value={String(c.id)}>{c.component_name} ({c.component_code})</SelectItem>)}</SelectContent></Select></div>
            {lines.length === 0 ? <p className="rounded-md border border-dashed p-4 text-center text-sm text-muted-foreground">No components added yet.</p> : <div className="space-y-3">{lines.map((line) => <div key={line._key} className="grid gap-2 rounded-md border p-3 sm:grid-cols-[1fr_130px_130px_auto] sm:items-end"><div><p className="font-medium text-sm">{line.component_name}</p><p className="text-xs capitalize text-muted-foreground">{line.component_type}</p></div><div className="space-y-1"><Label className="text-xs">Calculation</Label><Select value={line.calculation_type || "fixed"} onValueChange={(value) => updateLine(line._key, { calculation_type: value as "fixed" | "percentage" | "formula" })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="fixed">Fixed</SelectItem><SelectItem value="percentage">Percentage</SelectItem><SelectItem value="formula">Formula</SelectItem></SelectContent></Select></div><div className="space-y-1"><Label className="text-xs">{line.calculation_type === "percentage" ? "Percentage" : line.calculation_type === "formula" ? "Formula" : "Amount"}</Label>{line.calculation_type === "formula" ? <Input value={line.formula_expression || ""} onChange={(e) => updateLine(line._key, { formula_expression: e.target.value })} /> : <Input type="number" min="0" step="0.01" value={line.calculation_type === "percentage" ? line.percentage ?? "" : line.amount ?? ""} onChange={(e) => updateLine(line._key, line.calculation_type === "percentage" ? { percentage: e.target.value === "" ? null : Number(e.target.value) } : { amount: e.target.value === "" ? null : Number(e.target.value) })} />}</div><Button type="button" size="sm" variant="outline" onClick={() => setLines((current) => current.filter((entry) => entry._key !== line._key))}>Remove</Button></div>)}</div>}
          </div>
        </div>
        <DialogFooter><Button variant="outline" onClick={() => setDialogOpen(false)} disabled={saving}>Cancel</Button><Button onClick={() => void save()} disabled={saving}>{saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Save draft</Button></DialogFooter>
      </DialogContent></Dialog>
    </div>
  );
}
