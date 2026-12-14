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

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Added: get current user's role
  const { isSuperAdmin, isAdmin } = useAuth();

  const [groups, setGroups] = useState<NavGroup[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());
  const [branding, setBranding] = useState<Branding>({ workspace_name: null, logo: null });
  const [taskVocalEnabled, setTaskVocalEnabled] = useState(false);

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

    groups.forEach((group) => visit(group.items || []));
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

    const cleaned = (groups || []).map((group) => ({
      ...group,
      // The shared /dashboard route chooses the correct industry dashboard.
      items: collectSupportChildren(group.items || []).filter(
        (item) => item.key !== "realestate_dashboard",
      ),
    }));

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

    if (isAdmin && taskVocalEnabled) {
      cleaned.push({
        key: "taskvocal",
        label: "AI CALLING",
        icon: "Bot",
        items: [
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
            key: "taskvocal_call_logs",
            title: "Call Logs",
            icon: "PhoneCall",
            url: "/taskvocal/call-logs",
            parent_key: "taskvocal",
            category: "communication",
            sort_order: 4,
            children: [],
          },
        ],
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
                  <div className="px-3 py-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    <GroupIcon className="h-3 w-3" />
                    {group.label}
                  </div>
                  <SidebarGroupContent>
                    <SidebarMenu className="gap-0.5">
                      {(group.items || []).map((item) => renderModule(item, 0))}
                    </SidebarMenu>
                  </SidebarGroupContent>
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
