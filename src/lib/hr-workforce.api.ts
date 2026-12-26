import { apiFetch, apiDownload } from "@/lib/api";

/**
 * Typed client for the HR & Workforce Timesheets and Payroll Inputs APIs.
 *
 * All requests use the existing authenticated apiFetch client. Authorization,
 * tenant isolation and role scope remain enforced by the FastAPI endpoints.
 */

const TIMESHEETS_BASE = "/api/v1/timesheets";
const TIMESHEETS_CONFIG_BASE = "/api/v1/timesheets/config";
const PAYROLL_BASE = "/api/v1/payroll";

const queryString = (values: Record<string, string | number | boolean | null | undefined>) => {
  const params = new URLSearchParams();
  Object.entries(values).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });
  const query = params.toString();
  return query ? `?${query}` : "";
};

const get = <T>(url: string) => apiFetch<T>(url);
const post = <T>(url: string, body?: unknown) =>
  apiFetch<T>(url, {
    method: "POST",
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
const patch = <T>(url: string, body: unknown) =>
  apiFetch<T>(url, { method: "PATCH", body: JSON.stringify(body) });

// -----------------------------------------------------------------------------
// Timesheets
// -----------------------------------------------------------------------------

export type TimesheetStatus = "draft" | "submitted" | "approved" | "rejected";
export type TimesheetSourceType = "attendance" | "manual" | "mixed";
export type TimesheetEntryType = "manual" | "crm_activity" | "task";
export type TimesheetFrequency = "daily" | "weekly" | "monthly";

export type TimesheetEntry = {
  id: number;
  tenant_id: number;
  timesheet_id: number;
  user_id: number;
  entry_type: TimesheetEntryType;
  category_key: string | null;
  title: string;
  description: string | null;
  start_at: string | null;
  end_at: string | null;
  duration_minutes: number;
  break_minutes: number;
  is_productive: boolean;
  source_module: string | null;
  source_record_id: string | null;
  created_by_user_id: number | null;
  created_at: string;
  updated_at: string | null;
};

export type TimesheetEntryCreate = {
  entry_type?: TimesheetEntryType;
  category_key?: string | null;
  title: string;
  description?: string | null;
  start_at?: string | null;
  end_at?: string | null;
  duration_minutes?: number;
  break_minutes?: number;
  is_productive?: boolean;
  source_module?: string | null;
  source_record_id?: string | null;
};

export type Timesheet = {
  id: number;
  tenant_id: number;
  user_id: number;
  attendance_summary_id: number | null;
  business_date: string;
  assigned_manager_id: number | null;
  assigned_manager_at_submission_id: number | null;
  status: TimesheetStatus;
  source_type: TimesheetSourceType;
  attendance_worked_minutes: number;
  break_minutes: number;
  productive_minutes: number;
  overtime_minutes: number;
  employee_description: string | null;
  submitted_at: string | null;
  reviewed_by_user_id: number | null;
  reviewed_at: string | null;
  decision_reason: string | null;
  created_at: string;
  updated_at: string | null;
  entries: TimesheetEntry[];
};

export type TimesheetListParams = {
  employee_id?: number;
  status?: TimesheetStatus;
  start_date?: string;
  end_date?: string;
  offset?: number;
  limit?: number;
};

export type TimesheetDailyCreate = {
  business_date: string;
  employee_description?: string | null;
  entries?: TimesheetEntryCreate[];
};

export type TimesheetDecision = {
  decision: "approved" | "rejected";
  decision_reason?: string | null;
};

export type TimesheetPolicy = {
  id: number;
  tenant_id: number;
  is_enabled: boolean;
  is_active: boolean;
  auto_generate_from_attendance: boolean;
  allow_manual_entries: boolean;
  allow_employee_edit_generated_entries: boolean;
  submission_frequency: TimesheetFrequency;
  week_starts_on: number;
  submission_cutoff_days: number;
  require_manager_approval: boolean;
  allow_admin_approval: boolean;
  track_breaks: boolean;
  overtime_enabled: boolean;
  overtime_after_minutes: number;
  overtime_requires_approval: boolean;
  default_work_start_time: string | null;
  default_work_end_time: string | null;
  created_by_user_id: number | null;
  updated_by_user_id: number | null;
  created_at: string;
  updated_at: string | null;
};

export type TimesheetPolicyInput = Partial<Omit<
  TimesheetPolicy,
  "id" | "tenant_id" | "created_by_user_id" | "updated_by_user_id" | "created_at" | "updated_at"
>>;

export const timesheetsApi = {
  list: (params: TimesheetListParams = {}) =>
    get<Timesheet[]>(`${TIMESHEETS_BASE}/${queryString(params)}`),

  get: (timesheetId: number) =>
    get<Timesheet>(`${TIMESHEETS_BASE}/${timesheetId}`),

  createDaily: (payload: TimesheetDailyCreate, employeeId?: number) =>
    post<Timesheet>(
      `${TIMESHEETS_BASE}/daily${queryString({ employee_id: employeeId })}`,
      payload,
    ),

  listEntries: (timesheetId: number) =>
    get<TimesheetEntry[]>(`${TIMESHEETS_BASE}/${timesheetId}/entries`),

  addEntry: (timesheetId: number, payload: TimesheetEntryCreate) =>
    post<TimesheetEntry>(`${TIMESHEETS_BASE}/${timesheetId}/entries`, payload),

  submit: (timesheetId: number) =>
    post<Timesheet>(`${TIMESHEETS_BASE}/${timesheetId}/submit`),

  decide: (timesheetId: number, payload: TimesheetDecision) =>
    post<Timesheet>(`${TIMESHEETS_BASE}/${timesheetId}/decision`, payload),

  getPolicy: () =>
    get<TimesheetPolicy | null>(`${TIMESHEETS_CONFIG_BASE}/policy`),

  createPolicy: (payload: TimesheetPolicyInput) =>
    post<TimesheetPolicy>(`${TIMESHEETS_CONFIG_BASE}/policy`, payload),

  updatePolicy: (payload: TimesheetPolicyInput) =>
    patch<TimesheetPolicy>(`${TIMESHEETS_CONFIG_BASE}/policy`, payload),
};

// -----------------------------------------------------------------------------
// Payroll Inputs
// -----------------------------------------------------------------------------

export type PayrollComponentType = "earning" | "deduction";
export type PayrollCalculationType = "fixed" | "percentage" | "formula";
export type PayrollCycleStatus =
  | "draft" | "processing" | "review" | "approved" | "finalized" | "cancelled";
export type SalaryStructureStatus = "draft" | "active" | "superseded" | "cancelled";
export type PayrollRecordStatus = "draft" | "review" | "approved" | "finalized" | "on_hold";
export type PayrollInputType = "earning" | "deduction" | "reimbursement";
export type PayrollInputStatus = "draft" | "submitted" | "approved" | "rejected" | "applied" | "cancelled";

export type PayrollComponent = {
  id: number;
  tenant_id: number;
  component_code: string;
  component_name: string;
  component_type: PayrollComponentType;
  calculation_type: PayrollCalculationType;
  amount: string | number | null;
  percentage: string | number | null;
  calculation_base: string | null;
  formula_expression: string | null;
  is_taxable: boolean;
  is_statutory: boolean;
  is_active: boolean;
  display_order: number;
  description: string | null;
  created_by_user_id: number | null;
  updated_by_user_id: number | null;
  created_at: string;
  updated_at: string | null;
};

export type PayrollComponentInput = Omit<
  PayrollComponent,
  "id" | "tenant_id" | "created_by_user_id" | "updated_by_user_id" | "created_at" | "updated_at"
>;

export type SalaryStructureComponent = {
  id: number;
  tenant_id: number;
  salary_structure_id: number;
  payroll_component_id: number;
  calculation_type: PayrollCalculationType | null;
  amount: string | number | null;
  percentage: string | number | null;
  calculation_base: string | null;
  formula_expression: string | null;
  display_order: number;
  created_by_user_id: number | null;
  created_at: string;
  updated_at: string | null;
};

export type SalaryStructureComponentInput = {
  payroll_component_id: number;
  calculation_type?: PayrollCalculationType | null;
  amount?: string | number | null;
  percentage?: string | number | null;
  calculation_base?: string | null;
  formula_expression?: string | null;
  display_order?: number;
};

export type EmployeeSalaryStructure = {
  id: number;
  tenant_id: number;
  user_id: number;
  structure_name: string;
  currency: string;
  effective_from: string;
  effective_to: string | null;
  annual_ctc: string | number | null;
  monthly_ctc: string | number | null;
  notes: string | null;
  version_number: number;
  status: SalaryStructureStatus;
  created_by_user_id: number | null;
  approved_by_user_id: number | null;
  approved_at: string | null;
  created_at: string;
  updated_at: string | null;
  components: SalaryStructureComponent[];
};

export type EmployeeSalaryStructureCreate = {
  user_id: number;
  structure_name: string;
  currency?: string;
  effective_from: string;
  effective_to?: string | null;
  annual_ctc?: string | number | null;
  monthly_ctc?: string | number | null;
  notes?: string | null;
  components?: SalaryStructureComponentInput[];
};

export type PayrollCycle = {
  id: number;
  tenant_id: number;
  cycle_name: string;
  period_year: number;
  period_month: number;
  period_start: string;
  period_end: string;
  payment_date: string | null;
  notes: string | null;
  status: PayrollCycleStatus;
  employee_count: number;
  created_by_user_id: number | null;
  approved_by_user_id: number | null;
  approved_at: string | null;
  finalized_by_user_id: number | null;
  finalized_at: string | null;
  created_at: string;
  updated_at: string | null;
};

export type PayrollCycleCreate = {
  cycle_name: string;
  period_year: number;
  period_month: number;
  period_start: string;
  period_end: string;
  payment_date?: string | null;
  notes?: string | null;
};

export type PayrollRecordComponent = {
  id: number;
  tenant_id: number;
  payroll_record_id: number;
  payroll_component_id: number | null;
  component_code: string;
  component_name: string;
  component_type: PayrollComponentType;
  calculation_type: string | null;
  calculation_base: string | null;
  rate: string | number | null;
  quantity: string | number | null;
  amount: string | number;
  line_number: number;
  description: string | null;
  created_at: string;
};

export type PayrollRecord = {
  id: number;
  tenant_id: number;
  payroll_cycle_id: number;
  user_id: number;
  salary_structure_id: number | null;
  status: PayrollRecordStatus;
  currency: string;
  working_days: string | number;
  paid_days: string | number;
  lop_days: string | number;
  overtime_minutes: number;
  gross_earnings: string | number;
  total_deductions: string | number;
  net_pay: string | number;
  component_snapshot: Record<string, unknown>;
  source_snapshot: Record<string, unknown>;
  employee_note: string | null;
  internal_note: string | null;
  calculated_at: string | null;
  approved_by_user_id: number | null;
  approved_at: string | null;
  finalized_by_user_id: number | null;
  finalized_at: string | null;
  created_at: string;
  updated_at: string | null;
  components: PayrollRecordComponent[];
};

export type PayrollInput = {
  id: number;
  tenant_id: number;
  user_id: number;
  payroll_cycle_id: number | null;
  payroll_component_id: number | null;
  input_type: PayrollInputType;
  input_code: string | null;
  title: string;
  description: string | null;
  amount: string | number;
  currency: string;
  effective_date: string;
  source_module: string | null;
  source_record_id: string | null;
  status: PayrollInputStatus;
  submitted_by_user_id: number | null;
  submitted_at: string | null;
  approved_by_user_id: number | null;
  approved_at: string | null;
  rejected_by_user_id: number | null;
  rejected_at: string | null;
  decision_reason: string | null;
  applied_payroll_record_id: number | null;
  applied_at: string | null;
  created_by_user_id: number | null;
  created_at: string;
  updated_at: string | null;
};

export type PayrollInputCreate = {
  user_id: number;
  payroll_cycle_id?: number | null;
  payroll_component_id?: number | null;
  input_type: PayrollInputType;
  input_code?: string | null;
  title: string;
  description?: string | null;
  amount: string | number;
  currency?: string;
  effective_date: string;
  source_module?: string | null;
  source_record_id?: string | null;
};

export type PayrollDecision = {
  decision: "approved" | "rejected";
  decision_reason?: string | null;
};

export type PayrollAuditLog = {
  id: number;
  tenant_id: number;
  actor_user_id: number | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  old_values: Record<string, unknown> | null;
  new_values: Record<string, unknown> | null;
  details: string | null;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
};

export type PayrollCycleProcessResult = {
  cycle: PayrollCycle;
  records: PayrollRecord[];
};

export const payrollApi = {
  listComponents: (includeInactive = false) =>
    get<PayrollComponent[]>(`${PAYROLL_BASE}/components${queryString({ include_inactive: includeInactive })}`),

  createComponent: (payload: PayrollComponentInput) =>
    post<PayrollComponent>(`${PAYROLL_BASE}/components`, payload),

  updateComponent: (componentId: number, payload: Partial<PayrollComponentInput>) =>
    patch<PayrollComponent>(`${PAYROLL_BASE}/components/${componentId}`, payload),

  listSalaryStructures: (employeeId?: number, status?: SalaryStructureStatus) =>
    get<EmployeeSalaryStructure[]>(`${PAYROLL_BASE}/salary-structures${queryString({ employee_id: employeeId, status })}`),

  createSalaryStructure: (payload: EmployeeSalaryStructureCreate) =>
    post<EmployeeSalaryStructure>(`${PAYROLL_BASE}/salary-structures`, payload),

  updateSalaryStructure: (structureId: number, payload: Partial<EmployeeSalaryStructureCreate>) =>
    patch<EmployeeSalaryStructure>(`${PAYROLL_BASE}/salary-structures/${structureId}`, payload),

  approveSalaryStructure: (structureId: number) =>
    post<EmployeeSalaryStructure>(`${PAYROLL_BASE}/salary-structures/${structureId}/approve`),

  listCycles: (status?: PayrollCycleStatus) =>
    get<PayrollCycle[]>(`${PAYROLL_BASE}/cycles${queryString({ status })}`),

  createCycle: (payload: PayrollCycleCreate) =>
    post<PayrollCycle>(`${PAYROLL_BASE}/cycles`, payload),

  updateCycle: (cycleId: number, payload: Partial<PayrollCycleCreate>) =>
    patch<PayrollCycle>(`${PAYROLL_BASE}/cycles/${cycleId}`, payload),

  processCycle: (cycleId: number) =>
    post<PayrollCycleProcessResult>(`${PAYROLL_BASE}/cycles/${cycleId}/process`),

  submitCycle: (cycleId: number) =>
    post<PayrollCycle>(`${PAYROLL_BASE}/cycles/${cycleId}/submit`),

  approveCycle: (cycleId: number) =>
    post<PayrollCycle>(`${PAYROLL_BASE}/cycles/${cycleId}/approve`),

  finalizeCycle: (cycleId: number, decisionReason?: string | null) =>
    post<PayrollCycle>(`${PAYROLL_BASE}/cycles/${cycleId}/finalize`, {
      confirm: true,
      decision_reason: decisionReason ?? null,
    }),

  listCycleRecords: (cycleId: number) =>
    get<PayrollRecord[]>(`${PAYROLL_BASE}/cycles/${cycleId}/records`),

  calculateEmployee: (cycleId: number, employeeId: number) =>
    post<PayrollRecord>(`${PAYROLL_BASE}/cycles/${cycleId}/employees/${employeeId}/calculate`),

  listInputs: (params: { employee_id?: number; cycle_id?: number; status?: PayrollInputStatus } = {}) =>
    get<PayrollInput[]>(`${PAYROLL_BASE}/inputs${queryString(params)}`),

  createInput: (payload: PayrollInputCreate) =>
    post<PayrollInput>(`${PAYROLL_BASE}/inputs`, payload),

  updateInput: (inputId: number, payload: Partial<PayrollInputCreate>) =>
    patch<PayrollInput>(`${PAYROLL_BASE}/inputs/${inputId}`, payload),

  submitInput: (inputId: number) =>
    post<PayrollInput>(`${PAYROLL_BASE}/inputs/${inputId}/submit`),

  decideInput: (inputId: number, payload: PayrollDecision) =>
    post<PayrollInput>(`${PAYROLL_BASE}/inputs/${inputId}/decision`, payload),

  listAuditLogs: (params: { entity_type?: string; entity_id?: string; limit?: number } = {}) =>
    get<PayrollAuditLog[]>(`${PAYROLL_BASE}/audit-logs${queryString(params)}`),
};


// -----------------------------------------------------------------------------
// Performance & Appraisals, employee bank details and payslips
// -----------------------------------------------------------------------------

const PERFORMANCE_BASE = "/api/v1/performance";

export type PerformanceReviewCycle = {
  id: number;
  tenant_id: number;
  name: string;
  description?: string | null;
  period_start: string;
  period_end: string;
  self_assessment_deadline?: string | null;
  manager_review_deadline?: string | null;
  status: "draft" | "active" | "closed" | "cancelled";
  created_by_user_id: number;
  launched_at?: string | null;
  closed_at?: string | null;
  created_at: string;
  updated_at: string;
};

export type PerformanceGoal = {
  id: number;
  tenant_id: number;
  employee_id: number;
  title: string;
  description?: string | null;
  category?: string | null;
  measurement_unit?: string | null;
  target_value?: string | number | null;
  achieved_value?: string | number | null;
  weightage?: string | number | null;
  start_date: string;
  due_date?: string | null;
  employee_notes?: string | null;
  manager_notes?: string | null;
  status: "not_started" | "in_progress" | "at_risk" | "completed" | "cancelled";
  created_by_user_id: number;
  completed_at?: string | null;
  created_at: string;
  updated_at: string;
};

export type PerformanceReviewGoal = {
  id: number;
  review_id: number;
  goal_id: number;
  rating?: string | number | null;
  reviewer_comment?: string | null;
  employee_comment?: string | null;
  created_at: string;
};

export type PerformanceReview = {
  id: number;
  tenant_id: number;
  cycle_id: number;
  employee_id: number;
  reviewer_id?: number | null;
  status: "not_started" | "self_assessment" | "manager_review" | "admin_review" | "acknowledged" | "finalized";
  self_assessment?: string | null;
  employee_strengths?: string | null;
  employee_improvement_areas?: string | null;
  employee_submitted_at?: string | null;
  manager_summary?: string | null;
  manager_strengths?: string | null;
  manager_improvement_areas?: string | null;
  manager_rating?: string | number | null;
  manager_submitted_at?: string | null;
  final_rating?: string | number | null;
  final_comments?: string | null;
  finalized_by_user_id?: number | null;
  finalized_at?: string | null;
  acknowledged_at?: string | null;
  employee_acknowledgement_note?: string | null;
  created_at: string;
  updated_at: string;
  goals: PerformanceReviewGoal[];
};

export type PerformanceFeedback = {
  id: number;
  tenant_id: number;
  employee_id: number;
  author_id: number;
  review_id?: number | null;
  feedback_type: "manager" | "peer" | "recognition" | "development";
  visibility: "employee" | "private_admin";
  rating?: string | number | null;
  message: string;
  created_at: string;
};

export type EmployeeBankAccount = {
  id: number;
  tenant_id: number;
  employee_id: number;
  account_holder_name: string;
  bank_name: string;
  account_number_last4: string;
  ifsc_code: string;
  account_type: "savings" | "current";
  created_at: string;
  updated_at: string;
};

export type EmployeeBankAccountUpdate = {
  account_holder_name: string;
  bank_name: string;
  account_number: string;
  confirm_account_number: string;
  ifsc_code: string;
  account_type: "savings" | "current";
};

export type PerformanceReviewCycleCreate = {
  name: string;
  description?: string | null;
  period_start: string;
  period_end: string;
  self_assessment_deadline?: string | null;
  manager_review_deadline?: string | null;
};

export type PerformanceReviewCycleUpdate = Partial<PerformanceReviewCycleCreate>;

export type PerformanceGoalCreate = {
  employee_id: number;
  title: string;
  description?: string | null;
  category?: string | null;
  measurement_unit?: string | null;
  target_value?: string | number | null;
  achieved_value?: string | number | null;
  weightage?: string | number | null;
  start_date: string;
  due_date?: string | null;
  employee_notes?: string | null;
  manager_notes?: string | null;
};

export type PerformanceGoalUpdate = Partial<Omit<PerformanceGoalCreate, "employee_id">> & {
  status?: PerformanceGoal["status"];
};

export type PerformanceFeedbackCreate = {
  employee_id: number;
  review_id?: number | null;
  feedback_type?: PerformanceFeedback["feedback_type"];
  visibility?: PerformanceFeedback["visibility"];
  rating?: number | null;
  message: string;
};

export const performanceApi = {
  listCycles: () =>
    apiFetch<PerformanceReviewCycle[]>(`${PERFORMANCE_BASE}/cycles`),

  createCycle: (payload: PerformanceReviewCycleCreate) =>
    apiFetch<PerformanceReviewCycle>(`${PERFORMANCE_BASE}/cycles`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  updateCycle: (cycleId: number, payload: PerformanceReviewCycleUpdate) =>
    apiFetch<PerformanceReviewCycle>(`${PERFORMANCE_BASE}/cycles/${cycleId}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),

  launchCycle: (cycleId: number) =>
    apiFetch<PerformanceReviewCycle>(`${PERFORMANCE_BASE}/cycles/${cycleId}/launch`, {
      method: "POST",
    }),

  closeCycle: (cycleId: number) =>
    apiFetch<PerformanceReviewCycle>(`${PERFORMANCE_BASE}/cycles/${cycleId}/close`, {
      method: "POST",
    }),

  listGoals: (params: { employee_id?: number; status?: string } = {}) =>
    apiFetch<PerformanceGoal[]>(`${PERFORMANCE_BASE}/goals${queryString(params)}`),

  createGoal: (payload: PerformanceGoalCreate) =>
    apiFetch<PerformanceGoal>(`${PERFORMANCE_BASE}/goals`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  updateGoal: (goalId: number, payload: PerformanceGoalUpdate) =>
    apiFetch<PerformanceGoal>(`${PERFORMANCE_BASE}/goals/${goalId}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),

  listReviews: (params: { cycle_id?: number; employee_id?: number; status?: string } = {}) =>
    apiFetch<PerformanceReview[]>(`${PERFORMANCE_BASE}/reviews${queryString(params)}`),

  getReview: (reviewId: number) =>
    apiFetch<PerformanceReview>(`${PERFORMANCE_BASE}/reviews/${reviewId}`),

  submitSelfAssessment: (
    reviewId: number,
    payload: {
      self_assessment?: string;
      employee_strengths?: string;
      employee_improvement_areas?: string;
    },
  ) =>
    apiFetch<PerformanceReview>(`${PERFORMANCE_BASE}/reviews/${reviewId}/self-assessment`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),

  submitManagerAssessment: (
    reviewId: number,
    payload: {
      manager_summary?: string;
      manager_strengths?: string;
      manager_improvement_areas?: string;
      manager_rating?: number | null;
    },
  ) =>
    apiFetch<PerformanceReview>(`${PERFORMANCE_BASE}/reviews/${reviewId}/manager-assessment`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),

  finalizeReview: (
    reviewId: number,
    payload: { final_rating: number; final_comments?: string | null },
  ) =>
    apiFetch<PerformanceReview>(`${PERFORMANCE_BASE}/reviews/${reviewId}/finalize`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  acknowledgeReview: (
    reviewId: number,
    payload: { employee_acknowledgement_note?: string | null },
  ) =>
    apiFetch<PerformanceReview>(`${PERFORMANCE_BASE}/reviews/${reviewId}/acknowledge`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  listFeedback: (employeeId?: number) =>
    apiFetch<PerformanceFeedback[]>(
      `${PERFORMANCE_BASE}/feedback${queryString({ employee_id: employeeId })}`,
    ),

  createFeedback: (payload: PerformanceFeedbackCreate) =>
    apiFetch<PerformanceFeedback>(`${PERFORMANCE_BASE}/feedback`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getMyBankAccount: () =>
    apiFetch<EmployeeBankAccount | null>(`${PERFORMANCE_BASE}/my-bank-account`),

  saveMyBankAccount: (payload: EmployeeBankAccountUpdate) =>
    apiFetch<EmployeeBankAccount>(`${PERFORMANCE_BASE}/my-bank-account`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),

  listAdminBankAccounts: () =>
    apiFetch<EmployeeBankAccount[]>(`${PERFORMANCE_BASE}/admin/bank-accounts`),

  getAdminBankAccount: (employeeId: number) =>
    apiFetch<EmployeeBankAccount>(`${PERFORMANCE_BASE}/admin/bank-accounts/${employeeId}`),

  downloadPayslip: (payrollRecordId: number) =>
    apiDownload(
      `${PERFORMANCE_BASE}/payslips/${payrollRecordId}/pdf`,
      `payslip-${payrollRecordId}.pdf`,
    ),
};
