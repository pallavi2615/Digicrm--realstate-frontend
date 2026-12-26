import { useState, useEffect } from "react";
import { apiFetch } from "@/lib/api";
import { Link, useRouterState } from "@/lib/router-compat";
import { useAuth } from "@/hooks/use-auth";
import * as LucideIcons from "lucide-react";
import { ChevronDown, Loader2 } from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader, useSidebar,
} from "@/components/ui/sidebar";

type Branding = {
  workspace_name: string | null;
  logo: string | null;
};

type NavItem = {
  key: string;
  title: string;
  icon: string;
  url: string;
  parent_key: string | null;
  category: string;
  sort_order: number;
  children: NavItem[];
};

type NavGroup = {
  key: string;
  label: string;
  icon: string;
  items: NavItem[];
};

type MyModulesResponse = {
  modules: NavGroup[];
};

type CommunicationIntegrationsResponse = {
  items: Array<{ provider: string; is_enabled: boolean }>;
};

type ActivityMonitorAccessResponse = {
  activity_enabled: boolean;
  can_view_monitor: boolean;
};

type ShiftAssignmentAvailabilityResponse = {
  items?: Array<{ id: number }>;
};

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Added: get current user's role
  const { user, roles, isSuperAdmin, isAdmin, isManager, isExecutive } = useAuth();
  // Accept both canonical role keys and the legacy plain role names used by
  // some tenant/user records. Keep Super Admin excluded from tenant settings.
  const normalizedRole = String(user?.role || "").trim().toLowerCase().replace(/[\\s-]+/g, "_");
  const roleSet = new Set((roles || []).map((role) => String(role).trim().toLowerCase()));
  const isTenantAdmin = !isSuperAdmin && (isAdmin || normalizedRole === "admin" || roleSet.has("admin"));
  const canUseDeviceAuthentication = !isSuperAdmin && (
    isTenantAdmin || isManager || isExecutive ||
    ["manager", "executive", "sales_manager", "sales_executive"].includes(normalizedRole) ||
    ["manager", "executive", "sales_manager", "sales_executive"].some((role) => roleSet.has(role))
  );
  const canManageShiftConfiguration = !isSuperAdmin && (isTenantAdmin || isManager || normalizedRole === "manager" || normalizedRole === "sales_manager" || roleSet.has("manager") || roleSet.has("sales_manager"));
  const canViewTaskVocalCalls = isManager || isExecutive || normalizedRole === "manager" || normalizedRole === "executive";
  const isTenantExecutive = !isSuperAdmin && (
    isExecutive ||
    ["executive", "sales_executive"].includes(normalizedRole) ||
    ["executive", "sales_executive"].some((role) => roleSet.has(role))
  );
  const canCheckPersonalShift = !isSuperAdmin && (
    isTenantAdmin || isManager || isTenantExecutive ||
    ["admin", "manager", "sales_manager", "executive", "sales_executive"].includes(normalizedRole) ||
    ["admin", "manager", "sales_manager", "executive", "sales_executive"].some((role) => roleSet.has(role))
  );

  const [groups, setGroups] = useState<NavGroup[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [openItems, setOpenItems] = useState<Set<string>>(new Set(["hr_workforce"]));
  const [branding, setBranding] = useState<Branding>({ workspace_name: null, logo: null });
  const [taskVocalEnabled, setTaskVocalEnabled] = useState(false);
  const [activityMonitorEnabled, setActivityMonitorEnabled] = useState(false);
  const [hasPersonalShiftAssignment, setHasPersonalShiftAssignment] = useState(false);

  useEffect(() => {
    let mounted = true;
    apiFetch<Branding>("/api/v1/onboarding/my-branding")
      .then((res) => { if (mounted && res) setBranding(res); })
      .catch((err) => console.error("Failed to load branding:", err));
    return () => { mounted = false; };
  }, []);

  // Communication Settings are tenant-scoped. The endpoint is Admin/Super Admin
  // only, so do not request it for other roles. Recheck on navigation so a
  // setting changed on the Communication Settings page is reflected immediately
  // after the user leaves that page.
  useEffect(() => {
    let mounted = true;

    if (!isAdmin) {
      setTaskVocalEnabled(false);
      return () => { mounted = false; };
    }

    apiFetch<CommunicationIntegrationsResponse>("/api/v1/communications/integrations")
      .then((res) => {
        if (!mounted) return;
        const taskVocal = (res?.items || []).find(
          (item) => item.provider?.toLowerCase() === "taskvocal",
        );
        setTaskVocalEnabled(taskVocal?.is_enabled === true);
      })
      .catch((err) => {
        console.error("Failed to load communication navigation settings:", err);
        if (mounted) setTaskVocalEnabled(false);
      });

    return () => { mounted = false; };
  }, [isAdmin, pathname]);

  // Activity Monitor visibility comes from the tenant-scoped backend policy.
  // Admins and Managers are checked on navigation so changes to Activity & Break
  // take effect without a new login. The backend remains the authority for access.
  useEffect(() => {
    let mounted = true;
    const role = normalizedRole;
    const canCheckMonitor =
      !isSuperAdmin &&
      (isTenantAdmin || isManager || role === "manager" || role === "sales_manager" ||
        roleSet.has("manager") || roleSet.has("sales_manager"));

    if (!canCheckMonitor) {
      setActivityMonitorEnabled(false);
      return () => { mounted = false; };
    }

    apiFetch<ActivityMonitorAccessResponse>("/api/v1/attendance/activity/monitor-access")
      .then((res) => {
        if (mounted) {
          setActivityMonitorEnabled(
            res?.activity_enabled === true && res?.can_view_monitor === true,
          );
        }
      })
      .catch((err) => {
        console.error("Failed to load Activity Monitor access:", err);
        if (mounted) setActivityMonitorEnabled(false);
      });

    return () => { mounted = false; };
  }, [isSuperAdmin, isTenantAdmin, isManager, normalizedRole, pathname]);

  // The personal Shifts & Work Hours link is shown only when the signed-in
  // tenant user has an active assignment effective today or in the future.
  // employee_id is always the current user's ID; the backend also enforces
  // tenant and role scope, so this check cannot expose another employee's shifts.
  useEffect(() => {
    let mounted = true;
    const employeeId = Number(user?.id);

    if (!canCheckPersonalShift || !Number.isInteger(employeeId) || employeeId <= 0) {
      setHasPersonalShiftAssignment(false);
      return () => { mounted = false; };
    }

    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const params = new URLSearchParams({ start_date: today, employee_id: String(employeeId) });

    setHasPersonalShiftAssignment(false);
    apiFetch<ShiftAssignmentAvailabilityResponse>(`/api/v1/attendance/shifts/assignments?${params.toString()}`)
      .then((res) => {
        if (mounted) setHasPersonalShiftAssignment(Array.isArray(res?.items) && res.items.length > 0);
      })
      .catch((err) => {
        console.error("Failed to check personal shift assignment:", err);
        if (mounted) setHasPersonalShiftAssignment(false);
      });

    return () => { mounted = false; };
  }, [canCheckPersonalShift, user?.id, pathname]);

  useEffect(() => {
    let mounted = true;
    apiFetch<MyModulesResponse>("/api/v1/tenants/my-modules")
      .then((res) => {
        if (mounted) {
          console.log("🔍 Sidebar API:", res);
          setGroups(res?.modules || []);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        console.error("Failed to load sidebar:", err);
        if (mounted) setIsLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  // Automatically expand every parent containing the active route.
  useEffect(() => {
    if (!groups?.length) return;

    const activeAncestors = new Set<string>();
    const visit = (items: NavItem[], ancestors: string[] = []) => {
      items.forEach((item) => {
        if (item.url === pathname) {
          ancestors.forEach((key) => activeAncestors.add(key));
        }
        if (item.children?.length) {
          visit(item.children, [...ancestors, item.key]);
        }
      });
    };

    groups.forEach((group) => {
      visit(group.items || []);
      if (group.key === "hr_workforce") {
        const containsActiveRoute = (items: NavItem[]): boolean =>
          items.some((item) => item.url === pathname || containsActiveRoute(item.children || []));
        if (containsActiveRoute(group.items || [])) activeAncestors.add(group.key);
      }
    });
    if (activeAncestors.size) {
      setOpenItems((previous) => {
        const next = new Set(previous);
        activeAncestors.forEach((key) => next.add(key));
        return next;
      });
    }
  }, [pathname, groups]);

  const toggleItem = (key: string) => {
    setOpenItems(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const getIcon = (name: string) => (LucideIcons as any)[name] || LucideIcons.Circle;

  // Dashboard is shared. Customer Support remains a dropdown, but its
  // children are taken only from modules enabled for this tenant by the API.
  const navigationGroups: NavGroup[] = (() => {
    const supportChildKeys = new Set(["tickets", "tasks", "meetings", "calendar"]);
    const supportChildren: NavItem[] = [];

    const collectSupportChildren = (items: NavItem[]): NavItem[] => {
      const remaining: NavItem[] = [];

      for (const item of items || []) {
        if (!item) continue;

        // Support older API shapes where Customer Support is itself a parent.
        if (item.key === "customer_support") {
          if (item.children?.length) {
            supportChildren.push(...item.children);
          }
          continue;
        }

        if (supportChildKeys.has(item.key)) {
          supportChildren.push({
            ...item,
            // The module catalogue calls the /tickets module Customer Support,
            // but inside this dropdown its actual destination is Tickets.
            title: item.key === "tickets" ? "Tickets" : item.title,
            children: item.children || [],
          });
          continue;
        }

        const nestedRemaining = collectSupportChildren(item.children || []);
        remaining.push({ ...item, children: nestedRemaining });
      }

      return remaining;
    };

    const cleaned = (groups || []).map((group) => {
      let items = collectSupportChildren(group.items || []).filter(
        (item) => item.key !== "realestate_dashboard",
      );

      // HR & Workforce is presented as a named sidebar section. Its parent
      // catalogue node is a container, so render its children directly under
      // the section heading instead of showing a duplicate nested parent.
      if (group.key === "hr_workforce") {
        const hrParent = items.find((item) => item.key === "hr_workforce");
        const hrChildren = hrParent?.children || [];
        // The tenant/module catalogue already controls which HR & Workforce
        // modules are enabled. Employee Directory is intentionally hidden from
        // Executives; Admins and Managers retain their existing access.
        // Shifts & Work Hours is re-added below only when this user has a
        // current or future active personal shift assignment.
        items = hrChildren.filter((item) =>
          item.key !== "attendance_configure" &&
          item.key !== "shifts_work_hours" &&
          !(isTenantExecutive && item.key === "employee_directory") &&
          (isTenantAdmin || item.key !== "payroll_inputs")
        ).map((item) => item.key === "payroll_inputs"
          ? { ...item, title: "Payroll Inputs", icon: "Wallet", url: "/attendance/payroll-inputs", children: [] }
          : item
        );

        // Attendance Review & Disputes is available only when the tenant has
        // enabled Attendance. Admins and Managers can review team/tenant items;
        // Executives can view their own complaints and raise a correction.
        // Super Admin is intentionally excluded from tenant attendance work.
        const canAccessAttendanceReviews = !isSuperAdmin && (
          isTenantAdmin ||
          isManager ||
          isExecutive ||
          ["admin", "manager", "sales_manager", "executive", "sales_executive"].some(
            (role) => normalizedRole === role || roleSet.has(role),
          )
        );
        const attendanceEnabled = hrChildren.some((item) => item.key === "attendance");

        // Timesheets and Payroll live inside the existing HR & Workforce
        // section and follow the tenant Attendance module activation.
        const canAccessTimesheets = !isSuperAdmin && (
          isTenantAdmin || isManager || isExecutive ||
          ["admin", "manager", "sales_manager", "executive", "sales_executive"].some(
            (role) => normalizedRole === role || roleSet.has(role),
          )
        );
        if (attendanceEnabled && canAccessTimesheets) {
          const timesheetItem: NavItem = {
            key: "timesheets",
            title: "Timesheets",
            icon: "Timer",
            url: "/attendance/timesheets",
            parent_key: "hr_workforce",
            category: "hr_workforce",
            sort_order: 5,
            children: [],
          };
          items = items.filter((item) => item.key !== timesheetItem.key);
          const attendanceIndex = items.findIndex((item) => item.key === "attendance");
          if (attendanceIndex >= 0) items.splice(attendanceIndex + 1, 0, timesheetItem);
          else items.push(timesheetItem);
        }

        // Performance & Appraisals is available to Admins, Managers and
        // Executives when the tenant has enabled that HR & Workforce module.
        // The backend further scopes Managers to their assigned team and
        // Executives to their own records.
        const performanceModuleEnabled = hrChildren.some((item) =>
          ["performance_appraisals", "performance", "appraisals"].includes(item.key),
        );
        const canAccessPerformance = !isSuperAdmin && (
          isTenantAdmin || isManager || isTenantExecutive ||
          ["admin", "manager", "sales_manager", "executive", "sales_executive"].some(
            (role) => normalizedRole === role || roleSet.has(role),
          )
        );
        if (performanceModuleEnabled && canAccessPerformance) {
          const performanceItem: NavItem = {
            key: "performance_appraisals",
            title: "Performance & Appraisals",
            icon: "Award",
            url: "/attendance/performance",
            parent_key: "hr_workforce",
            category: "hr_workforce",
            sort_order: 7,
            children: [],
          };
          items = items.filter((item) =>
            !["performance_appraisals", "performance", "appraisals"].includes(item.key),
          );
          items.push(performanceItem);
        }

        // Payroll administration is a single Tenant Admin-only destination.
        // Executives receive a separate self-service page for their own
        // finalized payslips and bank details. Managers receive no payroll
        // or bank-detail navigation.
        if (!isSuperAdmin && isTenantExecutive && attendanceEnabled) {
          items = items.filter((item) => item.key !== "my_payroll");
          items.push({
            key: "my_payroll",
            title: "My Payroll & Payslips",
            icon: "Wallet",
            url: "/attendance/my-payroll",
            parent_key: "hr_workforce",
            category: "hr_workforce",
            sort_order: 8,
            children: [],
          });
        }


        if (canAccessAttendanceReviews && attendanceEnabled) {
          const reviewItem: NavItem = {
            key: "attendance_reviews",
            title: "Attendance Review & Disputes",
            icon: "ClipboardCheck",
            url: "/attendance/reviews",
            parent_key: "hr_workforce",
            category: "hr_workforce",
            sort_order: 2.5,
            children: [],
          };
          items = items.filter((item) => item.key !== reviewItem.key);
          const attendanceIndex = items.findIndex((item) => item.key === "attendance");
          if (attendanceIndex >= 0) items.splice(attendanceIndex + 1, 0, reviewItem);
          else items.push(reviewItem);
        }

        if (hasPersonalShiftAssignment && attendanceEnabled) {
          const personalShiftItem: NavItem = {
            key: "shifts_work_hours",
            title: "My Shifts & Work Hours",
            icon: "Clock",
            url: "/hr-workforce/shifts",
            parent_key: "hr_workforce",
            category: "hr_workforce",
            sort_order: 4,
            children: [],
          };
          const attendanceIndex = items.findIndex((item) => item.key === "attendance");
          if (attendanceIndex >= 0) items.splice(attendanceIndex + 1, 0, personalShiftItem);
          else items.push(personalShiftItem);
        }

        if (activityMonitorEnabled && (isTenantAdmin || isManager || normalizedRole === "manager" || normalizedRole === "sales_manager")) {
          items = [
            ...items.filter((item) => item.key !== "activity_monitor"),
            {
              key: "activity_monitor",
              title: "Activity Monitor",
              icon: "Activity",
              url: "/attendance/activity-monitor",
              parent_key: "hr_workforce",
              category: "hr_workforce",
              sort_order: 9,
              children: [],
            },
          ];
        }

        // Attendance Configure is visible only to roles with at least one
        // permitted child page. Tenant Admin sees all settings; Manager sees
        // device tools and shift management; Executive sees device tools only.
        if (isTenantAdmin || canUseDeviceAuthentication) {
          const allConfigureChildren: NavItem[] = [
              {
                key: "attendance_configure_policy",
                title: "General Attendance Policy",
                icon: "SlidersHorizontal",
                url: "/attendance/configure/policy",
                parent_key: "attendance_configure",
                category: "hr_workforce",
                sort_order: 1,
                children: [],
              },
              {
                key: "attendance_configure_devices",
                title: "Device & Authentication",
                icon: "Fingerprint",
                url: "/attendance/configure/devices",
                parent_key: "attendance_configure",
                category: "hr_workforce",
                sort_order: 2,
                children: [],
              },
              {
                key: "attendance_configure_location",
                title: "GPS & Office Geofence",
                icon: "MapPin",
                url: "/attendance/configure/location",
                parent_key: "attendance_configure",
                category: "hr_workforce",
                sort_order: 3,
                children: [],
              },
              {
                key: "attendance_configure_shifts",
                title: "Shifts & Work Hours",
                icon: "Clock",
                url: "/attendance/configure/shifts",
                parent_key: "attendance_configure",
                category: "hr_workforce",
                sort_order: 4,
                children: [],
              },
              {
                key: "attendance_configure_holidays",
                title: "Holiday Calendar",
                icon: "CalendarDays",
                url: "/attendance/configure/holidays",
                parent_key: "attendance_configure",
                category: "hr_workforce",
                sort_order: 5,
                children: [],
              },
              {
                key: "attendance_configure_activity",
                title: "Activity & Break Policy",
                icon: "Coffee",
                url: "/attendance/configure/activity",
                parent_key: "attendance_configure",
                category: "hr_workforce",
                sort_order: 6,
                children: [],
              },
              {
                key: "attendance_configure_weekly_offs",
                title: "Weekly Offs",
                icon: "CalendarCheck",
                url: "/attendance/configure/weekly-offs",
                parent_key: "attendance_configure",
                category: "hr_workforce",
                sort_order: 7,
                children: [],
              },
          ];
          const configureItem: NavItem = {
            key: "attendance_configure",
            title: "Attendance Configure",
            icon: "Settings2",
            url: "/attendance/configure",
            parent_key: "attendance",
            category: "hr_workforce",
            sort_order: 8,
            children: allConfigureChildren.filter((child) => {
              if (isTenantAdmin) return true;
              if (child.key === "attendance_configure_devices") return canUseDeviceAuthentication;
              if (child.key === "attendance_configure_shifts") return canManageShiftConfiguration;
              return false;
            }),
          };
          items = [...items, configureItem];
        }
      }

      return {
        ...group,
        label: group.key === "hr_workforce" ? "HR & WORKFORCE" : group.label,
        items,
      };
    });

    const dashboardItem: NavItem = {
      key: "dashboard",
      title: "Dashboard",
      icon: "LayoutDashboard",
      url: "/dashboard",
      parent_key: null,
      category: "core",
      sort_order: 0,
      children: [],
    };

    const coreIndex = cleaned.findIndex((group) => group.key === "core");
    if (coreIndex >= 0) {
      cleaned[coreIndex] = {
        ...cleaned[coreIndex],
        items: [dashboardItem, ...cleaned[coreIndex].items.filter((item) => item.key !== "dashboard")],
      };
    } else {
      cleaned.unshift({ key: "core", label: "CORE", icon: "Layers", items: [dashboardItem] });
    }

    if (supportChildren.length) {
      const customerSupportItem: NavItem = {
        key: "customer_support_menu",
        title: "Customer Support",
        icon: "Headphones",
        url: "#",
        parent_key: null,
        category: "support",
        sort_order: 0,
        children: supportChildren.sort(
          (a, b) => (a.sort_order || 0) - (b.sort_order || 0),
        ),
      };

      const supportIndex = cleaned.findIndex((group) => group.key === "support");
      if (supportIndex >= 0) {
        cleaned[supportIndex] = {
          ...cleaned[supportIndex],
          label: "SUPPORT",
          icon: "Headphones",
          items: [customerSupportItem, ...cleaned[supportIndex].items],
        };
      } else {
        cleaned.push({
          key: "support",
          label: "SUPPORT",
          icon: "Headphones",
          items: [customerSupportItem],
        });
      }
    }

    // Admins manage TaskVocal configuration. Managers and Executives receive
    // navigation only to call logs; the backend still enforces team/own scope.
    if ((isAdmin && taskVocalEnabled) || (!isAdmin && canViewTaskVocalCalls)) {
      const taskVocalItems: NavItem[] = [];

      if (isAdmin) {
        taskVocalItems.push(
          {
            key: "taskvocal_agents",
            title: "AI Agents",
            icon: "Bot",
            url: "/taskvocal/agents",
            parent_key: "taskvocal",
            category: "communication",
            sort_order: 1,
            children: [],
          },
          {
            key: "taskvocal_knowledge",
            title: "Knowledge Base",
            icon: "BookOpen",
            url: "/taskvocal/knowledge",
            parent_key: "taskvocal",
            category: "communication",
            sort_order: 2,
            children: [],
          },
          {
            key: "taskvocal_campaigns",
            title: "Campaigns",
            icon: "Megaphone",
            url: "/taskvocal/campaigns",
            parent_key: "taskvocal",
            category: "communication",
            sort_order: 3,
            children: [],
          },
          {
            key: "taskvocal_webhooks",
            title: "Webhooks",
            icon: "Webhook",
            url: "/taskvocal/webhooks",
            parent_key: "taskvocal",
            category: "communication",
            sort_order: 4,
            children: [],
          },
        );
      }

      if (isAdmin || canViewTaskVocalCalls) {
        taskVocalItems.push({
          key: "taskvocal_call_logs",
          title: "Call Logs",
          icon: "PhoneCall",
          url: "/taskvocal/call-logs",
          parent_key: "taskvocal",
          category: "communication",
          sort_order: 4,
          children: [],
        });
      }

      cleaned.push({
        key: "taskvocal",
        label: "AI CALLING",
        icon: "Bot",
        items: taskVocalItems,
      });
    }

    return cleaned.filter((group) => group.items.length > 0);
  })();

  // ⭐ Recursive render
  const renderModule = (mod: NavItem, depth = 0): React.ReactNode => {
    if (!mod) return null;

    const Icon = getIcon(mod.icon || "Circle");
    const hasChildren = (mod.children || []).length > 0;
    const isOpen = openItems.has(mod.key);
    const isActive = pathname === mod.url;

    return (
      <div key={mod.key} className={depth > 0 ? "ml-4 mt-1 border-l border-white/10 pl-2" : ""}>
        <SidebarMenuItem>
          {hasChildren ? (
            <SidebarMenuButton
              onClick={() => toggleItem(mod.key)}
              className="h-10 w-full justify-between gap-3 rounded-lg px-3 text-[14px] text-slate-300 hover:bg-white/10"
            >
              <span className="flex items-center gap-3">
                <Icon className="h-4 w-4 shrink-0" />
                <span>{mod.title}</span>
              </span>
              <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </SidebarMenuButton>
          ) : (
            <SidebarMenuButton
              asChild
              isActive={isActive}
              className="h-10 gap-3 rounded-lg px-3 text-[14px] text-slate-300 hover:bg-white/10 data-[active=true]:bg-blue-600 data-[active=true]:text-white"
            >
              <Link to={mod.url || "#"}>
                <Icon className="h-4 w-4 shrink-0" />
                <span>{mod.title}</span>
              </Link>
            </SidebarMenuButton>
          )}
        </SidebarMenuItem>

        {hasChildren && isOpen && (
          <div className="mt-1 space-y-0.5">
            {(mod.children || []).map(child => renderModule(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  // Added: CMS navigation for Super Admin only
  const cmsGroup: NavGroup = {
    key: "cms",
    label: "CMS",
    icon: "PanelsTopLeft",
    items: [
      {
        key: "cms_blogs",
        title: "Blogs",
        icon: "FileText",
        url: "/settings-cms/blogs",
        parent_key: "cms",
        category: "cms",
        sort_order: 1,
        children: [],
      },
      {
        key: "cms_seo",
        title: "SEO",
        icon: "Search",
        url: "/settings-cms/seo",
        parent_key: "cms",
        category: "cms",
        sort_order: 2,
        children: [],
      },
    ],
  };

  return (
    <Sidebar
      collapsible="icon"
      className="**:data-[sidebar=sidebar]:bg-[linear-gradient(180deg,#0b1b45_0%,#07112b_100%)]"
    >
      <SidebarHeader className="border-b border-white/10 px-2 py-3">
        <div className="flex items-center gap-3 px-1">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
            <img
              src={branding.logo || "/logo.png"}
              alt="Logo"
              width={32}
              height={32}
              className="h-8 w-8 rounded-lg object-contain"
              onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/logo.png"; }}
            />
          </div>
          {!collapsed && (
            <div className="flex flex-col leading-tight min-w-0">
              <span className="truncate text-[17px] font-bold text-white">
                {branding.workspace_name || "DigiCRM AI"}
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-slate-400">Enterprise</span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-2 scrollbar-thin">
        {isLoading ? (
          <div className="flex items-center gap-2 p-4 text-sm text-slate-400">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading menu...
          </div>
        ) : (navigationGroups || []).length === 0 && !isSuperAdmin ? (
          <div className="p-4 text-sm text-slate-400">No modules found</div>
        ) : (
          <>
            {(navigationGroups || []).map((group) => {
              if (!group) return null;

              const GroupIcon = getIcon(group.icon || "Layers");

              return (
                <SidebarGroup key={group.key} className="py-1.5">
                  {group.key === "hr_workforce" ? (
                    <button
                      type="button"
                      onClick={() => toggleItem(group.key)}
                      aria-expanded={openItems.has(group.key)}
                      className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400 transition-colors hover:bg-white/10 hover:text-slate-200"
                    >
                      <span className="flex items-center gap-2">
                        <GroupIcon className="h-3 w-3" />
                        {group.label}
                      </span>
                      <ChevronDown className={`h-3.5 w-3.5 shrink-0 transition-transform ${openItems.has(group.key) ? "rotate-180" : ""}`} />
                    </button>
                  ) : (
                    <div className="px-3 py-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      <GroupIcon className="h-3 w-3" />
                      {group.label}
                    </div>
                  )}
                  { (group.key !== "hr_workforce" || openItems.has(group.key)) && (
                    <SidebarGroupContent>
                      <SidebarMenu className="gap-0.5">
                        {(group.items || []).map((item) => renderModule(item, 0))}
                      </SidebarMenu>
                    </SidebarGroupContent>
                  )}
                </SidebarGroup>
              );
            })}

            {isAdmin && (
              <SidebarGroup className="py-1.5">
                <div className="px-3 py-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <LucideIcons.Settings className="h-3 w-3" />
                  SETTINGS
                </div>
                <SidebarGroupContent>
                  <SidebarMenu className="gap-0.5">
                    {renderModule({
                      key: "communication_settings",
                      title: "Communication Settings",
                      icon: "MessagesSquare",
                      url: "/communication-settings",
                      parent_key: "settings",
                      category: "settings",
                      sort_order: 1,
                      children: [],
                    }, 0)}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            )}

            {isSuperAdmin && (
              <SidebarGroup className="py-1.5">
                <div className="px-3 py-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <LucideIcons.PanelsTopLeft className="h-3 w-3" />
                  CMS
                </div>
                <SidebarGroupContent>
                  <SidebarMenu className="gap-0.5">
                    {cmsGroup.items.map((item) => renderModule(item, 0))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            )}

            {isSuperAdmin && (
              <SidebarGroup className="py-1.5">
                <div className="px-3 py-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <LucideIcons.ShieldCheck className="h-3 w-3" />
                  ADMINISTRATION
                </div>
                <SidebarGroupContent>
                  <SidebarMenu className="gap-0.5">
                    {renderModule({
                      key: "superadmin_admin",
                      title: "Admin",
                      icon: "Settings",
                      url: "/admin",
                      parent_key: null,
                      category: "administration",
                      sort_order: 999,
                      children: [],
                    }, 0)}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            )}
          </>
        )}
      </SidebarContent>
    </Sidebar>
  );
}
