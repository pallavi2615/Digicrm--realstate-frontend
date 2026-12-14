import { useEffect, useMemo, useState } from "react";
import { defineRoute } from "@/lib/router-compat";
import { RoleGuard, ADMINS } from "@/components/role-guard";
import { useMutation, useQuery, useQueryClient } from "@/lib/react-data-client";
import { apiFetch } from "@/lib/api";
import {
  getCommunicationIntegrations,
  saveCommunicationIntegration,
  type CommunicationIntegration,
  type CommunicationProvider,
} from "@/lib/communication.api";
import { getMyGreeterCallAvailability } from "@/lib/greeter.api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Bot,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  PhoneCall,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";

export const Route = defineRoute("/_authenticated/communication-settings")({
  head: () => ({ meta: [{ title: "Communication Settings — DigiCRM AI" }] }),
  component: () => (
    <RoleGuard allow={ADMINS} module="communication-settings" label="Communication Settings">
      <CommunicationSettingsPage />
    </RoleGuard>
  ),
});

type ProviderKey = "taskvocal" | "greeter" | "pipebot" | "smtp";

const CHANNELS: Array<{
  provider: ProviderKey;
  title: string;
  subtitle: string;
  description: string;
  icon: typeof Bot;
  accent: string;
}> = [
  {
    provider: "taskvocal",
    title: "AI Agent Calling",
    subtitle: "TaskVocal",
    description: "Enable AI agents to call leads, run campaigns and record call outcomes.",
    icon: Bot,
    accent: "text-violet-600 bg-violet-100 dark:bg-violet-500/15",
  },
  {
    provider: "greeter",
    title: "Manual Calling",
    subtitle: "Greeter Click-to-Call",
    description: "Allow team members to place manual calls from Lead 360 using their mapped Greeter agent number.",
    icon: PhoneCall,
    accent: "text-blue-600 bg-blue-100 dark:bg-blue-500/15",
  },
  {
    provider: "pipebot",
    title: "WhatsApp Messaging",
    subtitle: "Pipebot",
    description: "Enable WhatsApp follow-ups and message actions from lead records.",
    icon: MessageCircle,
    accent: "text-green-600 bg-green-100 dark:bg-green-500/15",
  },
  {
    provider: "smtp",
    title: "Email",
    subtitle: "SMTP",
    description: "Enable email communication and follow-ups from the CRM.",
    icon: Mail,
    accent: "text-orange-600 bg-orange-100 dark:bg-orange-500/15",
  },
];

