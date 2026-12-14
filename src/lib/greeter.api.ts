
import { apiFetch } from "@/lib/api";

const SUPERADMIN_GREETER_BASE = "/api/v1/superadmin/greeter";
const COMMUNICATIONS_GREETER_BASE = "/api/v1/communications/greeter";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface GreeterPlatformConfig {
  provider: string;
  account_id: string | null;
  api_base_url: string | null;
  is_enabled: boolean;
  connection_status: string;
  has_credentials: boolean;
  last_verified_at: string | null;
  last_error: string | null;
}

export interface UpdateGreeterPlatformConfigRequest {
  account_id?: string | null;
  api_base_url?: string | null;
  is_enabled: boolean;
  credentials?: Record<string, unknown> | null;
  settings?: Record<string, unknown> | null;
  clear_credentials?: boolean;
}

export interface GreeterAgentMapping {
  id: number;
  tenant_id: number;
  tenant_name?: string | null;
  user_id: number;
  user_name?: string | null;
  user_email?: string | null;
  user_status?: string | null;
  agent_number: string;
  is_active: boolean;
  metadata_json: Record<string, unknown>;
  created_at?: string | null;
  updated_at?: string | null;
}

export interface CreateGreeterAgentMappingRequest {
  tenant_id: number;
  user_id: number;
  agent_number: string;
  metadata_json?: Record<string, unknown>;
}

export interface GreeterAgentMappingSaveResponse {
  id: number;
  tenant_id: number;
  user_id: number;
  agent_number: string;
  is_active: boolean;
  metadata_json: Record<string, unknown>;
  message: string;
}

export interface GreeterAgentMappingDeactivateResponse {
  id: number;
  tenant_id: number;
  user_id: number;
  agent_number: string;
  is_active: boolean;
  message: string;
}

export interface GreeterCallAvailability {
  available: boolean;
  reason: string | null;
  agent_number: string | null;
}

export interface GreeterCallRequestResponse {
  activity_id: number;
  lead_id: number;
  provider: string;
  status: string;
  request_accepted: boolean;
  message: string;
}

// Super Admin data used by the mapping interface.

export interface GreeterTenantOption {
  id: number;
  name: string;
  subdomain?: string | null;
  status?: string;
}

export interface GreeterUserOption {
  id: number;
  full_name: string;
  email: string;
  role: string;
  status: string;
  tenant_id: number | null;
}

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function jsonBody(
  payload: unknown,
): Pick<RequestInit, "method" | "headers" | "body"> {
  return {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  };
}

function queryString(
  params: Record<string, string | number | boolean | undefined>,
): string {
  const search = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) {
      search.set(key, String(value));
    }
  });

  const result = search.toString();
  return result ? `?${result}` : "";
}

// -----------------------------------------------------------------------------
// Super Admin — Central Greeter Configuration
// -----------------------------------------------------------------------------

export function getGreeterPlatformConfig(): Promise<GreeterPlatformConfig> {
  return apiFetch(`${SUPERADMIN_GREETER_BASE}/config`);
}

export function updateGreeterPlatformConfig(
  payload: UpdateGreeterPlatformConfigRequest,
): Promise<GreeterPlatformConfig> {
  return apiFetch(`${SUPERADMIN_GREETER_BASE}/config`, {
    ...jsonBody(payload),
    method: "PUT",
  });
}

// -----------------------------------------------------------------------------
// Super Admin — Greeter Agent Mappings
// -----------------------------------------------------------------------------

export function getGreeterAgentMappings(params: {
  tenant_id?: number;
  active_only?: boolean;
} = {}): Promise<GreeterAgentMapping[]> {
  return apiFetch(
    `${SUPERADMIN_GREETER_BASE}/mappings${queryString({
      tenant_id: params.tenant_id,
      active_only: params.active_only,
    })}`,
  );
}

export function saveGreeterAgentMapping(
  payload: CreateGreeterAgentMappingRequest,
): Promise<GreeterAgentMappingSaveResponse> {
  return apiFetch(`${SUPERADMIN_GREETER_BASE}/mappings`, {
    ...jsonBody(payload),
    method: "PUT",
  });
}

export function deactivateGreeterAgentMapping(
  mappingId: number,
): Promise<GreeterAgentMappingDeactivateResponse> {
  return apiFetch(
    `${SUPERADMIN_GREETER_BASE}/mappings/${mappingId}`,
    {
      method: "DELETE",
    },
  );
}

// -----------------------------------------------------------------------------
// Super Admin — Tenant and User Options
// -----------------------------------------------------------------------------

export function getGreeterTenantOptions(params: {
  search?: string;
  status?: string;
  skip?: number;
  limit?: number;
} = {}): Promise<GreeterTenantOption[]> {
  return apiFetch(
    `/api/v1/superadmin/clients${queryString({
      search: params.search,
      status: params.status,
      skip: params.skip ?? 0,
      limit: params.limit ?? 100,
    })}`,
  );
}

export function getGreeterUserOptions(params: {
  tenant_id?: number;
  role?: string;
  skip?: number;
  limit?: number;
} = {}): Promise<GreeterUserOption[]> {
  return apiFetch(
    `/api/v1/superadmin/users${queryString({
      tenant_id: params.tenant_id,
      role: params.role,
      skip: params.skip ?? 0,
      limit: params.limit ?? 100,
    })}`,
  );
}

// -----------------------------------------------------------------------------
// CRM User — Own Greeter Calling Availability
// -----------------------------------------------------------------------------

export function getMyGreeterCallAvailability(): Promise<GreeterCallAvailability> {
  return apiFetch(`${COMMUNICATIONS_GREETER_BASE}/me`);
}

// -----------------------------------------------------------------------------
// CRM User — Click-to-Call
// -----------------------------------------------------------------------------

export function initiateGreeterLeadCall(
  leadId: number,
): Promise<GreeterCallRequestResponse> {
  return apiFetch(
    `${COMMUNICATIONS_GREETER_BASE}/leads/${leadId}/call`,
    {
      method: "POST",
    },
  );
}
