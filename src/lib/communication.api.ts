import { apiFetch, apiUpload } from "@/lib/api";

/**
 * Tenant-scoped communication API client.
 * All requests use the existing authenticated apiFetch helper.
 * Provider credentials and webhook secrets must never be handled here.
 */

const COMMUNICATIONS_BASE = "/api/v1/communications";

export type CommunicationProvider = "dialshree" | "greeter" | "imap" | "pipebot" | "smtp" | "taskvocal";
export type CommunicationChannel = "call" | "whatsapp" | "email";
export type CommunicationDirection = "inbound" | "outbound";
export type WhatsAppConsentStatus = "unknown" | "opted_in" | "opted_out";
export type WhatsAppWindowStatus = "open" | "closed" | string;
export type DialShreeYesNo = "YES" | "NO";

export interface CommunicationIntegration {
  id: number;
  provider: CommunicationProvider | string;
  is_enabled: boolean;
  credentials_configured: boolean;
  settings: Record<string, unknown>;
  connection_status: string;
  last_verified_at: string | null;
  last_error: string | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface CommunicationIntegrationsResponse {
  items: CommunicationIntegration[];
}

export interface SaveCommunicationIntegrationRequest {
  is_enabled: boolean;
  /** Only used for providers that accept tenant-specific credentials (e.g. DialShree). */
  credentials?: Record<string, unknown> | null;
  settings?: Record<string, unknown> | null;
  clear_credentials?: boolean;
}

export interface DialShreeAgentMapping {
  id: number;
  tenant_id: number;
  user_id: number;
  agent_user: string;
  is_active: boolean;
  metadata_json: Record<string, unknown>;
  created_at: string | null;
  updated_at: string | null;
}

export interface DialShreeAgentMappingsResponse {
  items: DialShreeAgentMapping[];
}

export interface SaveDialShreeAgentMappingRequest {
  agent_user: string;
  metadata_json?: Record<string, unknown> | null;
}

export interface DialShreeManualDialRequest {
  agent_user: string;
  search: DialShreeYesNo;
  preview: DialShreeYesNo;
  focus: DialShreeYesNo;
  vendor_id?: string | null;
}

export interface DialShreeExternalStatusRequest {
  value: string;
  callback_datetime?: string | null;
  callback_type?: "USERONLY" | "ANYONE";
  callback_comments?: string | null;
}

export type DialShreeParkCallAction =
  | "PARK_CUSTOMER"
  | "GRAB_CUSTOMER"
  | "PARK_IVR_CUSTOMER"
  | "GRAB_IVR_CUSTOMER";

export interface DialShreeValueRequest {
  value: string;
}

export interface DialShreeListAgentsRequest {
  action: string;
  agent_id: string;
  campaign_id: string;
}

export interface DialShreeChangeIngroupsRequest {
  value: string;
  blended: DialShreeYesNo;
  agent_user: string;
  ingroup_choices: string;
}

export interface WhatsAppTextRequest {
  message_body: string;
  /** Backend currently resolves the recipient from the CRM lead; this is optional in its schema. */
  phone_number?: string;
}

export interface WhatsAppTemplateRequest {
  template_name: string;
  template_language?: string;
  contact: Record<string, unknown>;
  fields?: Record<string, unknown> | null;
  phone_number?: string;
}

export interface WhatsAppConsentRequest {
  consent_status: "opted_in" | "opted_out";
  notes?: string | null;
}

export interface WhatsAppConsent {
  lead_id: number | null;
  channel: "whatsapp";
  consent_status: WhatsAppConsentStatus;
  consent_source: string | null;
  consent_updated_by: number | null;
  consent_updated_at: string | null;
  notes: string | null;
}

export interface WhatsAppConsentHistoryItem {
  id: number;
  lead_id: number;
  channel: "whatsapp";
  previous_status: string | null;
  new_status: string;
  consent_source: string | null;
  changed_by_user_id: number | null;
  notes: string | null;
  changed_at: string | null;
}

export interface PaginationMetadata {
  page: number;
  limit: number;
  total: number;
  total_pages: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  pagination: PaginationMetadata;
}

export interface CommunicationActivity {
  id: number;
  lead_id: number;
  channel: CommunicationChannel;
  direction: CommunicationDirection | string;
  provider: string;
  status: string;
  provider_status: string | null;
  provider_reference: string | null;
  recipient: string | null;
  subject: string | null;
  content: string | null;
  call_disposition: string | null;
  duration_seconds: number | null;
  initiated_by_user_id: number | null;
  assigned_to_user_id: number | null;
  error_message: string | null;
  attempted_at: string | null;
  provider_accepted_at: string | null;
  connected_at: string | null;
  completed_at: string | null;
  delivered_at: string | null;
  read_at: string | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface WhatsAppWindow {
  lead_id: number;
  window_open: boolean;
  can_send_text: boolean;
  template_required: boolean;
  last_customer_message_at: string | null;
  window_expires_at: string | null;
  remaining_seconds: number;
  remaining_minutes: number;
  remaining_hours: number;
  status: WhatsAppWindowStatus;
  reason: string | null;
}

export interface ListCommunicationActivitiesParams {
  page?: number;
  limit?: number;
  channel?: CommunicationChannel;
}

export interface ListConsentHistoryParams {
  page?: number;
  limit?: number;
}

function jsonBody(payload: unknown): Pick<RequestInit, "method" | "headers" | "body"> {
  return {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  };
}

function queryString(params: Record<string, string | number | boolean | undefined>): string {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) search.set(key, String(value));
  });
  const value = search.toString();
  return value ? `?${value}` : "";
}

