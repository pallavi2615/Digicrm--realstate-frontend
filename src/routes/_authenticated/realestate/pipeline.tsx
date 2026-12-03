/**
 * Pipeline — Kanban board for Real Estate transaction deals.
 * The shared CRM Sales Pipeline is separate and is not modified here.
 */

import { defineRoute } from "@/lib/router-compat";
import { useState } from "react";
import { useQuery, useQueryClient } from "@/lib/react-data-client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogHeader,
  DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Plus, IndianRupee, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  listDeals, createDeal, updateDeal, moveDealStage,
  listLeads, listProperties,
} from "@/lib/realestate.functions";
import { useReConfig } from "@/hooks/use-re-config";
import { cr } from "@/lib/re-data";

export const Route = defineRoute("/_authenticated/realestate/pipeline")({
  head: () => ({ meta: [{ title: "Pipeline | Real Estate CRM" }] }),
  component: PipelinePage,
});

const LOST_STAGE = "lost";
const INITIAL_STAGE = "inquiry";

const emptyForm: any = {
  client_id: "", property_id: "", expected_value: "",
  final_value: "", notes: "", next_action_at: "",
};

const stageLabel = (stage: string) =>
  stage.replace(/_/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

function PipelinePage() {
  const qc = useQueryClient();
  const cfg = useReConfig();
  const [dragId, setDragId] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState<any>(emptyForm);

  const { data: deals = [], isLoading } = useQuery({ queryKey: ["re-deals"], queryFn: () => listDeals() });
  const { data: leads = [] } = useQuery({ queryKey: ["re-leads"], queryFn: () => listLeads() });
  const { data: units = [] } = useQuery({
    queryKey: ["re-properties"],
    queryFn: async () => {
      const response = await listProperties();
      return Array.isArray(response)
        ? response
        : Array.isArray(response?.items)
          ? response.items
          : [];
    },
  });

  // Lost is a separate outcome, not one of the successful lifecycle stages.
  const lifecycleStages: string[] = cfg.data?.deal_stages?.length
    ? cfg.data.deal_stages
    : ["inquiry", "shortlisted", "visit_done", "negotiation", "token_paid", "agreement", "move_in", "closed"];
  const stages = [...lifecycleStages.filter((stage) => stage !== LOST_STAGE), LOST_STAGE];

  const move = async (id: number, stage: string) => {
    const deal = deals.find((item: any) => item.id === id);
    if (!deal || deal.stage === stage) return;

    // Lost deals can only be reopened to the beginning of the lifecycle.
    if (deal.stage === LOST_STAGE && stage !== INITIAL_STAGE) {
      toast.error("A lost deal can only be reopened to Inquiry");
      return;
    }

    try {
      await moveDealStage(id, stage);
      toast.success(stage === INITIAL_STAGE && deal.stage === LOST_STAGE
        ? "Deal reopened"
        : `Moved to ${stageLabel(stage)}`);
      qc.invalidateQueries({ queryKey: ["re-deals"] });
      qc.invalidateQueries({ queryKey: ["re-properties"] });
    } catch (e: any) {
      toast.error(e.message || "Unable to move deal");
    } finally {
      setDragId(null);
    }
  };

  const save = async () => {
    if (!form.client_id) return toast.error("Pick a client");
    const body: any = {
      client_id: Number(form.client_id),
      property_id: form.property_id ? Number(form.property_id) : null,
      expected_value: form.expected_value ? Number(form.expected_value) : 0,
      final_value: form.final_value ? Number(form.final_value) : 0,
      notes: form.notes,
      next_action_at: form.next_action_at || null,
    };
    try {
      if (editing) {
        // Stage changes must use the dedicated transition endpoint so that
        // validation and stage history cannot be bypassed by a generic PATCH.
        await updateDeal(editing.id, body);
      } else {
        await createDeal({ ...body, stage: INITIAL_STAGE });
      }
      toast.success(editing ? "Deal updated" : "Deal created in Inquiry");
      setOpen(false);
      setEditing(null);
      setForm(emptyForm);
      qc.invalidateQueries({ queryKey: ["re-deals"] });
    } catch (e: any) { toast.error(e.message); }
  };

  if (isLoading) return <div className="p-12 text-center"><Loader2 className="h-6 w-6 animate-spin mx-auto" /></div>;

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-6 pb-2">
        <div>
          <h2 className="text-xl font-bold">Deal Pipeline</h2>
          <p className="text-sm text-muted-foreground">Drag cards across stages · drag a lost deal to Inquiry to reopen · click to edit</p>
        </div>
        <Button onClick={() => { setEditing(null); setForm(emptyForm); setOpen(true); }}>
          <Plus className="h-4 w-4 mr-1" />New Deal
        </Button>
      </div>

      <div className="flex-1 overflow-x-auto p-6 pt-2">
        <div className="flex gap-3 min-w-max pb-4">
          {stages.map((stage) => {
            const items = deals.filter((d: any) => d.stage === stage);
            const value = items.reduce((sum: number, d: any) => sum + Number(d.expected_value || 0), 0);
            return (
              <div key={stage} className="w-72 flex-shrink-0"
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => dragId !== null && move(dragId, stage)}>
                <Card className={`border-t-4 ${stage === LOST_STAGE ? "border-t-destructive" : "border-t-primary"} p-3 mb-2`}>
                  <div className="flex items-center justify-between">
                    <div className="font-semibold text-sm capitalize">{stageLabel(stage)}</div>
                    <Badge variant="secondary" className="text-[10px]">{items.length}</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                    <IndianRupee className="h-3 w-3" />{cr(value)}
                  </div>
                </Card>
                <div className="space-y-2">
                  {items.map((d: any) => (
                    <Card key={d.id}
                      draggable
                      onDragStart={() => setDragId(d.id)}
                      onDragEnd={() => setDragId(null)}
                      onClick={() => {
                        setEditing(d);
                        setForm({
                          client_id: d.client_id ?? "",
                          property_id: d.property_id ?? "",
                          expected_value: d.expected_value ?? "",
                          final_value: d.final_value ?? "",
                          notes: d.notes ?? "",
                          next_action_at: d.next_action_at ? String(d.next_action_at).slice(0, 10) : "",
                        });
                        setOpen(true);
                      }}
                      className="p-3 cursor-pointer hover:shadow-md"
                    >
                      <div className="font-medium text-sm">{d.client_name || "—"}</div>
                      <div className="text-xs text-muted-foreground">{d.client_phone}</div>
                      {d.property_title && <div className="text-xs mt-1 truncate">🏠 {d.property_title}</div>}
                      <div className="flex items-center justify-between mt-2">
                        <Badge variant="outline" className="text-[10px]">{d.property_city || "—"}</Badge>
                        <span className="text-xs font-semibold">{cr(d.final_value || d.expected_value)}</span>
                      </div>
                      {stage === LOST_STAGE && (
                        <div className="text-[10px] text-muted-foreground mt-2">Drag to Inquiry to reopen</div>
                      )}
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editing ? "Edit Deal" : "New Deal"}</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <Select value={String(form.client_id)} onValueChange={(v) => setForm({ ...form, client_id: v })}>
              <SelectTrigger><SelectValue placeholder="Select client *" /></SelectTrigger>
              <SelectContent>
                {leads.map((c: any) => <SelectItem key={c.id} value={String(c.id)}>{c.full_name}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={String(form.property_id ?? "")} onValueChange={(v) => setForm({ ...form, property_id: v })}>
              <SelectTrigger><SelectValue placeholder="Property (optional)" /></SelectTrigger>
              <SelectContent>
                {units.map((p: any) => <SelectItem key={p.id} value={String(p.id)}>{p.title}</SelectItem>)}
              </SelectContent>
            </Select>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs">Expected value</Label>
                <Input type="number" value={form.expected_value} onChange={(e) => setForm({ ...form, expected_value: e.target.value })} />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Final value</Label>
                <Input type="number" value={form.final_value} onChange={(e) => setForm({ ...form, final_value: e.target.value })} />
              </div>
            </div>
            {editing && <div className="text-xs text-muted-foreground">Current stage: {stageLabel(editing.stage)}. Move the card on the board to change its stage.</div>}
            <div className="space-y-1">
              <Label className="text-xs">Next action</Label>
              <Input type="date" value={form.next_action_at} onChange={(e) => setForm({ ...form, next_action_at: e.target.value })} />
            </div>
            <Textarea rows={2} placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={save}>{editing ? "Save changes" : "Create Deal"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
