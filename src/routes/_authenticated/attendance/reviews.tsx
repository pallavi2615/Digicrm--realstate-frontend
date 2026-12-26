import { useCallback, useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { defineRoute } from "@/lib/router-compat";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle2, Clock3, FileText, History, Loader2, RefreshCw, Send, ShieldAlert, XCircle } from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/attendance/reviews")({
  head: () => ({ meta: [{ title: "Attendance Review & Disputes — DigiCRM AI" }] }),
  component: AttendanceReviewsPage,
});

type SystemReview = {
  id: number;
  attendance_summary_id: number;
  employee_id: number;
  employee_name: string | null;
  employee_email: string | null;
  business_date: string;
  status: string;
  review_reason: string;
  worked_minutes: number | null;
  late_minutes: number | null;
  first_check_in_at: string | null;
  last_check_out_at: string | null;
  missing_check_out: boolean | null;
  reviewed_by_role: string | null;
  reviewed_at: string | null;
  decision_reason: string | null;
  created_at: string | null;
};

type Correction = {
  id: number;
  employee_id: number;
  employee_name: string | null;
  employee_email: string | null;
  business_date: string;
  correction_type: string;
  requested_event_type: string | null;
  requested_at: string | null;
  reason: string;
  supporting_document_reference: string | null;
  manager_decision: string | null;
  manager_decided_at: string | null;
  manager_reason: string | null;
  admin_override_decision: string | null;
  admin_decided_at: string | null;
  admin_reason: string | null;
  status: string;
  created_at: string | null;
};

type ReviewListResponse = { items: SystemReview[]; count: number };
type CorrectionListResponse = { items: Correction[] };
type AuditEntry = {
  id: number;
  action: string;
  description: string | null;
  reason: string | null;
  actor_user_id: number | null;
  actor_name: string;
  actor_role: string | null;
  old_values: Record<string, unknown> | null;
  new_values: Record<string, unknown> | null;
  created_at: string | null;
};
type AuditHistoryResponse = { items: AuditEntry[]; count: number };

function formatDate(value: string | null | undefined) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
}

function formatMinutes(value: number | null | undefined) {
  if (value == null) return "—";
  const hours = Math.floor(value / 60);
  const minutes = value % 60;
  return `${hours}h ${minutes}m`;
}

function statusVariant(status: string): "default" | "secondary" | "destructive" | "outline" {
  if (status === "approved" || status === "present") return "default";
  if (status === "rejected" || status === "pending") return "destructive";
  return "secondary";
}