// -----------------------------------------------------------------------------
// Tenant communication integrations
// -----------------------------------------------------------------------------

export function getCommunicationIntegrations(): Promise<CommunicationIntegrationsResponse> {
  return apiFetch(`${COMMUNICATIONS_BASE}/integrations`);
}

export function saveCommunicationIntegration(
  provider: CommunicationProvider,
  payload: SaveCommunicationIntegrationRequest,
): Promise<CommunicationIntegration> {
  return apiFetch(`${COMMUNICATIONS_BASE}/integrations/${encodeURIComponent(provider)}`, {
    ...jsonBody(payload),
    method: "PUT",
  });
}


// -----------------------------------------------------------------------------
// Tenant email provider presets, SMTP/IMAP verification and mailbox sync
// -----------------------------------------------------------------------------

export type EmailProviderPresetKey = "gmail" | "outlook" | "zoho" | "other";
export type EmailEncryption = "ssl" | "tls" | "starttls" | "none";

export interface EmailServerPreset {
  host: string;
  port: number | null;
  encryption: EmailEncryption;
}

export interface EmailProviderPreset {
  provider: EmailProviderPresetKey;
  label: string;
  smtp: EmailServerPreset;
  imap: EmailServerPreset;
  authentication: {
    smtp: string;
    imap: string;
  };
  notes: string[];
  documentation_url: string | null;
}

export interface EmailProviderPresetsResponse {
  items: EmailProviderPreset[];
  total: number;
}

export interface EmailIntegrationSettings {
  host: string;
  port: number;
  encryption: EmailEncryption;
  username: string;
  [key: string]: unknown;
}

export interface EmailConnectionVerificationResponse {
  provider: "smtp" | "imap";
  connection_status: "connected" | "error" | string;
  message: string;
}

export interface EmailMailboxSyncResponse {
  success: boolean;
  message: string;
  processed: number;
  stored: number;
  ignored: number;
  mailbox_folder: string | null;
  last_processed_uid: number;
  last_synced_at: string;
}

export function getEmailProviderPresets(): Promise<EmailProviderPresetsResponse> {
  return apiFetch("/api/v1/email-providers/presets");
}

