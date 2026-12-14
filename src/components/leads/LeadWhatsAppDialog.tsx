import { useEffect, useMemo, useState } from "react";
import {
  Check,
  CheckCheck,
  Clock3,
  Loader2,
  MessageCircle,
  Send,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";

import {
  sendLeadWhatsAppTemplate,
  sendLeadWhatsAppText,
  updateLeadWhatsAppConsent,
  type CommunicationActivity,
  type WhatsAppConsentStatus,
} from "@/lib/communication.api";
import { useLeadCommunications } from "@/hooks/use-lead-communications";

interface LeadWhatsAppDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  leadId: number | null;
  leadName?: string | null;
  leadPhone?: string | null;
  onMessageSent?: () => void;
}

type ComposerMode = "text" | "template";

function formatMessageTime(value: string | null | undefined): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function formatWindowRemaining(seconds: number): string {
  if (seconds <= 0) return "Expired";
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours > 0) return `${hours}h ${minutes}m remaining`;
  return `${minutes}m remaining`;
}

function getActivityTimestamp(activity: CommunicationActivity): string | null {
  return activity.created_at ?? activity.attempted_at ?? activity.updated_at;
}

function isOutbound(activity: CommunicationActivity): boolean {
  return activity.direction?.toLowerCase() === "outbound";
}

function ActivityStatus({ activity }: { activity: CommunicationActivity }) {
  const status = (activity.provider_status || activity.status || "").toLowerCase();

  if (status === "read") {
    return <CheckCheck className="h-3.5 w-3.5 text-sky-500" aria-label="Read" />;
  }
  if (status === "delivered") {
    return <CheckCheck className="h-3.5 w-3.5 text-muted-foreground" aria-label="Delivered" />;
  }
  if (status === "sent" || status === "accepted" || status === "queued") {
    return <Check className="h-3.5 w-3.5 text-muted-foreground" aria-label="Sent" />;
  }
  if (status === "failed" || status === "error") {
    return <span className="text-[10px] font-medium text-destructive">Failed</span>;
  }
  return <Clock3 className="h-3 w-3 text-muted-foreground" aria-label={status || "Pending"} />;
}

/**
 * WhatsApp-style lead conversation dialog.
 *
 * This is a CRM conversation view, not the WhatsApp consumer application.
 * The backend remains authoritative for tenant access, consent, templates and
 * the 24-hour customer-service window.
 */
