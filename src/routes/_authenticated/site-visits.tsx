import { defineRoute } from "@/lib/router-compat";
import { useMutation, useQuery, useQueryClient } from "@/lib/react-data-client";
import { useEffect, useMemo, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  CalendarClock, CheckCircle2, Clock3, Loader2, MapPin, Navigation,
  Plus, Search, UserRound, XCircle, ExternalLink, LocateFixed, Trash2, RefreshCw, ChevronLeft, ChevronRight,
  ClipboardCheck, Check, Ban,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/use-auth";

export const Route = defineRoute("/_authenticated/site-visits")({
  validateSearch: (search: Record<string, unknown>) => ({
    industry_key: typeof search.industry_key === "string" ? search.industry_key : undefined,
  }),
  head: () => ({ meta: [{ title: "Site Visits — DigiCRM AI" }] }),
  component: SiteVisitsPage,
});

type SiteVisit = {
  id: number;
  industry_key?: string | null;
  lead_id?: number | null;
  contact_id?: number | null;
  company_id?: number | null;
  assigned_to_id?: number | null;
  created_by_id?: number | null;
  title?: string | null;
  purpose?: string | null;
  scheduled_at?: string | null;
  duration_minutes?: number | null;
  status: string;
  location_name?: string | null;
  location_address?: string | null;
  meeting_point?: string | null;
  checkin_at?: string | null;
  checkin_method?: string | null;
  checkin_lat?: number | null;
  checkin_lng?: number | null;
  checkin_accuracy_m?: number | null;
  checkout_at?: string | null;
  checkout_method?: string | null;
  checkout_lat?: number | null;
  checkout_lng?: number | null;
  checkout_accuracy_m?: number | null;
  outcome?: string | null;
  feedback?: string | null;
  notes?: string | null;
  next_action?: string | null;
  created_at: string;
  updated_at: string;
};
type VisitList = { items: SiteVisit[]; meta: { page: number; page_size: number; total_items: number; total_pages: number } };
type AttendanceReview = {
  site_visit_id: number;
  site_visit_title?: string | null;
  employee_id: number;
  employee_name?: string | null;
  employee_email?: string | null;
  business_date?: string | null;
  review_status: "pending" | "approved" | "rejected" | string;
  checkin_at?: string | null;
  checkout_at?: string | null;
  location_name?: string | null;
  location_address?: string | null;
  checkin_lat?: number | null;
  checkin_lng?: number | null;
  checkin_accuracy_m?: number | null;
  checkout_lat?: number | null;
  checkout_lng?: number | null;
  checkout_accuracy_m?: number | null;
  reviewed_by?: number | null;
  reviewed_at?: string | null;
  review_reason?: string | null;
};
type AttendanceReviewList = { items: AttendanceReview[]; total: number };
type VisitForm = {
  title: string; purpose: string; scheduled_at: string; duration_minutes: string;
  location_name: string; location_address: string; meeting_point: string;
  lead_id: string; contact_id: string; company_id: string; notes: string;
};
const EMPTY_FORM: VisitForm = {
  title: "", purpose: "", scheduled_at: "", duration_minutes: "60",
  location_name: "", location_address: "", meeting_point: "",
  lead_id: "", contact_id: "", company_id: "", notes: "",
};
const STATUS_STYLE: Record<string, string> = {
  scheduled: "bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300",
  arrived: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
  completed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  cancelled: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
};
// The shared API stores check-in/check-out timestamps as naive UTC values.
// Explicitly mark those values as UTC before parsing so browsers convert them
// to the viewer's local timezone instead of treating UTC as local time.
const dateText = (value?: string | null) => {
  if (!value) return "—";
  const hasTimezone = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(value);
  const normalized = hasTimezone ? value : `${value}Z`;
  const date = new Date(normalized);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString();
};
const coordsText = (lat?: number | null, lng?: number | null) =>
  lat != null && lng != null ? `${Number(lat).toFixed(6)}, ${Number(lng).toFixed(6)}` : null;

function SiteVisitsPage() {
  const { industry_key } = Route.useSearch();
  const { isAdmin, isManager, isSuperAdmin } = useAuth();
  const canReviewAttendance = !isSuperAdmin && (isAdmin || isManager);
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [sortBy, setSortBy] = useState("scheduled_desc");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [rescheduleAt, setRescheduleAt] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [form, setForm] = useState<VisitForm>(EMPTY_FORM);
  const [selected, setSelected] = useState<SiteVisit | null>(null);
  const [placeNames, setPlaceNames] = useState<Record<string, string>>({});
  const [placeLoading, setPlaceLoading] = useState<Record<string, boolean>>({});
  const [activeView, setActiveView] = useState<"visits" | "reviews">("visits");
  const [reviewDecision, setReviewDecision] = useState<{ visitId: number; decision: "approved" | "rejected" } | null>(null);
  const [reviewReason, setReviewReason] = useState("");
  const [reviewFilter, setReviewFilter] = useState("pending");

  const queryString = useMemo(() => {
    const params = new URLSearchParams({ page: "1", page_size: "100" });
    if (industry_key) params.set("industry_key", industry_key);
    if (statusFilter !== "all") params.set("status", statusFilter);
    if (search.trim()) params.set("search", search.trim());
    return params.toString();
  }, [industry_key, statusFilter, search]);

  const { data, isLoading, error } = useQuery({
    queryKey: ["shared-site-visits", industry_key ?? "all", statusFilter, search],
    queryFn: () => apiFetch<VisitList>(`/api/v1/site-visits?${queryString}`),
  });

  const reviewQuery = useQuery({
    queryKey: ["site-visit-attendance-reviews", reviewFilter],
    enabled: canReviewAttendance,
    queryFn: () => apiFetch<AttendanceReviewList>(`/api/v1/site-visits/attendance-reviews?review_status=${encodeURIComponent(reviewFilter)}`),
  });
  const reviewMutation = useMutation({
    mutationFn: ({ visitId, decision, reason }: { visitId: number; decision: "approved" | "rejected"; reason: string }) =>
      apiFetch(`/api/v1/site-visits/${visitId}/attendance-review`, {
        method: "POST",
        body: JSON.stringify({ decision, reason: reason.trim() || null }),
      }),
    onSuccess: (_result, variables) => {
      toast.success(variables.decision === "approved" ? "Site Visit attendance approved" : "Site Visit attendance rejected");
      setReviewDecision(null);
      setReviewReason("");
      qc.invalidateQueries({ queryKey: ["site-visit-attendance-reviews"] });
      qc.invalidateQueries({ queryKey: ["attendance"] });
      qc.invalidateQueries({ queryKey: ["attendance-register"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const refresh = () => qc.invalidateQueries({ queryKey: ["shared-site-visits"] });
  const createVisit = useMutation({
    mutationFn: () => {
      if (!form.title.trim()) throw new Error("Visit title is required.");
      const payload = {
        industry_key: industry_key || undefined,
        title: form.title.trim(), purpose: form.purpose || null,
        scheduled_at: form.scheduled_at ? new Date(form.scheduled_at).toISOString() : null,
        duration_minutes: Number(form.duration_minutes) || 60,
        location_name: form.location_name || null,
        location_address: form.location_address || null,
        meeting_point: form.meeting_point || null,
        lead_id: form.lead_id ? Number(form.lead_id) : null,
        contact_id: form.contact_id ? Number(form.contact_id) : null,
        company_id: form.company_id ? Number(form.company_id) : null,
        notes: form.notes || null,
      };
      return apiFetch<SiteVisit>("/api/v1/site-visits", { method: "POST", body: JSON.stringify(payload) });
    },
    onSuccess: (visit) => {
      toast.success("Site visit created"); setCreateOpen(false); setForm(EMPTY_FORM); refresh(); setSelected(visit);
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const updateVisit = useMutation({
    mutationFn: ({ id, scheduled_at, status }: { id: number; scheduled_at?: string; status?: string }) =>
      apiFetch<SiteVisit>(`/api/v1/site-visits/${id}`, { method: "PUT", body: JSON.stringify({ ...(scheduled_at ? { scheduled_at } : {}), ...(status ? { status } : {}) }) }),
    onSuccess: (visit) => { toast.success(visit.status === "cancelled" ? "Site visit cancelled" : "Site visit rescheduled"); setSelected(visit); setRescheduleOpen(false); setRescheduleAt(""); refresh(); },
    onError: (e: Error) => toast.error(e.message),
  });
  const deleteVisit = useMutation({
    mutationFn: (id: number) => apiFetch<void>(`/api/v1/site-visits/${id}`, { method: "DELETE" }),
    onSuccess: () => { toast.success("Site visit deleted"); setSelected(null); refresh(); },
    onError: (e: Error) => toast.error(e.message),
  });

  const mutateVisit = useMutation({
    mutationFn: ({ id, action, coords, feedback }: {
      id: number; action: "check-in" | "check-out"; coords?: { lat: number; lng: number; accuracy?: number };
      feedback?: { outcome?: string; feedback?: string; notes?: string; next_action?: string };
    }) => {
      const params = new URLSearchParams();
      if (coords) {
        params.set("lat", String(coords.lat)); params.set("lng", String(coords.lng));
        if (coords.accuracy != null) params.set("accuracy_m", String(coords.accuracy));
      }
      return apiFetch<SiteVisit>(`/api/v1/site-visits/${id}/${action}${params.size ? `?${params}` : ""}`, {
        method: "POST", ...(action === "check-out" ? { body: JSON.stringify(feedback || {}) } : {}),
      });
    },
    onSuccess: (visit) => { toast.success(visit.checkin_at && !visit.checkout_at ? "Check-in recorded" : "Check-out recorded"); setSelected(visit); refresh(); },
    onError: (e: Error) => toast.error(e.message),
  });

  const reverseGeocode = async (kind: "checkin" | "checkout", lat?: number | null, lng?: number | null) => {
    if (lat == null || lng == null) return;
    const key = `${kind}:${lat},${lng}`;
    if (placeNames[key] || placeLoading[key]) return;
    setPlaceLoading((p) => ({ ...p, [key]: true }));
    try {
      const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lng)}`;
      const response = await fetch(url, { headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Place lookup unavailable");
      const result = await response.json();
      setPlaceNames((p) => ({ ...p, [key]: result.display_name || "Place name unavailable" }));
    } catch {
      setPlaceNames((p) => ({ ...p, [key]: "Place name unavailable" }));
    } finally { setPlaceLoading((p) => ({ ...p, [key]: false })); }
  };

  const captureLocation = (): Promise<{ lat: number; lng: number; accuracy?: number } | undefined> =>
    new Promise((resolve) => {
      if (!navigator.geolocation) {
        toast.warning("Location services are unavailable. Recording without GPS.");
        resolve(undefined);
        return;
      }
      let done = false;
      let fallbackTimer: number | undefined;
      const finish = (fix?: { lat: number; lng: number; accuracy?: number }) => {
        if (done) return;
        done = true;
        if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
        resolve(fix);
      };
      const usePosition = (position: GeolocationPosition, approximate = false) => {
        const { latitude, longitude, accuracy } = position.coords;
        if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return false;
        const fix = { lat: latitude, lng: longitude, accuracy: Number.isFinite(accuracy) ? accuracy : undefined };
        if (fix.accuracy != null && fix.accuracy > 500) {
          toast.warning(`Location is very approximate (±${Math.round(fix.accuracy)} m); saving the available coordinates.`);
        } else if (approximate || (fix.accuracy != null && fix.accuracy > 100)) {
          toast.info(`Using available location estimate${fix.accuracy != null ? ` (±${Math.round(fix.accuracy)} m)` : ""}.`);
        }
        finish(fix);
        return true;
      };
      try {
        // Ask for a recent/cached fix first. This avoids waiting for a cold GPS lock.
        navigator.geolocation.getCurrentPosition(
          (position) => usePosition(position),
          () => {
            if (done) return;
            navigator.geolocation.getCurrentPosition(
              (position) => usePosition(position, true),
              () => { toast.warning("Could not obtain GPS quickly. Recording this action without coordinates."); finish(undefined); },
              { enableHighAccuracy: false, maximumAge: 120000, timeout: 1800 },
            );
          },
          { enableHighAccuracy: false, maximumAge: 60000, timeout: 2500 },
        );
        fallbackTimer = window.setTimeout(() => {
          if (!done) {
            toast.warning("GPS is taking too long. Recording without waiting further.");
            finish(undefined);
          }
        }, 4700);
      } catch {
        toast.warning("Could not start GPS. Recording without coordinates.");
        finish(undefined);
      }
    });

  const recordAction = async (action: "check-in" | "check-out") => {
    if (!selected) return;
    const coords = await captureLocation();
    mutateVisit.mutate({ id: selected.id, action, coords });
  };

  useEffect(() => {
    if (!selected) return;
    if (selected.checkin_lat != null && selected.checkin_lng != null) {
      void reverseGeocode("checkin", selected.checkin_lat, selected.checkin_lng);
    }
    if (selected.checkout_lat != null && selected.checkout_lng != null) {
      void reverseGeocode("checkout", selected.checkout_lat, selected.checkout_lng);
    }
  }, [selected?.id, selected?.checkin_lat, selected?.checkin_lng, selected?.checkout_lat, selected?.checkout_lng]);

  const allVisits = data?.items ?? [];
  const visits = useMemo(() => {
    const now = new Date();
    const filtered = allVisits.filter((visit) => {
      if (dateFilter === "today") {
        const d = visit.scheduled_at ? new Date(/(?:Z|[+-]\d{2}:?\d{2})$/i.test(visit.scheduled_at) ? visit.scheduled_at : `${visit.scheduled_at}Z`) : null;
        return !!d && d.toDateString() === now.toDateString();
      }
      if (dateFilter === "upcoming") {
        const d = visit.scheduled_at ? new Date(/(?:Z|[+-]\d{2}:?\d{2})$/i.test(visit.scheduled_at) ? visit.scheduled_at : `${visit.scheduled_at}Z`) : null;
        return !!d && d >= now && visit.status === "scheduled";
      }
      if (dateFilter === "past") {
        const d = visit.scheduled_at ? new Date(/(?:Z|[+-]\d{2}:?\d{2})$/i.test(visit.scheduled_at) ? visit.scheduled_at : `${visit.scheduled_at}Z`) : null;
        return !!d && d < now;
      }
      return true;
    });
    const [field, direction] = sortBy.split("_");
    filtered.sort((a, b) => {
      let result = 0;
      if (field === "title") result = (a.title || "").localeCompare(b.title || "");
      else if (field === "created") result = new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      else result = new Date(a.scheduled_at || 0).getTime() - new Date(b.scheduled_at || 0).getTime();
      return direction === "asc" ? result : -result;
    });
    return filtered;
  }, [allVisits, dateFilter, sortBy]);
  const totalFiltered = visits.length;
  const pageCount = Math.max(1, Math.ceil(totalFiltered / pageSize));
  const currentPage = Math.min(page, pageCount);
  const visibleVisits = visits.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const counts = useMemo(() => ({
    total: allVisits.length,
    scheduled: allVisits.filter((v) => v.status === "scheduled").length,
    active: allVisits.filter((v) => v.status === "arrived").length,
    completed: allVisits.filter((v) => v.status === "completed").length,
  }), [allVisits]);

  const LocationRecord = ({ label, kind, at, method, lat, lng, accuracy }: {
    label: string; kind: "checkin" | "checkout"; at?: string | null; method?: string | null;
    lat?: number | null; lng?: number | null; accuracy?: number | null;
  }) => {
    const key = `${kind}:${lat},${lng}`;
    const coords = coordsText(lat, lng);
    return <div className="rounded-lg border p-3 space-y-2">
      <div className="flex items-center justify-between gap-2"><p className="text-sm font-semibold">{label}</p><span className="text-xs rounded-full bg-muted px-2 py-1">{method || "Not recorded"}</span></div>
      <p className="text-xs text-muted-foreground">Time: {dateText(at)}</p>
      {coords ? <>
        <p className="font-mono text-xs break-all">Coordinates: {coords}</p>
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="outline" onClick={() => reverseGeocode(kind, lat, lng)} disabled={!!placeLoading[key]}>
            {placeLoading[key] ? <Loader2 className="h-3.5 w-3.5 animate-spin mr-1" /> : <MapPin className="h-3.5 w-3.5 mr-1" />}
            {placeNames[key] ? "Refresh place" : "Find place name"}
          </Button>
          <a className="text-xs text-primary inline-flex items-center gap-1" href={`https://www.google.com/maps?q=${lat},${lng}`} target="_blank" rel="noreferrer">Open map <ExternalLink className="h-3 w-3" /></a>
        </div>
        {placeNames[key] && <p className="text-xs text-muted-foreground">{placeNames[key]}</p>}
        {accuracy != null && <p className={`text-xs ${accuracy > 50 ? "text-amber-700 dark:text-amber-300" : "text-muted-foreground"}`}>Device-reported GPS accuracy: ±{Math.round(accuracy)} m{accuracy > 100 ? " (low confidence)" : accuracy > 50 ? " (approximate)" : " (good)"}</p>}
      </> : <p className="text-xs text-amber-700 dark:text-amber-300">Location unavailable — this action was recorded without GPS coordinates.</p>}
    </div>;
  };

  return <div className="space-y-6">
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div><h1 className="text-2xl font-bold tracking-tight">Site Visits</h1><p className="text-sm text-muted-foreground">Schedule visits and record check-in/check-out with separate GPS locations.</p></div>
      {activeView === "visits" && <Button onClick={() => setCreateOpen(true)}><Plus className="h-4 w-4 mr-2" /> Schedule Visit</Button>}
    </div>

    <div className="flex flex-wrap gap-2 border-b pb-3">
      <Button type="button" size="sm" variant={activeView === "visits" ? "default" : "outline"} onClick={() => setActiveView("visits")}>Site Visits</Button>
      {canReviewAttendance && <Button type="button" size="sm" variant={activeView === "reviews" ? "default" : "outline"} onClick={() => setActiveView("reviews")}><ClipboardCheck className="h-4 w-4 mr-2" />Attendance Reviews</Button>}
    </div>

    {activeView === "reviews" && canReviewAttendance ? <section className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div><h2 className="text-lg font-semibold">Site Visit Attendance Reviews</h2><p className="text-sm text-muted-foreground">Review offsite check-in evidence before the employee's attendance is finalized as Present.</p></div>
        <div className="flex items-center gap-2"><select className="h-9 rounded-md border bg-background px-3 text-sm" value={reviewFilter} onChange={(e) => setReviewFilter(e.target.value)}><option value="pending">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option><option value="all">All reviews</option></select><Button size="sm" variant="outline" onClick={() => qc.invalidateQueries({ queryKey: ["site-visit-attendance-reviews"] })}><RefreshCw className="h-4 w-4 mr-2" />Refresh</Button></div>
      </div>
      {reviewQuery.isLoading ? <div className="flex items-center justify-center rounded-xl border py-12 text-sm text-muted-foreground"><Loader2 className="mr-2 h-4 w-4 animate-spin" />Loading attendance reviews...</div> : reviewQuery.error ? <div className="rounded-xl border border-destructive/30 p-5 text-sm text-destructive">Unable to load reviews: {(reviewQuery.error as Error).message}</div> : (reviewQuery.data?.items ?? []).length === 0 ? <div className="rounded-xl border border-dashed p-10 text-center"><ClipboardCheck className="mx-auto h-8 w-8 text-muted-foreground" /><p className="mt-3 font-medium">No {reviewFilter === "all" ? "attendance" : reviewFilter} reviews found</p><p className="mt-1 text-sm text-muted-foreground">Site Visit attendance submissions will appear here after an employee checks in.</p></div> : <div className="space-y-3">{(reviewQuery.data?.items ?? []).map((item) => {
        const statusClass = item.review_status === "approved" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300" : item.review_status === "rejected" ? "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300" : "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300";
        const checkinCoords = coordsText(item.checkin_lat, item.checkin_lng);
        const checkoutCoords = coordsText(item.checkout_lat, item.checkout_lng);
        return <article key={item.site_visit_id} className="rounded-xl border bg-card p-4 space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between"><div><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold">{item.employee_name || `Employee #${item.employee_id}`}</h3><span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusClass}`}>{item.review_status}</span></div><p className="mt-1 text-sm text-muted-foreground">{item.employee_email || `Employee ID: ${item.employee_id}`} · {item.business_date || "Date unavailable"}</p><p className="mt-1 text-sm">{item.site_visit_title || `Site Visit #${item.site_visit_id}`}</p></div><span className="text-xs text-muted-foreground">Visit #{item.site_visit_id}</span></div>
          <div className="grid gap-3 sm:grid-cols-2"><div className="rounded-lg bg-muted/40 p-3"><p className="text-xs font-medium text-muted-foreground">Site Visit check-in</p><p className="mt-1 text-sm">{dateText(item.checkin_at)}</p>{checkinCoords ? <><p className="mt-1 break-all font-mono text-xs">{checkinCoords}</p><p className="mt-1 text-xs text-muted-foreground">GPS accuracy: {item.checkin_accuracy_m != null ? `±${Math.round(item.checkin_accuracy_m)} m` : "Not reported"}</p><a className="mt-2 inline-flex items-center gap-1 text-xs text-primary" href={`https://www.google.com/maps?q=${item.checkin_lat},${item.checkin_lng}`} target="_blank" rel="noreferrer">View check-in map <ExternalLink className="h-3 w-3" /></a></> : <p className="mt-1 text-xs text-amber-700 dark:text-amber-300">No GPS coordinates recorded</p>}</div>
            <div className="rounded-lg bg-muted/40 p-3"><p className="text-xs font-medium text-muted-foreground">Site Visit check-out</p><p className="mt-1 text-sm">{dateText(item.checkout_at)}</p>{checkoutCoords ? <><p className="mt-1 break-all font-mono text-xs">{checkoutCoords}</p><p className="mt-1 text-xs text-muted-foreground">GPS accuracy: {item.checkout_accuracy_m != null ? `±${Math.round(item.checkout_accuracy_m)} m` : "Not reported"}</p><a className="mt-2 inline-flex items-center gap-1 text-xs text-primary" href={`https://www.google.com/maps?q=${item.checkout_lat},${item.checkout_lng}`} target="_blank" rel="noreferrer">View check-out map <ExternalLink className="h-3 w-3" /></a></> : <p className="mt-1 text-xs text-muted-foreground">No check-out recorded yet</p>}</div></div>
          <div className="text-sm"><p><span className="text-muted-foreground">Location:</span> {item.location_name || item.location_address || "Not specified"}</p>{item.review_reason && <p className="mt-1"><span className="text-muted-foreground">Review note:</span> {item.review_reason}</p>}{item.reviewed_at && <p className="mt-1 text-xs text-muted-foreground">Reviewed {dateText(item.reviewed_at)}{item.reviewed_by ? ` · Reviewer ID ${item.reviewed_by}` : ""}</p>}</div>
          {item.review_status === "pending" && <div className="flex flex-wrap gap-2 border-t pt-3"><Button size="sm" onClick={() => { setReviewReason(""); setReviewDecision({ visitId: item.site_visit_id, decision: "approved" }); }}><Check className="mr-2 h-4 w-4" />Approve attendance</Button><Button size="sm" variant="destructive" onClick={() => { setReviewReason(""); setReviewDecision({ visitId: item.site_visit_id, decision: "rejected" }); }}><Ban className="mr-2 h-4 w-4" />Reject</Button></div>}
        </article>;
      })}</div>}
    </section> : activeView === "reviews" ? <div className="rounded-xl border p-6 text-sm text-muted-foreground">You don't have permission to review Site Visit attendance.</div> : <>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {[{ label: "Total visits", value: counts.total, icon: CalendarClock }, { label: "Scheduled", value: counts.scheduled, icon: Clock3 }, { label: "Checked in", value: counts.active, icon: Navigation }, { label: "Completed", value: counts.completed, icon: CheckCircle2 }].map((item) => <div key={item.label} className="rounded-xl border bg-card p-4"><div className="flex items-center justify-between text-muted-foreground"><span className="text-xs">{item.label}</span><item.icon className="h-4 w-4" /></div><p className="mt-2 text-2xl font-semibold">{item.value}</p></div>)}
    </div>

    <div className="rounded-xl border bg-card p-3 space-y-3">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="relative flex-1"><Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" /><Input className="pl-9" placeholder="Search title, purpose or location..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} /></div>
        <select className="h-10 rounded-md border bg-background px-3 text-sm" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="all">All statuses</option><option value="scheduled">Scheduled</option><option value="arrived">Checked in</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option>
        </select>
        <select className="h-10 rounded-md border bg-background px-3 text-sm" value={dateFilter} onChange={(e) => { setDateFilter(e.target.value); setPage(1); }}>
          <option value="all">All dates</option><option value="today">Today</option><option value="upcoming">Upcoming</option><option value="past">Past</option>
        </select>
        <select className="h-10 rounded-md border bg-background px-3 text-sm" value={sortBy} onChange={(e) => { setSortBy(e.target.value); setPage(1); }}>
          <option value="scheduled_desc">Scheduled: newest first</option><option value="scheduled_asc">Scheduled: oldest first</option><option value="created_desc">Created: newest first</option><option value="created_asc">Created: oldest first</option><option value="title_asc">Title: A to Z</option><option value="title_desc">Title: Z to A</option>
        </select>
        <Button type="button" variant="outline" onClick={() => { setSearch(""); setStatusFilter("all"); setDateFilter("all"); setSortBy("scheduled_desc"); setPage(1); }}>Clear filters</Button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground"><span>Showing {totalFiltered ? (currentPage - 1) * pageSize + 1 : 0}–{Math.min(currentPage * pageSize, totalFiltered)} of {totalFiltered} visits</span><div className="flex items-center gap-2"><span>Rows</span><select className="h-8 rounded-md border bg-background px-2" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}><option value={10}>10</option><option value={20}>20</option><option value={50}>50</option></select></div></div>
    </div>

    {isLoading ? <div className="flex items-center justify-center py-16 text-muted-foreground"><Loader2 className="h-5 w-5 animate-spin mr-2" />Loading site visits...</div> : error ? <div className="rounded-xl border border-destructive/30 p-6 text-sm text-destructive">Unable to load site visits: {(error as Error).message}</div> : visits.length === 0 ? <div className="rounded-xl border border-dashed p-12 text-center"><CalendarClock className="mx-auto h-8 w-8 text-muted-foreground" /><p className="mt-3 font-medium">No site visits found</p><p className="mt-1 text-sm text-muted-foreground">Schedule a visit to get started.</p></div> :
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{visibleVisits.map((visit) => <button key={visit.id} type="button" onClick={() => setSelected(visit)} className="rounded-xl border bg-card p-4 text-left transition hover:border-primary/50 hover:shadow-sm">
        <div className="flex items-start justify-between gap-2"><div className="min-w-0"><p className="font-semibold truncate">{visit.title || `Site Visit #${visit.id}`}</p><p className="mt-1 text-xs text-muted-foreground">Visit #{visit.id}{visit.industry_key ? ` · ${visit.industry_key}` : ""}</p></div><span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium capitalize ${STATUS_STYLE[visit.status] || "bg-muted text-muted-foreground"}`}>{visit.status.replace("_", " ")}</span></div>
        <div className="mt-4 space-y-2 text-sm"><p className="flex items-center gap-2 text-muted-foreground"><CalendarClock className="h-4 w-4" />{dateText(visit.scheduled_at)}</p><p className="flex items-center gap-2 text-muted-foreground"><MapPin className="h-4 w-4" />{visit.location_name || visit.location_address || "Location not specified"}</p><p className="flex items-center gap-2 text-muted-foreground"><UserRound className="h-4 w-4" />Assignee ID: {visit.assigned_to_id ?? "Unassigned"}</p></div>
        <div className="mt-4 flex items-center justify-between border-t pt-3 text-xs text-muted-foreground"><span>{visit.checkin_at ? "Checked in" : "Not checked in"}</span><span>{visit.checkout_at ? "Checked out" : visit.checkin_at ? "Checkout pending" : "Open details"}</span></div>
      </button>)}</div>}
    {!isLoading && !error && totalFiltered > 0 && <div className="flex items-center justify-end gap-2"><Button variant="outline" size="sm" disabled={currentPage <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}><ChevronLeft className="h-4 w-4 mr-1" />Previous</Button><span className="text-sm text-muted-foreground">Page {currentPage} of {pageCount}</span><Button variant="outline" size="sm" disabled={currentPage >= pageCount} onClick={() => setPage((p) => Math.min(pageCount, p + 1))}>Next<ChevronRight className="h-4 w-4 ml-1" /></Button></div>}

    <Dialog open={createOpen} onOpenChange={setCreateOpen}><DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl"><DialogHeader><DialogTitle>Schedule Site Visit</DialogTitle><DialogDescription>Create a shared CRM visit record.</DialogDescription></DialogHeader>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5 sm:col-span-2"><Label>Visit title *</Label><Input value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} placeholder="e.g. Client location visit" /></div>
        <div className="space-y-1.5"><Label>Purpose</Label><Input value={form.purpose} onChange={(e) => setForm((p) => ({ ...p, purpose: e.target.value }))} placeholder="Meeting / inspection / follow-up" /></div>
        <div className="space-y-1.5"><Label>Scheduled at</Label><Input type="datetime-local" value={form.scheduled_at} onChange={(e) => setForm((p) => ({ ...p, scheduled_at: e.target.value }))} /></div>
        <div className="space-y-1.5"><Label>Duration (minutes)</Label><Input type="number" min="1" value={form.duration_minutes} onChange={(e) => setForm((p) => ({ ...p, duration_minutes: e.target.value }))} /></div>
        <div className="space-y-1.5"><Label>Lead ID</Label><Input type="number" min="1" value={form.lead_id} onChange={(e) => setForm((p) => ({ ...p, lead_id: e.target.value }))} /></div>
        <div className="space-y-1.5"><Label>Contact ID</Label><Input type="number" min="1" value={form.contact_id} onChange={(e) => setForm((p) => ({ ...p, contact_id: e.target.value }))} /></div>
        <div className="space-y-1.5"><Label>Company ID</Label><Input type="number" min="1" value={form.company_id} onChange={(e) => setForm((p) => ({ ...p, company_id: e.target.value }))} /></div>
        <div className="space-y-1.5"><Label>Location name</Label><Input value={form.location_name} onChange={(e) => setForm((p) => ({ ...p, location_name: e.target.value }))} /></div>
        <div className="space-y-1.5"><Label>Address</Label><Input value={form.location_address} onChange={(e) => setForm((p) => ({ ...p, location_address: e.target.value }))} /></div>
        <div className="space-y-1.5 sm:col-span-2"><Label>Meeting point / directions</Label><Input value={form.meeting_point} onChange={(e) => setForm((p) => ({ ...p, meeting_point: e.target.value }))} /></div>
        <div className="space-y-1.5 sm:col-span-2"><Label>Notes</Label><Textarea value={form.notes} onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))} /></div>
      </div>
      <DialogFooter><Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button><Button onClick={() => createVisit.mutate()} disabled={createVisit.isPending}>{createVisit.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Create visit</Button></DialogFooter>
    </DialogContent></Dialog>

    <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}><DialogContent className="right-0 top-0 left-auto h-[100dvh] max-h-[100dvh] w-full translate-x-0 translate-y-0 rounded-none border-l sm:max-w-xl overflow-y-auto">
      {selected && <><DialogHeader><div className="flex items-start justify-between gap-3"><div><DialogTitle>{selected.title || `Site Visit #${selected.id}`}</DialogTitle><DialogDescription>Visit #{selected.id} · Created {dateText(selected.created_at)}</DialogDescription></div><span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${STATUS_STYLE[selected.status] || "bg-muted"}`}>{selected.status.replace("_", " ")}</span></div></DialogHeader>
        <div className="space-y-4 pb-4">
          <section className="grid grid-cols-2 gap-3 text-sm"><div><p className="text-xs text-muted-foreground">Scheduled</p><p className="mt-1">{dateText(selected.scheduled_at)}</p></div><div><p className="text-xs text-muted-foreground">Duration</p><p className="mt-1">{selected.duration_minutes ? `${selected.duration_minutes} minutes` : "—"}</p></div><div><p className="text-xs text-muted-foreground">Purpose</p><p className="mt-1">{selected.purpose || "—"}</p></div><div><p className="text-xs text-muted-foreground">Assigned user ID</p><p className="mt-1">{selected.assigned_to_id ?? "—"}</p></div><div className="col-span-2"><p className="text-xs text-muted-foreground">Location</p><p className="mt-1">{selected.location_name || "—"}</p><p className="text-sm text-muted-foreground">{selected.location_address || ""}</p>{selected.meeting_point && <p className="mt-1 text-sm">Meeting point: {selected.meeting_point}</p>}</div></section>
          <div className="grid gap-3"><LocationRecord label="Check-in location" kind="checkin" at={selected.checkin_at} method={selected.checkin_method} lat={selected.checkin_lat} lng={selected.checkin_lng} accuracy={selected.checkin_accuracy_m} /><LocationRecord label="Check-out location" kind="checkout" at={selected.checkout_at} method={selected.checkout_method} lat={selected.checkout_lat} lng={selected.checkout_lng} accuracy={selected.checkout_accuracy_m} /></div>
          {(selected.notes || selected.feedback || selected.outcome || selected.next_action) && <section className="rounded-lg border p-3 space-y-2"><p className="text-sm font-semibold">Visit notes</p>{selected.outcome && <p className="text-sm">Outcome: {selected.outcome}</p>}{selected.feedback && <p className="text-sm whitespace-pre-wrap">{selected.feedback}</p>}{selected.notes && <p className="text-sm whitespace-pre-wrap">{selected.notes}</p>}{selected.next_action && <p className="text-sm">Next action: {selected.next_action}</p>}</section>}
          <div className="flex flex-wrap gap-2 border-t pt-4">
            {!selected.checkin_at && selected.status === "scheduled" && <Button onClick={() => recordAction("check-in")} disabled={mutateVisit.isPending}><LocateFixed className="h-4 w-4 mr-2" />Check in</Button>}
            {selected.checkin_at && !selected.checkout_at && selected.status !== "cancelled" && <Button onClick={() => recordAction("check-out")} disabled={mutateVisit.isPending}><CheckCircle2 className="h-4 w-4 mr-2" />Check out</Button>}
            {mutateVisit.isPending && <span className="inline-flex items-center text-xs text-muted-foreground"><Loader2 className="h-4 w-4 mr-2 animate-spin" />Saving visit action...</span>}
          </div>
          <div className="flex flex-wrap gap-2 border-t pt-3">
            {selected.status === "scheduled" && <Button variant="outline" onClick={() => { setRescheduleAt(selected.scheduled_at ? new Date(/(?:Z|[+-]\d{2}:?\d{2})$/i.test(selected.scheduled_at) ? selected.scheduled_at : `${selected.scheduled_at}Z`).toISOString().slice(0,16) : ""); setRescheduleOpen(true); }}><RefreshCw className="h-4 w-4 mr-2" />Reschedule</Button>}
            {selected.status === "scheduled" && <Button variant="outline" onClick={() => updateVisit.mutate({ id: selected.id, status: "cancelled" })} disabled={updateVisit.isPending}><XCircle className="h-4 w-4 mr-2" />Cancel visit</Button>}
            {selected.status !== "arrived" && <Button variant="destructive" onClick={() => { if (window.confirm("Permanently delete this site visit?")) deleteVisit.mutate(selected.id); }} disabled={deleteVisit.isPending}><Trash2 className="h-4 w-4 mr-2" />Delete</Button>}
          </div>
          <p className="text-xs text-muted-foreground">GPS is requested briefly. If the device cannot provide a fix within a few seconds, the visit action is recorded without coordinates rather than keeping you waiting.</p>
        </div>
      </>}
    </DialogContent></Dialog>

    <Dialog open={rescheduleOpen} onOpenChange={setRescheduleOpen}><DialogContent className="sm:max-w-md"><DialogHeader><DialogTitle>Reschedule site visit</DialogTitle><DialogDescription>Choose a new date and time for this visit.</DialogDescription></DialogHeader><div className="space-y-1.5"><Label>New date and time</Label><Input type="datetime-local" value={rescheduleAt} onChange={(e) => setRescheduleAt(e.target.value)} /></div><DialogFooter><Button variant="outline" onClick={() => setRescheduleOpen(false)}>Cancel</Button><Button onClick={() => { if (!selected || !rescheduleAt) return toast.error("Choose a new date and time."); if (new Date(rescheduleAt).getTime() < Date.now() - 60000) return toast.error("Choose a future date and time."); updateVisit.mutate({ id: selected.id, scheduled_at: new Date(rescheduleAt).toISOString() }); }} disabled={updateVisit.isPending || !rescheduleAt}>{updateVisit.isPending ? "Saving…" : "Save new time"}</Button></DialogFooter></DialogContent></Dialog>
    </>}
    <Dialog open={!!reviewDecision} onOpenChange={(open) => !open && setReviewDecision(null)}><DialogContent className="sm:max-w-md"><DialogHeader><DialogTitle>{reviewDecision?.decision === "approved" ? "Approve Site Visit attendance" : "Reject Site Visit attendance"}</DialogTitle><DialogDescription>{reviewDecision?.decision === "approved" ? "Confirm that the employee attended the offsite visit. Their attendance day will be marked Present." : "Reject this offsite attendance submission. Add a reason to help the employee understand the decision."}</DialogDescription></DialogHeader><div className="space-y-1.5"><Label>{reviewDecision?.decision === "rejected" ? "Reason (recommended)" : "Review note (optional)"}</Label><Textarea value={reviewReason} onChange={(e) => setReviewReason(e.target.value)} placeholder="Enter your review note..." maxLength={500} /></div><DialogFooter><Button variant="outline" onClick={() => setReviewDecision(null)}>Cancel</Button><Button variant={reviewDecision?.decision === "rejected" ? "destructive" : "default"} disabled={!reviewDecision || reviewMutation.isPending} onClick={() => reviewDecision && reviewMutation.mutate({ visitId: reviewDecision.visitId, decision: reviewDecision.decision, reason: reviewReason })}>{reviewMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : reviewDecision?.decision === "approved" ? <Check className="mr-2 h-4 w-4" /> : <Ban className="mr-2 h-4 w-4" />}{reviewDecision?.decision === "approved" ? "Confirm approval" : "Confirm rejection"}</Button></DialogFooter></DialogContent></Dialog>
  </div>;
}
