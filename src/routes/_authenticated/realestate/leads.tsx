/**
 * Real Estate Follow-ups.
 *
 * Follow-up scheduling and completion for existing Real Estate client profiles.
 * Lead creation and editing are handled by the shared Leads workspace.
 */

import { defineRoute } from "@/lib/router-compat";
import { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@/lib/react-data-client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { Check, Plus } from "lucide-react";
import { toast } from "sonner";
import {
  listLeads, listFollowups, createFollowup, completeFollowup,
} from "@/lib/realestate.functions";
import { useReConfig } from "@/hooks/use-re-config";

export const Route = defineRoute("/_authenticated/realestate/leads")({
  head: () => ({ meta: [{ title: "Follow-ups | Real Estate CRM" }] }),
  component: FollowupsPage,
});

function FollowupsPage() {
  const qc = useQueryClient();
  const cfg = useReConfig();
  const [open, setOpen] = useState(false);
  const [clientId, setClientId] = useState("");
  const [kind, setKind] = useState("Call");
  const [dueAt, setDueAt] = useState("");
  const [notes, setNotes] = useState("");
  const [showCompleted, setShowCompleted] = useState(false);

  const { data: clients = [], isLoading: clientsLoading } = useQuery({
    queryKey: ["re-leads"],
    queryFn: () => listLeads(),
  });
  const { data: followups = [], isLoading: followupsLoading } = useQuery({
    queryKey: ["re-followups"],
    queryFn: () => listFollowups(),
  });

  const clientNames = useMemo(
    () => new Map(clients.map((client: any) => [client.id, client.full_name])),
    [clients],
  );

  const now = new Date();
  const pending = followups.filter((item: any) => !item.done);
  const completed = followups.filter((item: any) => item.done);
  const due = pending.filter((item: any) => item.due_at && new Date(item.due_at) <= now);
  const upcoming = pending
    .filter((item: any) => !item.due_at || new Date(item.due_at) > now)
    .sort((a: any, b: any) => {
      if (!a.due_at) return 1;
      if (!b.due_at) return -1;
      return new Date(a.due_at).getTime() - new Date(b.due_at).getTime();
    });

  const schedule = async () => {
    if (!clientId) return toast.error("Select a client");
    if (!dueAt) return toast.error("Choose a date and time");
    try {
      await createFollowup({
        client_id: Number(clientId),
        kind,
        due_at: new Date(dueAt).toISOString(),
        notes: notes.trim() || undefined,
      });
      toast.success("Follow-up scheduled");
      setOpen(false);
      setClientId("");
      setKind("Call");
      setDueAt("");
      setNotes("");
      qc.invalidateQueries({ queryKey: ["re-followups"] });
    } catch (error: any) {
      toast.error(error?.message || "Could not schedule follow-up");
    }
  };

  const markComplete = async (id: number) => {
    try {
      await completeFollowup(id);
      toast.success("Follow-up completed");
      qc.invalidateQueries({ queryKey: ["re-followups"] });
    } catch (error: any) {
      toast.error(error?.message || "Could not complete follow-up");
    }
  };

  const rows = showCompleted ? completed : [...due, ...upcoming];

  return (
    <div className="p-4 md:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">Real Estate Follow-ups</h2>
          <p className="text-sm text-muted-foreground">
            Schedule and track calls, messages and other follow-ups for your buyers.
          </p>
        </div>
        <Button onClick={() => setOpen(true)} disabled={!clients.length}>
          <Plus className="h-4 w-4 mr-1" />Schedule follow-up
        </Button>
      </div>

      <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
        {[
          ["Total follow-ups", followups.length],
          ["Pending", pending.length],
          ["Due / overdue", due.length],
          ["Completed", completed.length],
        ].map(([label, value]) => (
          <Card key={label as string}>
            <CardContent className="p-4">
              <div className="text-xs text-muted-foreground">{label}</div>
              <div className="text-2xl font-bold">{value as number}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {due.length > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Due / overdue follow-ups</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {due.map((item: any) => (
              <div key={item.id} className="flex flex-wrap items-center justify-between gap-2 border rounded-md px-3 py-2">
                <div className="min-w-0">
                  <div className="font-medium text-sm">{clientNames.get(item.client_id) || `Client #${item.client_id}`}</div>
                  <div className="text-xs text-muted-foreground">
                    {item.kind} · {item.due_at ? new Date(item.due_at).toLocaleString() : "No due date"}
                  </div>
                  {item.notes && <div className="text-xs text-muted-foreground mt-1">{item.notes}</div>}
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">Due</Badge>
                  <Button size="sm" variant="outline" onClick={() => markComplete(item.id)}>
                    <Check className="h-3 w-3 mr-1" />Complete
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold">{showCompleted ? "Completed follow-ups" : "Pending follow-ups"}</h3>
        <Button size="sm" variant="outline" onClick={() => setShowCompleted((value) => !value)}>
          {showCompleted ? "Show pending" : "Show completed"}
        </Button>
      </div>

      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Client</TableHead>
                <TableHead>Activity</TableHead>
                <TableHead>Due date</TableHead>
                <TableHead>Notes</TableHead>
                {!showCompleted && <TableHead className="text-right">Action</TableHead>}
                {showCompleted && <TableHead>Completed on</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {(clientsLoading || followupsLoading) ? (
                <TableRow><TableCell colSpan={5} className="text-center py-8 text-muted-foreground">Loading follow-ups…</TableCell></TableRow>
              ) : rows.length === 0 ? (
                <TableRow><TableCell colSpan={5} className="text-center py-8 text-muted-foreground">No {showCompleted ? "completed" : "pending"} follow-ups</TableCell></TableRow>
              ) : rows.map((item: any) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{clientNames.get(item.client_id) || `Client #${item.client_id}`}</TableCell>
                  <TableCell><Badge variant="outline">{item.kind}</Badge></TableCell>
                  <TableCell className="text-sm">{item.due_at ? new Date(item.due_at).toLocaleString() : "—"}</TableCell>
                  <TableCell className="text-sm max-w-xs truncate">{item.notes || "—"}</TableCell>
                  {!showCompleted && (
                    <TableCell className="text-right">
                      <Button size="sm" variant="ghost" onClick={() => markComplete(item.id)}>
                        <Check className="h-3 w-3 mr-1" />Complete
                      </Button>
                    </TableCell>
                  )}
                  {showCompleted && <TableCell className="text-sm">{item.done_at ? new Date(item.done_at).toLocaleString() : "—"}</TableCell>}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>Schedule follow-up</DialogTitle></DialogHeader>
          <div className="space-y-3 py-2">
            <div className="space-y-1">
              <Label>Client</Label>
              <Select value={clientId} onValueChange={setClientId}>
                <SelectTrigger><SelectValue placeholder="Select a client" /></SelectTrigger>
                <SelectContent>
                  {clients.map((client: any) => (
                    <SelectItem key={client.id} value={String(client.id)}>
                      {client.full_name}{client.phone ? ` · ${client.phone}` : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label>Activity type</Label>
              <Select value={kind} onValueChange={setKind}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {(cfg.data?.followup_kinds ?? ["Call", "WhatsApp", "Email", "Meeting"]).map((value) => (
                    <SelectItem key={value} value={value}>{value}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label>Date and time</Label>
              <Input type="datetime-local" value={dueAt} onChange={(event) => setDueAt(event.target.value)} />
            </div>
            <div className="space-y-1">
              <Label>Notes (optional)</Label>
              <Input value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Add a reminder or context" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={schedule} disabled={!clientId || !dueAt}>Schedule</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
