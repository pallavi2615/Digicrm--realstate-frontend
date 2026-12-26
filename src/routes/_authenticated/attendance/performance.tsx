import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { defineRoute } from "@/lib/router-compat";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/hooks/use-auth";
import {
  performanceApi,
  type PerformanceReviewCycle,
  type PerformanceGoal,
  type PerformanceReview,
  type PerformanceFeedback,
  type PerformanceReviewCycleCreate,
  type PerformanceGoalCreate,
  type PerformanceFeedbackCreate,
} from "@/lib/hr-workforce.api";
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
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Award, CalendarDays, CheckCircle2, CircleAlert, ClipboardList, Loader2,
  MessageSquareText, Plus, RefreshCw, Target, Users,
} from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/attendance/performance")({
  head: () => ({ meta: [{ title: "Performance & Appraisals — DigiCRM AI" }] }),
  component: PerformanceAppraisalsPage,
});

type Employee = { id: number; full_name: string; email?: string; role?: string; status?: string };
type TabKey = "overview" | "reviews" | "goals" | "feedback";

const dateInput = (value = new Date()) =>
  `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}-${String(value.getDate()).padStart(2, "0")}`;
const dateLabel = (value?: string | null) =>
  value ? new Date(`${value.slice(0, 10)}T00:00:00`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—";
const statusVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
  if (["active", "finalized", "acknowledged", "completed"].includes(status)) return "default";
  if (["cancelled", "at_risk"].includes(status)) return "destructive";
  if (["manager_review", "admin_review", "in_progress"].includes(status)) return "secondary";
  return "outline";
};

