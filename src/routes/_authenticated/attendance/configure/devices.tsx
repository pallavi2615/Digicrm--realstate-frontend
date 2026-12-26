import { defineRoute } from "@/lib/router-compat";
import { useAuth } from "@/hooks/use-auth";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DeviceAuthenticationConfiguration } from "../device-authentication";
import { Fingerprint, ShieldCheck } from "lucide-react";

export const Route = defineRoute("/_authenticated/attendance/configure/devices")({
  head: () => ({ meta: [{ title: "Device & Authentication — DigiCRM AI" }] }),
  component: DeviceAuthenticationPage,
});

function normalizeRole(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[\\s-]+/g, "_");
}

function DeviceAuthenticationPage() {
  const { user, isAdmin, isManager, isExecutive, isSuperAdmin } = useAuth();

  // Prefer the authenticated user's canonical role. The boolean flags remain
  // as a fallback for auth contexts that do not expose user.role.
  const role = normalizeRole(user?.role);
  const isSuperAdminUser = role === "super_admin" || isSuperAdmin;
  const isTenantAdmin =
    !isSuperAdminUser && (role === "admin" || isAdmin);
  const isManagerUser =
    !isSuperAdminUser &&
    (role === "manager" || role === "sales_manager" || isManager);
  const isExecutiveUser =
    !isSuperAdminUser &&
    (role === "executive" || role === "sales_executive" || isExecutive);

  const canAccess =
    !isSuperAdminUser &&
    (isTenantAdmin || isManagerUser || isExecutiveUser);

  if (!canAccess) {
    return (
      <div className="p-4 md:p-6">
        <Card>
          <CardHeader>
            <CardTitle>Access unavailable</CardTitle>
            <CardDescription>
              Your role does not have access to device and authentication settings.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <div className="flex items-center gap-2">
          <Fingerprint className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-semibold">Device & Authentication</h1>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          Register and test your device passkey, and review registered devices within your permitted access scope.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldCheck className="h-4 w-4" />
            Authentication and registered devices
          </CardTitle>
          <CardDescription>
            Passkey registration and authentication use your device&apos;s supported authenticator. Device lists and management actions are limited by your role and the backend&apos;s access scope.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DeviceAuthenticationConfiguration />
        </CardContent>
      </Card>
    </div>
  );
}
