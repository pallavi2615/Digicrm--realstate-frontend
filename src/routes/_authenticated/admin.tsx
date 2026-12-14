
import { defineRoute, Link } from "@/lib/router-compat";
import { useState } from "react";
import { useQuery, useQueryClient } from "@/lib/react-data-client";
import { toast } from "sonner";
import {
  Users, Layers, ShieldCheck, FileText, Settings2, Loader2, Building2, BookOpen,
  Phone, Save, RefreshCw, Trash2, AlertCircle, CheckCircle2,
} from "lucide-react";

import { RoleGuard } from "@/components/role-guard";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { supabase } from "@/integrations/supabase/client";
import { changeUserRole } from "@/lib/rbac.functions";
import { useAuth, type AppRole } from "@/hooks/use-auth";
import { INDUSTRY_GROUPS } from "@/lib/industry-taxonomy";

import {
  getGreeterPlatformConfig,
  updateGreeterPlatformConfig,
  getGreeterAgentMappings,
  saveGreeterAgentMapping,
  deactivateGreeterAgentMapping,
  getGreeterTenantOptions,
  getGreeterUserOptions,
  type GreeterPlatformConfig,
  type GreeterAgentMapping,
  type GreeterTenantOption,
  type GreeterUserOption,
} from "@/lib/greeter.api";

export const Route = defineRoute("/_authenticated/admin")({
  component: () => (
    <RoleGuard allow={["super_admin", "admin"]} module="settings" label="Super Admin">
      <AdminHub />
    </RoleGuard>
  ),
});

const ROLES: AppRole[] = ["super_admin", "admin", "sales_manager", "sales_executive"];
const ROLE_LABEL: Record<string, string> = {
  super_admin: "Super Admin", admin: "Admin", sales_manager: "Sales Manager", sales_executive: "Sales Executive",
};

const CORE_MODULES = [
  "leads", "contacts", "companies", "pipeline", "proposals", "tasks", "calendar",
  "meetings", "tickets", "affiliates", "ai", "digiverify", "cms", "reports", "audit",
];