function AttendanceReviewsPage() {
  const { user, isAdmin, isManager, isExecutive, isSuperAdmin } = useAuth();
  const role = String(user?.role || "").trim().toLowerCase().replace(/[\s-]+/g, "_");
  // Use the authenticated role string as the source of truth. Some auth-hook
  // implementations expose broad boolean flags that may be unset or stale.
  const isPlatformSuperAdmin = role === "super_admin" || role === "superadmin";
  const isTenantAdmin = role === "admin" || (isAdmin && !isPlatformSuperAdmin && !isSuperAdmin);
  const isTenantManager = role === "manager" || role === "sales_manager" || (isManager && !isPlatformSuperAdmin && !isSuperAdmin);
  const isTenantExecutive = role === "executive" || role === "sales_executive" || (isExecutive && !isPlatformSuperAdmin && !isSuperAdmin);
  const canReview = !isPlatformSuperAdmin && (isTenantAdmin || isTenantManager);
  const canViewSystemReviews = !isPlatformSuperAdmin && (isTenantAdmin || isTenantManager || isTenantExecutive);
  const canSubmitCorrection = !isPlatformSuperAdmin && isTenantExecutive;
  const [systemReviews, setSystemReviews] = useState<SystemReview[]>([]);
  const [corrections, setCorrections] = useState<Correction[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [decisionBusy, setDecisionBusy] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState(canViewSystemReviews ? "system" : "corrections");
  const [correctionType, setCorrectionType] = useState("missed_check_in");
  const [businessDate, setBusinessDate] = useState(new Date().toISOString().slice(0, 10));
  const [eventType, setEventType] = useState("check_in");
  const [requestedAt, setRequestedAt] = useState("");
  const [reason, setReason] = useState("");
  const [evidenceReference, setEvidenceReference] = useState("");
  const [decisionDialog, setDecisionDialog] = useState<{ kind: "system" | "correction"; id: number; decision: "approved" | "rejected" } | null>(null);
  const [decisionReason, setDecisionReason] = useState("");
  const [attendanceStatus, setAttendanceStatus] = useState<"present" | "half_day" | "">("");
  const [auditHistories, setAuditHistories] = useState<Record<string, AuditEntry[]>>({});
  const [auditLoading, setAuditLoading] = useState<string | null>(null);
  const [expandedAudit, setExpandedAudit] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const correctionResponse = await apiFetch<CorrectionListResponse>("/api/v1/attendance/corrections");
      setCorrections(correctionResponse?.items || []);
      if (canViewSystemReviews) {
        const reviewResponses = await Promise.all([
          apiFetch<ReviewListResponse>("/api/v1/attendance/reviews?status=pending"),
          apiFetch<ReviewListResponse>("/api/v1/attendance/reviews?status=approved"),
          apiFetch<ReviewListResponse>("/api/v1/attendance/reviews?status=rejected"),
        ]);
        const combined = reviewResponses.flatMap((response) => response?.items || []);
        const unique = new Map<number, SystemReview>();
        combined.forEach((item) => unique.set(item.id, item));
        setSystemReviews(Array.from(unique.values()));
      } else {
        setSystemReviews([]);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load attendance reviews.");
    } finally {
      setLoading(false);
    }
  }, [canViewSystemReviews]);

  useEffect(() => { void loadData(); }, [loadData]);

  const pendingCorrections = useMemo(() => corrections.filter((item) => item.status === "pending"), [corrections]);
  const decidedCorrections = useMemo(() => corrections.filter((item) => item.status !== "pending"), [corrections]);
  const pendingSystemReviews = useMemo(() => systemReviews.filter((item) => item.status === "pending"), [systemReviews]);

  async function toggleAuditHistory(kind: "attendance_review" | "attendance_correction", id: number) {
    const key = `${kind}-${id}`;
    if (expandedAudit === key) {
      setExpandedAudit(null);
      return;
    }
    setExpandedAudit(key);
    if (auditHistories[key]) return;
    setAuditLoading(key);
    try {
      const response = await apiFetch<AuditHistoryResponse>(`/api/v1/attendance/audit-history/${kind}/${id}`);
      setAuditHistories((current) => ({ ...current, [key]: response?.items || [] }));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load attendance audit history.");
      setExpandedAudit(null);
    } finally {
      setAuditLoading(null);
    }
  }

  function renderAuditHistory(kind: "attendance_review" | "attendance_correction", id: number) {
    const key = `${kind}-${id}`;
    if (expandedAudit !== key) return null;
    if (auditLoading === key) return <div className="flex items-center gap-2 py-3 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading audit history…</div>;
    const entries = auditHistories[key] || [];
    return <div className="space-y-3 rounded-md border bg-muted/20 p-3">
      <p className="text-sm font-medium">Audit timeline</p>
      {entries.length === 0 ? <p className="text-sm text-muted-foreground">No audit entries are available for this item.</p> : entries.map((entry) => (
        <div key={entry.id} className="border-l-2 pl-3 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2"><p className="font-medium">{entry.description || entry.action.replaceAll("_", " ")}</p><span className="text-xs text-muted-foreground">{formatDate(entry.created_at)}</span></div>
          <p className="text-xs text-muted-foreground">{entry.actor_name || "System"}{entry.actor_role ? ` · ${entry.actor_role.replaceAll("_", " ")}` : ""} · {entry.action.replaceAll("_", " ")}</p>
          {entry.reason && <p className="mt-1 whitespace-pre-wrap">Reason: {entry.reason}</p>}
          {(entry.old_values || entry.new_values) && <details className="mt-2 text-xs"><summary className="cursor-pointer text-muted-foreground">View recorded changes</summary><pre className="mt-2 overflow-x-auto rounded bg-muted p-2">{JSON.stringify({ before: entry.old_values, after: entry.new_values }, null, 2)}</pre></details>}
        </div>
      ))}
    </div>;
  }

  async function submitCorrection(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!reason.trim()) {
      toast.error("Please provide a reason for the attendance complaint.");
      return;
    }
    setSubmitting(true);
    try {
      await apiFetch("/api/v1/attendance/corrections", {
        method: "POST",
        body: JSON.stringify({
          business_date: businessDate,
          correction_type: correctionType,
          reason: reason.trim(),
          requested_event_type: correctionType === "missed_check_out" ? "check_out" : correctionType === "missed_check_in" ? "check_in" : eventType,
          requested_at: requestedAt ? new Date(requestedAt).toISOString() : null,
          supporting_document_reference: evidenceReference.trim() || null,
        }),
      });
      toast.success("Attendance complaint submitted.");
      setReason("");
      setRequestedAt("");
      setEvidenceReference("");
      setAuditHistories({});
      await loadData();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to submit the attendance complaint.");
    } finally {
      setSubmitting(false);
    }
  }

  async function submitDecision() {
    if (!decisionDialog) return;
    if (!decisionReason.trim()) {
      toast.error("A decision reason is required.");
      return;
    }
    if (decisionDialog.kind === "correction" && decisionDialog.decision === "approved" && !attendanceStatus) {
      toast.error("Select Present or Half Day before approving this complaint.");
      return;
    }
    const key = `${decisionDialog.kind}-${decisionDialog.id}`;
    setDecisionBusy(key);
    try {
      const endpoint = decisionDialog.kind === "system"
        ? `/api/v1/attendance/reviews/${decisionDialog.id}/decision`
        : `/api/v1/attendance/corrections/${decisionDialog.id}/${role === "admin" || isAdmin ? "admin-override" : "manager-review"}`;
      await apiFetch(endpoint, {
        method: "POST",
        body: JSON.stringify({
          decision: decisionDialog.decision,
          reason: decisionReason.trim(),
          ...(decisionDialog.kind === "correction" && decisionDialog.decision === "approved"
            ? { attendance_status: attendanceStatus }
            : {}),
        }),
      });
      toast.success(`Attendance ${decisionDialog.decision}.`);
      setDecisionDialog(null);
      setDecisionReason("");
      setAttendanceStatus("");
      setAuditHistories({});
      await loadData();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to save the attendance decision.");
    } finally {
      setDecisionBusy(null);
    }
  }

  function openDecision(kind: "system" | "correction", id: number, decision: "approved" | "rejected") {
    setDecisionReason("");
    setAttendanceStatus("");
    setDecisionDialog({ kind, id, decision });
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2"><ShieldAlert className="h-6 w-6 text-primary" /><h1 className="text-2xl font-semibold">Attendance Review &amp; Disputes</h1></div>
          <p className="mt-1 text-sm text-muted-foreground">Review system-flagged attendance and employee correction complaints. Each workflow retains its own decision and audit history.</p>
        </div>
        <Button variant="outline" onClick={() => void loadData()} disabled={loading}><RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />Refresh</Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {canViewSystemReviews && <Card><CardContent className="flex items-center justify-between p-4"><div><p className="text-sm text-muted-foreground">Pending system reviews</p><p className="text-2xl font-semibold">{pendingSystemReviews.length}</p></div><Clock3 className="h-8 w-8 text-amber-500" /></CardContent></Card>}
        <Card><CardContent className="flex items-center justify-between p-4"><div><p className="text-sm text-muted-foreground">Pending correction requests</p><p className="text-2xl font-semibold">{pendingCorrections.length}</p></div><FileText className="h-8 w-8 text-primary" /></CardContent></Card>
        <Card><CardContent className="flex items-center justify-between p-4"><div><p className="text-sm text-muted-foreground">Reviewed / closed complaints</p><p className="text-2xl font-semibold">{decidedCorrections.length}</p></div><CheckCircle2 className="h-8 w-8 text-emerald-600" /></CardContent></Card>
      </div>

      {loading ? <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground"><Loader2 className="h-5 w-5 animate-spin" />Loading attendance review data…</div> : (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="flex h-auto flex-wrap">
            {canViewSystemReviews && <TabsTrigger value="system">My Attendance Reviews ({systemReviews.length})</TabsTrigger>}
            <TabsTrigger value="corrections">Employee Complaints ({corrections.length})</TabsTrigger>
            {canSubmitCorrection && <TabsTrigger value="submit">Raise a Complaint</TabsTrigger>}
          </TabsList>

          {canViewSystemReviews && <TabsContent value="system" className="space-y-3">
            {systemReviews.length === 0 ? <Card><CardContent className="py-10 text-center text-sm text-muted-foreground">There are no system-generated attendance reviews in your permitted scope.</CardContent></Card> : systemReviews.map((item) => (
              <Card key={item.id}>
                <CardHeader className="pb-3"><div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between"><div><CardTitle className="text-base">{item.employee_name || item.employee_email || `Employee #${item.employee_id}`}</CardTitle><CardDescription>Attendance date: {item.business_date} · Review #{item.id}</CardDescription></div><Badge variant={statusVariant(item.status)}>{item.status.replaceAll("_", " ")}</Badge></div></CardHeader>
                <CardContent className="space-y-3"><Alert><AlertDescription>{item.review_reason}</AlertDescription></Alert>
                  <div className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
                    <div><p className="text-muted-foreground">Worked</p><p className="font-medium">{formatMinutes(item.worked_minutes)}</p></div>
                    <div><p className="text-muted-foreground">Late</p><p className="font-medium">{formatMinutes(item.late_minutes)}</p></div>
                    <div><p className="text-muted-foreground">First check-in</p><p className="font-medium">{formatDate(item.first_check_in_at)}</p></div>
                    <div><p className="text-muted-foreground">Last check-out</p><p className="font-medium">{item.missing_check_out ? "Missing check-out" : formatDate(item.last_check_out_at)}</p></div>
                  </div>
                  {canReview && item.status === "pending" && <div className="flex flex-wrap gap-2"><Button size="sm" onClick={() => openDecision("system", item.id, "approved")}>Approve</Button><Button size="sm" variant="destructive" onClick={() => openDecision("system", item.id, "rejected")}>Reject</Button></div>}
                  <div className="border-t pt-3"><Button size="sm" variant="outline" onClick={() => void toggleAuditHistory("attendance_review", item.id)}><History className="mr-2 h-4 w-4" />{expandedAudit === `attendance_review-${item.id}` ? "Hide audit history" : "View audit history"}</Button>{renderAuditHistory("attendance_review", item.id)}</div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>}

          <TabsContent value="corrections" className="space-y-3">
            {corrections.length === 0 ? <Card><CardContent className="py-10 text-center text-sm text-muted-foreground">No attendance correction complaints found.</CardContent></Card> : corrections.map((item) => (
              <Card key={item.id}>
                <CardHeader className="pb-3"><div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between"><div><CardTitle className="text-base">{item.employee_name || item.employee_email || `Employee #${item.employee_id}`}</CardTitle><CardDescription>Attendance date: {item.business_date} · Complaint #{item.id} · Submitted {formatDate(item.created_at)}</CardDescription></div><Badge variant={statusVariant(item.status)}>{item.status.replaceAll("_", " ")}</Badge></div></CardHeader>
                <CardContent className="space-y-3"><div className="grid gap-3 text-sm sm:grid-cols-2"><div><p className="text-muted-foreground">Correction type</p><p className="font-medium">{item.correction_type.replaceAll("_", " ")}</p></div><div><p className="text-muted-foreground">Requested event</p><p className="font-medium">{item.requested_event_type || "—"} {item.requested_at ? `· ${formatDate(item.requested_at)}` : ""}</p></div></div>
                  <div className="rounded-md bg-muted/50 p-3"><p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Employee reason</p><p className="whitespace-pre-wrap text-sm">{item.reason}</p></div>
                  {item.supporting_document_reference && <p className="break-all text-sm"><span className="text-muted-foreground">Evidence reference: </span>{item.supporting_document_reference}</p>}
                  {(item.manager_reason || item.admin_reason) && <div className="space-y-2 border-t pt-3 text-sm">{item.manager_reason && <p><span className="font-medium">Manager decision ({item.manager_decision}): </span>{item.manager_reason}</p>}{item.admin_reason && <p><span className="font-medium">Admin override ({item.admin_override_decision}): </span>{item.admin_reason}</p>}</div>}
                  {canReview && item.status === "pending" && <div className="flex flex-wrap gap-2"><Button size="sm" onClick={() => openDecision("correction", item.id, "approved")}>Approve complaint</Button><Button size="sm" variant="destructive" onClick={() => openDecision("correction", item.id, "rejected")}>Reject complaint</Button></div>}
                  {canReview && item.status !== "pending" && item.manager_decision && !item.admin_override_decision && (isAdmin || role === "admin") && <p className="text-xs text-muted-foreground">A tenant Admin may record an audited override of the Manager decision.</p>}
                  {canReview && item.manager_decision && !item.admin_override_decision && (isAdmin || role === "admin") && <Button size="sm" variant="outline" onClick={() => openDecision("correction", item.id, "approved")}>Admin override</Button>}
                  <div className="border-t pt-3"><Button size="sm" variant="outline" onClick={() => void toggleAuditHistory("attendance_correction", item.id)}><History className="mr-2 h-4 w-4" />{expandedAudit === `attendance_correction-${item.id}` ? "Hide audit history" : "View audit history"}</Button>{renderAuditHistory("attendance_correction", item.id)}</div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {canSubmitCorrection && <TabsContent value="submit">
            <Card><CardHeader><CardTitle>Raise an attendance complaint</CardTitle><CardDescription>Submit a reasoned correction request for an attendance date. Complaints are subject to the configured submission window.</CardDescription></CardHeader><CardContent>
              <form className="space-y-4" onSubmit={submitCorrection}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2"><Label htmlFor="complaint-date">Attendance date</Label><Input id="complaint-date" type="date" value={businessDate} onChange={(event) => setBusinessDate(event.target.value)} required /></div>
                  <div className="space-y-2"><Label htmlFor="complaint-type">Complaint type</Label><select id="complaint-type" className="h-10 w-full rounded-md border bg-background px-3 text-sm" value={correctionType} onChange={(event) => setCorrectionType(event.target.value)}><option value="missed_check_in">Missed check-in</option><option value="missed_check_out">Missed check-out</option><option value="incorrect_time">Incorrect recorded time</option><option value="other">Other</option></select></div>
                </div>
                {correctionType !== "missed_check_in" && correctionType !== "missed_check_out" && <div className="grid gap-4 sm:grid-cols-2"><div className="space-y-2"><Label htmlFor="requested-event">Event to correct</Label><select id="requested-event" className="h-10 w-full rounded-md border bg-background px-3 text-sm" value={eventType} onChange={(event) => setEventType(event.target.value)}><option value="check_in">Check-in</option><option value="check_out">Check-out</option></select></div><div className="space-y-2"><Label htmlFor="requested-time">Requested date and time</Label><Input id="requested-time" type="datetime-local" value={requestedAt} onChange={(event) => setRequestedAt(event.target.value)} /></div></div>}
                {(correctionType === "missed_check_in" || correctionType === "missed_check_out") && <div className="space-y-2"><Label htmlFor="requested-time">Requested {correctionType === "missed_check_in" ? "check-in" : "check-out"} time</Label><Input id="requested-time" type="datetime-local" value={requestedAt} onChange={(event) => setRequestedAt(event.target.value)} /></div>}
                <div className="space-y-2"><Label htmlFor="complaint-reason">Reason <span className="text-destructive">*</span></Label><Textarea id="complaint-reason" value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Explain what happened and what needs to be corrected…" rows={4} required /></div>
                <div className="space-y-2"><Label htmlFor="evidence-reference">Optional evidence reference</Label><Input id="evidence-reference" value={evidenceReference} onChange={(event) => setEvidenceReference(event.target.value)} placeholder="Paste an approved document or evidence reference" /><p className="text-xs text-muted-foreground">This field records a reference only; direct file upload is not available through the current backend endpoint.</p></div>
                <Button type="submit" disabled={submitting || !reason.trim()}><Send className="mr-2 h-4 w-4" />{submitting ? "Submitting…" : "Submit complaint"}</Button>
              </form>
            </CardContent></Card>
          </TabsContent>}
        </Tabs>
      )}

      {decisionDialog && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-labelledby="decision-title"><Card className="w-full max-w-lg"><CardHeader><CardTitle id="decision-title">{decisionDialog.decision === "approved" ? "Approve" : "Reject"} {decisionDialog.kind === "system" ? "attendance review" : "employee complaint"}</CardTitle><CardDescription>Enter a clear reason. This decision will be recorded in the attendance audit history.</CardDescription></CardHeader><CardContent className="space-y-4">
        {decisionDialog.kind === "correction" && decisionDialog.decision === "approved" && <div className="space-y-2"><Label htmlFor="attendance-final-status">Final attendance status <span className="text-destructive">*</span></Label><select id="attendance-final-status" className="h-10 w-full rounded-md border bg-background px-3 text-sm" value={attendanceStatus} onChange={(event) => setAttendanceStatus(event.target.value as "present" | "half_day" | "")} required><option value="">Choose the final status</option><option value="present">Present</option><option value="half_day">Half Day</option></select><p className="text-xs text-muted-foreground">The selected status will be applied to this attendance date when the correction is approved.</p></div>}
        <div className="space-y-2"><Label htmlFor="decision-reason">Decision reason <span className="text-destructive">*</span></Label><Textarea id="decision-reason" value={decisionReason} onChange={(event) => setDecisionReason(event.target.value)} placeholder="Decision reason…" rows={4} required /></div><div className="flex justify-end gap-2"><Button variant="outline" onClick={() => { setDecisionDialog(null); setAttendanceStatus(""); }}>Cancel</Button><Button variant={decisionDialog.decision === "rejected" ? "destructive" : "default"} onClick={() => void submitDecision()} disabled={!decisionReason.trim() || (decisionDialog.kind === "correction" && decisionDialog.decision === "approved" && !attendanceStatus) || decisionBusy !== null}>{decisionBusy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : decisionDialog.decision === "approved" ? <CheckCircle2 className="mr-2 h-4 w-4" /> : <XCircle className="mr-2 h-4 w-4" />}{decisionDialog.decision === "approved" ? "Confirm approval" : "Confirm rejection"}</Button></div></CardContent></Card></div>}
    </div>
  );
}
