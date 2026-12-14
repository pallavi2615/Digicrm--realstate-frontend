import { useState } from "react";
import {
  Bot,
  Check,
  CheckCheck,
  Clock3,
  FileText,
  Loader2,
  Mail,
  MessageCircle,
  PhoneCall,
  RefreshCw,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  getTaskVocalCall,
  getTaskVocalCallLogs,
  type CommunicationActivity,
  type CommunicationChannel,
  type TaskVocalCallRecord,
} from "@/lib/communication.api";

interface LeadCommunicationHistoryProps {
  activities: CommunicationActivity[];
  loading?: boolean;
  error?: string | null;
  onRefresh?: () => void;
  /** Optional maximum height when embedded in Lead 360. */
  maxHeightClassName?: string;
  emptyMessage?: string;
}

function channelLabel(channel: CommunicationChannel | string): string {
  switch (channel.toLowerCase()) {
    case "whatsapp": return "WhatsApp";
    case "call": return "Call";
    case "email": return "Email";
    default: return channel;
  }
}

function ChannelIcon({ channel, provider }: { channel: CommunicationChannel | string; provider?: string }) {
  const iconClass = "h-4 w-4 shrink-0";
  if (channel.toLowerCase() === "call" && provider === "taskvocal") return <Bot className={iconClass} />;
  switch (channel.toLowerCase()) {
    case "whatsapp": return <MessageCircle className={iconClass} />;
    case "call": return <PhoneCall className={iconClass} />;
    case "email": return <Mail className={iconClass} />;
    default: return <MessageCircle className={iconClass} />;
  }
}

