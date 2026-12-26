import { useCallback, useEffect, useState } from "react";
import { defineRoute } from "@/lib/router-compat";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Loader2, MapPin, RefreshCw, Save } from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/attendance/configure/location")({
  head: () => ({ meta: [{ title: "GPS & Office Geofence — DigiCRM AI" }] }),
  component: AttendanceLocationConfigurationPage,
});

type AttendanceGeofence = {
  tenant_id: number;
  configured: boolean;
  enabled: boolean;
  latitude: number | null;
  longitude: number | null;
  radius_m: number;
  location_name: string | null;
  address: string | null;
  configured_by: number | null;
  configured_at: string | null;
};

const DEFAULT_GEOFENCE: AttendanceGeofence = {
  tenant_id: 0,
  configured: false,
  enabled: false,
  latitude: null,
  longitude: null,
  radius_m: 150,
  location_name: null,
  address: null,
  configured_by: null,
  configured_at: null,
};

function AttendanceLocationConfigurationPage() {
  const { isAdmin, isSuperAdmin } = useAuth();
  const canConfigure = isAdmin && !isSuperAdmin;
  const [geofence, setGeofence] = useState<AttendanceGeofence>(DEFAULT_GEOFENCE);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [detecting, setDetecting] = useState(false);

  const loadGeofence = useCallback(async () => {
    if (!canConfigure) return;
    setLoading(true);
    try {
      const result = await apiFetch<AttendanceGeofence>("/api/v1/attendance/geofence");
      setGeofence({ ...DEFAULT_GEOFENCE, ...(result || {}) });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load office location settings.");
    } finally {
      setLoading(false);
    }
  }, [canConfigure]);

  useEffect(() => {
    if (canConfigure) void loadGeofence();
  }, [canConfigure, loadGeofence]);

  const detectOfficeLocation = () => {
    if (!navigator.geolocation) {
      toast.error("This browser does not support location detection.");
      return;
    }
    setDetecting(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setGeofence((current) => ({
          ...current,
          latitude: Number(position.coords.latitude.toFixed(7)),
          longitude: Number(position.coords.longitude.toFixed(7)),
        }));
        setDetecting(false);
        toast.success(`Location detected (reported accuracy ±${Math.round(position.coords.accuracy)} m). Confirm the coordinates before saving.`);
      },
      (error) => {
        setDetecting(false);
        const message = error.code === error.PERMISSION_DENIED
          ? "Location permission was denied. Allow location access in your browser and retry."
          : error.code === error.POSITION_UNAVAILABLE
            ? "Your current location is unavailable. Try again where GPS reception is better."
            : "Location detection timed out. Please retry.";
        toast.error(message);
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
    );
  };

  const saveGeofence = async () => {
    const latitude = geofence.latitude;
    const longitude = geofence.longitude;
    const radius = Number(geofence.radius_m);
    if (latitude === null || longitude === null || !Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      toast.error("Detect the office location or enter valid latitude and longitude first.");
      return;
    }
    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
      toast.error("Enter valid latitude and longitude coordinates.");
      return;
    }
    if (!Number.isInteger(radius) || radius < 25 || radius > 5000) {
      toast.error("Office radius must be a whole number between 25 and 5,000 metres.");
      return;
    }

    setSaving(true);
    try {
      const result = await apiFetch<AttendanceGeofence>("/api/v1/attendance/geofence", {
        method: "PUT",
        body: JSON.stringify({
          latitude,
          longitude,
          radius_m: radius,
          location_name: geofence.location_name?.trim() || null,
          address: geofence.address?.trim() || null,
          enabled: geofence.enabled,
        }),
      });
      setGeofence({ ...DEFAULT_GEOFENCE, ...(result || {}) });
      toast.success(geofence.enabled ? "Office geofence saved and enabled." : "Office location saved; geofence is disabled.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to save office geofence.");
    } finally {
      setSaving(false);
    }
  };

  if (!canConfigure) {
    return (
      <div className="p-6">
        <Card><CardContent className="p-6 text-sm text-muted-foreground">You do not have permission to configure the tenant office location.</CardContent></Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">GPS & Office Geofence</h1>
          <p className="mt-1 text-sm text-muted-foreground">Configure the office coordinates and permitted attendance radius.</p>
        </div>
        <Button type="button" variant="outline" onClick={() => void loadGeofence()} disabled={loading || saving}>
          <RefreshCw className="mr-2 h-4 w-4" /> Refresh
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base"><MapPin className="h-4 w-4" /> Office attendance location</CardTitle>
          <CardDescription>When boundary enforcement is enabled, employee check-in and check-out must be within this radius. This setting is separate from the GPS evidence stored with each attendance punch.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {loading ? (
            <div className="flex items-center gap-2 py-6 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> Loading office location…</div>
          ) : (
            <>
              <div className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <p className="font-medium">Office boundary enforcement</p>
                  <p className="text-xs text-muted-foreground">{geofence.configured ? (geofence.enabled ? "Employees must be inside the configured office radius to punch attendance." : "Office location is saved, but boundary enforcement is currently off.") : "No office location has been configured yet. Attendance is not restricted by an office boundary."}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Label htmlFor="office-geofence-enabled">{geofence.enabled ? "Enabled" : "Disabled"}</Label>
                  <Switch id="office-geofence-enabled" checked={geofence.enabled} disabled={!geofence.configured && (geofence.latitude === null || geofence.longitude === null)} onCheckedChange={(checked) => setGeofence((current) => ({ ...current, enabled: checked }))} />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button type="button" variant="outline" onClick={detectOfficeLocation} disabled={detecting || saving}>
                  {detecting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <MapPin className="mr-2 h-4 w-4" />}
                  {geofence.configured ? "Detect / update current location" : "Detect office location"}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">Use this while physically present at the office. Location detection requires browser permission and a secure context (HTTPS or localhost). The browser supplies coordinates; enter or confirm the location name and address below.</p>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="office-geofence-name">Office / location name</Label>
                  <Input id="office-geofence-name" maxLength={200} placeholder="e.g. Head Office" value={geofence.location_name || ""} onChange={(event) => setGeofence((current) => ({ ...current, location_name: event.target.value }))} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="office-geofence-address">Office address</Label>
                  <Input id="office-geofence-address" maxLength={500} placeholder="Enter or confirm the office address" value={geofence.address || ""} onChange={(event) => setGeofence((current) => ({ ...current, address: event.target.value }))} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="office-geofence-latitude">Latitude</Label>
                  <Input id="office-geofence-latitude" type="number" step="any" min="-90" max="90" placeholder="e.g. 28.0000000" value={geofence.latitude ?? ""} onChange={(event) => setGeofence((current) => ({ ...current, latitude: event.target.value === "" ? null : Number(event.target.value) }))} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="office-geofence-longitude">Longitude</Label>
                  <Input id="office-geofence-longitude" type="number" step="any" min="-180" max="180" placeholder="e.g. 77.0000000" value={geofence.longitude ?? ""} onChange={(event) => setGeofence((current) => ({ ...current, longitude: event.target.value === "" ? null : Number(event.target.value) }))} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="office-geofence-radius">Allowed office radius (metres)</Label>
                  <Input id="office-geofence-radius" type="number" min="25" max="5000" step="1" value={String(geofence.radius_m)} onChange={(event) => setGeofence((current) => ({ ...current, radius_m: Number(event.target.value) }))} />
                  <p className="text-xs text-muted-foreground">Allowed range: 25–5,000 metres. Default: 150 metres.</p>
                </div>
              </div>

              {geofence.configured && geofence.configured_at ? <p className="text-xs text-muted-foreground">Last configured: {new Date(geofence.configured_at).toLocaleString()}</p> : null}
              <div className="flex justify-end">
                <Button onClick={() => void saveGeofence()} disabled={loading || saving || detecting}>
                  {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                  Save office location
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
