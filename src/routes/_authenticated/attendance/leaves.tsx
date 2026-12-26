import { useCallback, useEffect, useMemo, useState } from "react";
import { defineRoute } from "@/lib/router-compat";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarDays, Loader2, Plus, RefreshCw } from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/hr-workforce/leave")({
  head: () => ({ meta: [{ title: "Leave Management — DigiCRM AI" }] }),
  component: LeaveManagementPage,
});

type LeaveType = {
  id: number; name: string; code: string; description?: string | null;
  annual_quota: number | null; is_paid: boolean; requires_approval: boolean;
  requires_document: boolean; max_consecutive_days: number | null;
  allow_carry_forward: boolean; is_active: boolean;
};
type LeaveRequest = {
  id: number; employee_id: number; employee_name: string; employee_email: string;
  leave_type_id: number; leave_type_name: string; start_date: string; end_date: string;
  total_days: number; reason: string; supporting_document_reference: string | null;
  manager_id: number | null; manager_decision: string | null; manager_decided_at: string | null;
  manager_reason: string | null; admin_id: number | null; admin_decision: string | null;
  admin_decided_at: string | null; admin_reason: string | null; status: string; created_at: string | null;
};
type Balance = {
  leave_type_id: number; leave_type_name: string; leave_type_code: string;
  is_paid: boolean; annual_quota: number | null; approved_days_used: number;
  pending_days: number; remaining_days: number | null; quota_configured: boolean;
};

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const currentYear = new Date().getFullYear();
const statusText = (status: string) => status.replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());
const statusVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
  if (status === "approved") return "default";
  if (status === "rejected" || status === "cancelled") return "destructive";
  if (status === "manager_approved") return "secondary";
  return "outline";
};