export function getEmailProviderPreset(provider: EmailProviderPresetKey): Promise<EmailProviderPreset> {
  return apiFetch(`/api/v1/email-providers/presets/${encodeURIComponent(provider)}`);
}

export function verifyTenantSmtpConnection(): Promise<EmailConnectionVerificationResponse> {
  return apiFetch(`${COMMUNICATIONS_BASE}/integrations/smtp/verify`, { method: "POST" });
}

export function verifyTenantImapConnection(): Promise<EmailConnectionVerificationResponse> {
  return apiFetch(`${COMMUNICATIONS_BASE}/integrations/imap/verify`, { method: "POST" });
}

export function syncTenantEmailMailbox(maxMessages = 100): Promise<EmailMailboxSyncResponse> {
  const boundedMax = Math.min(500, Math.max(1, Math.trunc(maxMessages)));
  return apiFetch(`${COMMUNICATIONS_BASE}/integrations/imap/sync${queryString({ max_messages: boundedMax })}`, {
    method: "POST",
  });
}


// -----------------------------------------------------------------------------
// TaskVocal AI voice calling
// -----------------------------------------------------------------------------

/** Provider-native payloads are intentionally flexible because TaskVocal owns
 * the assistant, campaign, and knowledge-base schemas. Credentials are never
 * accepted by these tenant-facing functions.
 */
export type TaskVocalPayload = Record<string, unknown>;

export interface TaskVocalCallRequest {
  /** Optional override; otherwise the tenant's configured default campaign is used. */
  campaign_id?: string | null;
  call_reason?: string | null;
  variables?: Record<string, unknown> | null;
}

export interface TaskVocalCallRecord {
  activity_id: number;
  lead_id: number;
  provider: "taskvocal";
  channel: "call";
  direction: CommunicationDirection | string;
  status: string;
  provider_status: string | null;
  call_sid: string | null;
  recipient: string | null;
  duration_seconds: number | null;
  call_disposition: string | null;
  error_message: string | null;
  metadata: Record<string, unknown>;
  attempted_at: string | null;
  provider_accepted_at: string | null;
  connected_at: string | null;
  completed_at: string | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface TaskVocalInitiateCallResponse {
  success: boolean;
  message: string;
  call: TaskVocalCallRecord;
  provider_response: Record<string, unknown>;
}

export function createTaskVocalAssistant<T = unknown>(payload: TaskVocalPayload): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/assistants`, { ...jsonBody(payload), method: "POST" });
}

export function getTaskVocalAssistants<T = unknown>(): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/assistants`);
}

export function getTaskVocalAssistant<T = unknown>(agentId: string): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/assistants/${encodeURIComponent(agentId)}`);
}

export function updateTaskVocalAssistant<T = unknown>(agentId: string, payload: TaskVocalPayload): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/assistants/${encodeURIComponent(agentId)}`, {
    ...jsonBody(payload), method: "PATCH",
  });
}

export function deleteTaskVocalAssistant<T = unknown>(agentId: string): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/assistants/${encodeURIComponent(agentId)}`, { method: "DELETE" });
}

export function createTaskVocalKnowledgeDocument<T = unknown>(payload: TaskVocalPayload): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/knowledge/documents`, { ...jsonBody(payload), method: "POST" });
}

export function uploadTaskVocalKnowledgeFiles<T = unknown>(files: File[]): Promise<T> {
  const formData = new FormData();
  files.forEach((file) => formData.append("files", file));
  return apiUpload(`${COMMUNICATIONS_BASE}/taskvocal/knowledge/files`, formData);
}

export function searchTaskVocalKnowledge<T = unknown>(payload: TaskVocalPayload): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/knowledge/search`, { ...jsonBody(payload), method: "POST" });
}

export function getTaskVocalKnowledgeDocuments<T = unknown>(): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/knowledge/documents`);
}

export function getTaskVocalKnowledgeDocument<T = unknown>(docName: string): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/knowledge/documents/${encodeURIComponent(docName)}`);
}

export function replaceTaskVocalKnowledgeDocument<T = unknown>(docName: string, payload: TaskVocalPayload): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/knowledge/documents/${encodeURIComponent(docName)}`, {
    ...jsonBody(payload), method: "PUT",
  });
}

