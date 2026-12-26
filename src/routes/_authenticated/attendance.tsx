import { useEffect, useState } from "react";
import { defineRoute } from "@/lib/router-compat";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Fingerprint,
  ShieldCheck,
  Loader2,
  KeyRound,
  RefreshCw,
  Shield,
  Smartphone,
  Users,
  Clock,
  MapPin,
  CalendarDays,
} from "lucide-react";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AttendanceRegisterPanel } from "./attendance/register";

export const Route = defineRoute("/_authenticated/attendance")({
  head: () => ({ meta: [{ title: "Attendance — DigiCRM AI" }] }),
  component: AttendancePage,
});

type RegistrationOptions = {
  challenge: string;
  user: {
    id: string;
    name: string;
    displayName: string;
  };
  excludeCredentials?: Array<{
    id: string;
    type: "public-key";
    transports?: AuthenticatorTransport[];
  }>;
  [key: string]: any;
};

type AuthenticationOptions = {
  challenge: string;
  timeout?: number;
  rpId?: string;
  allowCredentials?: Array<{
    id: string;
    type: "public-key";
    transports?: AuthenticatorTransport[];
  }>;
  userVerification?: UserVerificationRequirement;
  [key: string]: any;
};

type ManagedCredential = {
  id: number;
  credential_name: string;
  transports: string[];
  is_active: boolean;
  backup_eligible: boolean;
  backup_state: boolean;
  registered_at: string | null;
  last_used_at: string | null;
  revoked_at: string | null;
};

type ManagedEmployee = {
  user_id: number;
  employee_name: string;
  email: string;
  role: string;
  department: string | null;
  manager_id: number | null;
  is_current_user: boolean;
  devices: ManagedCredential[];
};

type ManagedCredentialGroup = {
  key: string;
  label: string;
  employees: ManagedEmployee[];
};

type ManagedCredentialsResponse = {
  scope: "self" | "team" | "tenant";
  total_employees: number;
  total_devices: number;
  groups: ManagedCredentialGroup[];
};

function formatDeviceDate(value: string | null): string {
  if (!value) return "Never";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString();
}

function base64UrlToBuffer(value: string): ArrayBuffer {
  const base64 = value
    .replace(/-/g, "+")
    .replace(/_/g, "/")
    .padEnd(Math.ceil(value.length / 4) * 4, "=");

  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return bytes.buffer;
}

function bufferToBase64Url(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";

  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }

  return window
    .btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}


type AttendancePunch = {
  id: number;
  event_type: "check_in" | "check_out";
  business_date: string;
  server_received_at: string;
  client_captured_at: string | null;
  latitude: number | null;
  longitude: number | null;
  gps_accuracy_m: number | null;
  location_name: string | null;
  location_address: string | null;
  review_status: string;
  review_reason: string | null;
  auth_source: string;
};

type AttendanceHistoryRow = {
  summary_id: number;
  employee: { id: number; name: string; email: string; department: string | null; designation: string | null; role: string };
  business_date: string;
  status: string;
  first_check_in_at: string | null;
  last_check_out_at: string | null;
  scheduled_working_minutes: number;
  worked_minutes: number;
  break_minutes: number;
  late_minutes: number;
  overtime_minutes: number;
  is_late: boolean;
  is_half_day: boolean;
  missing_check_out: boolean;
  review_required: boolean;
  review_reason: string | null;
  calculated_at: string | null;
};

type AttendanceHistoryResponse = {
  date_range: { start_date: string; end_date: string };
  page: number;
  page_size: number;
  total: number;
  total_pages: number;
  rows: AttendanceHistoryRow[];
};

type AttendanceStatusResponse = {
  business_date: string;
  timezone: string;
  attendance_state: "checked_in" | "checked_out";
  is_checked_in: boolean;
  open_check_in_at: string | null;
  total_punches: number;
  punches: AttendancePunch[];
};

function localDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getAttendancePeriod(period: "today" | "week" | "month") {
  const today = new Date();
  const end = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  let start = new Date(end);
  if (period === "week") {
    const day = (end.getDay() + 6) % 7;
    start.setDate(end.getDate() - day);
  } else if (period === "month") {
    start = new Date(end.getFullYear(), end.getMonth(), 1);
  }
  return { start_date: localDateString(start), end_date: localDateString(end) };
}

function formatAttendanceDuration(minutes: number | null | undefined): string {
  const safeMinutes = Math.max(0, Number(minutes || 0));
  const hours = Math.floor(safeMinutes / 60);
  const remaining = safeMinutes % 60;
  return `${hours}h ${String(remaining).padStart(2, "0")}m`;
}

function formatAttendanceStatus(status: string): string {
  return (status || "pending").replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function AttendancePage() {
  const { user, isAdmin, isManager, isSuperAdmin } = useAuth();
  // HR & Workforce uses the canonical "manager" role; retain sales_manager compatibility.
  const isAttendanceManager = isManager || String(user?.role || "").trim().toLowerCase() === "manager";
  const canViewTeamRegister = (isAdmin || isAttendanceManager) && !isSuperAdmin;

  const [credentialName, setCredentialName] = useState("My device");
  const [loading, setLoading] = useState(false);
  const [authenticating, setAuthenticating] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [managedCredentials, setManagedCredentials] = useState<ManagedCredentialsResponse | null>(null);
  const [managedCredentialsLoading, setManagedCredentialsLoading] = useState(true);
  const [revokingCredentialId, setRevokingCredentialId] = useState<number | null>(null);
  const [punching, setPunching] = useState<"check_in" | "check_out" | null>(null);
  const [lastPunchMessage, setLastPunchMessage] = useState<string | null>(null);
  const [attendanceStatus, setAttendanceStatus] = useState<AttendanceStatusResponse | null>(null);
  const [attendanceStatusLoading, setAttendanceStatusLoading] = useState(true);
  const [historyPeriod, setHistoryPeriod] = useState<"today" | "week" | "month">("today");
  const [attendanceHistory, setAttendanceHistory] = useState<AttendanceHistoryResponse | null>(null);
  const [attendanceHistoryLoading, setAttendanceHistoryLoading] = useState(false);

  const refreshAttendanceStatus = async () => {
    setAttendanceStatusLoading(true);
    try {
      const response = await apiFetch<AttendanceStatusResponse>(
        "/api/v1/attendance/status",
        { method: "GET" }
      );
      setAttendanceStatus(response);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error ?? "");
      toast.error(message || "Unable to load today's attendance status.");
      setAttendanceStatus(null);
    } finally {
      setAttendanceStatusLoading(false);
    }
  };

  useEffect(() => {
    refreshAttendanceStatus();
  }, []);

  const refreshAttendanceHistory = async (period: "today" | "week" | "month" = historyPeriod) => {
    if (!user?.id) return;
    setAttendanceHistoryLoading(true);
    try {
      const range = getAttendancePeriod(period);
      const params = new URLSearchParams({
        start_date: range.start_date,
        end_date: range.end_date,
        employee_id: String(user.id),
        page: "1",
        page_size: "100",
      });
      const response = await apiFetch<AttendanceHistoryResponse>(
        `/api/v1/attendance/register?${params.toString()}`,
        { method: "GET" }
      );
      setAttendanceHistory(response);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error ?? "");
      toast.error(message || "Unable to load your attendance history.");
      setAttendanceHistory(null);
    } finally {
      setAttendanceHistoryLoading(false);
    }
  };

  useEffect(() => {
    refreshAttendanceHistory(historyPeriod);
  }, [historyPeriod, user?.id]);

  const openAttendanceComplaint = (row: AttendanceHistoryRow) => {
    const params = new URLSearchParams({
      tab: "submit",
      business_date: row.business_date,
    });
    if (row.missing_check_out) {
      params.set("correction_type", "missed_check_out");
    }
    window.location.href = `/attendance/reviews?${params.toString()}`;
  };

  useEffect(() => {
    let active = true;

    const loadManagedCredentials = async () => {
      setManagedCredentialsLoading(true);
      try {
        const response = await apiFetch<ManagedCredentialsResponse>(
          "/api/v1/attendance/webauthn/managed-credentials",
          { method: "GET" }
        );
        if (active) setManagedCredentials(response);
      } catch (error) {
        // Super Admin is intentionally excluded by the backend (403).
        // Do not render the employee device-management section for that role.
        const message = error instanceof Error ? error.message : String(error ?? "");
        if (!/403|forbidden/i.test(message)) {
          toast.error("Unable to load registered employee devices.");
        }
        if (active) setManagedCredentials(null);
      } finally {
        if (active) setManagedCredentialsLoading(false);
      }
    };

    loadManagedCredentials();
    return () => { active = false; };
  }, []);

  const refreshManagedCredentials = async () => {
    setManagedCredentialsLoading(true);
    try {
      const response = await apiFetch<ManagedCredentialsResponse>(
        "/api/v1/attendance/webauthn/managed-credentials",
        { method: "GET" }
      );
      setManagedCredentials(response);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error ?? "");
      if (!/403|forbidden/i.test(message)) {
        toast.error("Unable to refresh registered employee devices.");
      }
      setManagedCredentials(null);
    } finally {
      setManagedCredentialsLoading(false);
    }
  };

  const revokeManagedCredential = async (device: ManagedCredential, employee: ManagedEmployee) => {
    if (!device.is_active || revokingCredentialId !== null) return;

    const reason = window.prompt(
      `Enter the reason for revoking "${device.credential_name || "this device"}" belonging to ${employee.employee_name}. (At least 5 characters)`
    );
    if (reason === null) return;

    const trimmedReason = reason.trim();
    if (trimmedReason.length < 5) {
      toast.error("Please enter a reason of at least 5 characters.");
      return;
    }
    if (trimmedReason.length > 500) {
      toast.error("The reason cannot exceed 500 characters.");
      return;
    }

    const confirmed = window.confirm(
      `Revoke this passkey for ${employee.employee_name}? They will no longer be able to authenticate with this credential.`
    );
    if (!confirmed) return;

    setRevokingCredentialId(device.id);
    try {
      await apiFetch(`/api/v1/attendance/webauthn/credentials/${device.id}`, {
        method: "DELETE",
        body: JSON.stringify({ reason: trimmedReason }),
      });
      toast.success("Passkey revoked and audit record saved.");
      await refreshManagedCredentials();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to revoke this passkey.";
      toast.error(message);
    } finally {
      setRevokingCredentialId(null);
    }
  };

  const ensureWebAuthnAvailable = () => {
    if (!window.isSecureContext || !navigator.credentials) {
      throw new Error(
        "Passkeys require HTTPS or a supported localhost environment."
      );
    }

    if (!window.PublicKeyCredential) {
      throw new Error("This browser does not support passkeys.");
    }
  };

  const registerPasskey = async () => {
    try {
      ensureWebAuthnAvailable();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Passkeys are unavailable.");
      return;
    }

    setLoading(true);
    setRegistered(false);
    setAuthenticated(false);

    try {
      // 1. Request registration options from DigiCRM backend.
      const options = await apiFetch<RegistrationOptions>(
        "/api/v1/attendance/webauthn/register/options",
        { method: "POST" }
      );

      // 2. Convert Base64URL values into browser-compatible buffers.
      const publicKey: PublicKeyCredentialCreationOptions = {
        ...options,
        challenge: base64UrlToBuffer(options.challenge),
        user: {
          ...options.user,
          id: base64UrlToBuffer(options.user.id),
        },
        excludeCredentials: (options.excludeCredentials || []).map(
          (item) => ({
            ...item,
            id: base64UrlToBuffer(item.id),
          })
        ),
      } as PublicKeyCredentialCreationOptions;

      // 3. Open the device's native passkey registration interface.
      const result = await navigator.credentials.create({ publicKey });

      if (!result) {
        throw new Error("Passkey registration was cancelled.");
      }

      const credential = result as PublicKeyCredential;
      const response =
        credential.response as AuthenticatorAttestationResponse;

      // 4. Serialize the browser credential for the backend.
      const credentialPayload = {
        id: credential.id,
        rawId: bufferToBase64Url(credential.rawId),
        type: credential.type,
        response: {
          clientDataJSON: bufferToBase64Url(response.clientDataJSON),
          attestationObject: bufferToBase64Url(response.attestationObject),
          transports:
            typeof response.getTransports === "function"
              ? response.getTransports()
              : [],
        },
        clientExtensionResults: credential.getClientExtensionResults(),
      };

      // 5. Verify the attestation and save the public credential.
      await apiFetch("/api/v1/attendance/webauthn/register/verify", {
        method: "POST",
        body: JSON.stringify({
          credential: credentialPayload,
          credential_name: credentialName.trim() || "My device",
        }),
      });

      setRegistered(true);
      toast.success("Passkey registered successfully.");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to register passkey.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const authenticateWithPasskey = async () => {
    try {
      ensureWebAuthnAvailable();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Passkeys are unavailable.");
      return;
    }

    setAuthenticating(true);
    setAuthenticated(false);

    try {
      // 1. Ask the backend for a fresh, single-use authentication challenge.
      const options = await apiFetch<AuthenticationOptions>(
        "/api/v1/attendance/webauthn/authenticate/options",
        { method: "POST" }
      );

      if (!options.challenge) {
        throw new Error("The server did not return an authentication challenge.");
      }

      // 2. Convert challenge and allowed credential IDs for the browser API.
      const publicKey: PublicKeyCredentialRequestOptions = {
        ...options,
        challenge: base64UrlToBuffer(options.challenge),
        allowCredentials: (options.allowCredentials || []).map((item) => ({
          ...item,
          id: base64UrlToBuffer(item.id),
        })),
      } as PublicKeyCredentialRequestOptions;

      // 3. Invoke Windows Hello / platform or security-key passkey prompt.
      const result = await navigator.credentials.get({ publicKey });

      if (!result) {
        throw new Error("Passkey authentication was cancelled.");
      }

      const credential = result as PublicKeyCredential;
      const response =
        credential.response as AuthenticatorAssertionResponse;

      // 4. Send the signed assertion to the backend for cryptographic verification.
      const credentialPayload = {
        id: credential.id,
        rawId: bufferToBase64Url(credential.rawId),
        type: credential.type,
        response: {
          authenticatorData: bufferToBase64Url(response.authenticatorData),
          clientDataJSON: bufferToBase64Url(response.clientDataJSON),
          signature: bufferToBase64Url(response.signature),
          userHandle: response.userHandle
            ? bufferToBase64Url(response.userHandle)
            : null,
        },
        clientExtensionResults: credential.getClientExtensionResults(),
      };

      const verification = await apiFetch<{ authenticated?: boolean; message?: string }>(
        "/api/v1/attendance/webauthn/authenticate/verify",
        {
          method: "POST",
          body: JSON.stringify({ credential: credentialPayload }),
        }
      );

      if (verification?.authenticated !== true) {
        throw new Error(verification?.message || "The backend did not confirm authentication.");
      }

      setAuthenticated(true);
      toast.success("Passkey authentication successful.");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to authenticate with this passkey.";
      toast.error(message);
    } finally {
      setAuthenticating(false);
    }
  };

  const captureAttendanceLocation = async (): Promise<{
    latitude: number;
    longitude: number;
    accuracy_m: number;
    captured_at: string;
  }> => {
    if (!navigator.geolocation) {
      throw new Error("This browser does not support location services.");
    }
    if (!window.isSecureContext) {
      throw new Error("GPS attendance requires HTTPS or localhost.");
    }

    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (position) => resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy_m: position.coords.accuracy,
          captured_at: new Date(position.timestamp).toISOString(),
        }),
        (error) => {
          const messages: Record<number, string> = {
            1: "Location permission was denied. Allow location access to record attendance.",
            2: "Your current location could not be determined. Please try again.",
            3: "Location request timed out. Please try again.",
          };
          reject(new Error(messages[error.code] || "Unable to capture your location."));
        },
        { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
      );
    });
  };

  const recordAttendancePunch = async (eventType: "check_in" | "check_out") => {
    try {
      ensureWebAuthnAvailable();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Passkeys are unavailable.");
      return;
    }

    setPunching(eventType);
    setLastPunchMessage(null);

    try {
      // Capture GPS immediately before the passkey ceremony so the location timestamp is fresh.
      const location = await captureAttendanceLocation();

      const options = await apiFetch<AuthenticationOptions>(
        "/api/v1/attendance/webauthn/authenticate/options",
        { method: "POST" }
      );
      if (!options.challenge) throw new Error("The server did not return an authentication challenge.");

      const publicKey: PublicKeyCredentialRequestOptions = {
        ...options,
        challenge: base64UrlToBuffer(options.challenge),
        allowCredentials: (options.allowCredentials || []).map((item) => ({
          ...item,
          id: base64UrlToBuffer(item.id),
        })),
      } as PublicKeyCredentialRequestOptions;

      const result = await navigator.credentials.get({ publicKey });
      if (!result) throw new Error("Passkey authentication was cancelled.");

      const credential = result as PublicKeyCredential;
      const response = credential.response as AuthenticatorAssertionResponse;
      const credentialPayload = {
        id: credential.id,
        rawId: bufferToBase64Url(credential.rawId),
        type: credential.type,
        response: {
          authenticatorData: bufferToBase64Url(response.authenticatorData),
          clientDataJSON: bufferToBase64Url(response.clientDataJSON),
          signature: bufferToBase64Url(response.signature),
          userHandle: response.userHandle ? bufferToBase64Url(response.userHandle) : null,
        },
        clientExtensionResults: credential.getClientExtensionResults(),
      };

      const resultData = await apiFetch<{ message: string; punch: { event_type: string; server_received_at: string; review_status: string; review_reason?: string | null } }>(
        "/api/v1/attendance/punches",
        {
          method: "POST",
          body: JSON.stringify({
            event_type: eventType,
            request_id: crypto.randomUUID(),
            credential: credentialPayload,
            location,
            device_reference: "Browser attendance",
          }),
        }
      );

      setLastPunchMessage(resultData.message);
      toast.success(resultData.message);
      await refreshAttendanceStatus();
      await refreshAttendanceHistory();
      if (resultData.punch.review_status === "pending") {
        toast.warning(resultData.punch.review_reason || "Your GPS accuracy requires manager review.");
      }
      setAuthenticated(true);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to record attendance.";
      toast.error(message);
    } finally {
      setPunching(null);
    }
  };

  const myAttendanceContent = (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <Fingerprint className="h-7 w-7 text-primary" />
          <h1 className="text-2xl font-bold">My Attendance</h1>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          Check in or out and review your personal attendance history. Manage device authentication in Attendance Configure.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Today's Attendance Status
              </CardTitle>
              <CardDescription className="mt-1">
                Current attendance state and punch history for {attendanceStatus?.business_date || "today"}.
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              {attendanceStatus && (
                <Badge variant={attendanceStatus.is_checked_in ? "default" : "secondary"}>
                  {attendanceStatus.is_checked_in ? "Checked In" : "Checked Out"}
                </Badge>
              )}
              <Button type="button" size="sm" variant="outline" onClick={refreshAttendanceStatus} disabled={attendanceStatusLoading}>
                {attendanceStatusLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {attendanceStatusLoading && !attendanceStatus ? (
            <div className="flex items-center gap-2 py-4 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> Loading attendance status...</div>
          ) : attendanceStatus ? (
            <>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border p-3">
                  <p className="text-xs text-muted-foreground">Business date</p>
                  <p className="mt-1 font-medium">{attendanceStatus.business_date}</p>
                </div>
                <div className="rounded-lg border p-3">
                  <p className="text-xs text-muted-foreground">Current status</p>
                  <p className="mt-1 font-medium">{attendanceStatus.is_checked_in ? "Currently working (checked in)" : "Not checked in"}</p>
                </div>
                <div className="rounded-lg border p-3">
                  <p className="text-xs text-muted-foreground">Today's punches</p>
                  <p className="mt-1 font-medium">{attendanceStatus.total_punches}</p>
                </div>
              </div>
              {attendanceStatus.open_check_in_at && (
                <p className="text-sm text-muted-foreground">Open check-in: {formatDeviceDate(attendanceStatus.open_check_in_at)} ({attendanceStatus.timezone})</p>
              )}
              <div className="space-y-2">
                <h3 className="text-sm font-semibold">Today's Punch History</h3>
                {attendanceStatus.punches.length === 0 ? (
                  <div className="rounded-lg border border-dashed p-5 text-center text-sm text-muted-foreground">No attendance punches recorded for this business date.</div>
                ) : attendanceStatus.punches.map((punch) => (
                  <div key={punch.id} className="rounded-lg border p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Badge variant={punch.event_type === "check_in" ? "default" : "secondary"}>{punch.event_type === "check_in" ? "Check In" : "Check Out"}</Badge>
                        <span className="text-sm font-medium">{formatDeviceDate(punch.server_received_at)}</span>
                      </div>
                      <Badge variant={punch.review_status === "pending" ? "destructive" : "outline"}>{punch.review_status.replaceAll("_", " ")}</Badge>
                    </div>
                    <div className="mt-2 space-y-1 text-xs text-muted-foreground">
                      <p>GPS: {punch.latitude != null && punch.longitude != null ? `${punch.latitude.toFixed(6)}, ${punch.longitude.toFixed(6)}` : "Not available"}{punch.gps_accuracy_m != null ? ` · ±${Math.round(punch.gps_accuracy_m)} m` : ""}</p>
                      {punch.location_name && <p>Approximate location: {punch.location_name}</p>}
                      {punch.location_address && <p>Address: {punch.location_address}</p>}
                      {punch.latitude != null && punch.longitude != null && (
                        <a
                          href={`https://www.google.com/maps?q=${punch.latitude},${punch.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-primary underline underline-offset-2"
                        >
                          Open location in Maps
                        </a>
                      )}
                      {punch.review_reason && <p className="text-amber-600">Review: {punch.review_reason}</p>}
                      <p>Authentication: {punch.auth_source}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">Attendance status is currently unavailable.</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <CalendarDays className="h-5 w-5" />
                My Attendance History
              </CardTitle>
              <CardDescription className="mt-1">
                Review your recorded attendance, working hours and daily status.
              </CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm" variant={historyPeriod === "today" ? "default" : "outline"} onClick={() => setHistoryPeriod("today")}>Today</Button>
              <Button size="sm" variant={historyPeriod === "week" ? "default" : "outline"} onClick={() => setHistoryPeriod("week")}>This Week</Button>
              <Button size="sm" variant={historyPeriod === "month" ? "default" : "outline"} onClick={() => setHistoryPeriod("month")}>This Month</Button>
              <Button size="sm" variant="ghost" onClick={() => refreshAttendanceHistory()} disabled={attendanceHistoryLoading} aria-label="Refresh attendance history">
                {attendanceHistoryLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {attendanceHistoryLoading && !attendanceHistory ? (
            <div className="flex items-center gap-2 py-5 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> Loading attendance history...</div>
          ) : attendanceHistory ? (
            <>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border p-3">
                  <p className="text-xs text-muted-foreground">Recorded days</p>
                  <p className="mt-1 text-xl font-semibold">{attendanceHistory.total}</p>
                </div>
                <div className="rounded-lg border p-3">
                  <p className="text-xs text-muted-foreground">Total hours completed</p>
                  <p className="mt-1 text-xl font-semibold">{formatAttendanceDuration(attendanceHistory.rows.reduce((sum, row) => sum + (row.worked_minutes || 0), 0))}</p>
                </div>
                <div className="rounded-lg border p-3">
                  <p className="text-xs text-muted-foreground">Needs review</p>
                  <p className="mt-1 text-xl font-semibold">{attendanceHistory.rows.filter((row) => row.review_required || row.status === "pending").length}</p>
                </div>
              </div>
              {attendanceHistory.rows.length === 0 ? (
                <div className="rounded-lg border border-dashed p-6 text-center">
                  <CalendarDays className="mx-auto h-8 w-8 text-muted-foreground" />
                  <p className="mt-2 text-sm font-medium">No finalized attendance records for this period</p>
                  <p className="mt-1 text-xs text-muted-foreground">Daily records appear here as attendance summaries are created and updated after your punches and checkout.</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {attendanceHistory.rows.map((row) => (
                    <div key={row.summary_id} className="rounded-lg border p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="font-medium">{new Date(`${row.business_date}T00:00:00`).toLocaleDateString(undefined, { weekday: "short", day: "2-digit", month: "short", year: "numeric" })}</p>
                          <p className="mt-1 text-xs text-muted-foreground">{row.is_late ? `Late by ${row.late_minutes} min` : "No late check-in recorded"}{row.missing_check_out ? " · Missing check-out" : ""}</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant={row.status === "present" ? "default" : row.status === "pending" ? "destructive" : "secondary"}>{formatAttendanceStatus(row.status)}</Badge>
                          {(row.review_required || row.status === "pending") && (
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              onClick={() => openAttendanceComplaint(row)}
                            >
                              {row.review_required ? "Review required · Raise complaint" : "Pending · Raise complaint"}
                            </Button>
                          )}
                        </div>
                      </div>
                      <div className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
                        <div><p className="text-xs text-muted-foreground">Check-in</p><p className="mt-1 font-medium">{row.first_check_in_at ? formatDeviceDate(row.first_check_in_at) : "—"}</p></div>
                        <div><p className="text-xs text-muted-foreground">Check-out</p><p className="mt-1 font-medium">{row.last_check_out_at ? formatDeviceDate(row.last_check_out_at) : "—"}</p></div>
                        <div><p className="text-xs text-muted-foreground">Hours completed</p><p className="mt-1 font-medium">{formatAttendanceDuration(row.worked_minutes)}</p></div>
                      </div>
                      {row.review_reason && <p className="mt-2 text-xs text-amber-600">Review: {row.review_reason}</p>}
                    </div>
                  ))}
                </div>
              )}
              <p className="text-xs text-muted-foreground">Showing {attendanceHistory.rows.length} of {attendanceHistory.total} recorded day(s). Times are displayed in your browser's local timezone.</p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">Attendance history is currently unavailable.</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Check In / Check Out
              </CardTitle>
              <CardDescription className="mt-1">
                Record attendance using a fresh passkey verification and browser GPS location.
              </CardDescription>
            </div>
            <Badge variant="outline">GPS + WebAuthn</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border bg-muted/30 p-4">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium">Location capture required by attendance policy</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Your browser will request location access for each punch. DigiCRM stores latitude, longitude, reported accuracy and capture time with the server receipt time. GPS can be inaccurate or spoofed, so location evidence may be flagged for review.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              onClick={() => recordAttendancePunch("check_in")}
              disabled={punching !== null || loading || authenticating}
              className="w-full sm:w-auto"
            >
              {punching === "check_in" ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Checking in...</> : "Check In"}
            </Button>
            <Button
              onClick={() => recordAttendancePunch("check_out")}
              disabled={punching !== null || loading || authenticating}
              variant="outline"
              className="w-full sm:w-auto"
            >
              {punching === "check_out" ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Checking out...</> : "Check Out"}
            </Button>
          </div>
          {lastPunchMessage && (
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3 text-sm font-medium text-emerald-700 dark:text-emerald-400">
              {lastPunchMessage}
            </div>
          )}
        </CardContent>
      </Card>

    </div>
  );

  return (
    <div className="space-y-6 p-4 md:p-6">
      {canViewTeamRegister ? (
        <Tabs defaultValue="my-attendance" className="space-y-6">
          <TabsList>
            <TabsTrigger value="my-attendance">My Attendance</TabsTrigger>
            <TabsTrigger value="team-register">Team Register</TabsTrigger>
          </TabsList>
          <TabsContent value="my-attendance">{myAttendanceContent}</TabsContent>
          <TabsContent value="team-register">
            <AttendanceRegisterPanel />
          </TabsContent>
        </Tabs>
      ) : (
        myAttendanceContent
      )}
    </div>
  );
}
