import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  Inbox,
  Loader2,
  Mail,
  MailOpen,
  PenLine,
  RefreshCw,
  Reply,
  Search,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLeadEmailInbox } from "@/hooks/use-lead-email-inbox";
import type {
  EmailTemplate,
  LeadEmailFolder,
  LeadEmailMessage,
  LeadEmailThread,
} from "@/lib/communication.api";

interface LeadEmailInboxDialogProps {
  leadId: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type ComposeMode = "template" | "custom";

function formatDate(value: string | null | undefined, includeTime = true): string {
  if (!value) return "Date unavailable";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  const now = new Date();
  const sameDay = date.toDateString() === now.toDateString();
  if (sameDay && includeTime) {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  return date.toLocaleDateString([], {
    month: "short",
    day: "numeric",
    ...(date.getFullYear() !== now.getFullYear() ? { year: "numeric" } : {}),
  });
}

function formatFullDate(value: string | null | undefined): string {
  if (!value) return "Date unavailable";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  return date.toLocaleString([], {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function messageDate(message: LeadEmailMessage): string | null {
  return (
    message.sent_or_received_at ??
    message.delivered_at ??
    message.provider_accepted_at ??
    message.attempted_at ??
    message.created_at
  );
}

function latestMessage(thread: LeadEmailThread): LeadEmailMessage | undefined {
  return thread.messages[thread.messages.length - 1];
}

function displayAddress(value: string | string[] | null | undefined): string {
  if (Array.isArray(value)) return value.join(", ");
  return value || "—";
}

function getTemplateVariables(template: EmailTemplate): string[] {
  const found = new Set<string>();
  const pattern = /\{\{\s*([a-zA-Z0-9_.-]+)\s*\}\}/g;
  const content = `${template.subject}\n${template.html_body}\n${template.text_body ?? ""}`;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(content)) !== null) found.add(match[1]);
  return template.available_variables?.length
    ? Array.from(new Set([...template.available_variables, ...found]))
    : Array.from(found);
}

function getDefaultVariableValue(
  key: string,
  lead: { name: string | null; email: string | null } | null,
): string {
  const normalized = key.toLowerCase();
  if (normalized.includes("lead_name") || normalized === "name") return lead?.name ?? "";
  if (normalized.includes("lead_email") || normalized === "email") return lead?.email ?? "";
  if (normalized.includes("company_name")) return "";
  if (normalized.includes("sender_name")) return "";
  return "";
}

function StatusLabel({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  const label =
    normalized === "accepted" || normalized === "provider_accepted" || normalized === "sent"
      ? "Sent"
      : normalized === "delivered"
        ? "Delivered"
        : normalized === "read"
          ? "Read"
          : normalized === "failed" || normalized === "error"
            ? "Failed"
            : status || "Pending";
  const color =
    normalized === "failed" || normalized === "error"
      ? "text-destructive"
      : normalized === "delivered" || normalized === "read"
        ? "text-emerald-600 dark:text-emerald-400"
        : "text-muted-foreground";
  return <span className={`text-xs font-medium ${color}`}>{label}</span>;
}

function ThreadListItem({
  thread,
  selected,
  onClick,
}: {
  thread: LeadEmailThread;
  selected: boolean;
  onClick: () => void;
}) {
  const last = latestMessage(thread);
  const outbound = thread.last_direction === "outbound";
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full border-b px-3 py-3 text-left transition-colors hover:bg-muted/60 ${
        selected ? "bg-primary/5 border-l-2 border-l-primary" : "border-l-2 border-l-transparent"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className={`h-2 w-2 shrink-0 rounded-full ${selected ? "bg-primary" : "bg-muted-foreground/35"}`} />
          <span className="truncate text-sm font-semibold">
            {thread.subject || "(No subject)"}
          </span>
        </div>
        <time className="shrink-0 text-[11px] text-muted-foreground">
          {formatDate(thread.latest_message_at)}
        </time>
      </div>
      <div className="mt-1 flex items-center gap-1.5 pl-4 text-xs text-muted-foreground">
        {outbound ? <ArrowUpRight className="h-3 w-3" /> : <MailOpen className="h-3 w-3" />}
        <span className="truncate">{last?.sender_name || last?.sender_email || (outbound ? "You" : "Lead")}</span>
        <span>·</span>
        <span className="shrink-0">{thread.message_count} {thread.message_count === 1 ? "message" : "messages"}</span>
      </div>
      <p className="mt-1 line-clamp-2 pl-4 text-xs leading-relaxed text-muted-foreground">
        {thread.last_message_preview || last?.content || "No message preview available."}
      </p>
    </button>
  );
}

function MessageCard({ message, leadEmail }: { message: LeadEmailMessage; leadEmail: string | null }) {
  const outbound = message.direction === "outbound";
  const sender = outbound
    ? message.sender_name || "You"
    : message.sender_name || message.sender_email || "Lead";
  const recipient = outbound
    ? displayAddress(message.to ?? message.recipient ?? leadEmail)
    : displayAddress(message.to ?? message.recipient);
  return (
    <article className="rounded-xl border bg-card">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b px-4 py-3">
        <div className="flex min-w-0 items-start gap-3">
          <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
            outbound ? "bg-primary/10 text-primary" : "bg-muted text-foreground"
          }`}>
            {(sender.trim()[0] || (outbound ? "Y" : "L")).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold">{sender}</span>
              <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                {outbound ? "Sent" : "Received"}
              </span>
            </div>
            <p className="mt-0.5 break-all text-xs text-muted-foreground">
              {outbound ? `To: ${recipient}` : `From: ${message.sender_email || sender}`}
            </p>
            {message.cc && <p className="mt-0.5 break-all text-xs text-muted-foreground">Cc: {displayAddress(message.cc)}</p>}
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <time className="text-xs text-muted-foreground">{formatFullDate(messageDate(message))}</time>
          {outbound && <StatusLabel status={message.provider_status || message.status} />}
        </div>
      </div>
      <div className="whitespace-pre-wrap break-words px-4 py-4 text-sm leading-7 text-foreground">
        {message.content || <span className="italic text-muted-foreground">No message body was stored.</span>}
      </div>
    </article>
  );
}

function ComposePanel({
  lead,
  templates,
  templatesLoading,
  templatesError,
  onLoadTemplates,
  onPreview,
  onSend,
  onClose,
  sending,
  initialReply,
}: {
  lead: { id: number; name: string | null; email: string | null };
  templates: EmailTemplate[];
  templatesLoading: boolean;
  templatesError: string | null;
  onLoadTemplates: () => Promise<EmailTemplate[]>;
  onPreview: (id: number, payload: { variables: Record<string, unknown> }) => Promise<{ subject: string; text_body: string; html_body: string }>;
  onSend: (payload: {
    template_id?: number;
    template_variables?: Record<string, unknown>;
    subject?: string;
    message_body?: string;
    in_reply_to?: string;
    references?: string;
  }) => Promise<unknown>;
  onClose: () => void;
  sending: boolean;
  initialReply: LeadEmailMessage | null;
}) {
  const [mode, setMode] = useState<ComposeMode>("template");
  const [templateId, setTemplateId] = useState("");
  const [variables, setVariables] = useState<Record<string, string>>({});
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [preview, setPreview] = useState<{ subject: string; text_body: string; html_body: string } | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [templatesLoaded, setTemplatesLoaded] = useState(false);

  const selectedTemplate = templates.find((item) => String(item.id) === templateId);
  const variableNames = selectedTemplate ? getTemplateVariables(selectedTemplate) : [];

  useEffect(() => {
    if (!templatesLoaded) {
      setTemplatesLoaded(true);
      void onLoadTemplates();
    }
  }, [templatesLoaded, onLoadTemplates]);

  useEffect(() => {
    if (!initialReply) return;
    setMode("custom");
    setSubject(
      (initialReply.subject || "").toLowerCase().startsWith("re:")
        ? initialReply.subject || ""
        : `Re: ${initialReply.subject || ""}`,
    );
  }, [initialReply]);

  useEffect(() => {
    if (!selectedTemplate) return;
    setSubject(selectedTemplate.subject);
    const initial: Record<string, string> = {};
    getTemplateVariables(selectedTemplate).forEach((key) => {
      initial[key] = getDefaultVariableValue(key, lead);
    });
    setVariables(initial);
    setPreview(null);
  }, [templateId, selectedTemplate, lead]);

  const handlePreview = async () => {
    if (!selectedTemplate) {
      toast.error("Choose an email template first.");
      return;
    }
    setPreviewLoading(true);
    try {
      const result = await onPreview(selectedTemplate.id, { variables });
      setPreview(result);
      setSubject(result.subject);
      toast.success("Template preview is ready.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to preview this template.");
    } finally {
      setPreviewLoading(false);
    }
  };

  const handleSend = async () => {
    if (!lead.email) {
      toast.error("This lead does not have an email address.");
      return;
    }
    if (mode === "template") {
      if (!selectedTemplate) {
        toast.error("Choose an email template first.");
        return;
      }
      try {
        await onSend({
          template_id: selectedTemplate.id,
          template_variables: variables,
          ...(initialReply?.message_id ? {
            in_reply_to: initialReply.message_id,
            references: [initialReply.references, initialReply.message_id].filter(Boolean).join(" "),
          } : {}),
        });
        toast.success("Email submitted successfully.");
        onClose();
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Unable to send email.");
      }
      return;
    }

    if (!subject.trim() || !body.trim()) {
      toast.error("Enter both a subject and message.");
      return;
    }
    try {
      await onSend({
        subject: subject.trim(),
        message_body: body.trim(),
        ...(initialReply?.message_id ? {
          in_reply_to: initialReply.message_id,
          references: [initialReply.references, initialReply.message_id].filter(Boolean).join(" "),
        } : {}),
      });
      toast.success("Email submitted successfully.");
      onClose();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to send email.");
    }
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b px-5 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary"><PenLine className="h-4 w-4" /></div>
          <div><h3 className="text-sm font-semibold">{initialReply ? "Reply to email" : "Compose email"}</h3><p className="text-xs text-muted-foreground">Only to this lead</p></div>
        </div>
        <Button type="button" variant="ghost" size="icon" onClick={onClose} aria-label="Close composer"><X className="h-4 w-4" /></Button>
      </div>
      <ScrollArea className="min-h-0 flex-1">
        <div className="mx-auto w-full max-w-3xl space-y-5 p-5">
          <div className="rounded-lg border bg-muted/30 p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Recipient</p>
            <div className="mt-1 flex items-center gap-2 text-sm"><Mail className="h-4 w-4 text-muted-foreground" /><span className="font-medium">{lead.name || "Lead"}</span><span className="text-muted-foreground">&lt;{lead.email || "No email address"}&gt;</span></div>
          </div>
          {!initialReply && (
            <Tabs value={mode} onValueChange={(value) => { setMode(value as ComposeMode); setPreview(null); }}>
              <TabsList className="grid w-full grid-cols-2 sm:w-[320px]">
                <TabsTrigger value="template"><Sparkles className="mr-2 h-3.5 w-3.5" />Use template</TabsTrigger>
                <TabsTrigger value="custom"><PenLine className="mr-2 h-3.5 w-3.5" />Customize</TabsTrigger>
              </TabsList>
            </Tabs>
          )}
          {mode === "template" && !initialReply ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">Email template</label>
                <div className="relative">
                  <select
                    value={templateId}
                    onChange={(event) => { setTemplateId(event.target.value); setPreview(null); }}
                    className="h-10 w-full appearance-none rounded-md border border-input bg-background px-3 pr-9 text-sm outline-none focus:ring-1 focus:ring-ring"
                  >
                    <option value="">Choose a template…</option>
                    {templates.map((template) => (
                      <option key={template.id} value={template.id}>
                        {template.name}{template.is_system ? " · System" : " · Workspace"}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                </div>
                {templatesLoading && <p className="flex items-center gap-2 text-xs text-muted-foreground"><Loader2 className="h-3.5 w-3.5 animate-spin" />Loading templates…</p>}
                {templatesError && <p className="text-xs text-destructive">{templatesError}</p>}
                {!templatesLoading && !templatesError && templates.length === 0 && <p className="text-xs text-muted-foreground">No active templates are available.</p>}
              </div>
              {selectedTemplate && (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-muted-foreground">Subject</label>
                    <Input value={subject} onChange={(event) => setSubject(event.target.value)} />
                  </div>
                  {variableNames.length > 0 && (
                    <div className="space-y-3 rounded-lg border p-4">
                      <div><h4 className="text-sm font-semibold">Personalize template</h4><p className="text-xs text-muted-foreground">Fill the values used by this template before previewing or sending.</p></div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {variableNames.map((key) => (
                          <div key={key} className="space-y-1.5">
                            <label className="text-xs font-medium">{key.replace(/[_.-]/g, " ")}</label>
                            <Input value={variables[key] ?? ""} onChange={(event) => setVariables((current) => ({ ...current, [key]: event.target.value }))} placeholder={`Enter ${key.replace(/[_.-]/g, " ")}`} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-muted-foreground">{selectedTemplate.is_system ? "System template" : "Workspace template"}</span>
                    <Button type="button" variant="outline" onClick={() => void handlePreview()} disabled={previewLoading}><Sparkles className="h-4 w-4" />{previewLoading ? "Preparing…" : "Preview template"}</Button>
                  </div>
                  {preview && (
                    <div className="space-y-2 rounded-lg border bg-muted/20 p-4">
                      <div className="flex items-center justify-between gap-2"><h4 className="text-sm font-semibold">Rendered preview</h4><span className="text-[11px] text-muted-foreground">Text preview</span></div>
                      <p className="text-sm font-medium">{preview.subject}</p>
                      <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-6 text-muted-foreground">{preview.text_body || "The template did not return a text version."}</pre>
                    </div>
                  )}
                </>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2"><label className="text-xs font-medium text-muted-foreground">Subject</label><Input value={subject} onChange={(event) => setSubject(event.target.value)} placeholder="Enter email subject" /></div>
              <div className="space-y-2"><label className="text-xs font-medium text-muted-foreground">Message</label><Textarea value={body} onChange={(event) => setBody(event.target.value)} placeholder="Write your email…" rows={13} className="min-h-[260px] resize-y leading-6" /></div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t bg-background px-5 py-3">
        <p className="text-xs text-muted-foreground">Sent using this workspace’s configured email account.</p>
        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="button" onClick={() => void handleSend()} disabled={sending || !lead.email || (mode === "template" && !selectedTemplate)}>
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {sending ? "Sending…" : "Send email"}
          </Button>
        </div>
      </div>
    </div>
  );
}

export function LeadEmailInboxDialog({
  leadId,
  open,
  onOpenChange,
}: LeadEmailInboxDialogProps) {
  const inbox = useLeadEmailInbox({ leadId: open ? leadId : null, pageSize: 20 });
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [composing, setComposing] = useState(false);
  const [replyTo, setReplyTo] = useState<LeadEmailMessage | null>(null);

  useEffect(() => {
    setSelectedThreadId(null);
    setSearch("");
    setComposing(false);
    setReplyTo(null);
  }, [leadId, open]);

  const filteredThreads = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return inbox.threads;
    return inbox.threads.filter((thread) => {
      const last = latestMessage(thread);
      return [
        thread.subject,
        thread.last_message_preview,
        ...thread.messages.map((message) => message.sender_name),
        ...thread.messages.map((message) => message.sender_email),
        last?.content,
      ].some((value) => value?.toLowerCase().includes(term));
    });
  }, [inbox.threads, search]);

  const selectedThread = filteredThreads.find((thread) => thread.thread_id === selectedThreadId) ?? null;

  const openComposer = (message?: LeadEmailMessage | null) => {
    setReplyTo(message ?? null);
    setComposing(true);
  };

  const closeComposer = () => {
    setComposing(false);
    setReplyTo(null);
  };

  const folderOptions: { value: LeadEmailFolder; label: string; count: number }[] = [
    { value: "all", label: "All mail", count: inbox.messageTotals.all },
    { value: "received", label: "Received", count: inbox.messageTotals.received },
    { value: "sent", label: "Sent", count: inbox.messageTotals.sent },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex h-[min(900px,94vh)] w-[min(1440px,96vw)] max-w-none flex-col gap-0 overflow-hidden p-0 sm:rounded-xl">
        <DialogHeader className="shrink-0 border-b px-5 py-4 pr-14">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <DialogTitle className="flex items-center gap-2 text-base"><Mail className="h-4 w-4 text-primary" />Lead email inbox</DialogTitle>
              <DialogDescription className="mt-1 truncate text-xs">
                {inbox.lead?.name || "Selected lead"} {inbox.lead?.email ? `· ${inbox.lead.email}` : ""}
              </DialogDescription>
            </div>
            <div className="flex items-center gap-2">
              {!composing && <Button type="button" onClick={() => openComposer(null)} disabled={!inbox.lead?.email}><PenLine className="h-4 w-4" />Compose</Button>}
              <Button type="button" variant="outline" size="icon" onClick={() => void inbox.refresh()} disabled={inbox.loading} title="Refresh inbox"><RefreshCw className={`h-4 w-4 ${inbox.loading ? "animate-spin" : ""}`} /></Button>
            </div>
          </div>
        </DialogHeader>

        {composing && inbox.lead ? (
          <ComposePanel
            lead={inbox.lead}
            templates={inbox.templates}
            templatesLoading={inbox.templatesLoading}
            templatesError={inbox.templatesError}
            onLoadTemplates={inbox.loadTemplates}
            onPreview={inbox.previewTemplate}
            onSend={inbox.sendEmail}
            onClose={closeComposer}
            sending={inbox.sending}
            initialReply={replyTo}
          />
        ) : (
          <div className="flex min-h-0 flex-1 flex-col md:flex-row">
            <aside className={`flex min-h-0 w-full flex-col border-b md:w-[360px] md:shrink-0 md:border-b-0 md:border-r ${selectedThread ? "hidden md:flex" : "flex"}`}>
              <div className="space-y-3 border-b p-3">
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search this lead's emails" className="pl-9" />
                </div>
                <div className="grid grid-cols-3 gap-1 rounded-lg bg-muted p-1">
                  {folderOptions.map((option) => (
                    <button key={option.value} type="button" onClick={() => { setSelectedThreadId(null); inbox.setFolder(option.value); }} className={`rounded-md px-2 py-2 text-xs font-medium transition-colors ${inbox.folder === option.value ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
                      {option.label}<span className="ml-1 opacity-70">{option.count}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between px-4 py-2">
                <span className="text-xs font-semibold text-muted-foreground">CONVERSATIONS</span>
                <span className="text-[11px] text-muted-foreground">{filteredThreads.length} shown</span>
              </div>
              <ScrollArea className="min-h-0 flex-1">
                {inbox.loading && inbox.threads.length === 0 ? (
                  <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading inbox…</div>
                ) : inbox.error ? (
                  <div className="m-3 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">{inbox.error}<Button type="button" variant="outline" size="sm" className="mt-3" onClick={() => void inbox.refresh()}>Try again</Button></div>
                ) : filteredThreads.length === 0 ? (
                  <div className="flex flex-col items-center px-5 py-12 text-center"><Inbox className="h-8 w-8 text-muted-foreground/50" /><p className="mt-3 text-sm font-medium">{search ? "No matching emails" : "No email conversations yet"}</p><p className="mt-1 text-xs text-muted-foreground">{search ? "Try a different search term." : "Emails sent to or received from this lead will appear here."}</p></div>
                ) : (
                  <div>{filteredThreads.map((thread) => <ThreadListItem key={thread.thread_id} thread={thread} selected={selectedThreadId === thread.thread_id} onClick={() => setSelectedThreadId(thread.thread_id)} />)}</div>
                )}
                {inbox.pagination && inbox.pagination.page < inbox.pagination.total_pages && (
                  <div className="p-3"><Button type="button" variant="outline" size="sm" className="w-full" onClick={() => void inbox.loadMore()} disabled={inbox.loadingMore}>{inbox.loadingMore ? <Loader2 className="h-4 w-4 animate-spin" /> : <ChevronDown className="h-4 w-4" />}Load more conversations</Button></div>
                )}
                {inbox.truncated && <p className="px-4 pb-3 text-[11px] text-muted-foreground">Some older activity records may not be included. Refine the folder or contact your administrator if you need older history.</p>}
              </ScrollArea>
            </aside>

            <main className={`min-h-0 min-w-0 flex-1 flex-col ${selectedThread ? "flex" : "hidden md:flex"}`}>
              {selectedThread ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
                    <div className="flex min-w-0 items-center gap-2">
                      <Button type="button" variant="ghost" size="icon" className="md:hidden" onClick={() => setSelectedThreadId(null)} aria-label="Back to conversations"><ArrowLeft className="h-4 w-4" /></Button>
                      <div className="min-w-0"><h3 className="truncate text-sm font-semibold">{selectedThread.subject || "(No subject)"}</h3><p className="text-xs text-muted-foreground">{selectedThread.message_count} messages · Latest {formatFullDate(selectedThread.latest_message_at)}</p></div>
                    </div>
                    <Button type="button" size="sm" variant="outline" onClick={() => openComposer(latestMessage(selectedThread) ?? null)}><Reply className="h-4 w-4" />Reply</Button>
                  </div>
                  <ScrollArea className="min-h-0 flex-1 bg-muted/20">
                    <div className="mx-auto max-w-4xl space-y-3 p-4 sm:p-6">
                      {selectedThread.messages.map((message) => <MessageCard key={message.id} message={message} leadEmail={inbox.lead?.email ?? null} />)}
                    </div>
                  </ScrollArea>
                  <div className="flex items-center justify-between gap-3 border-t px-4 py-3">
                    <p className="text-xs text-muted-foreground">Conversation is limited to the selected lead.</p>
                    <Button type="button" size="sm" onClick={() => openComposer(latestMessage(selectedThread) ?? null)}><Reply className="h-4 w-4" />Reply</Button>
                  </div>
                </>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground"><MailOpen className="h-7 w-7" /></div>
                  <h3 className="mt-4 text-sm font-semibold">Select an email conversation</h3>
                  <p className="mt-1 max-w-sm text-xs leading-5 text-muted-foreground">Choose a conversation from this lead’s inbox to read the full thread and reply.</p>
                  <Button type="button" className="mt-4" onClick={() => openComposer(null)} disabled={!inbox.lead?.email}><PenLine className="h-4 w-4" />Compose email</Button>
                </div>
              )}
            </main>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default LeadEmailInboxDialog;