function CommunicationSettingsPage() {
  const queryClient = useQueryClient();
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["communication", "integrations"],
    queryFn: getCommunicationIntegrations,
    retry: false,
  });
  const { data: greeterAvailability, refetch: refetchGreeter } = useQuery({
    queryKey: ["communication", "greeter", "availability"],
    queryFn: getMyGreeterCallAvailability,
    retry: false,
  });

  const integrations = data?.items ?? [];
  const [campaignId, setCampaignId] = useState("");
  const [enabledOverrides, setEnabledOverrides] = useState<Partial<Record<ProviderKey, boolean>>>({});
  const [savingProvider, setSavingProvider] = useState<ProviderKey | null>(null);

  const integrationByProvider = useMemo(() => {
    const result: Partial<Record<ProviderKey, CommunicationIntegration>> = {};
    integrations.forEach((integration) => {
      if (["taskvocal", "greeter", "pipebot", "smtp"].includes(integration.provider)) {
        result[integration.provider as ProviderKey] = integration;
      }
    });
    return result;
  }, [integrations]);

  const taskVocal = integrationByProvider.taskvocal;
  useEffect(() => {
    const settings = taskVocal?.settings ?? {};
    const configuredCampaign = settings.campaign_id ?? settings.taskvocal_campaign_id;
    setCampaignId(typeof configuredCampaign === "string" ? configuredCampaign : "");
  }, [taskVocal?.id, taskVocal?.settings]);

  const saveMutation = useMutation({
    mutationFn: ({ provider, is_enabled, settings }: {
      provider: ProviderKey;
      is_enabled: boolean;
      settings?: Record<string, unknown>;
    }) => saveCommunicationIntegration(
      provider as CommunicationProvider,
      {
        is_enabled,
        ...(settings ? { settings } : {}),
      },
    ),
    onSuccess: (_result, variables) => {
      toast.success(`${CHANNELS.find((channel) => channel.provider === variables.provider)?.title ?? "Communication"} settings saved.`);
      setEnabledOverrides((current) => ({ ...current, [variables.provider]: undefined }));
      queryClient.invalidateQueries({ queryKey: ["communication", "integrations"] });
      queryClient.invalidateQueries({ queryKey: ["communication", "greeter", "availability"] });
    },
    onError: (err, variables) => {
      setEnabledOverrides((current) => ({ ...current, [variables.provider]: undefined }));
      toast.error(err instanceof Error ? err.message : "Unable to save communication settings.");
    },
    onSettled: () => setSavingProvider(null),
  });

  const getEnabled = (provider: ProviderKey) =>
    enabledOverrides[provider] ?? integrationByProvider[provider]?.is_enabled ?? false;

  const toggleProvider = (provider: ProviderKey, nextEnabled: boolean) => {
    setEnabledOverrides((current) => ({ ...current, [provider]: nextEnabled }));
    setSavingProvider(provider);
    // TaskVocal API credentials and Sub-Organization settings are managed
    // centrally. A tenant-level enable/disable action must update only the
    // is_enabled flag and must not resend settings that the backend protects.
    if (provider === "taskvocal") {
      saveMutation.mutate({ provider, is_enabled: nextEnabled });
      return;
    }

    const existingSettings = integrationByProvider[provider]?.settings ?? {};
    saveMutation.mutate({ provider, is_enabled: nextEnabled, settings: existingSettings });
  };

  const saveTaskVocalSettings = () => {
    setSavingProvider("taskvocal");
    saveMutation.mutate({
      provider: "taskvocal",
      is_enabled: getEnabled("taskvocal"),
      settings: {
        ...(taskVocal?.settings ?? {}),
        campaign_id: campaignId.trim() || null,
      },
    });
  };

  const verifyMutation = useMutation({
    mutationFn: () => apiFetch<{ message?: string }>(
      "/api/v1/communications/integrations/taskvocal/verify",
      { method: "POST" },
    ),
    onSuccess: (result) => {
      toast.success(result.message || "TaskVocal connection verified.");
      queryClient.invalidateQueries({ queryKey: ["communication", "integrations"] });
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : "TaskVocal connection verification failed."),
  });

  const statusLabel = (provider: ProviderKey) => {
    const integration = integrationByProvider[provider];
    if (provider === "greeter") {
      if (!getEnabled("greeter")) return "Disabled for workspace";
      if (!greeterAvailability?.available) return "Needs platform setup / agent mapping";
      return "Available";
    }
    if (!getEnabled(provider)) return "Disabled";
    if (provider === "pipebot") return "Enabled · shared provider configuration";
    if (!integration?.credentials_configured && provider === "taskvocal") return "Awaiting provisioning";
    return integration?.connection_status || "Pending configuration";
  };

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 p-4 md:p-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <PhoneCall className="h-4 w-4" /> Workspace configuration
        </div>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">Communication Settings</h1>
        <p className="mt-1 max-w-3xl text-sm text-muted-foreground">
          Enable only the channels your team should use. Disabled channels are intended to be hidden from CRM actions and their related navigation.
        </p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center gap-2 rounded-xl border p-10 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading communication settings...
        </div>
      ) : error ? (
        <Card>
          <CardContent className="flex flex-col items-start gap-3 p-6">
            <p className="text-sm text-destructive">Unable to load communication settings.</p>
            <Button variant="outline" size="sm" onClick={() => void refetch()}>
              <RefreshCw className="mr-2 h-4 w-4" /> Retry
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {CHANNELS.map((channel) => {
            const Icon = channel.icon;
            const provider = channel.provider;
            const integration = integrationByProvider[provider];
            const enabled = getEnabled(provider);
            const busy = savingProvider === provider && saveMutation.isPending;
            return (
              <Card key={provider}>
                <CardHeader>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${channel.accent}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle>{channel.title}</CardTitle>
                        <CardDescription className="mt-1">{channel.subtitle}</CardDescription>
                      </div>
                    </div>
                    <Badge variant="outline">{statusLabel(provider)}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start justify-between gap-4 rounded-lg border p-4">
                    <div className="space-y-1">
                      <Label htmlFor={`${provider}-enabled`} className="text-sm font-semibold">
                        Enable {channel.title}
                      </Label>
                      <p className="max-w-2xl text-xs text-muted-foreground">{channel.description}</p>
                    </div>
                    <Switch
                      id={`${provider}-enabled`}
                      checked={enabled}
                      onCheckedChange={(checked) => toggleProvider(provider, checked)}
                      disabled={busy}
                    />
                  </div>

                  {provider === "taskvocal" && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="taskvocal-campaign">Default TaskVocal Campaign ID</Label>
                        <Input
                          id="taskvocal-campaign"
                          value={campaignId}
                          onChange={(event) => setCampaignId(event.target.value)}
                          placeholder="Enter the campaign ID from TaskVocal"
                        />
                        <p className="text-xs text-muted-foreground">
                          Used when a user starts an AI Agent Call without selecting a campaign.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-muted/40 p-3">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <ShieldCheck className="h-4 w-4 shrink-0" /> API credentials are provisioned centrally and cannot be edited here.
                        </div>
                        <div className="flex items-center gap-1.5 text-xs">
                          {integration?.credentials_configured ? (
                            <><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Credentials provisioned</>
                          ) : (
                            <><XCircle className="h-4 w-4 text-amber-600" /> Awaiting platform provisioning</>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-wrap justify-end gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => verifyMutation.mutate()}
                          disabled={!integration?.credentials_configured || !enabled || verifyMutation.isPending}
                        >
                          {verifyMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
                          Verify Connection
                        </Button>
                        <Button type="button" onClick={saveTaskVocalSettings} disabled={busy}>
                          {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Save AI Calling Settings
                        </Button>
                      </div>
                    </>
                  )}

                  {provider === "greeter" && (
                    <div className="rounded-lg bg-muted/40 p-3 text-xs text-muted-foreground">
                      Greeter account credentials and CRM-user agent mappings remain centrally managed by Super Admin. Workspace enablement is a separate tenant-level control.
                      {greeterAvailability?.reason && <p className="mt-2">Current availability: {greeterAvailability.reason}</p>}
                      <Button type="button" size="sm" variant="ghost" className="mt-1 px-0" onClick={() => void refetchGreeter()}>
                        <RefreshCw className="mr-2 h-3.5 w-3.5" /> Refresh Greeter availability
                      </Button>
                    </div>
                  )}

                  {provider === "pipebot" && (
                    <p className="text-xs text-muted-foreground">
                      Pipebot uses the platform-managed provider credentials. Tenant-specific API keys are not entered on this page.
                    </p>
                  )}

                  {provider === "smtp" && (
                    <p className="text-xs text-muted-foreground">
                      Email transport credentials and sender configuration must be provisioned in the backend. This switch controls whether email actions are exposed in this workspace.
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