export function deleteTaskVocalKnowledgeDocument<T = unknown>(docName: string): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/knowledge/documents/${encodeURIComponent(docName)}`, {
    method: "DELETE",
  });
}

export function createTaskVocalCampaign<T = unknown>(payload: TaskVocalPayload): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/campaigns`, { ...jsonBody(payload), method: "POST" });
}

export function getTaskVocalCampaigns<T = unknown>(): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/campaigns`);
}

export function getTaskVocalCampaign<T = unknown>(campaignId: string): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/campaigns/${encodeURIComponent(campaignId)}`);
}

export function getTaskVocalCampaignContacts<T = unknown>(campaignId: string): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/campaigns/${encodeURIComponent(campaignId)}/contacts`);
}

export function updateTaskVocalCampaign<T = unknown>(campaignId: string, payload: TaskVocalPayload): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/campaigns/${encodeURIComponent(campaignId)}`, {
    ...jsonBody(payload), method: "PATCH",
  });
}

export function deleteTaskVocalCampaign<T = unknown>(campaignId: string): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/campaigns/${encodeURIComponent(campaignId)}`, { method: "DELETE" });
}

export function initiateTaskVocalLeadCall(
  leadId: number,
  payload: TaskVocalCallRequest = {},
): Promise<TaskVocalInitiateCallResponse> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/leads/${leadId}/calls`, {
    ...jsonBody(payload), method: "POST",
  });
}

export function getTaskVocalCall(activityId: number): Promise<TaskVocalCallRecord> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/calls/${activityId}`);
}

export function getTaskVocalCallLogs<T = unknown>(activityId: number): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/calls/${activityId}/logs`);
}

export function stopTaskVocalCall<T = unknown>(activityId: number): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/taskvocal/calls/${activityId}/stop`, { method: "POST" });
}

// -----------------------------------------------------------------------------
// DialShree
// -----------------------------------------------------------------------------

export function getDialShreeLoggedInAgents<T = unknown>(): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/dialshree/agents/logged-in`);
}

export function setDialShreeAgentExternalStatus<T = unknown>(
  agentUser: string,
  payload: DialShreeExternalStatusRequest,
): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/dialshree/agents/${encodeURIComponent(agentUser)}/status`, {
    ...jsonBody(payload), method: "POST",
  });
}

export function pauseDialShreeAgent<T = unknown>(agentUser: string): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/dialshree/agents/${encodeURIComponent(agentUser)}/pause`, {
    method: "POST",
  });
}

export function resumeDialShreeAgent<T = unknown>(agentUser: string): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/dialshree/agents/${encodeURIComponent(agentUser)}/resume`, {
    method: "POST",
  });
}

export function hangupDialShreeAgentCall<T = unknown>(agentUser: string): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/dialshree/agents/${encodeURIComponent(agentUser)}/hangup`, {
    method: "POST",
  });
}

export function manualDialLead<T = unknown>(
  leadId: number,
  payload: DialShreeManualDialRequest,
): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/dialshree/leads/${leadId}/manual-dial`, {
    ...jsonBody(payload), method: "POST",
  });
}

export function parkDialShreeCall<T = unknown>(
  agentUser: string,
  value: DialShreeParkCallAction,
): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/dialshree/agents/${encodeURIComponent(agentUser)}/park-call`, {
    ...jsonBody({ value }), method: "POST",
  });
}

export function setDialShreePauseCode<T = unknown>(agentUser: string, value: string): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/dialshree/agents/${encodeURIComponent(agentUser)}/pause-code`, {
    ...jsonBody({ value }), method: "POST",
  });
}

export function listDialShreeAgents<T = unknown>(payload: DialShreeListAgentsRequest): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/dialshree/agents/list`, {
    ...jsonBody(payload), method: "POST",
  });
}

