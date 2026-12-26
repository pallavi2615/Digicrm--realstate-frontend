import { useEffect, useMemo, useState } from "react";
import { defineRoute } from "@/lib/router-compat";
import { RoleGuard, ADMINS } from "@/components/role-guard";
import { useMutation, useQuery, useQueryClient } from "@/lib/react-data-client";
import { apiFetch } from "@/lib/api";
import {
  getCommunicationIntegrations,
  getEmailProviderPresets,
  saveCommunicationIntegration,
  verifyTenantSmtpConnection,
  verifyTenantImapConnection,
  syncTenantEmailMailbox,
  type CommunicationIntegration,
  type CommunicationProvider,
  type EmailProviderPreset,
  type EmailProviderPresetKey,
  type EmailEncryption,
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
type MailServerForm = {
  host: string;
  port: string;
  encryption: EmailEncryption;
  username: string;
  password: string;
};

const EMPTY_SERVER: MailServerForm = {
  host: "",
  port: "",
  encryption: "ssl",
  username: "",
  password: "",
};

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
    subtitle: "SMTP sending + IMAP receiving",
    description: "Connect your company mailbox to send emails and receive replies inside the CRM.",
    icon: Mail,
    accent: "text-orange-600 bg-orange-100 dark:bg-orange-500/15",
  },
];

