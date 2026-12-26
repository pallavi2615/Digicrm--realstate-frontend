import { useCallback, useEffect, useState } from "react";
import { defineRoute } from "@/lib/router-compat";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Loader2, RefreshCw, Save, ShieldCheck, MapPin } from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/attendance/configure/policy")({
  head: () => ({ meta: [{ title: "General Attendance Policy — DigiCRM AI" }] }),
  component: GeneralAttendancePolicyPage,
});

type AttendancePolicy = {
  id?: number;
  tenant_id?: number;
  is_active: boolean;
  webauthn_enabled: boolean;
  biometric_device_enabled: boolean;
  pin_fallback_allowed: boolean;
  require_user_verification: boolean;
  allow_multiple_auth_methods: boolean;
  require_gps_on_checkin: boolean;
  require_gps_on_checkout: boolean;
  gps_accuracy_threshold_m: number | string;
  flag_poor_gps_accuracy: boolean;
  reverse_geocoding_enabled: boolean;
  location_retention_days: number;
  created_at?: string;
  updated_at?: string;
};

const DEFAULT_POLICY: AttendancePolicy = {
  is_active: true,
  webauthn_enabled: true,
  biometric_device_enabled: false,
  pin_fallback_allowed: true,
  require_user_verification: true,
  allow_multiple_auth_methods: true,
  require_gps_on_checkin: true,
  require_gps_on_checkout: true,
  gps_accuracy_threshold_m: 100,
  flag_poor_gps_accuracy: true,
  reverse_geocoding_enabled: false,
  location_retention_days: 365,
};

const POLICY_SWITCHES: Array<{ key: keyof AttendancePolicy; label: string; description: string }> = [
  { key: "is_active", label: "Enable attendance", description: "Allow attendance features for this tenant." },
  { key: "webauthn_enabled", label: "WebAuthn / device authentication", description: "Allow supported device authenticators and passkeys." },
  { key: "biometric_device_enabled", label: "External biometric hardware", description: "Allow authenticated biometric hardware integration." },
  { key: "pin_fallback_allowed", label: "Allow PIN fallback", description: "Permit the configured fallback authentication method." },
  { key: "require_user_verification", label: "Require user verification", description: "Require authenticator user verification where supported." },
  { key: "allow_multiple_auth_methods", label: "Allow multiple authentication methods", description: "Allow more than one configured attendance authentication method." },
  { key: "require_gps_on_checkin", label: "Require GPS on check-in", description: "A location reading must accompany the check-in punch." },
  { key: "require_gps_on_checkout", label: "Require GPS on check-out", description: "A location reading must accompany the check-out punch." },
  { key: "flag_poor_gps_accuracy", label: "Flag poor GPS accuracy", description: "Flag punches when reported accuracy is worse than the configured threshold." },
  { key: "reverse_geocoding_enabled", label: "Enable approximate location lookup", description: "Convert coordinates into an approximate location name when a provider is configured." },
];