export function changeDialShreeAgentIngroups<T = unknown>(payload: DialShreeChangeIngroupsRequest): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/dialshree/agents/change-ingroups`, {
    ...jsonBody(payload), method: "POST",
  });
}

export function getDialShreeAgentMappings(activeOnly = false): Promise<DialShreeAgentMappingsResponse> {
  return apiFetch(`${COMMUNICATIONS_BASE}/dialshree/agents/mappings${queryString({ active_only: activeOnly })}`);
}

export function saveDialShreeAgentMapping(
  userId: number,
  payload: SaveDialShreeAgentMappingRequest,
): Promise<DialShreeAgentMapping> {
  return apiFetch(`${COMMUNICATIONS_BASE}/dialshree/agents/mappings/${userId}`, {
    ...jsonBody(payload), method: "PUT",
  });
}

export function deactivateDialShreeAgentMapping(mappingId: number): Promise<DialShreeAgentMapping> {
  return apiFetch(`${COMMUNICATIONS_BASE}/dialshree/agents/mappings/${mappingId}`, {
    method: "DELETE",
  });
}

// -----------------------------------------------------------------------------
// WhatsApp / Pipebot
// -----------------------------------------------------------------------------

export function sendLeadWhatsAppText<T = unknown>(
  leadId: number,
  payload: WhatsAppTextRequest,
): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/whatsapp/leads/${leadId}/text`, {
    ...jsonBody(payload), method: "POST",
  });
}

export function sendLeadWhatsAppTemplate<T = unknown>(
  leadId: number,
  payload: WhatsAppTemplateRequest,
): Promise<T> {
  return apiFetch(`${COMMUNICATIONS_BASE}/whatsapp/leads/${leadId}/template`, {
    ...jsonBody(payload), method: "POST",
  });
}

export function getLeadWhatsAppWindow(leadId: number): Promise<WhatsAppWindow> {
  return apiFetch(`${COMMUNICATIONS_BASE}/whatsapp/leads/${leadId}/window`);
}

export function getLeadWhatsAppConsent(leadId: number): Promise<WhatsAppConsent> {
  return apiFetch(`${COMMUNICATIONS_BASE}/whatsapp/leads/${leadId}/consent`);
}

export function updateLeadWhatsAppConsent(
  leadId: number,
  payload: WhatsAppConsentRequest,
): Promise<WhatsAppConsent> {
  return apiFetch(`${COMMUNICATIONS_BASE}/whatsapp/leads/${leadId}/consent`, {
    ...jsonBody(payload), method: "PUT",
  });
}

export function getLeadWhatsAppConsentHistory(
  leadId: number,
  params: ListConsentHistoryParams = {},
): Promise<PaginatedResponse<WhatsAppConsentHistoryItem>> {
  return apiFetch(`${COMMUNICATIONS_BASE}/whatsapp/leads/${leadId}/consent/history${queryString({
    page: params.page ?? 1,
    limit: params.limit ?? 20,
  })}`);
}

// -----------------------------------------------------------------------------
// Shared lead communication history
// -----------------------------------------------------------------------------

export function getLeadCommunicationActivities(
  leadId: number,
  params: ListCommunicationActivitiesParams = {},
): Promise<PaginatedResponse<CommunicationActivity>> {
  return apiFetch(`${COMMUNICATIONS_BASE}/leads/${leadId}/activities${queryString({
    page: params.page ?? 1,
    limit: params.limit ?? 20,
    channel: params.channel,
  })}`);
}


// -----------------------------------------------------------------------------
// Lead-specific email inbox and composer
// -----------------------------------------------------------------------------

export type LeadEmailFolder = "all" | "sent" | "received";

