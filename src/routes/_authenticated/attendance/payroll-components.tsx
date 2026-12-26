import { useCallback, useEffect, useMemo, useState } from "react";
import { defineRoute } from "@/lib/router-compat";
import { useAuth } from "@/hooks/use-auth";
import { payrollApi, type PayrollComponent, type PayrollComponentInput } from "@/lib/hr-workforce.api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Calculator, Loader2, Plus, RefreshCw, Search, Pencil, Wallet } from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/attendance/payroll-components")({
  head: () => ({ meta: [{ title: "Payroll Components — DigiCRM AI" }] }),
  component: PayrollComponentsPage,
});

const EMPTY_FORM: PayrollComponentInput = {
  component_code: "",
  component_name: "",
  component_type: "earning",
  calculation_type: "fixed",
  amount: null,
  percentage: null,
  calculation_base: null,
  formula_expression: null,
  is_taxable: true,
  is_statutory: false,
  is_active: true,
  display_order: 0,
  description: null,
};

function currency(value: string | number | null) {
  if (value === null || value === undefined || value === "") return "—";
  const amount = Number(value);
  return Number.isFinite(amount) ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(amount) : String(value);
}

function PayrollComponentsPage() {
  const { user, isAdmin, isSuperAdmin } = useAuth();
  const role = String(user?.role || "").toLowerCase().replace(/[\s-]+/g, "_");
  const canManage = !isSuperAdmin && (role === "admin" || Boolean(isAdmin));
  const [rows, setRows] = useState<PayrollComponent[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<PayrollComponent | null>(null);
  const [form, setForm] = useState<PayrollComponentInput>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async (refresh = false) => {
    if (refresh) setRefreshing(true); else setLoading(true);
    try {
      const result = await payrollApi.listComponents(true);
      setRows(Array.isArray(result) ? result : []);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load payroll components.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return rows.filter((item) =>
      (typeFilter === "all" || item.component_type === typeFilter) &&
      (!term || `${item.component_code} ${item.component_name} ${item.description || ""}`.toLowerCase().includes(term))
    );
  }, [rows, search, typeFilter]);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setDialogOpen(true);
  };

  const openEdit = (item: PayrollComponent) => {
    setEditing(item);
    setForm({
      component_code: item.component_code,
      component_name: item.component_name,
      component_type: item.component_type,
      calculation_type: item.calculation_type,
      amount: item.amount,
      percentage: item.percentage,
      calculation_base: item.calculation_base,
      formula_expression: item.formula_expression,
      is_taxable: item.is_taxable,
      is_statutory: item.is_statutory,
      is_active: item.is_active,
      display_order: item.display_order,
      description: item.description,
    });
    setDialogOpen(true);
  };

  const save = async () => {
    if (!form.component_code.trim() || !form.component_name.trim()) {
      toast.error("Component code and name are required.");
      return;
    }
    if (form.calculation_type === "fixed" && (form.amount === null || Number(form.amount) < 0)) {
      toast.error("Enter a valid fixed amount.");
      return;
    }
    if (form.calculation_type === "percentage" && (form.percentage === null || Number(form.percentage) < 0 || Number(form.percentage) > 100)) {
      toast.error("Enter a percentage between 0 and 100.");
      return;
    }
    if (form.calculation_type === "formula" && !form.formula_expression?.trim()) {
      toast.error("Enter a formula expression.");
      return;
    }
    setSaving(true);
    try {
      const payload: PayrollComponentInput = {
        ...form,
        component_code: form.component_code.trim().toUpperCase(),
        component_name: form.component_name.trim(),
        description: form.description?.trim() || null,
        amount: form.calculation_type === "fixed" ? Number(form.amount) : null,
        percentage: form.calculation_type === "percentage" ? Number(form.percentage) : null,
        formula_expression: form.calculation_type === "formula" ? form.formula_expression?.trim() || null : null,
      };
      if (editing) await payrollApi.updateComponent(editing.id, payload);
      else await payrollApi.createComponent(payload);
      toast.success(editing ? "Payroll component updated." : "Payroll component created.");
      setDialogOpen(false);
      await load(true);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to save payroll component.");
    } finally {
      setSaving(false);
    }
  };

  if (!canManage) {
    return <div className="p-6"><Card><CardHeader><CardTitle>Access unavailable</CardTitle><CardDescription>Payroll component configuration is available to tenant Admins only.</CardDescription></CardHeader></Card></div>;
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div><div className="flex items-center gap-2"><Wallet className="h-6 w-6 text-primary" /><h1 className="text-2xl font-semibold tracking-tight">Payroll Components</h1></div><p className="mt-1 text-sm text-muted-foreground">Configure reusable earning and deduction components for employee salary structures.</p></div>
        <div className="flex gap-2"><Button variant="outline" onClick={() => void load(true)} disabled={loading || refreshing}><RefreshCw className={`mr-2 h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />Refresh</Button><Button onClick={openCreate}><Plus className="mr-2 h-4 w-4" />Add component</Button></div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {[["Total components", rows.length], ["Earnings", rows.filter((item) => item.component_type === "earning").length], ["Deductions", rows.filter((item) => item.component_type === "deduction").length]].map(([label, value]) => <Card key={label}><CardContent className="p-4"><p className="text-sm text-muted-foreground">{label}</p><p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p></CardContent></Card>)}
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Component catalogue</CardTitle><CardDescription>Components are tenant-specific. Changes apply to future salary structure calculations.</CardDescription></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row"><div className="relative flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-9" placeholder="Search component code or name…" value={search} onChange={(event) => setSearch(event.target.value)} /></div><Select value={typeFilter} onValueChange={setTypeFilter}><SelectTrigger className="sm:w-44"><SelectValue placeholder="Component type" /></SelectTrigger><SelectContent><SelectItem value="all">All types</SelectItem><SelectItem value="earning">Earnings</SelectItem><SelectItem value="deduction">Deductions</SelectItem></SelectContent></Select></div>
          {loading ? <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground"><Loader2 className="h-5 w-5 animate-spin" />Loading components…</div> : filtered.length === 0 ? <div className="py-12 text-center text-sm text-muted-foreground">No payroll components found.</div> : <div className="overflow-x-auto"><Table><TableHeader><TableRow><TableHead>Code</TableHead><TableHead>Component</TableHead><TableHead>Type</TableHead><TableHead>Calculation</TableHead><TableHead>Tax / statutory</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Action</TableHead></TableRow></TableHeader><TableBody>{filtered.map((item) => <TableRow key={item.id}><TableCell className="font-mono text-xs">{item.component_code}</TableCell><TableCell><div className="font-medium">{item.component_name}</div>{item.description && <div className="max-w-xs truncate text-xs text-muted-foreground">{item.description}</div>}</TableCell><TableCell className="capitalize">{item.component_type}</TableCell><TableCell><div className="capitalize">{item.calculation_type}</div><div className="text-xs text-muted-foreground">{item.calculation_type === "fixed" ? currency(item.amount) : item.calculation_type === "percentage" ? `${item.percentage}%${item.calculation_base ? ` of ${item.calculation_base}` : ""}` : item.formula_expression || "Formula"}</div></TableCell><TableCell className="space-x-1">{item.is_taxable && <Badge variant="outline">Taxable</Badge>}{item.is_statutory && <Badge variant="secondary">Statutory</Badge>}{!item.is_taxable && !item.is_statutory && "—"}</TableCell><TableCell><Badge variant={item.is_active ? "default" : "secondary"}>{item.is_active ? "Active" : "Inactive"}</Badge></TableCell><TableCell className="text-right"><Button size="sm" variant="outline" onClick={() => openEdit(item)}><Pencil className="mr-1 h-3.5 w-3.5" />Edit</Button></TableCell></TableRow>)}</TableBody></Table></div>}
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader><DialogTitle>{editing ? "Edit payroll component" : "Create payroll component"}</DialogTitle><DialogDescription>Define how this earning or deduction is calculated. Formula expressions are validated by the payroll backend.</DialogDescription></DialogHeader>
          <div className="grid gap-4 py-2 sm:grid-cols-2">
            <div className="space-y-2"><Label htmlFor="component-code">Component code</Label><Input id="component-code" value={form.component_code} onChange={(event) => setForm((current) => ({ ...current, component_code: event.target.value }))} placeholder="e.g. BASIC" disabled={Boolean(editing)} /></div>
            <div className="space-y-2"><Label htmlFor="component-name">Component name</Label><Input id="component-name" value={form.component_name} onChange={(event) => setForm((current) => ({ ...current, component_name: event.target.value }))} placeholder="e.g. Basic Salary" /></div>
            <div className="space-y-2"><Label>Component type</Label><Select value={form.component_type} onValueChange={(value) => setForm((current) => ({ ...current, component_type: value as "earning" | "deduction" }))}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="earning">Earning</SelectItem><SelectItem value="deduction">Deduction</SelectItem></SelectContent></Select></div>
            <div className="space-y-2"><Label>Calculation type</Label><Select value={form.calculation_type} onValueChange={(value) => setForm((current) => ({ ...current, calculation_type: value as "fixed" | "percentage" | "formula" }))}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="fixed">Fixed amount</SelectItem><SelectItem value="percentage">Percentage</SelectItem><SelectItem value="formula">Formula</SelectItem></SelectContent></Select></div>
            {form.calculation_type === "fixed" && <div className="space-y-2"><Label htmlFor="component-amount">Amount (INR)</Label><Input id="component-amount" type="number" min="0" step="0.01" value={form.amount ?? ""} onChange={(event) => setForm((current) => ({ ...current, amount: event.target.value === "" ? null : Number(event.target.value) }))} /></div>}
            {form.calculation_type === "percentage" && <><div className="space-y-2"><Label htmlFor="component-percentage">Percentage</Label><Input id="component-percentage" type="number" min="0" max="100" step="0.01" value={form.percentage ?? ""} onChange={(event) => setForm((current) => ({ ...current, percentage: event.target.value === "" ? null : Number(event.target.value) }))} /></div><div className="space-y-2"><Label htmlFor="component-base">Calculation base</Label><Input id="component-base" value={form.calculation_base ?? ""} onChange={(event) => setForm((current) => ({ ...current, calculation_base: event.target.value || null }))} placeholder="e.g. BASIC" /></div></>}
            {form.calculation_type === "formula" && <div className="space-y-2 sm:col-span-2"><Label htmlFor="component-formula">Formula expression</Label><Input id="component-formula" value={form.formula_expression ?? ""} onChange={(event) => setForm((current) => ({ ...current, formula_expression: event.target.value || null }))} placeholder="Use supported payroll variables" /></div>}
            <div className="space-y-2"><Label htmlFor="component-order">Display order</Label><Input id="component-order" type="number" min="0" step="1" value={form.display_order} onChange={(event) => setForm((current) => ({ ...current, display_order: Number(event.target.value) }))} /></div>
            <div className="space-y-2 sm:col-span-2"><Label htmlFor="component-description">Description</Label><Textarea id="component-description" value={form.description ?? ""} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value || null }))} rows={2} /></div>
            <div className="flex items-center justify-between rounded-md border p-3"><Label htmlFor="component-taxable">Taxable</Label><Switch id="component-taxable" checked={form.is_taxable} onCheckedChange={(checked) => setForm((current) => ({ ...current, is_taxable: checked }))} /></div>
            <div className="flex items-center justify-between rounded-md border p-3"><Label htmlFor="component-statutory">Statutory</Label><Switch id="component-statutory" checked={form.is_statutory} onCheckedChange={(checked) => setForm((current) => ({ ...current, is_statutory: checked }))} /></div>
            <div className="flex items-center justify-between rounded-md border p-3 sm:col-span-2"><Label htmlFor="component-active">Active</Label><Switch id="component-active" checked={form.is_active} onCheckedChange={(checked) => setForm((current) => ({ ...current, is_active: checked }))} /></div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setDialogOpen(false)} disabled={saving}>Cancel</Button><Button onClick={() => void save()} disabled={saving}>{saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Save component</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