function readServerForm(integration?: CommunicationIntegration): MailServerForm {
  const settings = integration?.settings ?? {};
  return {
    host: typeof settings.host === "string" ? settings.host : "",
    port: settings.port != null ? String(settings.port) : "",
    encryption: (["ssl", "tls", "starttls", "none"].includes(String(settings.encryption))
      ? settings.encryption
      : "ssl") as EmailEncryption,
    username: typeof settings.username === "string" ? settings.username : "",
    password: "",
  };
}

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
  const { data: presetData } = useQuery({
    queryKey: ["communication", "email-provider-presets"],
    queryFn: getEmailProviderPresets,
    retry: false,
  });

  const integrations = data?.items ?? [];
  const [campaignId, setCampaignId] = useState("");
  const [enabledOverrides, setEnabledOverrides] = useState<Partial<Record<ProviderKey, boolean>>>({});
  const [savingProvider, setSavingProvider] = useState<ProviderKey | null>(null);
  const [emailProvider, setEmailProvider] = useState<EmailProviderPresetKey>("gmail");
  const [smtpForm, setSmtpForm] = useState<MailServerForm>(EMPTY_SERVER);
  const [imapForm, setImapForm] = useState<MailServerForm>(EMPTY_SERVER);
  const [emailEnabled, setEmailEnabled] = useState(false);
  const [emailSaving, setEmailSaving] = useState(false);
  const [smtpVerifying, setSmtpVerifying] = useState(false);
  const [imapVerifying, setImapVerifying] = useState(false);
  const [mailboxSyncing, setMailboxSyncing] = useState(false);

  const integrationByProvider = useMemo(() => {
    const result: Partial<Record<ProviderKey | "imap", CommunicationIntegration>> = {};
    integrations.forEach((integration) => {
      if (["taskvocal", "greeter", "pipebot", "smtp", "imap"].includes(integration.provider)) {
        result[integration.provider as ProviderKey | "imap"] = integration;
      }
    });
    return result;
  }, [integrations]);

  const taskVocal = integrationByProvider.taskvocal;
  const smtpIntegration = integrationByProvider.smtp;
  const imapIntegration = integrationByProvider.imap;

  useEffect(() => {
    const settings = taskVocal?.settings ?? {};
    const configuredCampaign = settings.campaign_id ?? settings.taskvocal_campaign_id;
    setCampaignId(typeof configuredCampaign === "string" ? configuredCampaign : "");
  }, [taskVocal?.id, taskVocal?.settings]);

  useEffect(() => {
    if (!data) return;
    setSmtpForm(readServerForm(smtpIntegration));
    setImapForm(readServerForm(imapIntegration));
    setEmailEnabled(Boolean(smtpIntegration?.is_enabled || imapIntegration?.is_enabled));
  }, [data, smtpIntegration?.id, imapIntegration?.id]);

  const saveMutation = useMutation({
    mutationFn: ({ provider, is_enabled, settings }: {
      provider: ProviderKey;
      is_enabled: boolean;
      settings?: Record<string, unknown>;
    }) => saveCommunicationIntegration(
      provider as CommunicationProvider,
      { is_enabled, ...(settings ? { settings } : {}) },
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
      settings: { ...(taskVocal?.settings ?? {}), campaign_id: campaignId.trim() || null },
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

  const applyPreset = (key: EmailProviderPresetKey) => {
    setEmailProvider(key);
    const preset = presetData?.items?.find((item) => item.provider === key);
    if (!preset) return;
    setSmtpForm((current) => ({
      ...current,
      host: preset.smtp.host,
      port: preset.smtp.port == null ? "" : String(preset.smtp.port),
      encryption: preset.smtp.encryption,
    }));
    setImapForm((current) => ({
      ...current,
      host: preset.imap.host,
      port: preset.imap.port == null ? "" : String(preset.imap.port),
      encryption: preset.imap.encryption,
    }));
  };

  const toggleEmailEnabled = async (nextEnabled: boolean) => {
    setEmailEnabled(nextEnabled);

    // Disabling must never depend on SMTP/IMAP form validation or passwords.
    // Preserve the saved server settings and encrypted credentials by updating
    // only the enabled flag on both integration records.
    if (!nextEnabled) {
      setEmailSaving(true);
      try {
        await Promise.all([
          saveCommunicationIntegration("smtp", { is_enabled: false }),
          saveCommunicationIntegration("imap", { is_enabled: false }),
        ]);
        toast.success("Email has been disabled for this workspace.");
        await queryClient.invalidateQueries({ queryKey: ["communication", "integrations"] });
      } catch (err) {
        setEmailEnabled(true);
        toast.error(err instanceof Error ? err.message : "Unable to disable Email.");
        await queryClient.invalidateQueries({ queryKey: ["communication", "integrations"] });
      } finally {
        setEmailSaving(false);
      }
    }
  };

  const saveEmailSettings = async () => {
    // A disabled channel only needs its flags persisted. Do not validate
    // server details or require passwords when the user is turning Email off.
    if (!emailEnabled) {
      setEmailSaving(true);
      try {
        await Promise.all([
          saveCommunicationIntegration("smtp", { is_enabled: false }),
          saveCommunicationIntegration("imap", { is_enabled: false }),
        ]);
        toast.success("Email settings saved as disabled.");
        await queryClient.invalidateQueries({ queryKey: ["communication", "integrations"] });
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Unable to disable Email.");
      } finally {
        setEmailSaving(false);
      }
      return;
    }

    const validate = (name: string, form: MailServerForm, existing?: CommunicationIntegration) => {
      if (!form.host.trim() || !form.username.trim() || !/^\d+$/.test(form.port) ||
          Number(form.port) < 1 || Number(form.port) > 65535) {
        throw new Error(`Enter a valid ${name} host, port and username.`);
      }
      if (!form.password && !existing?.credentials_configured) {
        throw new Error(`Enter the ${name} mailbox password or app password.`);
      }
    };
    try {
      validate("SMTP", smtpForm, smtpIntegration);
      validate("IMAP", imapForm, imapIntegration);
      setEmailSaving(true);
      const smtpSettings = {
        host: smtpForm.host.trim(),
        port: Number(smtpForm.port),
        encryption: smtpForm.encryption,
        username: smtpForm.username.trim(),
        provider_preset: emailProvider,
      };
      const imapSettings = {
        host: imapForm.host.trim(),
        port: Number(imapForm.port),
        encryption: imapForm.encryption,
        username: imapForm.username.trim(),
        provider_preset: emailProvider,
      };
      await saveCommunicationIntegration("smtp", {
        is_enabled: emailEnabled,
        settings: smtpSettings,
        ...(smtpForm.password ? { credentials: { password: smtpForm.password } } : {}),
      });
      await saveCommunicationIntegration("imap", {
        is_enabled: emailEnabled,
        settings: imapSettings,
        ...(imapForm.password ? { credentials: { password: imapForm.password } } : {}),
      });
      setSmtpForm((current) => ({ ...current, password: "" }));
      setImapForm((current) => ({ ...current, password: "" }));
      toast.success("SMTP and IMAP settings saved.");
      await queryClient.invalidateQueries({ queryKey: ["communication", "integrations"] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to save email settings.");
    } finally {
      setEmailSaving(false);
    }
  };

  const verifyEmail = async (provider: "smtp" | "imap") => {
    const setBusy = provider === "smtp" ? setSmtpVerifying : setImapVerifying;
    try {
      setBusy(true);
      const result = provider === "smtp"
        ? await verifyTenantSmtpConnection()
        : await verifyTenantImapConnection();
      toast.success(result.message || `${provider.toUpperCase()} connection verified.`);
      await queryClient.invalidateQueries({ queryKey: ["communication", "integrations"] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : `${provider.toUpperCase()} verification failed.`);
      await queryClient.invalidateQueries({ queryKey: ["communication", "integrations"] });
    } finally {
      setBusy(false);
    }
  };

  const syncMailbox = async () => {
    try {
      setMailboxSyncing(true);
      const result = await syncTenantEmailMailbox(100);
      toast.success(result.message || `Mailbox sync complete. ${result.stored} messages stored.`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Mailbox synchronization failed.");
    } finally {
      setMailboxSyncing(false);
    }
  };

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

  const renderMailServer = (title: string, form: MailServerForm, update: (value: MailServerForm) => void, saved: boolean) => (
    <div className="space-y-3 rounded-lg border p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-xs text-muted-foreground">Enter the server details for this mailbox connection.</p>
        </div>
        {saved && <Badge variant="outline"><CheckCircle2 className="mr-1 h-3 w-3" /> Password saved</Badge>}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>{title} host</Label>
          <Input value={form.host} onChange={(e) => update({ ...form, host: e.target.value })} placeholder={title === "SMTP" ? "smtp.gmail.com" : "imap.gmail.com"} />
        </div>
        <div className="space-y-1.5">
          <Label>Port</Label>
          <Input type="number" min="1" max="65535" value={form.port} onChange={(e) => update({ ...form, port: e.target.value })} placeholder={title === "SMTP" ? "587" : "993"} />
        </div>
        <div className="space-y-1.5">
          <Label>Encryption</Label>
          <select
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            value={form.encryption}
            onChange={(e) => update({ ...form, encryption: e.target.value as EmailEncryption })}
          >
            <option value="ssl">SSL</option>
            <option value="tls">TLS</option>
            <option value="starttls">STARTTLS</option>
            <option value="none">None</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <Label>Mailbox username / email</Label>
          <Input autoComplete="username" value={form.username} onChange={(e) => update({ ...form, username: e.target.value })} placeholder="you@company.com" />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label>{saved ? "New password / app password (leave blank to keep saved password)" : "Password / app password"}</Label>
          <Input
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={(e) => update({ ...form, password: e.target.value })}
            placeholder={saved ? "Saved securely — enter only to change" : "Enter mailbox password or app password"}
          />
        </div>
      </div>
    </div>
  );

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
            if (provider === "smtp") {
              const smtpConnected = smtpIntegration?.connection_status === "connected";
              const imapConnected = imapIntegration?.connection_status === "connected";
              return (
                <Card key={provider}>
                  <CardHeader>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${channel.accent}`}><Icon className="h-5 w-5" /></div>
                        <div><CardTitle>Email</CardTitle><CardDescription className="mt-1">SMTP sending + IMAP receiving</CardDescription></div>
                      </div>
                      <Badge variant="outline">{!emailEnabled ? "Disabled" : smtpConnected && imapConnected ? "Connected" : "Enabled · verification needed"}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{channel.description}</p>
                    <div className="flex items-center justify-between gap-4 rounded-lg border p-4">
                      <div className="space-y-1">
                        <Label htmlFor="email-enabled" className="font-semibold">Enable Email for this workspace</Label>
                        <p className="text-xs text-muted-foreground">Enables both outbound SMTP and inbound IMAP for this tenant.</p>
                      </div>
                      <Switch id="email-enabled" checked={emailEnabled} onCheckedChange={(checked) => void toggleEmailEnabled(checked)} disabled={emailSaving} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email-provider">Email provider</Label>
                      <select
                        id="email-provider"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        value={emailProvider}
                        onChange={(e) => applyPreset(e.target.value as EmailProviderPresetKey)}
                      >
                        {(presetData?.items ?? []).map((preset: EmailProviderPreset) => <option key={preset.provider} value={preset.provider}>{preset.label}</option>)}
                        {(!presetData?.items?.length) && <><option value="gmail">Gmail</option><option value="outlook">Outlook</option><option value="zoho">Zoho</option><option value="other">Other / custom</option></>}
                      </select>
                      <p className="text-xs text-muted-foreground">Selecting a provider fills the recommended server defaults. You can edit every value below.</p>
                    </div>
                    {renderMailServer("SMTP", smtpForm, setSmtpForm, Boolean(smtpIntegration?.credentials_configured))}
                    {renderMailServer("IMAP", imapForm, setImapForm, Boolean(imapIntegration?.credentials_configured))}
                    <div className="rounded-lg bg-muted/40 p-3 text-xs text-muted-foreground">
                      <p className="font-medium text-foreground">Important setup notes</p>
                      <ul className="mt-1 list-disc space-y-1 pl-4">
                        <li>For Gmail, use a Google App Password when 2-Step Verification is enabled; your normal account password may not work.</li>
                        <li>Outlook / Microsoft 365 accounts may require OAuth or organization-level SMTP AUTH / IMAP enablement. This form currently uses username and password authentication.</li>
                        <li>SMTP and IMAP passwords are stored encrypted by the backend. Saved passwords are never sent back to this page.</li>
                      </ul>
                    </div>
                    <div className="flex flex-wrap justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => void verifyEmail("smtp")} disabled={!smtpIntegration?.is_enabled || smtpVerifying || emailSaving}>
                        {smtpVerifying ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />} Verify SMTP
                      </Button>
                      <Button type="button" variant="outline" onClick={() => void verifyEmail("imap")} disabled={!imapIntegration?.is_enabled || imapVerifying || emailSaving}>
                        {imapVerifying ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />} Verify IMAP
                      </Button>
                      <Button type="button" onClick={() => void saveEmailSettings()} disabled={emailSaving}>
                        {emailSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Save Email Settings
                      </Button>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
                      <div className="flex flex-wrap gap-2 text-xs">
                        <Badge variant={smtpConnected ? "default" : "outline"}>SMTP: {smtpIntegration?.connection_status || "Not verified"}</Badge>
                        <Badge variant={imapConnected ? "default" : "outline"}>IMAP: {imapIntegration?.connection_status || "Not verified"}</Badge>
                      </div>
                      <Button type="button" size="sm" variant="outline" onClick={() => void syncMailbox()} disabled={!emailEnabled || !imapIntegration?.is_enabled || !imapConnected || mailboxSyncing}>
                        {mailboxSyncing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />} Sync mailbox now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            }
            return (
              <Card key={provider}>
                <CardHeader>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${channel.accent}`}><Icon className="h-5 w-5" /></div>
                      <div><CardTitle>{channel.title}</CardTitle><CardDescription className="mt-1">{channel.subtitle}</CardDescription></div>
                    </div>
                    <Badge variant="outline">{statusLabel(provider)}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start justify-between gap-4 rounded-lg border p-4">
                    <div className="space-y-1">
                      <Label htmlFor={`${provider}-enabled`} className="text-sm font-semibold">Enable {channel.title}</Label>
                      <p className="max-w-2xl text-xs text-muted-foreground">{channel.description}</p>
                    </div>
                    <Switch id={`${provider}-enabled`} checked={enabled} onCheckedChange={(checked) => toggleProvider(provider, checked)} disabled={busy} />
                  </div>
                  {provider === "taskvocal" && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="taskvocal-campaign">Default TaskVocal Campaign ID</Label>
                        <Input id="taskvocal-campaign" value={campaignId} onChange={(event) => setCampaignId(event.target.value)} placeholder="Enter the campaign ID from TaskVocal" />
                        <p className="text-xs text-muted-foreground">Used when a user starts an AI Agent Call without selecting a campaign.</p>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-muted/40 p-3">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground"><ShieldCheck className="h-4 w-4 shrink-0" /> API credentials are provisioned centrally and cannot be edited here.</div>
                        <div className="flex items-center gap-1.5 text-xs">
                          {integration?.credentials_configured ? <><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Credentials provisioned</> : <><XCircle className="h-4 w-4 text-amber-600" /> Awaiting platform provisioning</>}
                        </div>
                      </div>
                      <div className="flex flex-wrap justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => verifyMutation.mutate()} disabled={!integration?.credentials_configured || !enabled || verifyMutation.isPending}>
                          {verifyMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />} Verify Connection
                        </Button>
                        <Button type="button" onClick={saveTaskVocalSettings} disabled={busy}>{busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Save AI Calling Settings</Button>
                      </div>
                    </>
                  )}
                  {provider === "greeter" && (
                    <div className="rounded-lg bg-muted/40 p-3 text-xs text-muted-foreground">
                      Greeter account credentials and CRM-user agent mappings remain centrally managed by Super Admin. Workspace enablement is a separate tenant-level control.
                      {greeterAvailability?.reason && <p className="mt-2">Current availability: {greeterAvailability.reason}</p>}
                      <Button type="button" size="sm" variant="ghost" className="mt-1 px-0" onClick={() => void refetchGreeter()}><RefreshCw className="mr-2 h-3.5 w-3.5" /> Refresh Greeter availability</Button>
                    </div>
                  )}
                  {provider === "pipebot" && <p className="text-xs text-muted-foreground">Pipebot uses the platform-managed provider credentials. Tenant-specific API keys are not entered on this page.</p>}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