export interface LeadEmailMessage {
  id: number;
  lead_id: number;
  thread_id: string;
  message_id: string | null;
  in_reply_to: string | null;
  references: string | null;
  direction: CommunicationDirection | string;
  provider: string;
  status: string;
  provider_status: string | null;
  sender_name: string | null;
  sender_email: string | null;
  recipient: string | null;
  to: string | string[] | null;
  cc: string | string[] | null;
  subject: string | null;
  content: string | null;
  sent_or_received_at: string | null;
  attempted_at: string | null;
  provider_accepted_at: string | null;
  delivered_at: string | null;
  created_at: string | null;
  metadata: Record<string, unknown>;
}

export interface LeadEmailThread {
  thread_id: string;
  lead_id: number;
  subject: string | null;
  latest_message_at: string | null;
  first_message_at: string | null;
  message_count: number;
  sent_count: number;
  received_count: number;
  last_direction: CommunicationDirection | string;
  last_message_preview: string | null;
  messages: LeadEmailMessage[];
}

export interface LeadEmailThreadsResponse {
  lead: { id: number; name: string | null; email: string | null };
  folder: LeadEmailFolder;
  items: LeadEmailThread[];
  pagination: PaginationMetadata;
  message_totals: { sent: number; received: number; all: number };
  truncated: boolean;
}

export interface ListLeadEmailThreadsParams {
  folder?: LeadEmailFolder;
  page?: number;
  limit?: number;
}

export interface EmailTemplate {
  id: number;
  tenant_id: number | null;
  name: string;
  category: string | null;
  subject: string;
  html_body: string;
  text_body: string | null;
  available_variables: string[];
  source_filename?: string | null;
  is_system: boolean;
  is_default: boolean;
  is_active: boolean;
  created_by_user_id?: number | null;
  updated_by_user_id?: number | null;
  created_at: string;
  updated_at: string;
}

export interface EmailTemplateListResponse {
  items: EmailTemplate[];
  total: number;
}

export interface EmailTemplatePreviewRequest {
  variables: Record<string, unknown>;
}

export interface EmailTemplatePreviewResponse {
  subject: string;
  html_body: string;
  text_body: string;
  available_variables: string[];
}

export interface SendLeadEmailRequest {
  /** Use either a saved template or a manual subject/body, never both. */
  template_id?: number;
  template_variables?: Record<string, unknown>;
  subject?: string;
  message_body?: string;
  /** Set when replying to an existing message to preserve email threading. */
  in_reply_to?: string;
  references?: string;
}

export interface SendLeadEmailResponse {
  success: boolean;
  message: string;
  activity_id: number;
  recipient: string;
  status: string;
}

export function getLeadEmailThreads(
  leadId: number,
  params: ListLeadEmailThreadsParams = {},
): Promise<LeadEmailThreadsResponse> {
  return apiFetch(`${COMMUNICATIONS_BASE}/leads/${encodeURIComponent(String(leadId))}/email-threads${queryString({
    folder: params.folder ?? "all",
    page: params.page ?? 1,
    limit: params.limit ?? 20,
  })}`);
}

export function getEmailTemplates(params: {
  category?: string;
  include_inactive?: boolean;
  skip?: number;
  limit?: number;
} = {}): Promise<EmailTemplateListResponse> {
  return apiFetch(`/api/v1/email-templates${queryString(params)}`);
}

export function getEmailTemplate(templateId: number): Promise<EmailTemplate> {
  return apiFetch(`/api/v1/email-templates/${encodeURIComponent(String(templateId))}`);
}

export function previewEmailTemplate(
  templateId: number,
  payload: EmailTemplatePreviewRequest,
): Promise<EmailTemplatePreviewResponse> {
  return apiFetch(`/api/v1/email-templates/${encodeURIComponent(String(templateId))}/preview`, {
    ...jsonBody(payload),
    method: "POST",
  });
}

export function sendLeadEmail(
  leadId: number,
  payload: SendLeadEmailRequest,
): Promise<SendLeadEmailResponse> {
  return apiFetch(`${COMMUNICATIONS_BASE}/email/leads/${encodeURIComponent(String(leadId))}/send`, {
    ...jsonBody(payload),
    method: "POST",
  });
}
