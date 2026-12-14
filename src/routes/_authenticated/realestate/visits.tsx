/**
 * VisitFlow — schedule, manage and complete Real Estate site visits.
 * Uses the existing Real Estate API contracts and shared UI components.
 */

import { defineRoute } from "@/lib/router-compat";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@/lib/react-data-client";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  LogOut,
  MapPin,
  MessageCircle,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  ChevronLeft,
  ChevronRight,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import {
  listSiteVisits,
  createSiteVisit,
  updateSiteVisit,
  checkInVisit,
  checkOutVisit,
  submitVisitFeedback,
  deleteSiteVisit,
  listLeads,
  listProperties,
  type Client,
  type Property,
  type SiteVisit,
  type SiteVisitListParams,
} from "@/lib/realestate.functions";
import { waLink } from "@/lib/re-data";

export const Route = defineRoute("/_authenticated/realestate/visits")({
  head: () => ({ meta: [{ title: "Site Visits | Real Estate CRM" }] }),
  component: VisitsPage,
});

type VisitForm = {
  client_id: string;
  property_id: string;
  scheduled_at: string;
  agent_name: string;
  meeting_point: string;
};

type VisitWithDetails = SiteVisit & {
  agent_name?: string | null;
  meeting_point?: string | null;
  checkin_method?: string | null;
};

const emptyForm: VisitForm = {
  client_id: "",
  property_id: "",
  scheduled_at: "",
  agent_name: "",
  meeting_point: "",
};

const statusOptions = ["Scheduled", "Arrived", "Completed", "Cancelled", "No Show"];

