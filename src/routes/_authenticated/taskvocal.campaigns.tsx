import { defineRoute } from "@/lib/router-compat";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Activity, Eye, Loader2, Pencil, Plus, RefreshCw, Save, Search, Trash2, Users, X, AlertCircle, Megaphone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  createTaskVocalCampaign,
  deleteTaskVocalCampaign,
  getTaskVocalCampaign,
  getTaskVocalCampaignContacts,
  getTaskVocalCampaigns,
  updateTaskVocalCampaign,
  type TaskVocalPayload,
} from "@/lib/communication.api";

export const Route = defineRoute("/_authenticated/taskvocal/campaigns")({
  head: () => ({ meta: [{ title: "Campaigns — TaskVocal | DigiCRM AI" }] }),
  component: TaskVocalCampaignsPage,
});

type CampaignRow = Record<string, unknown> & {
  id?: string | number;
  campaign_id?: string | number;
  name?: string;
  title?: string;
  status?: string;
  assistant_id?: string;
  agent_id?: string;
};

function asRows(value: unknown, keys: string[]): CampaignRow[] {
  if (Array.isArray(value)) return value.filter((item): item is CampaignRow => !!item && typeof item === "object");
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    for (const key of keys) {
      const candidate = record[key];
      if (Array.isArray(candidate)) return candidate.filter((item): item is CampaignRow => !!item && typeof item === "object");
    }
    if (record.data && typeof record.data === "object") return asRows(record.data, keys);
  }
  return [];
}

function campaignId(campaign: CampaignRow): string {
  const value = campaign.campaign_id ?? campaign.id;
  return value == null ? "" : String(value);
}

function campaignName(campaign: CampaignRow): string {
  return String(campaign.name ?? campaign.title ?? campaignId(campaign) ?? "Campaign");
}

