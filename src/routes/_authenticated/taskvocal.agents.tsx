import { defineRoute } from "@/lib/router-compat";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Bot, Plus, RefreshCw, Pencil, Trash2, X, Save, Loader2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  createTaskVocalAssistant,
  deleteTaskVocalAssistant,
  getTaskVocalAssistants,
  updateTaskVocalAssistant,
  type TaskVocalPayload,
} from "@/lib/communication.api";

export const Route = defineRoute("/_authenticated/taskvocal/agents")({
  head: () => ({ meta: [{ title: "AI Agents — TaskVocal | DigiCRM AI" }] }),
  component: TaskVocalAgentsPage,
});

type AgentRow = Record<string, unknown> & {
  id?: string;
  agent_id?: string;
  assistant_id?: string;
  name?: string;
  agent_name?: string;
};

function getAgentId(agent: AgentRow): string {
  const value = agent.agent_id ?? agent.assistant_id ?? agent.id;
  return value == null ? "" : String(value);
}

function getAgentName(agent: AgentRow): string {
  const value = agent.name ?? agent.agent_name ?? getAgentId(agent);
  return value == null || value === "" ? "Unnamed agent" : String(value);
}

function unwrapAgents(value: unknown): AgentRow[] {
  if (Array.isArray(value)) return value.filter((item): item is AgentRow => !!item && typeof item === "object");
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    for (const key of ["items", "assistants", "agents", "data", "results"]) {
      const candidate = record[key];
      if (Array.isArray(candidate)) return candidate.filter((item): item is AgentRow => !!item && typeof item === "object");
    }
  }
  return [];
}

function TaskVocalAgentsPage() {
  const [agents, setAgents] = useState<AgentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [payloadText, setPayloadText] = useState('{\n  "name": "",\n  "instructions": ""\n}');
  const [search, setSearch] = useState("");

  const loadAgents = async () => {
    setLoading(true);
    try {
      const response = await getTaskVocalAssistants<unknown>();
      setAgents(unwrapAgents(response));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load TaskVocal agents.");
      setAgents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void loadAgents(); }, []);

  const filteredAgents = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return agents;
    return agents.filter((agent) => `${getAgentName(agent)} ${getAgentId(agent)}`.toLowerCase().includes(term));
  }, [agents, search]);

  const openCreate = () => {
    setEditingId(null);
    setPayloadText('{\n  "name": "",\n  "instructions": ""\n}');
    setEditorOpen(true);
  };

  const openEdit = (agent: AgentRow) => {
    const id = getAgentId(agent);
    if (!id) {
      toast.error("This agent response does not include an agent ID, so it cannot be edited.");
      return;
    }
    setEditingId(id);
    // PATCH must contain only fields the user intends to change.
    // A list response may include read-only provider metadata.
    setPayloadText("{\n  \n}");
    setEditorOpen(true);
  };

  const saveAgent = async () => {
    let payload: TaskVocalPayload;
    try {
      const parsed: unknown = JSON.parse(payloadText);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        toast.error("Agent configuration must be a JSON object.");
        return;
      }
      payload = parsed as TaskVocalPayload;
      if (Object.keys(payload).length === 0) {
        toast.error("Enter the TaskVocal agent configuration before saving.");
        return;
      }
    } catch {
      toast.error("The JSON configuration is invalid. Please correct it and try again.");
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await updateTaskVocalAssistant(editingId, payload);
        toast.success("TaskVocal agent updated.");
      } else {
        await createTaskVocalAssistant(payload);
        toast.success("TaskVocal agent creation request completed.");
      }
      setEditorOpen(false);
      await loadAgents();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save the TaskVocal agent.");
    } finally {
      setSaving(false);
    }
  };

  const removeAgent = async (agent: AgentRow) => {
    const id = getAgentId(agent);
    if (!id) {
      toast.error("This agent response does not include an agent ID.");
      return;
    }
    if (!window.confirm(`Delete TaskVocal agent “${getAgentName(agent)}”? This action cannot be undone.`)) return;
    try {
      await deleteTaskVocalAssistant(id);
      toast.success("TaskVocal agent deletion request completed.");
      await loadAgents();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not delete the TaskVocal agent.");
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-primary/10 p-2"><Bot className="h-6 w-6 text-primary" /></div>
            <h1 className="text-2xl font-bold">AI Agents</h1>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">Create and manage the AI voice agents connected to this tenant’s TaskVocal account.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => void loadAgents()} disabled={loading}><RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />Refresh</Button>
          <Button onClick={openCreate}><Plus className="mr-2 h-4 w-4" />Create agent</Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3"><CardTitle className="text-base">Agent directory</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by agent name or ID…" className="max-w-sm" />
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading agents…</div>
          ) : filteredAgents.length === 0 ? (
            <div className="rounded-lg border border-dashed p-10 text-center">
              <Bot className="mx-auto mb-3 h-9 w-9 text-muted-foreground" />
              <p className="font-medium">{agents.length === 0 ? "No agents found" : "No matching agents"}</p>
              <p className="mt-1 text-sm text-muted-foreground">{agents.length === 0 ? "Create your first TaskVocal agent to start configuring AI calls." : "Try another name or agent ID."}</p>
              {agents.length === 0 && <Button className="mt-4" onClick={openCreate}><Plus className="mr-2 h-4 w-4" />Create agent</Button>}
            </div>
          ) : (
            <div className="divide-y rounded-lg border">
              {filteredAgents.map((agent, index) => {
                const id = getAgentId(agent);
                return (
                  <div key={id || index} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="truncate font-medium">{getAgentName(agent)}</p>
                      <p className="mt-1 truncate text-xs text-muted-foreground">Agent ID: {id || "Not returned by provider"}</p>
                      {typeof agent.status === "string" && <p className="mt-1 text-xs text-muted-foreground">Status: {agent.status}</p>}
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <Button size="sm" variant="outline" onClick={() => openEdit(agent)}><Pencil className="mr-2 h-3.5 w-3.5" />Edit JSON</Button>
                      <Button size="sm" variant="outline" className="text-destructive hover:text-destructive" onClick={() => void removeAgent(agent)}><Trash2 className="mr-2 h-3.5 w-3.5" />Delete</Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {editorOpen && (
        <Card className="border-primary/30">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div><CardTitle>{editingId ? "Edit AI agent" : "Create AI agent"}</CardTitle><p className="mt-1 text-sm text-muted-foreground">TaskVocal defines the accepted agent fields. Enter its provider-native JSON payload below.</p></div>
            <Button variant="ghost" size="icon" onClick={() => setEditorOpen(false)} aria-label="Close editor"><X className="h-4 w-4" /></Button>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-2 rounded-md bg-muted/60 p-3 text-sm text-muted-foreground"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />The backend deliberately forwards this JSON to TaskVocal without imposing a local schema. For creation, enter the complete provider-required configuration. For edits, this editor starts with an empty PATCH object: add only the fields you intend to change, using the exact fields supported by your TaskVocal API documentation. Do not paste the full agent-list response here.</div>
            <div className="space-y-2"><Label htmlFor="taskvocal-agent-json">Agent configuration (JSON)</Label><Textarea id="taskvocal-agent-json" value={payloadText} onChange={(event) => setPayloadText(event.target.value)} rows={16} className="font-mono text-xs" spellCheck={false} /></div>
            <div className="flex justify-end gap-2"><Button variant="outline" onClick={() => setEditorOpen(false)} disabled={saving}>Cancel</Button><Button onClick={() => void saveAgent()} disabled={saving}>{saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}{editingId ? "Save changes" : "Create agent"}</Button></div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