export function LeadWhatsAppDialog({
  open,
  onOpenChange,
  leadId,
  leadName,
  leadPhone,
  onMessageSent,
}: LeadWhatsAppDialogProps) {
  const {
    activities,
    consent,
    whatsappWindow,
    loading,
    refreshing,
    errors,
    refresh,
  } = useLeadCommunications({
    leadId: open ? leadId : null,
    channel: "whatsapp",
    pageSize: 50,
  });

  const [message, setMessage] = useState("");
  const [mode, setMode] = useState<ComposerMode>("text");
  const [templateName, setTemplateName] = useState("");
  const [templateLanguage, setTemplateLanguage] = useState("en_US");
  const [contactJson, setContactJson] = useState("{}");
  const [fieldsJson, setFieldsJson] = useState("{}");
  const [submitting, setSubmitting] = useState(false);
  const [updatingConsent, setUpdatingConsent] = useState(false);

  useEffect(() => {
    if (!open) return;
    setMessage("");
    setMode("text");
    setTemplateName("");
    setTemplateLanguage("en_US");
    setContactJson("{}");
    setFieldsJson("{}");
  }, [open, leadId]);

  useEffect(() => {
    if (whatsappWindow && !whatsappWindow.can_send_text) {
      setMode("template");
    } else if (whatsappWindow?.can_send_text) {
      setMode("text");
    }
  }, [whatsappWindow?.can_send_text]);

  const sortedActivities = useMemo(
    () =>
      [...activities].sort((a, b) => {
        const aTime = getActivityTimestamp(a);
        const bTime = getActivityTimestamp(b);
        return new Date(aTime || 0).getTime() - new Date(bTime || 0).getTime();
      }),
    [activities],
  );

  const consentStatus: WhatsAppConsentStatus = consent?.consent_status ?? "unknown";
  const optedIn = consentStatus === "opted_in";
  const windowOpen = whatsappWindow?.can_send_text === true;
  const canSend = optedIn && (mode === "text" ? windowOpen : true) && !submitting;

  const handleConsentChange = async (nextStatus: "opted_in" | "opted_out") => {
    if (!leadId) return;
    setUpdatingConsent(true);
    try {
      await updateLeadWhatsAppConsent(leadId, {
        consent_status: nextStatus,
        notes: "Updated from DigiCRM AI Lead WhatsApp conversation.",
      });
      toast.success(nextStatus === "opted_in" ? "WhatsApp consent recorded." : "WhatsApp consent withdrawn.");
      await refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to update WhatsApp consent.");
    } finally {
      setUpdatingConsent(false);
    }
  };

  const handleSend = async () => {
    if (!leadId || !optedIn) {
      toast.error("Customer WhatsApp consent is required before sending.");
      return;
    }

    setSubmitting(true);
    try {
      if (mode === "text") {
        if (!windowOpen) {
          toast.error("The 24-hour messaging window is closed. Use an approved template.");
          return;
        }
        if (!message.trim()) return;

        await sendLeadWhatsAppText(leadId, { message_body: message.trim() });
        setMessage("");
      } else {
        if (!templateName.trim()) {
          toast.error("Enter the approved WhatsApp template name.");
          return;
        }

        let contact: Record<string, unknown>;
        let fields: Record<string, unknown> | undefined;
        try {
          contact = JSON.parse(contactJson) as Record<string, unknown>;
          fields = fieldsJson.trim()
            ? (JSON.parse(fieldsJson) as Record<string, unknown>)
            : undefined;
        } catch {
          toast.error("Template contact and fields must contain valid JSON objects.");
          return;
        }

        if (!contact || Array.isArray(contact) || typeof contact !== "object") {
          toast.error("Template contact must be a JSON object.");
          return;
        }
        if (fields && (Array.isArray(fields) || typeof fields !== "object")) {
          toast.error("Template fields must be a JSON object.");
          return;
        }

        await sendLeadWhatsAppTemplate(leadId, {
          template_name: templateName.trim(),
          template_language: templateLanguage.trim() || "en_US",
          contact,
          fields,
        });
      }

      toast.success("WhatsApp message submitted.");
      await refresh();
      onMessageSent?.();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to send WhatsApp message.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !submitting && onOpenChange(nextOpen)}>
      <DialogContent className="flex h-[min(780px,90vh)] max-w-2xl flex-col gap-0 overflow-hidden p-0">
        <DialogHeader className="border-b bg-[#075e54] px-4 py-3 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
              <UserRound className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <DialogTitle className="truncate text-base font-semibold text-white">
                {leadName || "WhatsApp conversation"}
              </DialogTitle>
              <DialogDescription className="truncate text-xs text-white/75">
                {leadPhone || "CRM lead conversation"}
              </DialogDescription>
            </div>
            <MessageCircle className="h-5 w-5 text-white/90" />
          </div>
        </DialogHeader>

        <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-[#f0f2f5] px-4 py-2 text-xs dark:bg-muted">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>
              Consent: <strong>{consentStatus.replace("_", " ")}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock3 className="h-4 w-4 text-muted-foreground" />
            <span>
              {whatsappWindow?.window_open
                ? `24-hour window · ${formatWindowRemaining(whatsappWindow.remaining_seconds)}`
                : "Template required"}
            </span>
          </div>
        </div>

        {consentStatus !== "opted_in" && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-amber-50 px-4 py-2 text-xs text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
            <span>
              {consentStatus === "opted_out"
                ? "Customer has opted out of WhatsApp messages."
                : "Customer consent has not been recorded."}
            </span>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="h-7 border-amber-400 bg-white text-amber-900 hover:bg-amber-100 dark:bg-transparent dark:text-amber-100"
              onClick={() => void handleConsentChange("opted_in")}
              disabled={updatingConsent}
            >
              {updatingConsent && <Loader2 className="mr-1 h-3 w-3 animate-spin" />}
              Record opt-in
            </Button>
          </div>
        )}

        <ScrollArea className="min-h-0 flex-1 bg-[#efeae2] dark:bg-[#182321]">
          <div className="flex min-h-full flex-col gap-2 px-3 py-4 sm:px-5">
            {loading && activities.length === 0 ? (
              <div className="flex flex-1 items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                Loading conversation...
              </div>
            ) : errors.activities ? (
              <div className="mx-auto my-8 max-w-sm rounded-lg bg-white/90 p-4 text-center text-sm text-destructive shadow-sm dark:bg-card">
                {errors.activities}
                <Button type="button" variant="link" size="sm" onClick={() => void refresh()}>
                  Try again
                </Button>
              </div>
            ) : sortedActivities.length === 0 ? (
              <div className="mx-auto my-8 max-w-sm rounded-lg bg-white/90 px-4 py-3 text-center text-sm text-slate-600 shadow-sm dark:bg-card dark:text-muted-foreground">
                No WhatsApp messages yet. Your conversation history will appear here.
              </div>
            ) : (
              sortedActivities.map((activity) => {
                const outbound = isOutbound(activity);
                return (
                  <div
                    key={activity.id}
                    className={`flex ${outbound ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-lg px-3 py-2 shadow-sm sm:max-w-[78%] ${
                        outbound
                          ? "rounded-tr-none bg-[#d9fdd3] text-slate-900 dark:bg-[#075e54] dark:text-white"
                          : "rounded-tl-none bg-white text-slate-900 dark:bg-card dark:text-foreground"
                      }`}
                    >
                      {activity.content && (
                        <p className="whitespace-pre-wrap break-words text-sm">
                          {activity.content}
                        </p>
                      )}
                      {!activity.content && activity.subject && (
                        <p className="text-sm font-medium">{activity.subject}</p>
                      )}
                      {activity.error_message && (
                        <p className="mt-1 text-xs text-red-700 dark:text-red-300">
                          {activity.error_message}
                        </p>
                      )}
                      <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-slate-500 dark:text-slate-300">
                        <span>{formatMessageTime(getActivityTimestamp(activity))}</span>
                        {outbound && <ActivityStatus activity={activity} />}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
            {refreshing && activities.length > 0 && (
              <div className="flex justify-center py-1">
                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="border-t bg-[#f0f2f5] p-3 dark:bg-muted">
          {!optedIn ? (
            <p className="px-2 py-3 text-center text-xs text-muted-foreground">
              Sending is disabled until valid customer consent is recorded.
            </p>
          ) : (
            <>
              {!windowOpen && (
                <div className="mb-2 flex items-start gap-2 rounded-md bg-amber-100 px-3 py-2 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                  <Clock3 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    The 24-hour customer service window is closed. Only approved
                    WhatsApp templates can be sent until the customer messages again.
                  </span>
                </div>
              )}

              <div className="mb-2 flex items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant={mode === "text" ? "default" : "outline"}
                  className={mode === "text" ? "bg-[#075e54] hover:bg-[#064e46]" : ""}
                  onClick={() => setMode("text")}
                  disabled={!windowOpen || submitting}
                >
                  Text message
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={mode === "template" ? "default" : "outline"}
                  className={mode === "template" ? "bg-[#075e54] hover:bg-[#064e46]" : ""}
                  onClick={() => setMode("template")}
                  disabled={submitting}
                >
                  Template
                </Button>
              </div>

              {mode === "text" ? (
                <div className="flex items-end gap-2">
                  <Textarea
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Type a message"
                    rows={2}
                    maxLength={4096}
                    className="max-h-32 min-h-11 resize-y rounded-2xl border-0 bg-white focus-visible:ring-1 dark:bg-background"
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && !event.shiftKey) {
                        event.preventDefault();
                        void handleSend();
                      }
                    }}
                    disabled={!windowOpen || submitting}
                  />
                  <Button
                    type="button"
                    size="icon"
                    className="h-11 w-11 shrink-0 rounded-full bg-[#075e54] hover:bg-[#064e46]"
                    onClick={() => void handleSend()}
                    disabled={!canSend || !message.trim()}
                    aria-label="Send WhatsApp message"
                  >
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              ) : (
                <div className="space-y-2 rounded-lg bg-white p-3 dark:bg-background">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div className="space-y-1">
                      <Label htmlFor="wa-template-name" className="text-xs">Approved template name</Label>
                      <Input
                        id="wa-template-name"
                        value={templateName}
                        onChange={(event) => setTemplateName(event.target.value)}
                        placeholder="e.g. appointment_reminder"
                        disabled={submitting}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="wa-template-language" className="text-xs">Language</Label>
                      <Input
                        id="wa-template-language"
                        value={templateLanguage}
                        onChange={(event) => setTemplateLanguage(event.target.value)}
                        placeholder="en_US"
                        disabled={submitting}
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="wa-template-contact" className="text-xs">Contact data (JSON)</Label>
                    <Textarea
                      id="wa-template-contact"
                      value={contactJson}
                      onChange={(event) => setContactJson(event.target.value)}
                      rows={2}
                      className="font-mono text-xs"
                      disabled={submitting}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="wa-template-fields" className="text-xs">Template fields (JSON, optional)</Label>
                    <Textarea
                      id="wa-template-fields"
                      value={fieldsJson}
                      onChange={(event) => setFieldsJson(event.target.value)}
                      rows={2}
                      className="font-mono text-xs"
                      disabled={submitting}
                    />
                  </div>
                  <div className="flex justify-end">
                    <Button
                      type="button"
                      className="bg-[#075e54] hover:bg-[#064e46]"
                      onClick={() => void handleSend()}
                      disabled={!canSend || !templateName.trim()}
                    >
                      {submitting ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="mr-2 h-4 w-4" />
                      )}
                      Send template
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default LeadWhatsAppDialog;