function TaskVocalCampaignsPage() {
  const [campaigns, setCampaigns] = useState<CampaignRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [payloadText, setPayloadText] = useState("{}");
  const [detailId, setDetailId] = useState<string | null>(null);
  const [detail, setDetail] = useState<unknown>(null);
  const [contacts, setContacts] = useState<CampaignRow[]>([]);
  const [detailLoading, setDetailLoading] = useState(false);

  const loadCampaigns = async () => {
    setLoading(true);
    try {
      setCampaigns(asRows(await getTaskVocalCampaigns<unknown>(), ["items", "campaigns", "data", "results"]));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load TaskVocal campaigns.");
      setCampaigns([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void loadCampaigns(); }, []);

  const filteredCampaigns = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return campaigns;
    return campaigns.filter((campaign) => `${campaignName(campaign)} ${campaignId(campaign)} ${String(campaign.status ?? "")}`.toLowerCase().includes(term));
  }, [campaigns, search]);

  const openCreate = () => {
    setEditingId(null);
    setPayloadText("{}");
    setEditorOpen(true);
  };

  const openEdit = async (campaign: CampaignRow) => {
    const id = campaignId(campaign);
    if (!id) { toast.error("This campaign response does not include a campaign ID."); return; }
    setDetailLoading(true);
    try {
      await getTaskVocalCampaign<unknown>(id);
      setEditingId(id);
      // PATCH must contain only fields the user intends to change.
      // A GET response may include read-only provider metadata.
      setPayloadText("{\n  \n}");
      setEditorOpen(true);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not retrieve this campaign.");
    } finally { setDetailLoading(false); }
  };

  const saveCampaign = async () => {
    let payload: TaskVocalPayload;
    try {
      const parsed: unknown = JSON.parse(payloadText);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) { toast.error("Campaign configuration must be a JSON object."); return; }
      payload = parsed as TaskVocalPayload;
      if (!Object.keys(payload).length) { toast.error("Enter the campaign configuration before saving."); return; }
    } catch { toast.error("The campaign JSON is invalid. Please correct it and try again."); return; }

    setSaving(true);
    try {
      if (editingId) {
        await updateTaskVocalCampaign(editingId, payload);
        toast.success("TaskVocal campaign update request completed.");
      } else {
        await createTaskVocalCampaign(payload);
        toast.success("TaskVocal campaign creation request completed.");
      }
      setEditorOpen(false);
      await loadCampaigns();
    } catch (error) { toast.error(error instanceof Error ? error.message : "Could not save the campaign."); }
    finally { setSaving(false); }
  };

  const viewCampaign = async (campaign: CampaignRow) => {
    const id = campaignId(campaign);
    if (!id) { toast.error("This campaign response does not include a campaign ID."); return; }
    setDetailId(id); setDetail(null); setContacts([]); setDetailLoading(true);
    try {
      const [campaignResult, contactResult] = await Promise.all([
        getTaskVocalCampaign<unknown>(id),
        getTaskVocalCampaignContacts<unknown>(id),
      ]);
      setDetail(campaignResult);
      setContacts(asRows(contactResult, ["items", "contacts", "data", "results"]));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load campaign details and contacts.");
    } finally { setDetailLoading(false); }
  };

  const removeCampaign = async (campaign: CampaignRow) => {
    const id = campaignId(campaign);
    if (!id) { toast.error("This campaign response does not include a campaign ID."); return; }
    if (!window.confirm(`Delete campaign “${campaignName(campaign)}”? This cannot be undone.`)) return;
    try {
      await deleteTaskVocalCampaign(id);
      toast.success("TaskVocal campaign deletion request completed.");
      if (detailId === id) { setDetailId(null); setDetail(null); setContacts([]); }
      await loadCampaigns();
    } catch (error) { toast.error(error instanceof Error ? error.message : "Could not delete the campaign."); }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2"><Megaphone className="h-6 w-6 text-primary" /></div>
          <div><h1 className="text-2xl font-bold">AI Calling Campaigns</h1><p className="text-sm text-muted-foreground">Create and manage TaskVocal campaigns, inspect their contacts, and maintain campaign configuration.</p></div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => void loadCampaigns()} disabled={loading}><RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />Refresh</Button>
          <Button onClick={openCreate}><Plus className="mr-2 h-4 w-4" />Create campaign</Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3"><CardTitle className="text-base">Campaign directory</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="relative max-w-sm"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-9" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search campaign name, ID or status…" /></div>
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading campaigns…</div>
          ) : filteredCampaigns.length === 0 ? (
            <div className="rounded-lg border border-dashed p-10 text-center"><Megaphone className="mx-auto mb-3 h-9 w-9 text-muted-foreground" /><p className="font-medium">{campaigns.length ? "No matching campaigns" : "No campaigns found"}</p><p className="mt-1 text-sm text-muted-foreground">{campaigns.length ? "Try a different search term." : "Create a campaign using the configuration required by your TaskVocal account."}</p>{campaigns.length === 0 && <Button className="mt-4" onClick={openCreate}><Plus className="mr-2 h-4 w-4" />Create campaign</Button>}</div>
          ) : (
            <div className="divide-y rounded-lg border">
              {filteredCampaigns.map((campaign, index) => {
                const id = campaignId(campaign);
                return <div key={id || index} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0"><p className="truncate font-medium">{campaignName(campaign)}</p><p className="mt-1 truncate text-xs text-muted-foreground">Campaign ID: {id || "Not returned by provider"}{campaign.assistant_id || campaign.agent_id ? ` · Agent: ${campaign.assistant_id ?? campaign.agent_id}` : ""}</p>{typeof campaign.status === "string" && <p className="mt-1 text-xs text-muted-foreground">Status: {campaign.status}</p>}</div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <Button size="sm" variant="outline" onClick={() => void viewCampaign(campaign)} disabled={detailLoading}><Eye className="mr-2 h-3.5 w-3.5" />Details & contacts</Button>
                    <Button size="sm" variant="outline" onClick={() => void openEdit(campaign)} disabled={detailLoading}><Pencil className="mr-2 h-3.5 w-3.5" />Edit JSON</Button>
                    <Button size="sm" variant="outline" className="text-destructive hover:text-destructive" onClick={() => void removeCampaign(campaign)}><Trash2 className="mr-2 h-3.5 w-3.5" />Delete</Button>
                  </div>
                </div>;
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={editorOpen} onOpenChange={setEditorOpen}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit campaign" : "Create campaign"}</DialogTitle>
            <p className="text-sm text-muted-foreground">Enter the campaign payload supported by your TaskVocal API account.</p>
          </DialogHeader>
          <div className="space-y-3">
            <div className="flex items-start gap-2 rounded-md bg-muted/60 p-3 text-sm text-muted-foreground"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />Campaign fields are provider-defined. The backend forwards this JSON without imposing an undocumented schema. For creation, enter the complete provider-required configuration. For edits, this editor starts with an empty PATCH object: add only the fields you intend to change, using the exact fields supported by your TaskVocal API documentation. Do not paste the full campaign GET response here.</div>
            <div className="space-y-2"><Label htmlFor="taskvocal-campaign-json">Campaign configuration (JSON)</Label><Textarea id="taskvocal-campaign-json" value={payloadText} onChange={(event) => setPayloadText(event.target.value)} rows={15} className="font-mono text-xs" spellCheck={false} /></div>
            <div className="flex justify-end gap-2"><Button variant="outline" onClick={() => setEditorOpen(false)} disabled={saving}>Cancel</Button><Button onClick={() => void saveCampaign()} disabled={saving}>{saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}{editingId ? "Save changes" : "Create campaign"}</Button></div>
          </div>
        </DialogContent>
      </Dialog>

      {detailId && <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0"><div><CardTitle className="flex items-center gap-2"><Activity className="h-4 w-4" />Campaign details</CardTitle><p className="mt-1 text-sm text-muted-foreground">Campaign ID: {detailId}</p></div><Button variant="ghost" size="icon" onClick={() => { setDetailId(null); setDetail(null); setContacts([]); }} aria-label="Close details"><X className="h-4 w-4" /></Button></CardHeader>
        <CardContent className="space-y-5">
          {detailLoading ? <div className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading campaign information…</div> : <>
            <div className="space-y-2"><h3 className="text-sm font-semibold">Provider response</h3><pre className="max-h-72 overflow-auto rounded-lg bg-muted p-4 text-xs">{JSON.stringify(detail, null, 2)}</pre></div>
            <div className="space-y-3"><h3 className="flex items-center gap-2 text-sm font-semibold"><Users className="h-4 w-4" />Campaign contacts <span className="text-xs font-normal text-muted-foreground">({contacts.length} returned)</span></h3>
              {contacts.length === 0 ? <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">No contact rows were returned, or the provider uses a different response structure.</p> : <div className="divide-y rounded-lg border">{contacts.map((contact, index) => <div key={String(contact.id ?? contact.contact_id ?? index)} className="p-3"><p className="text-sm font-medium">{String(contact.name ?? contact.full_name ?? contact.phone ?? contact.number ?? `Contact ${index + 1}`)}</p><p className="mt-1 break-all text-xs text-muted-foreground">{Object.entries(contact).map(([key, value]) => `${key}: ${typeof value === "object" ? JSON.stringify(value) : String(value)}`).join(" · ")}</p></div>)}</div>}
            </div>
          </>}
        </CardContent>
      </Card>}
    </div>
  );
}
