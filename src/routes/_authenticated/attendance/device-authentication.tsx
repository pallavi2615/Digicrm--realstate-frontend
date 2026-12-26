import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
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
} from "lucide-react";
import { toast } from "sonner";

type RegistrationOptions = {
  challenge: string;
  user: { id: string; name: string; displayName: string };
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
  scope: "own" | "assigned_team" | "tenant";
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
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

function bufferToBase64Url(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return window.btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

export function DeviceAuthenticationConfiguration() {
  const [credentialName, setCredentialName] = useState("My device");
  const [registering, setRegistering] = useState(false);
  const [authenticating, setAuthenticating] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [managedCredentials, setManagedCredentials] = useState<ManagedCredentialsResponse | null>(null);
  const [managedCredentialsLoading, setManagedCredentialsLoading] = useState(true);
  const [revokingCredentialId, setRevokingCredentialId] = useState<number | null>(null);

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
        toast.error(message || "Unable to load registered employee devices.");
      }
      setManagedCredentials(null);
    } finally {
      setManagedCredentialsLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const load = async () => {
      setManagedCredentialsLoading(true);
      try {
        const response = await apiFetch<ManagedCredentialsResponse>(
          "/api/v1/attendance/webauthn/managed-credentials",
          { method: "GET" }
        );
        if (active) setManagedCredentials(response);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error ?? "");
        if (!/403|forbidden/i.test(message)) {
          toast.error(message || "Unable to load registered employee devices.");
        }
        if (active) setManagedCredentials(null);
      } finally {
        if (active) setManagedCredentialsLoading(false);
      }
    };
    void load();
    return () => { active = false; };
  }, []);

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
    if (!window.confirm(
      `Revoke this passkey for ${employee.employee_name}? They will no longer be able to authenticate with this credential.`
    )) return;

    setRevokingCredentialId(device.id);
    try {
      await apiFetch(`/api/v1/attendance/webauthn/credentials/${device.id}`, {
        method: "DELETE",
        body: JSON.stringify({ reason: trimmedReason }),
      });
      toast.success("Passkey revoked and audit record saved.");
      await refreshManagedCredentials();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to revoke this passkey.");
    } finally {
      setRevokingCredentialId(null);
    }
  };

  const ensureWebAuthnAvailable = () => {
    if (!window.isSecureContext || !navigator.credentials) {
      throw new Error("Passkeys require HTTPS or a supported localhost environment.");
    }
    if (!window.PublicKeyCredential) throw new Error("This browser does not support passkeys.");
  };

  const registerPasskey = async () => {
    try {
      ensureWebAuthnAvailable();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Passkeys are unavailable.");
      return;
    }

    setRegistering(true);
    setRegistered(false);
    setAuthenticated(false);
    try {
      const options = await apiFetch<RegistrationOptions>(
        "/api/v1/attendance/webauthn/register/options",
        { method: "POST" }
      );
      const publicKey: PublicKeyCredentialCreationOptions = {
        ...options,
        challenge: base64UrlToBuffer(options.challenge),
        user: { ...options.user, id: base64UrlToBuffer(options.user.id) },
        excludeCredentials: (options.excludeCredentials || []).map((item) => ({
          ...item,
          id: base64UrlToBuffer(item.id),
        })),
      } as PublicKeyCredentialCreationOptions;

      const result = await navigator.credentials.create({ publicKey });
      if (!result) throw new Error("Passkey registration was cancelled.");
      const credential = result as PublicKeyCredential;
      const response = credential.response as AuthenticatorAttestationResponse;
      const credentialPayload = {
        id: credential.id,
        rawId: bufferToBase64Url(credential.rawId),
        type: credential.type,
        response: {
          clientDataJSON: bufferToBase64Url(response.clientDataJSON),
          attestationObject: bufferToBase64Url(response.attestationObject),
          transports: typeof response.getTransports === "function" ? response.getTransports() : [],
        },
        clientExtensionResults: credential.getClientExtensionResults(),
      };

      await apiFetch("/api/v1/attendance/webauthn/register/verify", {
        method: "POST",
        body: JSON.stringify({
          credential: credentialPayload,
          credential_name: credentialName.trim() || "My device",
        }),
      });
      setRegistered(true);
      toast.success("Passkey registered successfully.");
      await refreshManagedCredentials();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to register passkey.");
    } finally {
      setRegistering(false);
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
      await refreshManagedCredentials();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to authenticate with this passkey.");
    } finally {
      setAuthenticating(false);
    }
  };

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2">
                <KeyRound className="h-5 w-5" />
                Device passkey setup
              </CardTitle>
              <CardDescription className="mt-1">
                Register an employee's current device with its built-in authenticator.
              </CardDescription>
            </div>
            <Badge variant="outline">WebAuthn</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="rounded-lg border bg-muted/30 p-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 text-emerald-600" />
              <div>
                <p className="text-sm font-medium">Secure device verification</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  The device may use Windows Hello, fingerprint, facial recognition or a device PIN,
                  depending on the authenticator available. DigiCRM verifies the passkey response;
                  the browser does not disclose which local verification method was used.
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="attendance-credential-name">Device name</Label>
            <Input
              id="attendance-credential-name"
              value={credentialName}
              onChange={(event) => setCredentialName(event.target.value)}
              placeholder="e.g. Office Laptop"
              maxLength={150}
              disabled={registering || authenticating}
            />
          </div>
          <Button onClick={registerPasskey} disabled={registering || authenticating}>
            {registering ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Registering passkey...</> : <><Fingerprint className="mr-2 h-4 w-4" />{registered ? "Register another device" : "Register this device"}</>}
          </Button>
          {registered && (
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3">
              <div className="flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                <ShieldCheck className="h-5 w-5" />Passkey registered successfully.
              </div>
              <p className="mt-1 text-sm text-muted-foreground">This device's public credential has been saved by DigiCRM AI.</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2"><Shield className="h-5 w-5" />Test passkey authentication</CardTitle>
              <CardDescription className="mt-1">
                Test an existing passkey for the currently signed-in employee without recording attendance.
              </CardDescription>
            </div>
            <Badge variant="outline">Authentication test</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            This opens the device's passkey prompt and verifies the signed assertion with DigiCRM.
            It does not check the employee in or out.
          </p>
          <Button onClick={authenticateWithPasskey} disabled={registering || authenticating}>
            {authenticating ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Verifying passkey...</> : <><Fingerprint className="mr-2 h-4 w-4" />Authenticate with this device</>}
          </Button>
          {authenticated && (
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3">
              <div className="flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                <ShieldCheck className="h-5 w-5" />Passkey authentication successful.
              </div>
              <p className="mt-1 text-sm text-muted-foreground">The backend successfully verified the signed assertion.</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="flex items-center gap-2"><Users className="h-5 w-5" />Registered employee devices</CardTitle>
              <CardDescription className="mt-1">
                {managedCredentials?.scope === "own"
                  ? "Your registered passkeys and device status."
                  : managedCredentials?.scope === "assigned_team"
                    ? "Your devices and registered devices belonging to your assigned team."
                    : "Tenant-wide registered passkeys, grouped by department."}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">{managedCredentials?.total_employees ?? 0} employees</Badge>
              <Badge variant="outline">{managedCredentials?.total_devices ?? 0} devices</Badge>
              <Button type="button" size="sm" variant="outline" onClick={() => void refreshManagedCredentials()} disabled={managedCredentialsLoading}>
                {managedCredentialsLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          {managedCredentialsLoading && !managedCredentials ? (
            <div className="flex items-center gap-2 py-6 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading registered devices...</div>
          ) : managedCredentials === null ? (
            <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
              Device-management data is not available for this account or role.
            </div>
          ) : managedCredentials.groups.length === 0 ? (
            <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">No registered employee devices were found.</div>
          ) : managedCredentials.groups.map((group) => (
            <section key={group.key} className="space-y-3">
              <div className="flex items-center justify-between border-b pb-2"><h3 className="font-semibold">{group.label}</h3></div>
              {group.employees.map((employee) => (
                <div key={employee.user_id} className="rounded-lg border p-4">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-medium">{employee.employee_name}</p>
                        {employee.is_current_user && <Badge variant="secondary">You</Badge>}
                        <Badge variant="outline" className="capitalize">{employee.role}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{employee.email}</p>
                      <p className="text-xs text-muted-foreground">{employee.department || "Department not assigned"}</p>
                    </div>
                    <Badge variant="outline">{employee.devices.length} {employee.devices.length === 1 ? "device" : "devices"}</Badge>
                  </div>
                  {employee.devices.length > 0 ? (
                    <div className="mt-3 space-y-2">
                      {employee.devices.map((device) => (
                        <div key={device.id} className="flex flex-col gap-2 rounded-md bg-muted/30 p-3 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-start gap-3">
                            <Smartphone className="mt-0.5 h-5 w-5 text-muted-foreground" />
                            <div>
                              <p className="text-sm font-medium">{device.credential_name || "Unnamed device"}</p>
                              <p className="text-xs text-muted-foreground">Registered: {formatDeviceDate(device.registered_at)}</p>
                              <p className="text-xs text-muted-foreground">Last used: {formatDeviceDate(device.last_used_at)}</p>
                              {device.transports?.length > 0 && <p className="text-xs text-muted-foreground">Method: {device.transports.join(", ")}</p>}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 self-start sm:self-center">
                            <Badge variant={device.is_active ? "default" : "destructive"}>{device.is_active ? "Active" : "Revoked"}</Badge>
                            {device.is_active && (
                              <Button
                                type="button"
                                size="sm"
                                variant="destructive"
                                onClick={() => void revokeManagedCredential(device, employee)}
                                disabled={revokingCredentialId !== null}
                              >
                                {revokingCredentialId === device.id ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Revoking...</> : "Revoke"}
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : <p className="mt-3 text-xs text-muted-foreground">No passkeys registered.</p>}
                </div>
              ))}
            </section>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