function formatDateTime(value: string | null | undefined): string {
  if (!value) return "Time unavailable";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Time unavailable";
  return date.toLocaleString([], { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

function getActivityDate(activity: CommunicationActivity): string | null {
  return activity.created_at ?? activity.attempted_at ?? activity.provider_accepted_at ?? activity.connected_at ?? activity.completed_at;
}

function StatusIndicator({ activity }: { activity: CommunicationActivity }) {
  const status = (activity.provider_status || activity.status || "").toLowerCase();
  if (status === "read") return <span className="inline-flex items-center gap-1 text-xs text-sky-600"><CheckCheck className="h-3.5 w-3.5" />Read</span>;
  if (status === "delivered") return <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><CheckCheck className="h-3.5 w-3.5" />Delivered</span>;
  if (["sent", "accepted", "queued", "provider_accepted"].includes(status)) return <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><Check className="h-3.5 w-3.5" />Sent</span>;
  if (["failed", "error"].includes(status)) return <span className="inline-flex items-center gap-1 text-xs text-destructive"><XCircle className="h-3.5 w-3.5" />Failed</span>;
  return <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><Clock3 className="h-3.5 w-3.5" />{activity.status || "Pending"}</span>;
}

function prettyJson(value: unknown): string {
  try { return JSON.stringify(value, null, 2); } catch { return String(value); }
}

/** Read-only lead communication timeline, including TaskVocal call details. */
export function LeadCommunicationHistory({
  activities,
  loading = false,
  error,
  onRefresh,
  maxHeightClassName = "max-h-[480px]",
  emptyMessage = "No communication history is available for this lead yet.",
}: LeadCommunicationHistoryProps) {
  const [selectedCall, setSelectedCall] = useState<CommunicationActivity | null>(null);
  const [callRecord, setCallRecord] = useState<TaskVocalCallRecord | null>(null);
  const [providerLogs, setProviderLogs] = useState<unknown>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [logsLoading, setLogsLoading] = useState(false);

  const sortedActivities = [...activities].sort((a, b) => new Date(getActivityDate(b) || 0).getTime() - new Date(getActivityDate(a) || 0).getTime());

  const openTaskVocalDetails = async (activity: CommunicationActivity) => {
    setSelectedCall(activity);
    setCallRecord(null);
    setProviderLogs(null);
    setDetailsLoading(true);
    try {
      setCallRecord(await getTaskVocalCall(activity.id));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load AI call details.");
    } finally { setDetailsLoading(false); }
  };

  const loadProviderLogs = async () => {
    if (!selectedCall) return;
    setLogsLoading(true);
    try {
      setProviderLogs(await getTaskVocalCallLogs(selectedCall.id));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load AI call transcript/logs.");
    } finally { setLogsLoading(false); }
  };

  const closeCallDialog = () => {
    setSelectedCall(null);
    setCallRecord(null);
    setProviderLogs(null);
  };

  return (
    <div className="flex min-h-0 flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <div><h3 className="text-sm font-semibold">Communication history</h3><p className="text-xs text-muted-foreground">Manual calls, AI agent calls, WhatsApp messages and emails recorded for this lead</p></div>
        {onRefresh && <Button type="button" variant="ghost" size="icon" className="h-8 w-8" onClick={onRefresh} disabled={loading} aria-label="Refresh communication history" title="Refresh"><RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /></Button>}
      </div>

      {error && <div className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">{error}</div>}

      {loading && sortedActivities.length === 0 ? (
        <div className="flex items-center justify-center rounded-lg border py-10 text-sm text-muted-foreground">Loading communication history...</div>
      ) : sortedActivities.length === 0 ? (
        <div className="rounded-lg border border-dashed px-4 py-10 text-center text-sm text-muted-foreground">{emptyMessage}</div>
      ) : (
        <ScrollArea className={maxHeightClassName}>
          <div className="space-y-3 pr-3">
            {sortedActivities.map((activity) => {
              const direction = (activity.direction || "").toLowerCase();
              const outbound = direction === "outbound";
              const isTaskVocalCall = activity.channel === "call" && activity.provider === "taskvocal";
              const isGreeterCall = activity.channel === "call" && activity.provider === "greeter";
              const title = activity.subject || (isTaskVocalCall ? "AI Agent Call" : isGreeterCall ? "Manual Call" : activity.channel === "call" ? "Phone call" : activity.channel === "whatsapp" ? "WhatsApp message" : "Email activity");
              return (
                <article key={activity.id} className="rounded-lg border bg-card p-3 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground"><ChannelIcon channel={activity.channel} provider={activity.provider} /></div>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                        <div className="flex min-w-0 flex-wrap items-center gap-2">
                          <span className="text-sm font-medium">{title}</span>
                          <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">{isTaskVocalCall ? "AI Calling · TaskVocal" : isGreeterCall ? "Manual Calling · Greeter" : channelLabel(activity.channel)}</span>
                          <span className="text-xs text-muted-foreground">{outbound ? "Outgoing" : "Incoming"}</span>
                        </div>
                        <time className="text-xs text-muted-foreground">{formatDateTime(getActivityDate(activity))}</time>
                      </div>
                      {activity.content && <p className="whitespace-pre-wrap break-words text-sm text-foreground">{activity.content}</p>}
                      {activity.recipient && <p className="text-xs text-muted-foreground">{outbound ? "To" : "From"}: {activity.recipient}</p>}
                      {activity.channel === "call" && <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">{activity.call_disposition && <span>Disposition: {activity.call_disposition}</span>}{typeof activity.duration_seconds === "number" && <span>Duration: {Math.floor(activity.duration_seconds / 60)}m {activity.duration_seconds % 60}s</span>}</div>}
                      {activity.error_message && <p className="text-xs text-destructive">{activity.error_message}</p>}
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1"><span className="text-xs text-muted-foreground">{activity.provider}</span><StatusIndicator activity={activity} /></div>
                      {isTaskVocalCall && <div className="pt-1"><Button type="button" size="sm" variant="outline" onClick={() => void openTaskVocalDetails(activity)}><FileText className="mr-2 h-3.5 w-3.5" />AI call details & transcript</Button></div>}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </ScrollArea>
      )}

      <Dialog open={!!selectedCall} onOpenChange={(open) => { if (!open) closeCallDialog(); }}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
          <DialogHeader><DialogTitle>AI Agent Call — Activity #{selectedCall?.id ?? ""}</DialogTitle></DialogHeader>
          {detailsLoading ? <div className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading AI call details...</div> : <div className="space-y-4">
            {callRecord && <div className="grid gap-3 rounded-lg border p-4 sm:grid-cols-2">
              <div><p className="text-xs text-muted-foreground">Status</p><p className="font-medium">{callRecord.status || "—"}</p></div>
              <div><p className="text-xs text-muted-foreground">Provider status</p><p className="font-medium">{callRecord.provider_status || "—"}</p></div>
              <div><p className="text-xs text-muted-foreground">Phone number</p><p className="font-medium">{callRecord.recipient || "—"}</p></div>
              <div><p className="text-xs text-muted-foreground">Duration</p><p className="font-medium">{callRecord.duration_seconds == null ? "—" : `${Math.floor(callRecord.duration_seconds / 60)}m ${callRecord.duration_seconds % 60}s`}</p></div>
              <div><p className="text-xs text-muted-foreground">Connected</p><p className="font-medium">{formatDateTime(callRecord.connected_at)}</p></div>
              <div><p className="text-xs text-muted-foreground">Completed</p><p className="font-medium">{formatDateTime(callRecord.completed_at)}</p></div>
              {callRecord.call_disposition && <div><p className="text-xs text-muted-foreground">Disposition</p><p className="font-medium">{callRecord.call_disposition}</p></div>}
            </div>}
            <div className="space-y-2"><div className="flex items-center justify-between gap-2"><h4 className="text-sm font-semibold">Provider transcript / logs</h4><Button type="button" size="sm" variant="outline" onClick={() => void loadProviderLogs()} disabled={logsLoading}><RefreshCw className={`mr-2 h-3.5 w-3.5 ${logsLoading ? "animate-spin" : ""}`} />{providerLogs == null ? "Load logs" : "Reload logs"}</Button></div>
              {logsLoading && <p className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Fetching provider logs...</p>}
              {providerLogs != null && <pre className="max-h-80 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-muted p-4 text-xs">{prettyJson(providerLogs)}</pre>}
              {providerLogs == null && !logsLoading && <p className="rounded-lg border border-dashed p-5 text-center text-sm text-muted-foreground">Load the provider response to view the available transcript and call logs.</p>}
            </div>
            {callRecord?.error_message && <p className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">{callRecord.error_message}</p>}
          </div>}
          <div className="flex justify-end"><Button type="button" variant="outline" onClick={closeCallDialog}>Close</Button></div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default LeadCommunicationHistory;