function AdminHub() {
  const { hasRole } = useAuth();
  const isSuperAdmin = hasRole("super_admin");

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold" style={{ fontFamily: "var(--font-display)" }}>Super Admin</h1>
        <p className="text-sm text-muted-foreground">
          Users and roles, industry packs, modules and every governance surface in one place.
        </p>
      </div>

      <Tabs defaultValue="overview">
        <TabsList className={`grid w-full ${isSuperAdmin ? "grid-cols-4" : "grid-cols-3"}`}>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Users &amp; roles</TabsTrigger>
          <TabsTrigger value="modules">Industries &amp; modules</TabsTrigger>
          {isSuperAdmin && <TabsTrigger value="greeter">Greeter</TabsTrigger>}
        </TabsList>

        <TabsContent value="overview"><Overview /></TabsContent>
        <TabsContent value="users"><UsersAdmin /></TabsContent>
        <TabsContent value="modules"><ModulesAdmin /></TabsContent>
        {isSuperAdmin && (
          <TabsContent value="greeter">
            <GreeterAdmin />
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}

const HUB_LINKS = [
  { to: "/settings-cms", title: "Content & SEO", desc: "Pages, blog, menus, hero slides, campaigns and global SEO.", icon: BookOpen },
  { to: "/settings", title: "Workspace settings", desc: "Profile, branding, plans, audit log and role history.", icon: Settings2 },
  { to: "/admin-packs", title: "Industry pack CMS", desc: "Edit stages, custom fields and AI agent prompts for every pack.", icon: Layers },
  { to: "/portal", title: "DigiPortal", desc: "Client, dealer and agent view of deals, documents and payments.", icon: Building2 },
  { to: "/affiliates", title: "Affiliate programme", desc: "Approve partners, set commission tiers and track payouts.", icon: Settings2 },
  { to: "/packs", title: "Industry packs", desc: "Registry-driven workspaces for every industry pack.", icon: Layers },
  { to: "/digiverify", title: "DigiVerify", desc: "PAN, Aadhaar, GST, bank and bureau verification.", icon: ShieldCheck },
  { to: "/settings-tenants", title: "Tenants", desc: "White-label tenants, branding and webhook secrets.", icon: Building2 },
  { to: "/reports", title: "Reports", desc: "Pipeline, revenue and activity analytics.", icon: FileText },
] as const;

function Overview() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {HUB_LINKS.map((l) => (
        <Card key={l.to} className="p-5 hover:border-primary/50 transition-colors">
          <Link to={l.to}>
            <l.icon className="h-5 w-5 text-primary" />
            <h3 className="font-semibold mt-3">{l.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{l.desc}</p>
          </Link>
        </Card>
      ))}
    </div>
  );
}

type Person = { id: string; email: string; full_name: string | null; created_at: string; role: string };

function UsersAdmin() {
  const qc = useQueryClient();
  const { user, hasRole } = useAuth();
  const canChange = hasRole("super_admin");
  const doChange = changeUserRole;
  const [q, setQ] = useState("");
  const [pending, setPending] = useState<{ person: Person; role: AppRole } | null>(null);
  const [saving, setSaving] = useState(false);

  const { data: people = [], isLoading } = useQuery({
    queryKey: ["admin-users"],
    queryFn: async () => {
      const [{ data: profiles, error }, { data: roles }] = await Promise.all([
        supabase.from("profiles").select("id, email, full_name, created_at").order("created_at"),
        supabase.from("user_roles").select("user_id, role"),
      ]);
      if (error) throw error;
      const map = new Map((roles ?? []).map((r) => [r.user_id, r.role as string]));
      return (profiles ?? []).map((p) => ({ ...p, role: map.get(p.id) ?? "sales_executive" })) as Person[];
    },
  });

  const filtered = people.filter(
    (p) => !q || p.email.toLowerCase().includes(q.toLowerCase()) || (p.full_name ?? "").toLowerCase().includes(q.toLowerCase()),
  );

  async function confirmChange() {
    if (!pending) return;
    setSaving(true);
    try {
      await doChange({ data: { userId: pending.person.id, role: pending.role } });
      toast.success(`${pending.person.email} is now ${ROLE_LABEL[pending.role]}`);
      qc.invalidateQueries({ queryKey: ["admin-users"] });
      setPending(null);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not change the role");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center gap-3">
        <Users className="h-5 w-5 text-primary" />
        <div className="flex-1">
          <h2 className="text-lg font-semibold">All users</h2>
          <p className="text-xs text-muted-foreground">
            {canChange ? "Role changes are written to the audit log." : "Only a Super Admin can change roles."}
          </p>
        </div>
        <Input className="max-w-xs" placeholder="Search name or email…" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      {isLoading ? (
        <Loader2 className="h-6 w-6 animate-spin" />
      ) : (
        <div className="divide-y border rounded-lg">
          {filtered.map((p) => (
            <div key={p.id} className="p-3 flex flex-wrap items-center gap-3">
              <div className="flex-1 min-w-50">
                <p className="font-medium">{p.full_name || p.email}</p>
                <p className="text-xs text-muted-foreground">{p.email}</p>
              </div>
              <Badge variant="secondary">{ROLE_LABEL[p.role] ?? p.role}</Badge>
              {p.id === user?.id && <Badge variant="outline">You</Badge>}
              <Select
                value={p.role}
                disabled={!canChange || p.id === user?.id}
                onValueChange={(v) => setPending({ person: p, role: v as AppRole })}
              >
                <SelectTrigger className="w-45"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {ROLES.map((r) => <SelectItem key={r} value={r}>{ROLE_LABEL[r]}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          ))}
          {filtered.length === 0 && <p className="p-6 text-sm text-muted-foreground text-center">No users match that search.</p>}
        </div>
      )}

      <AlertDialog open={!!pending} onOpenChange={(o) => !o && setPending(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Change role?</AlertDialogTitle>
            <AlertDialogDescription>
              {pending && (
                <>
                  {pending.person.email} moves from <strong>{ROLE_LABEL[pending.person.role]}</strong> to{" "}
                  <strong>{ROLE_LABEL[pending.role]}</strong>. This takes effect immediately and is recorded in the audit log.
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction disabled={saving} onClick={(e) => { e.preventDefault(); void confirmChange(); }}>
              {saving && <Loader2 className="h-4 w-4 mr-1 animate-spin" />} Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}

type ModuleRow = { id?: string; module_key: string; kind: string; label: string | null; enabled: boolean };

function ModulesAdmin() {
  const qc = useQueryClient();
  const { hasRole } = useAuth();
  const canEdit = hasRole("super_admin");

  const { data: rows = [], isLoading } = useQuery({
    queryKey: ["module-settings"],
    queryFn: async () => {
      const { data, error } = await (supabase as never as { from: typeof supabase.from }).from("module_settings" as never).select("*");
      if (error) throw error;
      return (data ?? []) as unknown as ModuleRow[];
    },
  });

  const state = new Map(rows.map((r) => [r.module_key, r]));

  async function toggle(key: string, kind: string, label: string, enabled: boolean) {
    const existing = state.get(key);
    const payload = { module_key: key, kind, label, enabled, tenant_id: null };
    const client = supabase as never as { from: (t: string) => any };
    const { error } = existing?.id
      ? await client.from("module_settings").update({ enabled }).eq("id", existing.id)
      : await client.from("module_settings").insert(payload);
    if (error) return toast.error(error.message);
    qc.invalidateQueries({ queryKey: ["module-settings"] });
  }

  function Row({ k, kind, label, hint }: { k: string; kind: string; label: string; hint?: string }) {
    const enabled = state.get(k)?.enabled ?? true;
    return (
      <div className="flex items-center gap-3 py-2 border-b last:border-0">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{label}</p>
          {hint && <p className="text-xs text-muted-foreground truncate">{hint}</p>}
        </div>
        <Switch checked={enabled} disabled={!canEdit} onCheckedChange={(v) => toggle(k, kind, label, v)} />
      </div>
    );
  }

  if (isLoading) return <Card className="p-6"><Loader2 className="h-6 w-6 animate-spin" /></Card>;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-1">Core modules</h2>
        <p className="text-xs text-muted-foreground mb-3">
          {canEdit ? "Turn platform modules on or off for this workspace." : "Read-only — Super Admin access required."}
        </p>
        {CORE_MODULES.map((m) => <Row key={m} k={`module:${m}`} kind="module" label={m.charAt(0).toUpperCase() + m.slice(1)} />)}
      </Card>

      <Card className="p-6 max-h-[70vh] overflow-y-auto">
        <h2 className="text-lg font-semibold mb-1">Industry packs</h2>
        <p className="text-xs text-muted-foreground mb-3">8 groups, {INDUSTRY_GROUPS.reduce((n, g) => n + g.children.length, 0)} packs.</p>
        {INDUSTRY_GROUPS.map((g) => (
          <div key={g.slug} className="mb-4">
            <div className="flex items-center gap-2 mb-1">
              <Layers className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-semibold">{g.name}</h3>
            </div>
            <Row k={`group:${g.slug}`} kind="industry_group" label={`All of ${g.name}`} />
            {g.children.map((c) => (
              <Row key={c.slug} k={`pack:${g.slug}/${c.slug}`} kind="industry_pack" label={c.name} hint={`${g.slug}/${c.slug}`} />
            ))}
          </div>
        ))}
      </Card>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Greeter — Super Admin Management
// -----------------------------------------------------------------------------

function GreeterAdmin() {
  const qc = useQueryClient();

  const [accountId, setAccountId] = useState("");
  const [apiUrl, setApiUrl] = useState("");
  const [enabled, setEnabled] = useState(false);

  const [selectedTenant, setSelectedTenant] = useState("");
  const [selectedUser, setSelectedUser] = useState("");
  const [agentNumber, setAgentNumber] = useState("");
  const [mappingToDeactivate, setMappingToDeactivate] = useState<GreeterAgentMapping | null>(null);

  const [savingConfig, setSavingConfig] = useState(false);
  const [savingMapping, setSavingMapping] = useState(false);
  const [deactivating, setDeactivating] = useState(false);

  const {
    data: config,
    isLoading: configLoading,
    error: configError,
  } = useQuery({
    queryKey: ["greeter-platform-config"],
    queryFn: getGreeterPlatformConfig,
  });

  const {
    data: tenants = [],
    isLoading: tenantsLoading,
    error: tenantsError,
  } = useQuery({
    queryKey: ["greeter-tenants"],
    queryFn: () => getGreeterTenantOptions({ limit: 500 }),
  });

  const {
    data: users = [],
    isLoading: usersLoading,
    error: usersError,
  } = useQuery({
    queryKey: ["greeter-users", selectedTenant],
    queryFn: () => getGreeterUserOptions({
      tenant_id: selectedTenant ? Number(selectedTenant) : undefined,
      limit: 500,
    }),
  });

  const {
    data: mappings = [],
    isLoading: mappingsLoading,
    error: mappingsError,
  } = useQuery({
    queryKey: ["greeter-agent-mappings"],
    queryFn: () => getGreeterAgentMappings({ active_only: false }),
  });

  // Initialize the form when the configuration is first loaded.
  // Do not overwrite edits if the user has already started changing fields.
  const [configInitialized, setConfigInitialized] = useState(false);

  if (config && !configInitialized) {
    setAccountId(config.account_id ?? "");
    setApiUrl(config.api_base_url ?? "");
    setEnabled(config.is_enabled);
    setConfigInitialized(true);
  }

  async function handleSaveConfig() {
    setSavingConfig(true);
    try {
      await updateGreeterPlatformConfig({
        account_id: accountId.trim() || null,
        api_base_url: apiUrl.trim() || null,
        is_enabled: enabled,
      });

      toast.success("Greeter configuration saved.");
      setConfigInitialized(false);
      await qc.invalidateQueries({ queryKey: ["greeter-platform-config"] });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save Greeter configuration.");
    } finally {
      setSavingConfig(false);
    }
  }

  async function handleSaveMapping() {
    if (!selectedTenant || !selectedUser || !agentNumber.trim()) {
      toast.error("Select a tenant, select a user and enter the Greeter agent number.");
      return;
    }

    setSavingMapping(true);
    try {
      await saveGreeterAgentMapping({
        tenant_id: Number(selectedTenant),
        user_id: Number(selectedUser),
        agent_number: agentNumber.trim(),
      });

      toast.success("Greeter agent mapping saved.");
      setAgentNumber("");
      setSelectedUser("");

      await qc.invalidateQueries({ queryKey: ["greeter-agent-mappings"] });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save agent mapping.");
    } finally {
      setSavingMapping(false);
    }
  }

  async function handleDeactivateMapping() {
    if (!mappingToDeactivate) return;

    setDeactivating(true);
    try {
      await deactivateGreeterAgentMapping(mappingToDeactivate.id);
      toast.success("Greeter agent mapping deactivated.");
      setMappingToDeactivate(null);
      await qc.invalidateQueries({ queryKey: ["greeter-agent-mappings"] });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not deactivate mapping.");
    } finally {
      setDeactivating(false);
    }
  }

  const tenantUsers = users.filter(
    (user: GreeterUserOption) =>
      user.tenant_id === Number(selectedTenant) &&
      user.status?.toLowerCase() === "active",
  );

  const activeMappings = mappings.filter((mapping: GreeterAgentMapping) => mapping.is_active);

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-primary/10 p-3">
          <Phone className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold">Greeter Click2Call</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Manage the central Greeter account and assign existing Greeter agent numbers to CRM users across tenants.
          </p>
        </div>
      </div>

      {/* Central platform configuration */}
      <Card className="p-6 space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-semibold text-lg">Central account configuration</h3>
            <p className="text-sm text-muted-foreground">
              One platform-level Greeter account is shared by the CRM tenants.
            </p>
          </div>
          {config && (
            <Badge variant={config.is_enabled ? "default" : "secondary"}>
              {config.is_enabled ? "Enabled" : "Disabled"}
            </Badge>
          )}
        </div>

        {configLoading ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading Greeter configuration…
          </div>
        ) : configError ? (
          <div className="flex items-center gap-2 text-sm text-destructive">
            <AlertCircle className="h-4 w-4" />
            Could not load Greeter configuration. Check the backend endpoint and your Super Admin access.
          </div>
        ) : (
          <>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="greeter-account-id">Greeter account ID</label>
                <Input
                  id="greeter-account-id"
                  value={accountId}
                  onChange={(event) => setAccountId(event.target.value)}
                  placeholder="Enter central Greeter account ID"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="greeter-api-url">Click2Call API URL</label>
                <Input
                  id="greeter-api-url"
                  value={apiUrl}
                  onChange={(event) => setApiUrl(event.target.value)}
                  placeholder="https://greeter.co.in/api/click2call"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-4">
              <div className="flex items-center gap-3">
                <Switch checked={enabled} onCheckedChange={setEnabled} />
                <div>
                  <p className="text-sm font-medium">Enable Greeter calling</p>
                  <p className="text-xs text-muted-foreground">
                    Controls whether CRM users can initiate Greeter calls.
                  </p>
                </div>
              </div>

              <Button onClick={() => void handleSaveConfig()} disabled={savingConfig}>
                {savingConfig ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Save className="h-4 w-4 mr-2" />
                )}
                Save configuration
              </Button>
            </div>

            <div className="rounded-lg border bg-muted/30 p-3 space-y-2">
              <p className="text-sm font-medium">Configuration status</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">Provider: {config?.provider ?? "greeter"}</Badge>
                <Badge variant="outline">Connection: {config?.connection_status ?? "unknown"}</Badge>
                <Badge variant={config?.has_credentials ? "default" : "secondary"}>
                  {config?.has_credentials ? "Credentials stored" : "No credentials stored"}
                </Badge>
              </div>
              {config?.last_error && (
                <p className="text-xs text-destructive">{config.last_error}</p>
              )}
              {config?.last_verified_at && (
                <p className="text-xs text-muted-foreground">
                  Last verified: {new Date(config.last_verified_at).toLocaleString()}
                </p>
              )}
              <p className="text-xs text-muted-foreground">
                This screen does not perform a live connection test. The API credentials are not displayed or collected here.
              </p>
            </div>
          </>
        )}
      </Card>

      {/* Agent mapping form */}
      <Card className="p-6 space-y-5">
        <div>
          <h3 className="font-semibold text-lg">Assign Greeter agent to CRM user</h3>
          <p className="text-sm text-muted-foreground">
            Select a tenant and an active CRM user, then enter their existing Greeter agent number.
          </p>
        </div>

        {(tenantsError || usersError) && (
          <p className="text-sm text-destructive">
            Could not load tenant or user options. Check the Super Admin API endpoints.
          </p>
        )}

        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <label className="text-sm font-medium">Tenant</label>
            <Select
              value={selectedTenant}
              onValueChange={(value) => {
                setSelectedTenant(value);
                setSelectedUser("");
              }}
              disabled={tenantsLoading}
            >
              <SelectTrigger>
                <SelectValue placeholder={tenantsLoading ? "Loading tenants…" : "Select tenant"} />
              </SelectTrigger>
              <SelectContent>
                {tenants.map((tenant: GreeterTenantOption) => (
                  <SelectItem key={tenant.id} value={String(tenant.id)}>
                    {tenant.name} (#{tenant.id})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">CRM user</label>
            <Select
              value={selectedUser}
              onValueChange={setSelectedUser}
              disabled={!selectedTenant || usersLoading}
            >
              <SelectTrigger>
                <SelectValue
                  placeholder={
                    !selectedTenant
                      ? "Select tenant first"
                      : usersLoading
                        ? "Loading users…"
                        : "Select active user"
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {tenantUsers.map((user: GreeterUserOption) => (
                  <SelectItem key={user.id} value={String(user.id)}>
                    {user.full_name || user.email} — {user.role}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedTenant && !usersLoading && tenantUsers.length === 0 && (
              <p className="text-xs text-muted-foreground">No active users found for this tenant.</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="greeter-agent-number">Greeter agent number</label>
            <Input
              id="greeter-agent-number"
              value={agentNumber}
              onChange={(event) => setAgentNumber(event.target.value)}
              placeholder="Enter existing agent number"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <Button
            onClick={() => void handleSaveMapping()}
            disabled={savingMapping || !selectedTenant || !selectedUser || !agentNumber.trim()}
          >
            {savingMapping ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            Save agent mapping
          </Button>
        </div>
      </Card>

      {/* Existing mappings */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-semibold text-lg">Agent mappings</h3>
            <p className="text-sm text-muted-foreground">
              {activeMappings.length} active mapping{activeMappings.length === 1 ? "" : "s"}.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => void qc.invalidateQueries({ queryKey: ["greeter-agent-mappings"] })}
            disabled={mappingsLoading}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${mappingsLoading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>

        {mappingsError ? (
          <p className="text-sm text-destructive">Could not load Greeter agent mappings.</p>
        ) : mappingsLoading ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading mappings…
          </div>
        ) : mappings.length === 0 ? (
          <div className="rounded-lg border border-dashed p-8 text-center">
            <Phone className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
            <p className="font-medium">No Greeter agents mapped yet</p>
            <p className="text-sm text-muted-foreground mt-1">
              Add a mapping above to enable calling for a CRM user.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr className="text-left">
                  <th className="p-3 font-medium">Tenant</th>
                  <th className="p-3 font-medium">CRM user</th>
                  <th className="p-3 font-medium">Agent number</th>
                  <th className="p-3 font-medium">Status</th>
                  <th className="p-3 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {mappings.map((mapping: GreeterAgentMapping) => (
                  <tr key={mapping.id} className="border-t">
                    <td className="p-3">
                      <p className="font-medium">{mapping.tenant_name || `Tenant #${mapping.tenant_id}`}</p>
                      <p className="text-xs text-muted-foreground">ID: {mapping.tenant_id}</p>
                    </td>
                    <td className="p-3">
                      <p className="font-medium">{mapping.user_name || `User #${mapping.user_id}`}</p>
                      {mapping.user_email && (
                        <p className="text-xs text-muted-foreground">{mapping.user_email}</p>
                      )}
                    </td>
                    <td className="p-3 font-mono">{mapping.agent_number}</td>
                    <td className="p-3">
                      {mapping.is_active ? (
                        <Badge variant="default"><CheckCircle2 className="h-3 w-3 mr-1" />Active</Badge>
                      ) : (
                        <Badge variant="secondary">Inactive</Badge>
                      )}
                    </td>
                    <td className="p-3 text-right">
                      {mapping.is_active && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setMappingToDeactivate(mapping)}
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Deactivate
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <AlertDialog
        open={!!mappingToDeactivate}
        onOpenChange={(open) => !open && setMappingToDeactivate(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Deactivate Greeter mapping?</AlertDialogTitle>
            <AlertDialogDescription>
              {mappingToDeactivate && (
                <>
                  This will deactivate agent number <strong>{mappingToDeactivate.agent_number}</strong> for{" "}
                  <strong>{mappingToDeactivate.user_name || `user #${mappingToDeactivate.user_id}`}</strong>.
                  The mapping record will be retained.
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deactivating}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              disabled={deactivating}
              onClick={(event) => {
                event.preventDefault();
                void handleDeactivateMapping();
              }}
            >
              {deactivating && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              Deactivate mapping
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
