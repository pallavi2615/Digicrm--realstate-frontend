import type { ReactNode } from "react";
import { ShieldAlert } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export type HRWorkforceAccess = "self_service" | "admin_manager" | "admin_only";

type HRWorkforceGuardProps = {
  access: HRWorkforceAccess;
  children: ReactNode;
};

/**
 * UI-level route guard for HR & Workforce pages.
 * Backend endpoint authorization remains the security boundary.
 */
export function HRWorkforceGuard({ access, children }: HRWorkforceGuardProps) {
  const { roles, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center text-sm text-muted-foreground" role="status">
        Checking HR & Workforce access…
      </div>
    );
  }

  const normalizedRoles = roles.map((role) => String(role).trim().toLowerCase());
  const isSuperAdmin = normalizedRoles.includes("super_admin");
  const isAdmin = isSuperAdmin || normalizedRoles.includes("admin");
  const isManager = normalizedRoles.includes("manager") || normalizedRoles.includes("sales_manager");
  const isExecutive = normalizedRoles.includes("executive") || normalizedRoles.includes("sales_executive");

  const allowed = access === "self_service"
    ? isAdmin || isManager || isExecutive
    : access === "admin_manager"
      ? isAdmin || isManager
      : isAdmin;

  if (!allowed) {
    return (
      <div className="mx-auto flex min-h-[40vh] max-w-xl flex-col items-center justify-center gap-3 text-center">
        <div className="rounded-full bg-muted p-3">
          <ShieldAlert className="h-6 w-6 text-muted-foreground" />
        </div>
        <h2 className="text-lg font-semibold">Access restricted</h2>
        <p className="text-sm text-muted-foreground">
          Your role does not have permission to access this HR & Workforce section.
          Contact your tenant administrator if you believe you need access.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