function GeneralAttendancePolicyPage() {
  const { isAdmin, isSuperAdmin } = useAuth();
  const canConfigure = isAdmin && !isSuperAdmin;
  const [policy, setPolicy] = useState<AttendancePolicy>(DEFAULT_POLICY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadPolicy = useCallback(async () => {
    if (!canConfigure) { setLoading(false); return; }
    setLoading(true);
    try {
      const result = await apiFetch<AttendancePolicy>("/api/v1/attendance/policy");
      setPolicy({ ...DEFAULT_POLICY, ...(result || {}) });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load attendance policy.");
    } finally { setLoading(false); }
  }, [canConfigure]);

  useEffect(() => { void loadPolicy(); }, [loadPolicy]);

  const updateField = <K extends keyof AttendancePolicy>(key: K, value: AttendancePolicy[K]) => {
    setPolicy((current) => ({ ...current, [key]: value }));
  };

  const savePolicy = async () => {
    if (!canConfigure) return;
    const accuracy = Number(policy.gps_accuracy_threshold_m);
    const retention = Number(policy.location_retention_days);
    if (!Number.isFinite(accuracy) || !Number.isInteger(accuracy) || accuracy < 1) {
      toast.error("GPS accuracy threshold must be a positive whole number of metres.");
      return;
    }
    if (!Number.isInteger(retention) || retention < 0) {
      toast.error("Location retention must be a whole number of days (zero means no automatic expiry).");
      return;
    }
    setSaving(true);
    try {
      await apiFetch<AttendancePolicy>("/api/v1/attendance/policy", {
        method: "PUT",
        body: JSON.stringify({
          ...policy,
          gps_accuracy_threshold_m: accuracy,
          location_retention_days: retention,
        }),
      });
      toast.success("Attendance policy saved successfully.");
      await loadPolicy();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to save attendance policy.");
    } finally { setSaving(false); }
  };

  if (!canConfigure) {
    return <div className="space-y-4 p-4 md:p-6"><Card><CardHeader><CardTitle>Access unavailable</CardTitle><CardDescription>General Attendance Policy is available to tenant Admins only.</CardDescription></CardHeader></Card></div>;
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2"><ShieldCheck className="h-6 w-6 text-primary" /><h1 className="text-2xl font-semibold">General Attendance Policy</h1></div>
          <p className="mt-1 text-sm text-muted-foreground">Configure tenant-wide attendance availability, authentication requirements and GPS evidence rules.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => void loadPolicy()} disabled={loading || saving}><RefreshCw className="mr-2 h-4 w-4" />Refresh</Button>
          <Button onClick={() => void savePolicy()} disabled={loading || saving}>{saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}Save changes</Button>
        </div>
      </div>

      {loading ? <Card><CardContent className="flex items-center justify-center gap-2 p-10 text-sm text-muted-foreground"><Loader2 className="h-5 w-5 animate-spin" />Loading attendance policy…</CardContent></Card> : (
        <>
          <Card>
            <CardHeader><CardTitle className="text-base">General & authentication</CardTitle><CardDescription>Control whether attendance is active and which authentication methods are permitted for this tenant. Detailed device registration and employee passkey management are handled on the Device & Authentication page.</CardDescription></CardHeader>
            <CardContent className="divide-y">
              {POLICY_SWITCHES.slice(0, 6).map((item) => <div key={String(item.key)} className="flex items-center justify-between gap-4 py-4"><div className="space-y-1"><Label htmlFor={String(item.key)} className="text-sm font-medium">{item.label}</Label><p className="text-xs text-muted-foreground">{item.description}</p></div><Switch id={String(item.key)} checked={Boolean(policy[item.key])} onCheckedChange={(checked) => updateField(item.key, checked as never)} /></div>)}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2 text-base"><MapPin className="h-4 w-4" />GPS & location evidence</CardTitle><CardDescription>Location is captured independently on check-in and check-out. The default acceptable accuracy is 100 metres. Office boundary coordinates and radius are configured separately under GPS & Office Geofence.</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              {POLICY_SWITCHES.slice(6).map((item) => <div key={String(item.key)} className="flex items-center justify-between gap-4 border-b pb-4"><div className="space-y-1"><Label htmlFor={String(item.key)} className="text-sm font-medium">{item.label}</Label><p className="text-xs text-muted-foreground">{item.description}</p></div><Switch id={String(item.key)} checked={Boolean(policy[item.key])} onCheckedChange={(checked) => updateField(item.key, checked as never)} /></div>)}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2"><Label htmlFor="gps_accuracy_threshold_m">Acceptable GPS accuracy (metres)</Label><Input id="gps_accuracy_threshold_m" type="number" min="1" step="1" value={String(policy.gps_accuracy_threshold_m)} onChange={(event) => updateField("gps_accuracy_threshold_m", event.target.value)} /><p className="text-xs text-muted-foreground">Punches with worse reported accuracy can be flagged for review. Default: 100 metres.</p></div>
                <div className="space-y-2"><Label htmlFor="location_retention_days">Location data retention (days)</Label><Input id="location_retention_days" type="number" min="0" step="1" value={String(policy.location_retention_days)} onChange={(event) => updateField("location_retention_days", Number(event.target.value))} /><p className="text-xs text-muted-foreground">Use 0 for no automatic expiry.</p></div>
              </div>
            </CardContent>
          </Card>
          <div className="flex justify-end"><Button onClick={() => void savePolicy()} disabled={saving || loading}>{saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}Save attendance policy</Button></div>
        </>
      )}
    </div>
  );
}
