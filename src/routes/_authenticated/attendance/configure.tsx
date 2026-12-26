import type { ComponentType } from "react";
import { defineRoute, Link } from "@/lib/router-compat";
import { useAuth } from "@/hooks/use-auth";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Settings2,
  Fingerprint,
  MapPin,
  Clock3,
  CalendarDays,
  Coffee,
  CalendarCheck,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export const Route = defineRoute("/_authenticated/attendance/configure")({
  head: () => ({ meta: [{ title: "Attendance Configuration — DigiCRM AI" }] }),
  component: AttendanceConfigureOverview,
});

type ConfigItem = {
  title: string;
  description: string;
  path: string;
  icon: ComponentType<{ className?: string }>;
};

function AttendanceConfigureOverview() {
  const { isAdmin, isManager, isExecutive, isSuperAdmin } = useAuth();

  const isTenantAdmin = isAdmin && !isSuperAdmin;
  const canManageShifts = !isSuperAdmin && (isTenantAdmin || isManager);
  const canSeeDeviceAuthentication =
    !isSuperAdmin && (isTenantAdmin || isManager || isExecutive);

  const items: ConfigItem[] = [
    ...(isTenantAdmin
      ? [{
          title: "General Attendance Policy",
          description: "Set attendance rules, punch requirements, GPS accuracy and retention policy.",
          path: "/attendance/configure/policy",
          icon: Settings2,
        }]
      : []),
    ...(canSeeDeviceAuthentication
      ? [{
          title: "Device & Authentication",
          description: "View and manage the attendance authentication methods available to your role.",
          path: "/attendance/configure/devices",
          icon: Fingerprint,
        }]
      : []),
    ...(isTenantAdmin
      ? [{
          title: "GPS & Office Geofence",
          description: "Configure the office location, permitted radius and location verification rules.",
          path: "/attendance/configure/location",
          icon: MapPin,
        }]
      : []),
    ...(canManageShifts
      ? [{
          title: "Shifts & Work Hours",
          description: "Create shift templates and assign working hours to employees.",
          path: "/attendance/configure/shifts",
          icon: Clock3,
        }]
      : []),
    ...(isTenantAdmin
      ? [{
          title: "Holiday Calendar",
          description: "Import, review and publish the organisation holiday calendar.",
          path: "/attendance/configure/holidays",
          icon: CalendarDays,
        }]
      : []),
    ...(isTenantAdmin
      ? [{
          title: "Activity & Break Policy",
          description: "Configure work-hour expectations, break allowances and CRM activity evaluation.",
          path: "/attendance/configure/activity",
          icon: Coffee,
        }]
      : []),
    ...(isTenantAdmin
      ? [{
          title: "Weekly Offs",
          description: "Define weekly off days and applicable week patterns.",
          path: "/attendance/configure/weekly-offs",
          icon: CalendarCheck,
        }]
      : []),
  ];

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-semibold tracking-tight">Attendance Configuration</h1>
        </div>
        <p className="max-w-3xl text-sm text-muted-foreground">
          Choose a configuration area to view or manage the attendance settings available to your role.
        </p>
      </div>

      {items.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-sm text-muted-foreground">
            No attendance configuration options are available for your account.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.path} to={item.path} className="group block h-full">
                <Card className="h-full transition-colors group-hover:border-primary/50 group-focus-visible:outline-none group-focus-visible:ring-2 group-focus-visible:ring-ring">
                  <CardHeader className="pb-3">
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="flex items-center justify-between gap-3 text-base">
                      {item.title}
                      <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
                    </CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <span className="text-sm font-medium text-primary">Open settings</span>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