function LeaveManagementPage() {
  const { user, roles, isAdmin, isManager, isSuperAdmin } = useAuth();
  const currentUserId = Number(user?.id);
  const normalizedUserRole = String(user?.role ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_");
  const normalizedRoles = (roles ?? []).map((role) => String(role).trim().toLowerCase().replace(/[\s-]+/g, "_"));
  const isPlatformSuperAdmin = isSuperAdmin || normalizedUserRole === "super_admin" || normalizedRoles.includes("super_admin");
  const isTenantAdmin = !isPlatformSuperAdmin && (isAdmin || normalizedUserRole === "admin" || normalizedRoles.includes("admin"));
  const isTenantManager = !isPlatformSuperAdmin && (
    isManager || normalizedUserRole === "manager" || normalizedUserRole === "sales_manager" ||
    normalizedRoles.includes("manager") || normalizedRoles.includes("sales_manager")
  );
  const canManageTypes = isTenantAdmin;
  const canReviewAsManager = isTenantManager;
  const canDecideAsAdmin = canManageTypes;
  const canSeeTeam = (isTenantAdmin || isTenantManager) && !isPlatformSuperAdmin;
  const [types, setTypes] = useState<LeaveType[]>([]);
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const [balances, setBalances] = useState<Balance[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [year, setYear] = useState(String(currentYear));
  const [statusFilter, setStatusFilter] = useState("all");
  const [showTypeForm, setShowTypeForm] = useState(false);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [reviewTarget, setReviewTarget] = useState<LeaveRequest | null>(null);
  const [reviewDecision, setReviewDecision] = useState<"approved" | "rejected">("approved");
  const [reviewReason, setReviewReason] = useState("");
  const [cancelTarget, setCancelTarget] = useState<LeaveRequest | null>(null);
  const [cancelReason, setCancelReason] = useState("");

  const [requestForm, setRequestForm] = useState({ leave_type_id: "", start_date: today(), end_date: today(), total_days: "1", reason: "", supporting_document_reference: "" });
  const [typeForm, setTypeForm] = useState({ name: "", code: "", description: "", annual_quota: "", is_paid: true, requires_approval: true, requires_document: false, max_consecutive_days: "", allow_carry_forward: false });

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [typeResult, requestResult, balanceResult] = await Promise.all([
        apiFetch<{ items?: LeaveType[] }>("/api/v1/attendance/leave/types", { method: "GET" }),
        apiFetch<{ items?: LeaveRequest[] }>("/api/v1/attendance/leave/requests", { method: "GET" }),
        apiFetch<{ balances?: Balance[] }>(`/api/v1/attendance/leave/balances/me?year=${encodeURIComponent(year)}`, { method: "GET" }),
      ]);
      setTypes(Array.isArray(typeResult?.items) ? typeResult.items : []);
      setRequests(Array.isArray(requestResult?.items) ? requestResult.items : []);
      setBalances(Array.isArray(balanceResult?.balances) ? balanceResult.balances : []);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load leave information.");
    } finally {
      setLoading(false);
    }
  }, [year]);

  useEffect(() => { void loadData(); }, [loadData]);

  const filteredRequests = useMemo(() => requests.filter((item) => statusFilter === "all" || item.status === statusFilter), [requests, statusFilter]);
  const pendingCount = requests.filter((item) => item.status === "pending").length;

  const submitRequest = async () => {
    if (!requestForm.leave_type_id || !requestForm.start_date || !requestForm.end_date || !requestForm.total_days || !requestForm.reason.trim()) {
      toast.error("Complete all required leave request fields."); return;
    }
    if (requestForm.end_date < requestForm.start_date) { toast.error("End date cannot be before start date."); return; }
    setSaving(true);
    try {
      await apiFetch("/api/v1/attendance/leave/requests", {
        method: "POST",
        body: JSON.stringify({
          leave_type_id: Number(requestForm.leave_type_id), start_date: requestForm.start_date,
          end_date: requestForm.end_date, total_days: Number(requestForm.total_days),
          reason: requestForm.reason.trim(),
          supporting_document_reference: requestForm.supporting_document_reference.trim() || null,
        }),
      });
      toast.success("Leave request submitted."); setShowRequestForm(false);
      setRequestForm({ leave_type_id: "", start_date: today(), end_date: today(), total_days: "1", reason: "", supporting_document_reference: "" });
      await loadData();
    } catch (error) { toast.error(error instanceof Error ? error.message : "Could not submit leave request."); }
    finally { setSaving(false); }
  };

  const createType = async () => {
    if (!typeForm.name.trim() || !typeForm.code.trim()) { toast.error("Leave type name and code are required."); return; }
    setSaving(true);
    try {
      await apiFetch("/api/v1/attendance/leave/types", { method: "POST", body: JSON.stringify({
        name: typeForm.name.trim(), code: typeForm.code.trim().toUpperCase(), description: typeForm.description.trim() || null,
        annual_quota: typeForm.annual_quota === "" ? null : Number(typeForm.annual_quota), is_paid: typeForm.is_paid,
        requires_approval: typeForm.requires_approval, requires_document: typeForm.requires_document,
        max_consecutive_days: typeForm.max_consecutive_days === "" ? null : Number(typeForm.max_consecutive_days),
        allow_carry_forward: typeForm.allow_carry_forward,
      }) });
      toast.success("Leave type created."); setShowTypeForm(false);
      setTypeForm({ name: "", code: "", description: "", annual_quota: "", is_paid: true, requires_approval: true, requires_document: false, max_consecutive_days: "", allow_carry_forward: false });
      await loadData();
    } catch (error) { toast.error(error instanceof Error ? error.message : "Could not create leave type."); }
    finally { setSaving(false); }
  };

  const submitReview = async () => {
    if (!reviewTarget || !reviewReason.trim()) { toast.error("A decision reason is required."); return; }
    setSaving(true);
    const endpoint = canDecideAsAdmin
      ? `/api/v1/attendance/leave/requests/${reviewTarget.id}/admin-decision`
      : `/api/v1/attendance/leave/requests/${reviewTarget.id}/manager-review`;
    try {
      await apiFetch(endpoint, { method: "POST", body: JSON.stringify({ decision: reviewDecision, reason: reviewReason.trim() }) });
      toast.success(`Leave request ${reviewDecision}.`); setReviewTarget(null); setReviewReason(""); await loadData();
    } catch (error) { toast.error(error instanceof Error ? error.message : "Could not record the decision."); }
    finally { setSaving(false); }
  };

  const submitCancellation = async () => {
    if (!cancelTarget || !cancelReason.trim()) { toast.error("A cancellation reason is required."); return; }
    setSaving(true);
    try {
      await apiFetch(`/api/v1/attendance/leave/requests/${cancelTarget.id}/cancel`, { method: "POST", body: JSON.stringify({ reason: cancelReason.trim() }) });
      toast.success("Leave request cancelled."); setCancelTarget(null); setCancelReason(""); await loadData();
    } catch (error) { toast.error(error instanceof Error ? error.message : "Could not cancel request."); }
    finally { setSaving(false); }
  };

  if (isPlatformSuperAdmin) return <div className="p-6"><Card><CardHeader><CardTitle>Leave Management unavailable</CardTitle><CardDescription>Platform Super Admin accounts do not access tenant employee leave records.</CardDescription></CardHeader></Card></div>;

  return <div className="space-y-6 p-4 md:p-6">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div><h1 className="text-2xl font-semibold tracking-tight">Leave Management</h1><p className="text-sm text-muted-foreground">Apply for leave, review requests and track available balances.</p></div>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => void loadData()} disabled={loading}><RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />Refresh</Button>
        <Button onClick={() => setShowRequestForm((v) => !v)}><Plus className="mr-2 h-4 w-4" />Apply for Leave</Button>
        {canManageTypes && <Button variant="outline" onClick={() => setShowTypeForm((v) => !v)}><Plus className="mr-2 h-4 w-4" />Leave Type</Button>}
      </div>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Card><CardHeader className="pb-2"><CardDescription>Leave types available</CardDescription><CardTitle className="text-2xl">{types.length}</CardTitle></CardHeader></Card>
      <Card><CardHeader className="pb-2"><CardDescription>{canSeeTeam ? "Requests visible to you" : "Your requests"}</CardDescription><CardTitle className="text-2xl">{requests.length}</CardTitle></CardHeader></Card>
      <Card><CardHeader className="pb-2"><CardDescription>Pending requests</CardDescription><CardTitle className="text-2xl">{pendingCount}</CardTitle></CardHeader></Card>
    </div>

    {showRequestForm && <Card><CardHeader><CardTitle>Apply for Leave</CardTitle><CardDescription>Leave days should reflect chargeable working days after weekly offs and published holidays.</CardDescription></CardHeader><CardContent className="grid gap-4 md:grid-cols-2">
      <div className="space-y-2"><Label>Leave type *</Label><Select value={requestForm.leave_type_id} onValueChange={(v) => setRequestForm((f) => ({ ...f, leave_type_id: v }))}><SelectTrigger><SelectValue placeholder="Select leave type" /></SelectTrigger><SelectContent>{types.filter((t) => t.is_active).map((t) => <SelectItem key={t.id} value={String(t.id)}>{t.name} ({t.code})</SelectItem>)}</SelectContent></Select></div>
      <div className="space-y-2"><Label>Total leave days *</Label><Input type="number" min="0.5" step="0.5" value={requestForm.total_days} onChange={(e) => setRequestForm((f) => ({ ...f, total_days: e.target.value }))} /></div>
      <div className="space-y-2"><Label>Start date *</Label><Input type="date" value={requestForm.start_date} onChange={(e) => setRequestForm((f) => ({ ...f, start_date: e.target.value }))} /></div>
      <div className="space-y-2"><Label>End date *</Label><Input type="date" min={requestForm.start_date} value={requestForm.end_date} onChange={(e) => setRequestForm((f) => ({ ...f, end_date: e.target.value }))} /></div>
      <div className="space-y-2 md:col-span-2"><Label>Reason *</Label><Textarea value={requestForm.reason} onChange={(e) => setRequestForm((f) => ({ ...f, reason: e.target.value }))} rows={3} placeholder="Explain the reason for your leave" /></div>
      <div className="space-y-2 md:col-span-2"><Label>Supporting document reference</Label><Input value={requestForm.supporting_document_reference} onChange={(e) => setRequestForm((f) => ({ ...f, supporting_document_reference: e.target.value }))} placeholder="Optional document URL or reference" /></div>
      <div className="flex gap-2 md:col-span-2"><Button onClick={() => void submitRequest()} disabled={saving}>{saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Submit Request</Button><Button variant="outline" onClick={() => setShowRequestForm(false)}>Close</Button></div>
    </CardContent></Card>}

    {showTypeForm && canManageTypes && <Card><CardHeader><CardTitle>Create Leave Type</CardTitle><CardDescription>Configure a tenant leave category and its annual quota.</CardDescription></CardHeader><CardContent className="grid gap-4 md:grid-cols-2">
      <div className="space-y-2"><Label>Name *</Label><Input value={typeForm.name} onChange={(e) => setTypeForm((f) => ({ ...f, name: e.target.value }))} placeholder="Casual Leave" /></div>
      <div className="space-y-2"><Label>Code *</Label><Input value={typeForm.code} onChange={(e) => setTypeForm((f) => ({ ...f, code: e.target.value.toUpperCase() }))} placeholder="CL" /></div>
      <div className="space-y-2"><Label>Annual quota (days)</Label><Input type="number" min="0" step="0.5" value={typeForm.annual_quota} onChange={(e) => setTypeForm((f) => ({ ...f, annual_quota: e.target.value }))} placeholder="e.g. 12" /></div>
      <div className="space-y-2"><Label>Maximum consecutive days</Label><Input type="number" min="1" value={typeForm.max_consecutive_days} onChange={(e) => setTypeForm((f) => ({ ...f, max_consecutive_days: e.target.value }))} placeholder="No limit" /></div>
      <div className="space-y-2 md:col-span-2"><Label>Description</Label><Textarea value={typeForm.description} onChange={(e) => setTypeForm((f) => ({ ...f, description: e.target.value }))} rows={2} /></div>
      <div className="flex flex-wrap gap-4 md:col-span-2">
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={typeForm.is_paid} onChange={(e) => setTypeForm((f) => ({ ...f, is_paid: e.target.checked }))} />Paid leave</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={typeForm.requires_approval} onChange={(e) => setTypeForm((f) => ({ ...f, requires_approval: e.target.checked }))} />Requires approval</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={typeForm.requires_document} onChange={(e) => setTypeForm((f) => ({ ...f, requires_document: e.target.checked }))} />Requires document</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={typeForm.allow_carry_forward} onChange={(e) => setTypeForm((f) => ({ ...f, allow_carry_forward: e.target.checked }))} />Allow carry-forward</label>
      </div>
      <div className="flex gap-2 md:col-span-2"><Button onClick={() => void createType()} disabled={saving}>{saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Create Leave Type</Button><Button variant="outline" onClick={() => setShowTypeForm(false)}>Close</Button></div>
    </CardContent></Card>}

    <Card><CardHeader className="flex flex-row items-center justify-between space-y-0"><div><CardTitle>My Leave Balance</CardTitle><CardDescription>Approved usage reduces quota; pending requests are shown separately.</CardDescription></div><Select value={year} onValueChange={setYear}><SelectTrigger className="w-32"><SelectValue /></SelectTrigger><SelectContent>{[currentYear - 1, currentYear, currentYear + 1].map((y) => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}</SelectContent></Select></CardHeader><CardContent>
      {loading ? <div className="flex items-center gap-2 py-6 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading balances…</div> : balances.length === 0 ? <p className="py-5 text-sm text-muted-foreground">No active leave types or balance data available for this year.</p> : <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{balances.map((b) => <div key={b.leave_type_id} className="rounded-lg border p-4"><div className="flex items-center justify-between"><p className="font-medium">{b.leave_type_name}</p><Badge variant="outline">{b.leave_type_code}</Badge></div><p className="mt-3 text-2xl font-semibold">{b.remaining_days == null ? "Not configured" : `${b.remaining_days} days`}</p><p className="text-xs text-muted-foreground">Remaining balance</p><div className="mt-3 grid grid-cols-2 gap-2 text-sm"><div><p className="text-muted-foreground">Used</p><p className="font-medium">{b.approved_days_used} days</p></div><div><p className="text-muted-foreground">Pending</p><p className="font-medium">{b.pending_days} days</p></div></div></div>)}</div>}
    </CardContent></Card>

    <Card><CardHeader><div className="flex flex-wrap items-center justify-between gap-3"><div><CardTitle>Leave Requests</CardTitle><CardDescription>{canSeeTeam ? "Your requests and requests from your permitted team scope." : "Your submitted leave applications."}</CardDescription></div><Select value={statusFilter} onValueChange={setStatusFilter}><SelectTrigger className="w-44"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All statuses</SelectItem>{["pending", "manager_approved", "approved", "rejected", "cancelled"].map((s) => <SelectItem key={s} value={s}>{statusText(s)}</SelectItem>)}</SelectContent></Select></div></CardHeader><CardContent>
      {loading ? <div className="flex items-center gap-2 py-6 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading requests…</div> : filteredRequests.length === 0 ? <div className="py-8 text-center text-sm text-muted-foreground"><CalendarDays className="mx-auto mb-2 h-8 w-8 opacity-50" />No leave requests found.</div> : <div className="space-y-3">{filteredRequests.map((r) => {
        const isOwn = !canSeeTeam || r.employee_id === (requests.find((x) => x.id === r.id)?.employee_id);
        const canManagerAct = canReviewAsManager && r.status === "pending" && r.manager_id === currentUserId;
        const canAdminAct = canDecideAsAdmin && r.status !== "cancelled" && r.status !== "approved";
        return <div key={r.id} className="rounded-lg border p-4"><div className="flex flex-wrap items-start justify-between gap-3"><div><div className="flex flex-wrap items-center gap-2"><p className="font-medium">{r.leave_type_name}</p><Badge variant={statusVariant(r.status)}>{statusText(r.status)}</Badge></div><p className="mt-1 text-sm text-muted-foreground">{r.employee_name} · {r.employee_email}</p></div><div className="text-right text-sm"><p className="font-medium">{r.total_days} day(s)</p><p className="text-muted-foreground">{r.start_date} → {r.end_date}</p></div></div><p className="mt-3 whitespace-pre-wrap text-sm">{r.reason}</p>
          {(r.manager_reason || r.admin_reason) && <div className="mt-3 rounded-md bg-muted/50 p-3 text-xs text-muted-foreground">{r.manager_reason && <p>Manager: {r.manager_reason}</p>}{r.admin_reason && <p>Admin: {r.admin_reason}</p>}</div>}
          <div className="mt-3 flex flex-wrap gap-2">{(canManagerAct || canAdminAct) && <Button size="sm" onClick={() => { setReviewTarget(r); setReviewDecision("approved"); setReviewReason(""); }}>Review</Button>}{r.status === "pending" && (r.employee_id === currentUserId) && <Button size="sm" variant="outline" onClick={() => { setCancelTarget(r); setCancelReason(""); }}>Cancel Request</Button>}</div>
        </div>;
      })}</div>}
    </CardContent></Card>

    {reviewTarget && <Card className="border-primary"><CardHeader><CardTitle>Decision for {reviewTarget.employee_name}</CardTitle><CardDescription>{reviewTarget.leave_type_name} · {reviewTarget.start_date} to {reviewTarget.end_date}</CardDescription></CardHeader><CardContent className="space-y-3"><div className="space-y-2"><Label>Decision</Label><Select value={reviewDecision} onValueChange={(v) => setReviewDecision(v as "approved" | "rejected")}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="approved">Approve</SelectItem><SelectItem value="rejected">Reject</SelectItem></SelectContent></Select></div><div className="space-y-2"><Label>Reason (required)</Label><Textarea value={reviewReason} onChange={(e) => setReviewReason(e.target.value)} rows={3} /></div><div className="flex gap-2"><Button onClick={() => void submitReview()} disabled={saving || !reviewReason.trim()}>{saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Submit Decision</Button><Button variant="outline" onClick={() => setReviewTarget(null)}>Close</Button></div></CardContent></Card>}
    {cancelTarget && <Card><CardHeader><CardTitle>Cancel Leave Request #{cancelTarget.id}</CardTitle><CardDescription>Cancellation is available only while the request is pending.</CardDescription></CardHeader><CardContent className="space-y-3"><Label>Cancellation reason *</Label><Textarea value={cancelReason} onChange={(e) => setCancelReason(e.target.value)} rows={2} /><div className="flex gap-2"><Button variant="destructive" onClick={() => void submitCancellation()} disabled={saving || !cancelReason.trim()}>{saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Confirm Cancellation</Button><Button variant="outline" onClick={() => setCancelTarget(null)}>Close</Button></div></CardContent></Card>}
  </div>;
}