// The Real Estate API stores timestamps as naive UTC. Mark naive API values
// as UTC before parsing; otherwise browsers incorrectly interpret them as IST.
function parseApiDate(value?: string | null): Date | null {
  if (!value) return null;
  const hasTimezone = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(value);
  const date = new Date(hasTimezone ? value : `${value}Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function toLocalDateTime(value?: string | null) {
  const date = parseApiDate(value);
  if (!date) return "";
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

function formatDateTime(value?: string | null) {
  const date = parseApiDate(value);
  return !date
    ? "Not scheduled"
    : date.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
}

function statusVariant(status: string): "default" | "secondary" | "outline" | "destructive" {
  if (status === "Completed") return "default";
  if (status === "Cancelled" || status === "No Show") return "destructive";
  if (status === "Arrived") return "secondary";
  return "outline";
}

function VisitsPage() {
  const qc = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [form, setForm] = useState<VisitForm>(emptyForm);
  const [feedbackVisit, setFeedbackVisit] = useState<VisitWithDetails | null>(null);
  const [selectedVisit, setSelectedVisit] = useState<VisitWithDetails | null>(null);
  const [checkinPlace, setCheckinPlace] = useState<string>("");
  const [checkoutPlace, setCheckoutPlace] = useState<string>("");
  const [feedback, setFeedback] = useState({
    interest: "3",
    notes: "",
    next_action: "",
    rejection_reason: "",
  });
  const [rescheduleVisit, setRescheduleVisit] = useState<VisitWithDetails | null>(null);
  const [rescheduleAt, setRescheduleAt] = useState("");
  const [deleteVisit, setDeleteVisit] = useState<VisitWithDetails | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const resolvePlace = async (lat?: number | string | null, lng?: number | string | null) => {
      if (lat == null || lng == null || lat === "" || lng === "") return "";
      const latitude = Number(lat);
      const longitude = Number(lng);
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return "";
      try {
        const params = new URLSearchParams({
          format: "jsonv2",
          lat: String(latitude),
          lon: String(longitude),
          zoom: "18",
          addressdetails: "1",
        });
        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?${params.toString()}`, {
          headers: { Accept: "application/json" },
        });
        if (!response.ok) return "";
        const data = await response.json();
        return typeof data?.display_name === "string" ? data.display_name : "";
      } catch {
        return "";
      }
    };

    setCheckinPlace("");
    setCheckoutPlace("");
    if (selectedVisit) {
      Promise.all([
        resolvePlace((selectedVisit as any).lat, (selectedVisit as any).lng),
        resolvePlace((selectedVisit as any).checkout_lat, (selectedVisit as any).checkout_lng),
      ]).then(([checkin, checkout]) => {
        if (!cancelled) {
          setCheckinPlace(checkin);
          setCheckoutPlace(checkout);
        }
      });
    }
    return () => { cancelled = true; };
  }, [selectedVisit?.id, (selectedVisit as any)?.lat, (selectedVisit as any)?.lng, (selectedVisit as any)?.checkout_lat, (selectedVisit as any)?.checkout_lng]);

  // The URL is the source of truth for every listing filter and page setting.
  const search = searchParams.get("search") ?? "";
  const statusFilter = searchParams.get("status") ?? "all";
  const dateFilter = searchParams.get("date") ?? "all";
  const interestFilter = searchParams.get("interest") ?? "all";
  const agentFilter = searchParams.get("agent") ?? "all";
  const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);
  const pageSizeNumber = Number(searchParams.get("page_size") ?? "10");
  const pageSize = [10, 20, 50].includes(pageSizeNumber) ? pageSizeNumber : 10;
  const sortByParam = searchParams.get("sort_by") ?? "scheduled_at";
  const sortOrderParam = searchParams.get("sort_order") ?? "desc";
  const sortBy = `${sortByParam}_${sortOrderParam}`;

  const updateUrl = (changes: Record<string, string | null>, resetPage = true, replace = false) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(changes).forEach(([key, value]) => {
      if (value === null || value.trim() === "") next.delete(key);
      else next.set(key, value);
    });
    if (resetPage) next.set("page", "1");
    setSearchParams(next, { replace });
  };

  const dateBounds = useMemo(() => {
    const now = new Date();
    if (dateFilter === "today") {
      const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      return { scheduled_from: start.toISOString(), scheduled_to: end.toISOString() };
    }
    if (dateFilter === "past") return { scheduled_to: now.toISOString() };
    return {};
  }, [dateFilter]);

  const visitParams: SiteVisitListParams = {
    page,
    page_size: pageSize,
    search: search.trim() || undefined,
    status: statusFilter === "all" ? undefined : statusFilter,
    agent_name: agentFilter === "all" ? undefined : agentFilter,
    interest: interestFilter === "all" ? undefined : Number(interestFilter),
    ...dateBounds,
    upcoming_only: dateFilter === "upcoming" ? true : undefined,
    sort_by: (sortByParam === "scheduled_at" || sortByParam === "created_at" || sortByParam === "interest" || sortByParam === "customer" || sortByParam === "property") ? sortByParam : "scheduled_at",
    sort_order: sortOrderParam === "asc" ? "asc" : "desc",
  };

  const visitsQuery = useQuery({
    queryKey: ["re-visits", visitParams],
    queryFn: () => listSiteVisits(visitParams),
  });
  const leadsQuery = useQuery({
    queryKey: ["re-leads"],
    queryFn: () => listLeads(),
  });
  const propertiesQuery = useQuery({
    queryKey: ["re-properties", "site-visits"],
    queryFn: () => listProperties({ page: 1, page_size: 100 }),
  });

  const visits = (visitsQuery.data?.items ?? []) as VisitWithDetails[];
  const visitMeta = visitsQuery.data?.meta;
  const leads = (leadsQuery.data ?? []) as Client[];
  const properties = (propertiesQuery.data?.items ?? []) as Property[];

  const leadById = useMemo(() => new Map(leads.map((lead) => [lead.id, lead])), [leads]);
  const propertyById = useMemo(
    () => new Map(properties.map((property) => [property.id, property])),
    [properties],
  );

  // KPI values reflect the currently loaded server page; aggregate KPI endpoints are not part of this API response.
  const todayKey = new Date().toDateString();
  const todayCount = visits.filter((visit) => {
    const scheduled = parseApiDate(visit.scheduled_at);
    return scheduled?.toDateString() === todayKey;
  }).length;
  const scheduledCount = visits.filter((visit) => visit.status === "Scheduled").length;
  const arrivedCount = visits.filter((visit) => visit.status === "Arrived").length;
  const completedCount = visits.filter((visit) => visit.status === "Completed").length;

  const availableAgents = visitMeta?.available_agents ?? [];
  const totalVisits = visitMeta?.total_items ?? 0;
  const pageCount = Math.max(1, visitMeta?.total_pages ?? 1);
  const currentPage = Math.min(page, pageCount);
  const paginatedVisits = visits;
  const firstVisibleVisit = totalVisits === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const lastVisibleVisit = Math.min(currentPage * pageSize, totalVisits);

  // Keep an invalid page from remaining in a shared URL after data changes.
  useEffect(() => {
    if (visitMeta && page > pageCount) {
      const next = new URLSearchParams(searchParams);
      next.set("page", String(pageCount));
      setSearchParams(next, { replace: true });
    }
  }, [visitMeta, page, pageCount, searchParams, setSearchParams]);

  const clearVisitFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const refreshVisits = () => qc.invalidateQueries({ queryKey: ["re-visits"] });

  const schedule = async () => {
    if (!form.client_id) return toast.error("Select a customer first.");
    if (!form.scheduled_at) return toast.error("Choose the visit date and time.");
    if (new Date(form.scheduled_at).getTime() < Date.now() - 60000) {
      return toast.error("The visit date and time must be in the future.");
    }

    setSaving(true);
    try {
      await createSiteVisit({
        client_id: Number(form.client_id),
        property_id: form.property_id ? Number(form.property_id) : null,
        scheduled_at: new Date(form.scheduled_at).toISOString(),
        agent_name: form.agent_name.trim() || null,
        meeting_point: form.meeting_point.trim() || null,
      } as Partial<SiteVisit>);
      toast.success("Site visit scheduled.");
      setScheduleOpen(false);
      setForm(emptyForm);
      refreshVisits();
    } catch (error: any) {
      toast.error(error?.message || "Could not schedule the site visit.");
    } finally {
      setSaving(false);
    }
  };

  const saveReschedule = async () => {
    if (!rescheduleVisit || !rescheduleAt) return toast.error("Choose a new date and time.");
    if (new Date(rescheduleAt).getTime() < Date.now() - 60000) {
      return toast.error("The new date and time must be in the future.");
    }
    setSaving(true);
    try {
      await updateSiteVisit(rescheduleVisit.id, {
        scheduled_at: new Date(rescheduleAt).toISOString(),
      });
      toast.success("Visit rescheduled.");
      setRescheduleVisit(null);
      setRescheduleAt("");
      refreshVisits();
    } catch (error: any) {
      toast.error(error?.message || "Could not reschedule the visit.");
    } finally {
      setSaving(false);
    }
  };

  const cancelVisit = async (visit: VisitWithDetails) => {
    if (!window.confirm("Cancel this site visit?")) return;
    try {
      await updateSiteVisit(visit.id, { status: "Cancelled" });
      toast.success("Site visit cancelled.");
      refreshVisits();
    } catch (error: any) {
      toast.error(error?.message || "Could not cancel the visit.");
    }
  };

  const confirmDeleteVisit = async () => {
    if (!deleteVisit) return;
    setDeleting(true);
    try {
      await deleteSiteVisit(deleteVisit.id);
      toast.success("Site visit permanently deleted.");
      setDeleteVisit(null);
      refreshVisits();
    } catch (error: any) {
      toast.error(error?.message || "Could not delete the site visit.");
    } finally {
      setDeleting(false);
    }
  };

  const captureVisitLocation = (): Promise<{ lat: number; lng: number; accuracy: number } | undefined> =>
    new Promise((resolve) => {
      if (!navigator.geolocation) {
        toast.warning("Location services are unavailable. The visit action will be recorded without GPS.");
        resolve(undefined);
        return;
      }
      let finished = false;
      let fallbackStarted = false;
      let timer: number | undefined;
      const finish = (fix?: { lat: number; lng: number; accuracy: number }) => {
        if (finished) return;
        finished = true;
        if (timer !== undefined) window.clearTimeout(timer);
        resolve(fix);
      };
      const accept = (position: GeolocationPosition, approximate = false) => {
        if (finished) return false;
        const { latitude, longitude, accuracy } = position.coords;
        if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return false;
        const fix = { lat: latitude, lng: longitude, accuracy: Number.isFinite(accuracy) ? accuracy : 0 };
        if (approximate || fix.accuracy > 100) {
          toast.info(`Using the available location estimate (±${Math.round(fix.accuracy)} m).`);
        }
        finish(fix);
        return true;
      };
      const fallback = () => {
        if (finished || fallbackStarted) return;
        fallbackStarted = true;
        navigator.geolocation.getCurrentPosition(
          (position) => accept(position, true),
          () => {
            toast.warning("GPS could not provide a location quickly. Recording the visit action without coordinates.");
            finish(undefined);
          },
          { enableHighAccuracy: false, maximumAge: 120000, timeout: 1800 },
        );
      };
      try {
        // Use the device's recent fused/network location first; don't wait for a 20–25s GPS watch.
        navigator.geolocation.getCurrentPosition(
          (position) => accept(position),
          () => fallback(),
          { enableHighAccuracy: false, maximumAge: 60000, timeout: 2500 },
        );
        timer = window.setTimeout(() => {
          if (!finished && !fallbackStarted) fallback();
        }, 2600);
        // Hard stop: never leave check-in/check-out waiting on GPS indefinitely.
        window.setTimeout(() => {
          if (!finished) {
            toast.warning("Location lookup timed out. Recording the visit action without GPS.");
            finish(undefined);
          }
        }, 4800);
      } catch {
        toast.warning("Could not start location services. Recording without GPS.");
        finish(undefined);
      }
    });

  const doCheckIn = async (visit: VisitWithDetails) => {
    const location = await captureVisitLocation();
    try {
      await checkInVisit(visit.id, location?.lat, location?.lng);
      toast.success(location ? "GPS check-in recorded." : "Manual check-in recorded.");
      refreshVisits();
    } catch (error: any) {
      toast.error(error?.message || "Could not check in to this visit.");
    }
  };

  const doCheckOut = async (visit: VisitWithDetails) => {
    const location = await captureVisitLocation();
    try {
      await checkOutVisit(visit.id, location?.lat, location?.lng);
      toast.success(location ? "GPS check-out recorded." : "Manual check-out recorded.");
      refreshVisits();
    } catch (error: any) {
      toast.error(error?.message || "Could not check out of this visit.");
    }
  };

  const openFeedback = (visit: VisitWithDetails) => {
    setFeedbackVisit(visit);
    setFeedback({ interest: "3", notes: visit.notes ?? "", next_action: visit.next_action ?? "", rejection_reason: "" });
  };

  const saveFeedback = async () => {
    if (!feedbackVisit) return;
    const interest = Number(feedback.interest);
    if (!Number.isInteger(interest) || interest < 1 || interest > 5) {
      return toast.error("Choose an interest rating from 1 to 5.");
    }
    if (interest <= 2 && !feedback.rejection_reason.trim()) {
      return toast.error("Add a reason when the customer is not interested.");
    }

    setSaving(true);
    try {
      await submitVisitFeedback(feedbackVisit.id, {
        interest,
        notes: feedback.notes.trim() || null,
        next_action: feedback.next_action.trim() || null,
        feedback: feedback.rejection_reason.trim()
          ? { rejection_reason: feedback.rejection_reason.trim() }
          : {},
      });
      toast.success("Visit feedback saved and visit marked completed.");
      setFeedbackVisit(null);
      refreshVisits();
    } catch (error: any) {
      toast.error(error?.message || "Could not save visit feedback.");
    } finally {
      setSaving(false);
    }
  };

  const sendReminder = (visit: VisitWithDetails) => {
    const lead = leadById.get(visit.client_id ?? -1);
    const phone = lead?.whatsapp || lead?.phone;
    if (!phone) return toast.error("This customer has no phone or WhatsApp number.");
    const firstName = lead?.full_name?.trim().split(/\s+/)[0] || "there";
    const when = formatDateTime(visit.scheduled_at);
    const property = propertyById.get(visit.property_id ?? -1);
    const propertyText = property?.title ? ` for ${property.title}` : "";
    window.open(
      waLink(phone, `Hi ${firstName}, this is a reminder for your property visit${propertyText} on ${when}. Please let us know if you need to reschedule.`),
      "_blank",
      "noopener,noreferrer",
    );
  };

  const isLoading = visitsQuery.isLoading || leadsQuery.isLoading || propertiesQuery.isLoading;
  const hasError = visitsQuery.isError || leadsQuery.isError || propertiesQuery.isError;

  return (
    <div className="p-4 md:p-6 space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold">Site Visits</h1>
          <p className="text-sm text-muted-foreground">Schedule property tours, coordinate agents and capture customer feedback.</p>
        </div>
        <Button onClick={() => { setForm(emptyForm); setScheduleOpen(true); }}>
          <Plus className="h-4 w-4 mr-2" />Schedule visit
        </Button>
      </div>

      <div className="grid gap-3 grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Today (this page)", value: todayCount, icon: CalendarDays },
          { label: "Scheduled (this page)", value: scheduledCount, icon: Clock3 },
          { label: "In progress (this page)", value: arrivedCount, icon: MapPin },
          { label: "Completed (this page)", value: completedCount, icon: CheckCircle2 },
        ].map(({ label, value, icon: Icon }) => (
          <Card key={label}>
            <CardContent className="p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="text-2xl font-semibold tabular-nums">{value}</p>
              </div>
              <div className="rounded-md bg-muted p-2"><Icon className="h-5 w-5 text-muted-foreground" /></div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle className="text-base">Visit schedule</CardTitle>
              <p className="text-xs text-muted-foreground mt-1">Track appointments, attendance and post-visit outcomes.</p>
            </div>
            <div className="flex flex-col gap-2 w-full md:max-w-4xl">
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative min-w-0 sm:flex-1">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input value={search} onChange={(event) => updateUrl({ search: event.target.value }, true, true)} placeholder="Search customer, property, agent, reason" className="pl-9" />
                </div>
                <Select value={statusFilter} onValueChange={(value) => updateUrl({ status: value === "all" ? null : value })}>
                  <SelectTrigger className="sm:w-40"><SelectValue placeholder="All statuses" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All statuses</SelectItem>
                    {statusOptions.map((status) => <SelectItem key={status} value={status}>{status}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Select value={dateFilter} onValueChange={(value) => updateUrl({ date: value === "all" ? null : value })}>
                  <SelectTrigger className="sm:w-36"><SelectValue placeholder="Any date" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any date</SelectItem>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="upcoming">Upcoming</SelectItem>
                    <SelectItem value="past">Past visits</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Select value={agentFilter} onValueChange={(value) => updateUrl({ agent: value === "all" ? null : value })}>
                  <SelectTrigger className="sm:w-44"><SelectValue placeholder="All agents" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All agents</SelectItem>
                    {availableAgents.map((agent) => <SelectItem key={agent} value={agent}>{agent}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Select value={interestFilter} onValueChange={(value) => updateUrl({ interest: value === "all" ? null : value })}>
                  <SelectTrigger className="sm:w-40"><SelectValue placeholder="Any rating" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any rating</SelectItem>
                    {[5, 4, 3, 2, 1].map((rating) => <SelectItem key={rating} value={String(rating)}>{rating} / 5 interest</SelectItem>)}
                  </SelectContent>
                </Select>
                <Select value={sortBy} onValueChange={(value) => { const sort_order = value.endsWith("_asc") ? "asc" : "desc"; const sort_by = value.slice(0, -(sort_order.length + 1)); updateUrl({ sort_by, sort_order }); }}>
                  <SelectTrigger className="sm:w-48"><SelectValue placeholder="Sort visits" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="scheduled_at_desc">Scheduled: newest first</SelectItem>
                    <SelectItem value="scheduled_at_asc">Scheduled: oldest first</SelectItem>
                    <SelectItem value="created_at_desc">Created: newest first</SelectItem>
                    <SelectItem value="created_at_asc">Created: oldest first</SelectItem>
                    <SelectItem value="interest_desc">Interest: highest first</SelectItem>
                    <SelectItem value="interest_asc">Interest: lowest first</SelectItem>
                    <SelectItem value="customer_asc">Customer: A–Z</SelectItem>
                    <SelectItem value="customer_desc">Customer: Z–A</SelectItem>
                    <SelectItem value="property_asc">Property: A–Z</SelectItem>
                  </SelectContent>
                </Select>
                <Button type="button" variant="ghost" onClick={clearVisitFilters}>Clear filters</Button>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {isLoading && <p className="text-sm text-muted-foreground py-6 text-center">Loading site visits…</p>}
          {!isLoading && hasError && (
            <div className="py-6 text-center space-y-2">
              <p className="text-sm text-destructive">Could not load all site visit information.</p>
              <Button size="sm" variant="outline" onClick={() => { visitsQuery.refetch(); leadsQuery.refetch(); propertiesQuery.refetch(); }}>
                <RefreshCw className="h-4 w-4 mr-2" />Try again
              </Button>
            </div>
          )}
          {!isLoading && !hasError && totalVisits === 0 && (
            <div className="py-10 text-center space-y-2">
              <CalendarDays className="h-8 w-8 mx-auto text-muted-foreground" />
              <p className="text-sm font-medium">No visits found</p>
              <p className="text-xs text-muted-foreground">Schedule a visit or adjust your search and status filters.</p>
            </div>
          )}

          {!isLoading && !hasError && paginatedVisits.map((visit) => {
            const lead = leadById.get(visit.client_id ?? -1);
            const property = propertyById.get(visit.property_id ?? -1);
            const canManageScheduled = visit.status === "Scheduled" && !visit.checkin_at;
            const canCheckIn = visit.status === "Scheduled" && !visit.checkin_at;
            const canCheckOut = Boolean(visit.checkin_at && !visit.checkout_at && visit.status !== "Completed");
            const canFeedback = Boolean(visit.checkout_at && visit.status !== "Completed" && visit.status !== "Cancelled");

            return (
              <div
                key={visit.id}
                role="button"
                tabIndex={0}
                aria-label={`View details for visit ${visit.id}`}
                onClick={() => setSelectedVisit(visit)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedVisit(visit);
                  }
                }}
                className="rounded-lg border p-3 md:p-4 space-y-3 cursor-pointer hover:bg-muted/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="flex flex-col gap-3 lg:flex-row lg:items-start">
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-medium">{lead?.full_name || "Customer not available"}</p>
                      <Badge variant={statusVariant(visit.status)}>{visit.status}</Badge>
                      {visit.interest != null && <Badge variant="outline">Interest {visit.interest}/5</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground">{lead?.phone || lead?.email || "No customer contact"}</p>
                    <p className="text-sm">{property?.title || "No property linked"}{property?.location ? ` · ${property.location}` : ""}{property?.city ? `, ${property.city}` : ""}</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground pt-1">
                      <span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" />{formatDateTime(visit.scheduled_at)}</span>
                      {visit.agent_name && <span>Agent: {visit.agent_name}</span>}
                      {visit.meeting_point && <span>Meeting point: {visit.meeting_point}</span>}
                    </div>
                  </div>
                  <div
                    className="flex flex-wrap gap-1 lg:justify-end"
                    onClick={(event) => event.stopPropagation()}
                    onKeyDown={(event) => event.stopPropagation()}
                  >
                    {visit.status === "Scheduled" && (
                      <Button size="sm" variant="ghost" onClick={() => sendReminder(visit)}>
                        <MessageCircle className="h-3.5 w-3.5 mr-1" />Remind
                      </Button>
                    )}
                    {canManageScheduled && (
                      <Button size="sm" variant="outline" onClick={() => { setRescheduleVisit(visit); setRescheduleAt(toLocalDateTime(visit.scheduled_at)); }}>
                        <RefreshCw className="h-3.5 w-3.5 mr-1" />Reschedule
                      </Button>
                    )}
                    {canCheckIn && (
                      <Button size="sm" variant="outline" onClick={() => doCheckIn(visit)}>
                        <MapPin className="h-3.5 w-3.5 mr-1" />Check in
                      </Button>
                    )}
                    {canCheckOut && (
                      <Button size="sm" variant="outline" onClick={() => doCheckOut(visit)}>
                        <LogOut className="h-3.5 w-3.5 mr-1" />Check out
                      </Button>
                    )}
                    {canFeedback && <Button size="sm" onClick={() => openFeedback(visit)}>Add feedback</Button>}
                    {canManageScheduled && (
                      <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => cancelVisit(visit)}>
                        <XCircle className="h-3.5 w-3.5 mr-1" />Cancel
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive hover:text-destructive"
                      onClick={() => setDeleteVisit(visit)}
                    >
                      <Trash2 className="h-3.5 w-3.5 mr-1" />Delete
                    </Button>
                  </div>
                </div>
                {(visit.checkin_at || visit.checkout_at || visit.notes || visit.next_action || visit.feedback?.rejection_reason) && (
                  <div className="border-t pt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
                    {visit.checkin_at && <span>Checked in: {formatDateTime(visit.checkin_at)}{visit.checkin_method ? ` (${visit.checkin_method})` : ""}</span>}
                    {visit.checkout_at && <span>Checked out: {formatDateTime(visit.checkout_at)}</span>}
                    {visit.feedback?.rejection_reason && <span className="max-w-full">Reason: {String(visit.feedback.rejection_reason)}</span>}
                    {visit.next_action && <span>Next: {visit.next_action}</span>}
                    {visit.notes && <span className="max-w-full">Notes: {visit.notes}</span>}
                  </div>
                )}
              </div>
            );
          })}
          {!isLoading && !hasError && totalVisits > 0 && (
            <div className="flex flex-col gap-3 border-t pt-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                <span>Showing {firstVisibleVisit}–{lastVisibleVisit} of {totalVisits} visits</span>
                <div className="flex items-center gap-2">
                  <Label htmlFor="visit-page-size" className="text-xs text-muted-foreground">Rows per page</Label>
                  <Select value={String(pageSize)} onValueChange={(value) => updateUrl({ page_size: value })}>
                    <SelectTrigger id="visit-page-size" className="h-8 w-20"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="20">20</SelectItem>
                      <SelectItem value="50">50</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 sm:justify-end">
                <span className="text-xs text-muted-foreground">Page {currentPage} of {pageCount}</span>
                <Button type="button" size="sm" variant="outline" onClick={() => updateUrl({ page: String(Math.max(1, currentPage - 1)) }, false)} disabled={currentPage <= 1}>
                  <ChevronLeft className="h-4 w-4 mr-1" />Previous
                </Button>
                <Button type="button" size="sm" variant="outline" onClick={() => updateUrl({ page: String(Math.min(pageCount, currentPage + 1)) }, false)} disabled={currentPage >= pageCount}>
                  Next<ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={Boolean(selectedVisit)} onOpenChange={(open) => { if (!open) setSelectedVisit(null); }}>
        <DialogContent className="fixed right-0 top-0 left-auto translate-x-0 translate-y-0 h-[100dvh] w-full max-w-xl rounded-none sm:rounded-l-xl sm:rounded-r-none overflow-y-auto p-0">
          <div className="p-6 space-y-5">
            <DialogHeader>
              <DialogTitle>Site visit details</DialogTitle>
              <DialogDescription>
                {selectedVisit ? `Visit #${selectedVisit.id} · ${formatDateTime(selectedVisit.scheduled_at)}` : "Visit information"}
              </DialogDescription>
            </DialogHeader>
            {selectedVisit && (() => {
              const detailLead = leadById.get(selectedVisit.client_id ?? -1);
              const detailProperty = propertyById.get(selectedVisit.property_id ?? -1);
              const coordinateText = (lat?: number | null, lng?: number | null) =>
                lat != null && lng != null ? `${lat}, ${lng}` : "Location unavailable";
              const mapUrl = (lat?: number | null, lng?: number | null) =>
                lat != null && lng != null ? `https://www.google.com/maps?q=${lat},${lng}` : null;
              return (
                <div className="space-y-4 text-sm">
                  <div className="rounded-lg border p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-semibold">{detailLead?.full_name || "Customer not available"}</h3>
                      <Badge variant={statusVariant(selectedVisit.status)}>{selectedVisit.status}</Badge>
                    </div>
                    <p className="text-muted-foreground">{detailLead?.phone || detailLead?.email || "No customer contact"}</p>
                    <p><span className="text-muted-foreground">Property: </span>{detailProperty?.title || "No property linked"}</p>
                    <p><span className="text-muted-foreground">Agent: </span>{selectedVisit.agent_name || "Not assigned"}</p>
                    <p><span className="text-muted-foreground">Meeting point: </span>{selectedVisit.meeting_point || "Not specified"}</p>
                    <p><span className="text-muted-foreground">Scheduled: </span>{formatDateTime(selectedVisit.scheduled_at)}</p>
                  </div>
                  <div className="rounded-lg border p-4 space-y-3">
                    <h3 className="font-semibold">Check-in</h3>
                    <p><span className="text-muted-foreground">Time: </span>{formatDateTime(selectedVisit.checkin_at)}</p>
                    <p><span className="text-muted-foreground">Method: </span>{selectedVisit.checkin_method || "Not recorded"}</p>
                    <p><span className="text-muted-foreground">Coordinates: </span>{coordinateText((selectedVisit as any).lat, (selectedVisit as any).lng)}</p>
                    <p><span className="text-muted-foreground">Approx. location: </span>{checkinPlace || ((selectedVisit as any).lat != null && (selectedVisit as any).lng != null ? "Resolving location…" : "Unavailable")}</p>
                    {mapUrl((selectedVisit as any).lat, (selectedVisit as any).lng) && (
                      <a className="text-primary underline underline-offset-4" target="_blank" rel="noreferrer" href={mapUrl((selectedVisit as any).lat, (selectedVisit as any).lng)!}>Open check-in location in Maps</a>
                    )}
                  </div>
                  <div className="rounded-lg border p-4 space-y-3">
                    <h3 className="font-semibold">Check-out</h3>
                    <p><span className="text-muted-foreground">Time: </span>{formatDateTime(selectedVisit.checkout_at)}</p>
                    <p><span className="text-muted-foreground">Method: </span>{(selectedVisit as any).checkout_method || "Not recorded"}</p>
                    <p><span className="text-muted-foreground">Coordinates: </span>{coordinateText((selectedVisit as any).checkout_lat, (selectedVisit as any).checkout_lng)}</p>
                    <p><span className="text-muted-foreground">Approx. location: </span>{checkoutPlace || ((selectedVisit as any).checkout_lat != null && (selectedVisit as any).checkout_lng != null ? "Resolving location…" : "Unavailable")}</p>
                    {mapUrl((selectedVisit as any).checkout_lat, (selectedVisit as any).checkout_lng) && (
                      <a className="text-primary underline underline-offset-4" target="_blank" rel="noreferrer" href={mapUrl((selectedVisit as any).checkout_lat, (selectedVisit as any).checkout_lng)!}>Open check-out location in Maps</a>
                    )}
                  </div>
                  <div className="rounded-lg border p-4 space-y-2">
                    <h3 className="font-semibold">Visit outcome</h3>
                    <p><span className="text-muted-foreground">Interest: </span>{selectedVisit.interest != null ? `${selectedVisit.interest}/5` : "Not rated"}</p>
                    <p><span className="text-muted-foreground">Notes: </span>{selectedVisit.notes || "No notes"}</p>
                    <p><span className="text-muted-foreground">Next action: </span>{selectedVisit.next_action || "Not specified"}</p>
                    <p><span className="text-muted-foreground">Feedback: </span>{selectedVisit.feedback ? JSON.stringify(selectedVisit.feedback) : "No feedback"}</p>
                  </div>
                </div>
              );
            })()}
            <div className="flex justify-end">
              <Button variant="outline" onClick={() => setSelectedVisit(null)}>Close</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(deleteVisit)} onOpenChange={(open) => { if (!open && !deleting) setDeleteVisit(null); }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete site visit?</DialogTitle>
            <DialogDescription>
              This will permanently delete this site visit record
              {deleteVisit?.scheduled_at ? ` scheduled for ${formatDateTime(deleteVisit.scheduled_at)}` : ""}.
              This action cannot be undone. If you only want to stop the appointment, use Cancel instead.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteVisit(null)} disabled={deleting}>Keep visit</Button>
            <Button variant="destructive" onClick={confirmDeleteVisit} disabled={deleting}>
              {deleting ? "Deleting…" : "Delete permanently"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={scheduleOpen} onOpenChange={setScheduleOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Schedule a site visit</DialogTitle>
            <DialogDescription>Choose the customer, property and appointment details.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5 sm:col-span-2">
              <Label>Customer <span className="text-destructive">*</span></Label>
              <Select value={form.client_id} onValueChange={(value) => setForm({ ...form, client_id: value })}>
                <SelectTrigger><SelectValue placeholder="Select a customer" /></SelectTrigger>
                <SelectContent>
                  {leads.map((lead) => <SelectItem key={lead.id} value={String(lead.id)}>{lead.full_name}{lead.phone ? ` · ${lead.phone}` : ""}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label>Property</Label>
              <Select value={form.property_id || "none"} onValueChange={(value) => setForm({ ...form, property_id: value === "none" ? "" : value })}>
                <SelectTrigger><SelectValue placeholder="Select a property (optional)" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No property selected</SelectItem>
                  {properties.map((property) => <SelectItem key={property.id} value={String(property.id)}>{property.title}{property.city ? ` · ${property.city}` : ""}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label>Date and time <span className="text-destructive">*</span></Label>
              <Input type="datetime-local" value={form.scheduled_at} onChange={(event) => setForm({ ...form, scheduled_at: event.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Assigned agent</Label>
              <Input placeholder="Agent name" value={form.agent_name} onChange={(event) => setForm({ ...form, agent_name: event.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Meeting point</Label>
              <Input placeholder="Property gate, office…" value={form.meeting_point} onChange={(event) => setForm({ ...form, meeting_point: event.target.value })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setScheduleOpen(false)}>Cancel</Button>
            <Button onClick={schedule} disabled={saving || !form.client_id || !form.scheduled_at}>{saving ? "Scheduling…" : "Schedule visit"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(rescheduleVisit)} onOpenChange={(open) => { if (!open) setRescheduleVisit(null); }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Reschedule visit</DialogTitle>
            <DialogDescription>{rescheduleVisit ? `Update the appointment for ${leadById.get(rescheduleVisit.client_id ?? -1)?.full_name || "this customer"}.` : "Choose a new appointment time."}</DialogDescription>
          </DialogHeader>
          <div className="space-y-1.5">
            <Label>New date and time</Label>
            <Input type="datetime-local" value={rescheduleAt} onChange={(event) => setRescheduleAt(event.target.value)} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRescheduleVisit(null)}>Cancel</Button>
            <Button onClick={saveReschedule} disabled={saving || !rescheduleAt}>{saving ? "Saving…" : "Save new time"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(feedbackVisit)} onOpenChange={(open) => { if (!open) setFeedbackVisit(null); }}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Visit feedback</DialogTitle>
            <DialogDescription>Record the customer's response and the next follow-up action.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label>Customer interest</Label>
              <Select value={feedback.interest} onValueChange={(value) => setFeedback({ ...feedback, interest: value })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["1", "2", "3", "4", "5"].map((value) => <SelectItem key={value} value={value}>{value} / 5{value === "1" ? " · Not interested" : value === "5" ? " · Very interested" : ""}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            {Number(feedback.interest) <= 2 && (
              <div className="space-y-1.5">
                <Label>Reason for low interest <span className="text-destructive">*</span></Label>
                <Input value={feedback.rejection_reason} onChange={(event) => setFeedback({ ...feedback, rejection_reason: event.target.value })} placeholder="Price, location, layout, condition…" />
              </div>
            )}
            <div className="space-y-1.5">
              <Label>Next action</Label>
              <Input value={feedback.next_action} onChange={(event) => setFeedback({ ...feedback, next_action: event.target.value })} placeholder="Call tomorrow, share alternatives…" />
            </div>
            <div className="space-y-1.5">
              <Label>Visit notes</Label>
              <Textarea rows={3} value={feedback.notes} onChange={(event) => setFeedback({ ...feedback, notes: event.target.value })} placeholder="Customer comments, property observations…" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setFeedbackVisit(null)}>Cancel</Button>
            <Button onClick={saveFeedback} disabled={saving}>{saving ? "Saving…" : "Save feedback"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