function PerformanceAppraisalsPage() {
  const { user } = useAuth();
  const role = String(user?.role || "").trim().toLowerCase().replace(/[\s-]+/g, "_");
  const isAdmin = role === "admin";
  const isManager = role === "manager";
  const isExecutive = role === "executive";
  const canManageCycles = isAdmin;
  const canAssignGoals = isAdmin || isManager;
  const canFinalize = isAdmin;

  const [tab, setTab] = useState<TabKey>("overview");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [cycles, setCycles] = useState<PerformanceReviewCycle[]>([]);
  const [goals, setGoals] = useState<PerformanceGoal[]>([]);
  const [reviews, setReviews] = useState<PerformanceReview[]>([]);
  const [feedback, setFeedback] = useState<PerformanceFeedback[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [selectedCycle, setSelectedCycle] = useState("all");
  const [selectedEmployee, setSelectedEmployee] = useState("all");
  const [search, setSearch] = useState("");
  const [cycleDialog, setCycleDialog] = useState(false);
  const [goalDialog, setGoalDialog] = useState(false);
  const [feedbackDialog, setFeedbackDialog] = useState(false);
  const [assessmentReview, setAssessmentReview] = useState<PerformanceReview | null>(null);
  const [finalizeReview, setFinalizeReview] = useState<PerformanceReview | null>(null);
  const [cycleForm, setCycleForm] = useState({
    name: "", description: "", period_start: dateInput(new Date(new Date().getFullYear(), 0, 1)),
    period_end: dateInput(new Date(new Date().getFullYear(), 11, 31)),
    self_assessment_deadline: "", manager_review_deadline: "",
  });
  const [goalForm, setGoalForm] = useState({
    employee_id: "", title: "", description: "", category: "", measurement_unit: "",
    target_value: "", weightage: "100", start_date: dateInput(), due_date: "",
  });
  const [feedbackForm, setFeedbackForm] = useState({
    employee_id: "", feedback_type: "recognition" as PerformanceFeedbackCreate["feedback_type"],
    visibility: "employee" as PerformanceFeedbackCreate["visibility"], rating: "", message: "",
  });
  const [selfForm, setSelfForm] = useState({ self_assessment: "", employee_strengths: "", employee_improvement_areas: "" });
  const [managerForm, setManagerForm] = useState({ manager_summary: "", manager_strengths: "", manager_improvement_areas: "", manager_rating: "3" });
  const [finalForm, setFinalForm] = useState({ final_rating: "3", final_comments: "" });

  const load = useCallback(async (refresh = false) => {
    if (refresh) setRefreshing(true); else setLoading(true);
    try {
      const requests: Promise<unknown>[] = [
        performanceApi.listCycles(),
        performanceApi.listGoals(),
        performanceApi.listReviews(),
        performanceApi.listFeedback(),
      ];
      if (isAdmin || isManager) requests.push(apiFetch<Employee[]>("/api/v1/users?limit=200"));
      const results = await Promise.all(requests);
      setCycles(Array.isArray(results[0]) ? results[0] as PerformanceReviewCycle[] : []);
      setGoals(Array.isArray(results[1]) ? results[1] as PerformanceGoal[] : []);
      setReviews(Array.isArray(results[2]) ? results[2] as PerformanceReview[] : []);
      setFeedback(Array.isArray(results[3]) ? results[3] as PerformanceFeedback[] : []);
      if (isAdmin || isManager) setEmployees(Array.isArray(results[4]) ? results[4] as Employee[] : []);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load performance data.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [isAdmin, isManager]);

  useEffect(() => { void load(); }, [load]);

  const employeeName = useCallback((id: number) =>
    employees.find((employee) => employee.id === id)?.full_name || `Employee #${id}`, [employees]);

  const filteredReviews = useMemo(() => reviews.filter((review) => {
    const cycleMatch = selectedCycle === "all" || String(review.cycle_id) === selectedCycle;
    const employeeMatch = selectedEmployee === "all" || String(review.employee_id) === selectedEmployee;
    const query = search.trim().toLowerCase();
    const textMatch = !query || `${employeeName(review.employee_id)} ${review.status} ${review.self_assessment || ""} ${review.manager_summary || ""}`.toLowerCase().includes(query);
    return cycleMatch && employeeMatch && textMatch;
  }), [reviews, selectedCycle, selectedEmployee, search, employeeName]);

  const filteredGoals = useMemo(() => goals.filter((goal) => {
    const employeeMatch = selectedEmployee === "all" || String(goal.employee_id) === selectedEmployee;
    const query = search.trim().toLowerCase();
    return employeeMatch && (!query || `${goal.title} ${goal.category || ""} ${employeeName(goal.employee_id)}`.toLowerCase().includes(query));
  }), [goals, selectedEmployee, search, employeeName]);

  const pendingSelf = reviews.filter((item) => item.status === "self_assessment").length;
  const pendingManager = reviews.filter((item) => item.status === "manager_review").length;
  const pendingAdmin = reviews.filter((item) => item.status === "admin_review").length;
  const completedReviews = reviews.filter((item) => ["finalized", "acknowledged"].includes(item.status)).length;
  const activeCycles = cycles.filter((item) => item.status === "active").length;

  const run = async (action: () => Promise<unknown>, success: string) => {
    setSaving(true);
    try { await action(); toast.success(success); await load(true); }
    catch (error) { toast.error(error instanceof Error ? error.message : "The action could not be completed."); }
    finally { setSaving(false); }
  };

  const createCycle = async () => {
    if (!cycleForm.name.trim() || !cycleForm.period_start || !cycleForm.period_end) return toast.error("Enter a cycle name and review period.");
    const payload: PerformanceReviewCycleCreate = {
      name: cycleForm.name.trim(), description: cycleForm.description || null,
      period_start: cycleForm.period_start, period_end: cycleForm.period_end,
      self_assessment_deadline: cycleForm.self_assessment_deadline || null,
      manager_review_deadline: cycleForm.manager_review_deadline || null,
    };
    await run(async () => { await performanceApi.createCycle(payload); setCycleDialog(false); }, "Review cycle created.");
  };

  const createGoal = async () => {
    if (!Number(goalForm.employee_id) || !goalForm.title.trim() || !goalForm.start_date) return toast.error("Select an employee, enter a goal title and start date.");
    const payload: PerformanceGoalCreate = {
      employee_id: Number(goalForm.employee_id), title: goalForm.title.trim(),
      description: goalForm.description || null, category: goalForm.category || null,
      measurement_unit: goalForm.measurement_unit || null,
      target_value: goalForm.target_value ? Number(goalForm.target_value) : null,
      weightage: goalForm.weightage ? Number(goalForm.weightage) : null,
      start_date: goalForm.start_date, due_date: goalForm.due_date || null,
    };
    await run(async () => { await performanceApi.createGoal(payload); setGoalDialog(false); }, "Performance goal assigned.");
  };

  const saveFeedback = async () => {
    if (!Number(feedbackForm.employee_id) || !feedbackForm.message.trim()) return toast.error("Select an employee and enter feedback.");
    const payload: PerformanceFeedbackCreate = {
      employee_id: Number(feedbackForm.employee_id), feedback_type: feedbackForm.feedback_type,
      visibility: isAdmin ? feedbackForm.visibility : "employee",
      rating: feedbackForm.rating ? Number(feedbackForm.rating) : null,
      message: feedbackForm.message.trim(),
    };
    await run(async () => { await performanceApi.createFeedback(payload); setFeedbackDialog(false); }, "Feedback saved.");
  };

  const submitSelf = async () => {
    if (!assessmentReview) return;
    await run(async () => {
      await performanceApi.submitSelfAssessment(assessmentReview.id, selfForm);
      setAssessmentReview(null);
    }, "Self-assessment submitted.");
  };

  const submitManager = async () => {
    if (!assessmentReview) return;
    await run(async () => {
      await performanceApi.submitManagerAssessment(assessmentReview.id, {
        ...managerForm, manager_rating: Number(managerForm.manager_rating),
      });
      setAssessmentReview(null);
    }, "Manager assessment submitted.");
  };

  const submitFinal = async () => {
    if (!finalizeReview) return;
    await run(async () => {
      await performanceApi.finalizeReview(finalizeReview.id, {
        final_rating: Number(finalForm.final_rating), final_comments: finalForm.final_comments || null,
      });
      setFinalizeReview(null);
    }, "Appraisal finalized.");
  };

  const acknowledge = (review: PerformanceReview) => {
    void run(() => performanceApi.acknowledgeReview(review.id, { employee_acknowledgement_note: "Acknowledged" }), "Appraisal acknowledged.");
  };

  const cycleName = (id: number) => cycles.find((cycle) => cycle.id === id)?.name || `Cycle #${id}`;

  if (loading) return <div className="flex min-h-[360px] items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Performance &amp; Appraisals</h1>
          <p className="text-sm text-muted-foreground">
            {isAdmin ? "Manage review cycles, employee goals, appraisals and feedback across your tenant." :
              isManager ? "Review performance and goals for employees assigned to your team." :
                "Track your goals, complete self-assessments and review your appraisal history."}
          </p>
        </div>
        <Button variant="outline" onClick={() => void load(true)} disabled={refreshing}>
          {refreshing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}Refresh
        </Button>
      </div>

      {isExecutive && <Alert><CircleAlert className="h-4 w-4" /><AlertDescription>Your performance workspace contains only your own goals, reviews and employee-visible feedback.</AlertDescription></Alert>}
      {isManager && <Alert><Users className="h-4 w-4" /><AlertDescription>You can access performance and appraisal information only for employees assigned to you. Personal, bank and salary information is not available in this workspace.</AlertDescription></Alert>}

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Metric title="Active review cycles" value={activeCycles} icon={<CalendarDays className="h-4 w-4" />} />
        <Metric title={isExecutive ? "My self-assessments" : "Self-assessments pending"} value={pendingSelf} icon={<ClipboardList className="h-4 w-4" />} />
        <Metric title={isAdmin ? "Awaiting finalization" : "Manager reviews pending"} value={isAdmin ? pendingAdmin : pendingManager} icon={<Award className="h-4 w-4" />} />
        <Metric title="Completed appraisals" value={completedReviews} icon={<CheckCircle2 className="h-4 w-4" />} />
      </div>

      <Tabs value={tab} onValueChange={(value) => setTab(value as TabKey)} className="space-y-4">
        <TabsList className="flex h-auto flex-wrap">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="reviews">Appraisals</TabsTrigger>
          <TabsTrigger value="goals">Goals</TabsTrigger>
          <TabsTrigger value="feedback">Feedback</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {canManageCycles && <div className="flex justify-end"><Button onClick={() => setCycleDialog(true)}><Plus className="mr-2 h-4 w-4" />Create review cycle</Button></div>}
          <Card>
            <CardHeader><CardTitle>Review cycles</CardTitle><CardDescription>Review periods and their current workflow status.</CardDescription></CardHeader>
            <CardContent>
              {cycles.length === 0 ? <Empty text="No review cycles have been created yet." /> :
                <div className="space-y-3">{cycles.map((cycle) => <div key={cycle.id} className="flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0"><div className="font-medium">{cycle.name}</div><div className="text-sm text-muted-foreground">{dateLabel(cycle.period_start)} – {dateLabel(cycle.period_end)}</div><div className="text-xs text-muted-foreground">Self-assessment deadline: {dateLabel(cycle.self_assessment_deadline)} · Manager deadline: {dateLabel(cycle.manager_review_deadline)}</div></div>
                  <div className="flex items-center gap-2"><Badge variant={statusVariant(cycle.status)}>{cycle.status}</Badge>
                    {canManageCycles && cycle.status === "draft" && <Button size="sm" disabled={saving} onClick={() => { if (window.confirm("Launch this review cycle? This creates an appraisal for each active employee and opens self-assessments.")) void run(() => performanceApi.launchCycle(cycle.id), "Review cycle launched."); }}>Launch cycle</Button>}
                    {canManageCycles && cycle.status === "active" && <Button size="sm" variant="outline" disabled={saving} onClick={() => { if (window.confirm("Close this review cycle?")) void run(() => performanceApi.closeCycle(cycle.id), "Review cycle closed."); }}>Close cycle</Button>}
                  </div>
                </div>)}</div>}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Workflow summary</CardTitle><CardDescription>Appraisal progress across the records visible to your role.</CardDescription></CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-3">
              <ProgressTile label="Employee self-assessment" count={pendingSelf} />
              <ProgressTile label="Manager review" count={pendingManager} />
              <ProgressTile label="Admin finalization" count={pendingAdmin} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews" className="space-y-3">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
            <div><h2 className="text-lg font-semibold">Appraisal register</h2><p className="text-sm text-muted-foreground">Self-assessment → Manager review → Admin finalization → Employee acknowledgement.</p></div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search employee or review…" className="sm:w-56" />
              <Select value={selectedCycle} onValueChange={setSelectedCycle}><SelectTrigger className="sm:w-48"><SelectValue placeholder="All cycles" /></SelectTrigger><SelectContent><SelectItem value="all">All cycles</SelectItem>{cycles.map((cycle) => <SelectItem key={cycle.id} value={String(cycle.id)}>{cycle.name}</SelectItem>)}</SelectContent></Select>
              {(isAdmin || isManager) && <Select value={selectedEmployee} onValueChange={setSelectedEmployee}><SelectTrigger className="sm:w-52"><SelectValue placeholder="All employees" /></SelectTrigger><SelectContent><SelectItem value="all">All employees</SelectItem>{employees.map((employee) => <SelectItem key={employee.id} value={String(employee.id)}>{employee.full_name}</SelectItem>)}</SelectContent></Select>}
            </div>
          </div>
          <Card><CardContent className="p-0">
            <Table><TableHeader><TableRow><TableHead>Employee</TableHead><TableHead>Review cycle</TableHead><TableHead>Status</TableHead><TableHead>Self rating</TableHead><TableHead>Manager rating</TableHead><TableHead>Final rating</TableHead><TableHead className="text-right">Action</TableHead></TableRow></TableHeader>
              <TableBody>{filteredReviews.map((review) => <TableRow key={review.id}>
                <TableCell className="font-medium">{employeeName(review.employee_id)}</TableCell><TableCell>{cycleName(review.cycle_id)}</TableCell><TableCell><Badge variant={statusVariant(review.status)}>{review.status.replaceAll("_", " ")}</Badge></TableCell>
                <TableCell>—</TableCell><TableCell>{review.manager_rating ?? "—"}</TableCell><TableCell>{review.final_rating ?? "—"}</TableCell>
                <TableCell className="text-right"><div className="flex justify-end gap-2">
                  {isExecutive && review.status === "self_assessment" && <Button size="sm" onClick={() => { setAssessmentReview(review); setSelfForm({ self_assessment: review.self_assessment || "", employee_strengths: review.employee_strengths || "", employee_improvement_areas: review.employee_improvement_areas || "" }); }}>Self-assess</Button>}
                  {isManager && review.status === "manager_review" && <Button size="sm" onClick={() => { setAssessmentReview(review); setManagerForm({ manager_summary: review.manager_summary || "", manager_strengths: review.manager_strengths || "", manager_improvement_areas: review.manager_improvement_areas || "", manager_rating: String(review.manager_rating ?? 3) }); }}>Review</Button>}
                  {canFinalize && review.status === "admin_review" && <Button size="sm" onClick={() => { setFinalizeReview(review); setFinalForm({ final_rating: String(review.manager_rating ?? 3), final_comments: review.final_comments || "" }); }}>Finalize</Button>}
                  {isExecutive && review.status === "finalized" && <Button size="sm" variant="outline" onClick={() => acknowledge(review)}>Acknowledge</Button>}
                  {!((isExecutive && review.status === "self_assessment") || (isManager && review.status === "manager_review") || (canFinalize && review.status === "admin_review") || (isExecutive && review.status === "finalized")) && <span className="text-xs text-muted-foreground">No action</span>}
                </div></TableCell>
              </TableRow>)}
              {filteredReviews.length === 0 && <TableRow><TableCell colSpan={7}><Empty text="No appraisal records match these filters." /></TableCell></TableRow>}</TableBody>
            </Table>
          </CardContent></Card>
        </TabsContent>

        <TabsContent value="goals" className="space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"><div><h2 className="text-lg font-semibold">Performance goals</h2><p className="text-sm text-muted-foreground">Track measurable objectives, due dates and completion status.</p></div>{canAssignGoals && <Button onClick={() => setGoalDialog(true)}><Plus className="mr-2 h-4 w-4" />Assign goal</Button>}</div>
          <Card><CardContent className="p-0"><Table><TableHeader><TableRow><TableHead>Goal</TableHead>{!isExecutive && <TableHead>Employee</TableHead>}<TableHead>Category</TableHead><TableHead>Target</TableHead><TableHead>Weight</TableHead><TableHead>Due date</TableHead><TableHead>Status</TableHead></TableRow></TableHeader><TableBody>
            {filteredGoals.map((goal) => <TableRow key={goal.id}><TableCell><div className="font-medium">{goal.title}</div><div className="max-w-xs truncate text-xs text-muted-foreground">{goal.description}</div></TableCell>{!isExecutive && <TableCell>{employeeName(goal.employee_id)}</TableCell>}<TableCell>{goal.category || "—"}</TableCell><TableCell>{goal.target_value ?? "—"} {goal.measurement_unit || ""}</TableCell><TableCell>{goal.weightage ?? "—"}%</TableCell><TableCell>{dateLabel(goal.due_date)}</TableCell><TableCell><Badge variant={statusVariant(goal.status)}>{goal.status.replaceAll("_", " ")}</Badge></TableCell></TableRow>)}
            {filteredGoals.length === 0 && <TableRow><TableCell colSpan={isExecutive ? 6 : 7}><Empty text="No goals have been assigned yet." /></TableCell></TableRow>}
          </TableBody></Table></CardContent></Card>
        </TabsContent>

        <TabsContent value="feedback" className="space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"><div><h2 className="text-lg font-semibold">Feedback &amp; recognition</h2><p className="text-sm text-muted-foreground">Capture coaching notes, peer feedback, recognition and development feedback.</p></div>{(isAdmin || isManager) && <Button onClick={() => setFeedbackDialog(true)}><Plus className="mr-2 h-4 w-4" />Add feedback</Button>}</div>
          <div className="space-y-3">{feedback.map((item) => <Card key={item.id}><CardContent className="flex flex-col gap-2 p-4 sm:flex-row sm:items-start sm:justify-between"><div><div className="flex flex-wrap items-center gap-2"><span className="font-medium">{employeeName(item.employee_id)}</span><Badge variant="outline">{item.feedback_type}</Badge>{isAdmin && <Badge variant="secondary">{item.visibility.replace("_", " ")}</Badge>}</div><p className="mt-2 whitespace-pre-wrap text-sm">{item.message}</p><p className="mt-2 text-xs text-muted-foreground">{new Date(item.created_at).toLocaleString("en-IN")}</p></div>{item.rating != null && <div className="text-sm font-semibold">{item.rating}/5</div>}</CardContent></Card>)}
            {feedback.length === 0 && <Card><CardContent className="p-6"><Empty text="No employee-visible feedback has been recorded." /></CardContent></Card>}</div>
        </TabsContent>
      </Tabs>

      <Dialog open={cycleDialog} onOpenChange={setCycleDialog}><DialogContent className="sm:max-w-xl"><DialogHeader><DialogTitle>Create review cycle</DialogTitle><DialogDescription>Launching the cycle creates an appraisal record for each active employee and opens self-assessments.</DialogDescription></DialogHeader><div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1 sm:col-span-2"><Label>Cycle name</Label><Input value={cycleForm.name} onChange={(e) => setCycleForm({ ...cycleForm, name: e.target.value })} placeholder="FY 2026 Annual Performance Review" /></div>
        <div className="space-y-1 sm:col-span-2"><Label>Description</Label><Textarea value={cycleForm.description} onChange={(e) => setCycleForm({ ...cycleForm, description: e.target.value })} /></div>
        <div className="space-y-1"><Label>Period start</Label><Input type="date" value={cycleForm.period_start} onChange={(e) => setCycleForm({ ...cycleForm, period_start: e.target.value })} /></div>
        <div className="space-y-1"><Label>Period end</Label><Input type="date" value={cycleForm.period_end} onChange={(e) => setCycleForm({ ...cycleForm, period_end: e.target.value })} /></div>
        <div className="space-y-1"><Label>Self-assessment deadline</Label><Input type="date" value={cycleForm.self_assessment_deadline} onChange={(e) => setCycleForm({ ...cycleForm, self_assessment_deadline: e.target.value })} /></div>
        <div className="space-y-1"><Label>Manager review deadline</Label><Input type="date" value={cycleForm.manager_review_deadline} onChange={(e) => setCycleForm({ ...cycleForm, manager_review_deadline: e.target.value })} /></div>
      </div><DialogFooter><Button variant="outline" onClick={() => setCycleDialog(false)}>Cancel</Button><Button disabled={saving} onClick={() => void createCycle()}>{saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Create cycle</Button></DialogFooter></DialogContent></Dialog>

      <Dialog open={goalDialog} onOpenChange={setGoalDialog}><DialogContent className="sm:max-w-xl"><DialogHeader><DialogTitle>Assign performance goal</DialogTitle><DialogDescription>Managers can assign goals only to their team; Admins can assign tenant-wide.</DialogDescription></DialogHeader><div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1 sm:col-span-2"><Label>Employee</Label><Select value={goalForm.employee_id} onValueChange={(value) => setGoalForm({ ...goalForm, employee_id: value })}><SelectTrigger><SelectValue placeholder="Select employee" /></SelectTrigger><SelectContent>{employees.filter((employee) => employee.status !== "inactive").map((employee) => <SelectItem key={employee.id} value={String(employee.id)}>{employee.full_name}</SelectItem>)}</SelectContent></Select></div>
        <div className="space-y-1 sm:col-span-2"><Label>Goal title</Label><Input value={goalForm.title} onChange={(e) => setGoalForm({ ...goalForm, title: e.target.value })} placeholder="Improve customer response time" /></div>
        <div className="space-y-1 sm:col-span-2"><Label>Description</Label><Textarea value={goalForm.description} onChange={(e) => setGoalForm({ ...goalForm, description: e.target.value })} /></div>
        <div className="space-y-1"><Label>Category</Label><Input value={goalForm.category} onChange={(e) => setGoalForm({ ...goalForm, category: e.target.value })} placeholder="Quality / Delivery" /></div>
        <div className="space-y-1"><Label>Measurement unit</Label><Input value={goalForm.measurement_unit} onChange={(e) => setGoalForm({ ...goalForm, measurement_unit: e.target.value })} placeholder="%, count, hours" /></div>
        <div className="space-y-1"><Label>Target value</Label><Input type="number" min="0" value={goalForm.target_value} onChange={(e) => setGoalForm({ ...goalForm, target_value: e.target.value })} /></div>
        <div className="space-y-1"><Label>Weightage (%)</Label><Input type="number" min="0" max="100" value={goalForm.weightage} onChange={(e) => setGoalForm({ ...goalForm, weightage: e.target.value })} /></div>
        <div className="space-y-1"><Label>Start date</Label><Input type="date" value={goalForm.start_date} onChange={(e) => setGoalForm({ ...goalForm, start_date: e.target.value })} /></div>
        <div className="space-y-1"><Label>Due date</Label><Input type="date" value={goalForm.due_date} onChange={(e) => setGoalForm({ ...goalForm, due_date: e.target.value })} /></div>
      </div><DialogFooter><Button variant="outline" onClick={() => setGoalDialog(false)}>Cancel</Button><Button disabled={saving} onClick={() => void createGoal()}>{saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Assign goal</Button></DialogFooter></DialogContent></Dialog>

      <Dialog open={feedbackDialog} onOpenChange={setFeedbackDialog}><DialogContent><DialogHeader><DialogTitle>Add employee feedback</DialogTitle><DialogDescription>Private Admin feedback is visible only to Admins and is not exposed to employees or Managers.</DialogDescription></DialogHeader><div className="space-y-3">
        <div className="space-y-1"><Label>Employee</Label><Select value={feedbackForm.employee_id} onValueChange={(value) => setFeedbackForm({ ...feedbackForm, employee_id: value })}><SelectTrigger><SelectValue placeholder="Select employee" /></SelectTrigger><SelectContent>{employees.map((employee) => <SelectItem key={employee.id} value={String(employee.id)}>{employee.full_name}</SelectItem>)}</SelectContent></Select></div>
        <div className="grid gap-3 sm:grid-cols-2"><div className="space-y-1"><Label>Feedback type</Label><Select value={feedbackForm.feedback_type} onValueChange={(value) => setFeedbackForm({ ...feedbackForm, feedback_type: value as PerformanceFeedbackCreate["feedback_type"] })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="recognition">Recognition</SelectItem><SelectItem value="manager">Manager feedback</SelectItem><SelectItem value="peer">Peer feedback</SelectItem><SelectItem value="development">Development</SelectItem></SelectContent></Select></div><div className="space-y-1"><Label>Rating (optional)</Label><Select value={feedbackForm.rating || "none"} onValueChange={(value) => setFeedbackForm({ ...feedbackForm, rating: value === "none" ? "" : value })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="none">No rating</SelectItem>{[1,2,3,4,5].map((n) => <SelectItem key={n} value={String(n)}>{n} / 5</SelectItem>)}</SelectContent></Select></div></div>
        {isAdmin && <div className="space-y-1"><Label>Visibility</Label><Select value={feedbackForm.visibility} onValueChange={(value) => setFeedbackForm({ ...feedbackForm, visibility: value as PerformanceFeedbackCreate["visibility"] })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="employee">Visible to employee</SelectItem><SelectItem value="private_admin">Private Admin note</SelectItem></SelectContent></Select></div>}
        <div className="space-y-1"><Label>Feedback</Label><Textarea rows={4} value={feedbackForm.message} onChange={(e) => setFeedbackForm({ ...feedbackForm, message: e.target.value })} /></div>
      </div><DialogFooter><Button variant="outline" onClick={() => setFeedbackDialog(false)}>Cancel</Button><Button disabled={saving} onClick={() => void saveFeedback()}>{saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Save feedback</Button></DialogFooter></DialogContent></Dialog>

      <Dialog open={Boolean(assessmentReview)} onOpenChange={(open) => { if (!open) setAssessmentReview(null); }}><DialogContent className="sm:max-w-xl"><DialogHeader><DialogTitle>{isExecutive ? "Employee self-assessment" : "Manager appraisal"}</DialogTitle><DialogDescription>{assessmentReview ? `${employeeName(assessmentReview.employee_id)} · ${cycleName(assessmentReview.cycle_id)}` : ""}</DialogDescription></DialogHeader>
        {isExecutive ? <div className="space-y-3"><div className="space-y-1"><Label>Overall self-assessment</Label><Textarea rows={4} value={selfForm.self_assessment} onChange={(e) => setSelfForm({ ...selfForm, self_assessment: e.target.value })} /></div><div className="space-y-1"><Label>Key strengths</Label><Textarea rows={3} value={selfForm.employee_strengths} onChange={(e) => setSelfForm({ ...selfForm, employee_strengths: e.target.value })} /></div><div className="space-y-1"><Label>Areas to improve</Label><Textarea rows={3} value={selfForm.employee_improvement_areas} onChange={(e) => setSelfForm({ ...selfForm, employee_improvement_areas: e.target.value })} /></div></div> :
          <div className="space-y-3"><div className="space-y-1"><Label>Manager summary</Label><Textarea rows={4} value={managerForm.manager_summary} onChange={(e) => setManagerForm({ ...managerForm, manager_summary: e.target.value })} /></div><div className="space-y-1"><Label>Strengths</Label><Textarea rows={3} value={managerForm.manager_strengths} onChange={(e) => setManagerForm({ ...managerForm, manager_strengths: e.target.value })} /></div><div className="space-y-1"><Label>Improvement areas</Label><Textarea rows={3} value={managerForm.manager_improvement_areas} onChange={(e) => setManagerForm({ ...managerForm, manager_improvement_areas: e.target.value })} /></div><div className="space-y-1"><Label>Manager rating (0–5)</Label><Input type="number" min="0" max="5" step="0.25" value={managerForm.manager_rating} onChange={(e) => setManagerForm({ ...managerForm, manager_rating: e.target.value })} /></div></div>}
        <DialogFooter><Button variant="outline" onClick={() => setAssessmentReview(null)}>Cancel</Button><Button disabled={saving} onClick={() => void (isExecutive ? submitSelf() : submitManager())}>{saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Submit assessment</Button></DialogFooter></DialogContent></Dialog>

      <Dialog open={Boolean(finalizeReview)} onOpenChange={(open) => { if (!open) setFinalizeReview(null); }}><DialogContent><DialogHeader><DialogTitle>Finalize appraisal</DialogTitle><DialogDescription>Final rating and comments will be visible to the employee after finalization.</DialogDescription></DialogHeader><div className="space-y-3"><div className="space-y-1"><Label>Final rating (0–5)</Label><Input type="number" min="0" max="5" step="0.25" value={finalForm.final_rating} onChange={(e) => setFinalForm({ ...finalForm, final_rating: e.target.value })} /></div><div className="space-y-1"><Label>Final comments</Label><Textarea rows={4} value={finalForm.final_comments} onChange={(e) => setFinalForm({ ...finalForm, final_comments: e.target.value })} /></div></div><DialogFooter><Button variant="outline" onClick={() => setFinalizeReview(null)}>Cancel</Button><Button disabled={saving} onClick={() => void submitFinal()}>{saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Finalize appraisal</Button></DialogFooter></DialogContent></Dialog>
    </div>
  );
}

function Metric({ title, value, icon }: { title: string; value: number; icon: ReactNode }) {
  return <Card><CardContent className="flex items-center justify-between p-4"><div><p className="text-sm text-muted-foreground">{title}</p><p className="mt-1 text-2xl font-semibold">{value}</p></div><div className="rounded-lg bg-muted p-2 text-muted-foreground">{icon}</div></CardContent></Card>;
}
function ProgressTile({ label, count }: { label: string; count: number }) {
  return <div className="rounded-lg border p-4"><p className="text-sm text-muted-foreground">{label}</p><p className="mt-1 text-2xl font-semibold">{count}</p></div>;
}
function Empty({ text }: { text: string }) {
  return <div className="py-6 text-center text-sm text-muted-foreground">{text}</div>;
}
