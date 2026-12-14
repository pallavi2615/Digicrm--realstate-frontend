import { useCallback, useEffect, useRef, useState } from "react";
import {
  getEmailTemplates,
  getLeadEmailThreads,
  previewEmailTemplate,
  sendLeadEmail,
  type EmailTemplate,
  type EmailTemplatePreviewRequest,
  type EmailTemplatePreviewResponse,
  type LeadEmailFolder,
  type LeadEmailThread,
  type LeadEmailThreadsResponse,
  type SendLeadEmailRequest,
  type SendLeadEmailResponse,
} from "@/lib/communication.api";

interface UseLeadEmailInboxOptions {
  /** The only lead whose email conversations this inbox may display. */
  leadId: number | null | undefined;
  pageSize?: number;
}

interface UseLeadEmailInboxResult {
  threads: LeadEmailThread[];
  lead: LeadEmailThreadsResponse["lead"] | null;
  folder: LeadEmailFolder;
  setFolder: (folder: LeadEmailFolder) => void;
  pagination: LeadEmailThreadsResponse["pagination"] | null;
  messageTotals: LeadEmailThreadsResponse["message_totals"];
  truncated: boolean;
  loading: boolean;
  loadingMore: boolean;
  sending: boolean;
  templatesLoading: boolean;
  templates: EmailTemplate[];
  error: string | null;
  templatesError: string | null;
  refresh: () => Promise<void>;
  loadMore: () => Promise<void>;
  loadTemplates: () => Promise<EmailTemplate[]>;
  previewTemplate: (
    templateId: number,
    payload: EmailTemplatePreviewRequest,
  ) => Promise<EmailTemplatePreviewResponse>;
  sendEmail: (payload: SendLeadEmailRequest) => Promise<SendLeadEmailResponse>;
}

/**
 * Loads and sends email for exactly one selected lead.
 *
 * The lead ID is required for every inbox/send request. Results are tagged with
 * the lead ID that produced them and are hidden immediately when the selected
 * lead changes, preventing a previous lead's conversations flashing in the
 * next lead's inbox. Tenant and record-level authorization remain enforced by
 * the backend.
 */
export function useLeadEmailInbox({
  leadId,
  pageSize = 20,
}: UseLeadEmailInboxOptions): UseLeadEmailInboxResult {
  const latestLeadId = useRef<number | null | undefined>(leadId);
  latestLeadId.current = leadId;

  const [folder, setFolder] = useState<LeadEmailFolder>("all");
  const [loadedLeadId, setLoadedLeadId] = useState<number | null>(null);
  const [threads, setThreads] = useState<LeadEmailThread[]>([]);
  const [lead, setLead] = useState<LeadEmailThreadsResponse["lead"] | null>(null);
  const [pagination, setPagination] = useState<LeadEmailThreadsResponse["pagination"] | null>(null);
  const [messageTotals, setMessageTotals] = useState({ sent: 0, received: 0, all: 0 });
  const [truncated, setTruncated] = useState(false);
  const [loading, setLoading] = useState(Boolean(leadId));
  const [loadingMore, setLoadingMore] = useState(false);
  const [sending, setSending] = useState(false);
  const [templatesLoading, setTemplatesLoading] = useState(false);
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [templatesError, setTemplatesError] = useState<string | null>(null);

  const clearInbox = useCallback(() => {
    setLoadedLeadId(null);
    setThreads([]);
    setLead(null);
    setPagination(null);
    setMessageTotals({ sent: 0, received: 0, all: 0 });
    setTruncated(false);
    setError(null);
  }, []);

  const refresh = useCallback(async () => {
    if (!leadId) {
      clearInbox();
      setLoading(false);
      return;
    }

    const requestedLeadId = leadId;
    setLoading(true);
    setError(null);
    clearInbox();

    try {
      const response = await getLeadEmailThreads(requestedLeadId, {
        folder,
        page: 1,
        limit: pageSize,
      });

      // Ignore a response if this hook has since moved to another lead.
      if (requestedLeadId !== latestLeadId.current) return;

      setThreads(Array.isArray(response.items) ? response.items : []);
      setLead(response.lead ?? null);
      setPagination(response.pagination ?? null);
      setMessageTotals(response.message_totals ?? { sent: 0, received: 0, all: 0 });
      setTruncated(response.truncated === true);
      setLoadedLeadId(requestedLeadId);
    } catch (err) {
      if (requestedLeadId === latestLeadId.current) {
        setError(err instanceof Error ? err.message : "Unable to load this lead's email inbox.");
        setLoadedLeadId(requestedLeadId);
      }
    } finally {
      if (requestedLeadId === latestLeadId.current) setLoading(false);
    }
  }, [leadId, folder, pageSize, clearInbox]);

  useEffect(() => {
    let active = true;

    if (!leadId) {
      clearInbox();
      setLoading(false);
      return () => {
        active = false;
      };
    }

    const requestedLeadId = leadId;
    setLoading(true);
    setError(null);
    clearInbox();

    void getLeadEmailThreads(requestedLeadId, {
      folder,
      page: 1,
      limit: pageSize,
    })
      .then((response) => {
        if (!active) return;
        setThreads(Array.isArray(response.items) ? response.items : []);
        setLead(response.lead ?? null);
        setPagination(response.pagination ?? null);
        setMessageTotals(response.message_totals ?? { sent: 0, received: 0, all: 0 });
        setTruncated(response.truncated === true);
        setLoadedLeadId(requestedLeadId);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Unable to load this lead's email inbox.");
        setLoadedLeadId(requestedLeadId);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [leadId, folder, pageSize, clearInbox]);

  const loadMore = useCallback(async () => {
    if (
      !leadId ||
      loadedLeadId !== leadId ||
      loading ||
      loadingMore ||
      !pagination ||
      pagination.page >= pagination.total_pages
    ) {
      return;
    }

    const requestedLeadId = leadId;
    const nextPage = pagination.page + 1;
    setLoadingMore(true);

    try {
      const response = await getLeadEmailThreads(requestedLeadId, {
        folder,
        page: nextPage,
        limit: pageSize,
      });

      if (requestedLeadId !== latestLeadId.current) return;

      setThreads((current) => {
        const existing = new Set(current.map((thread) => thread.thread_id));
        return [
          ...current,
          ...(response.items ?? []).filter((thread) => !existing.has(thread.thread_id)),
        ];
      });
      setPagination(response.pagination ?? null);
      setMessageTotals(response.message_totals ?? { sent: 0, received: 0, all: 0 });
      setTruncated(response.truncated === true);
      setError(null);
    } catch (err) {
      if (requestedLeadId === latestLeadId.current) {
        setError(err instanceof Error ? err.message : "Unable to load more email conversations.");
      }
    } finally {
      if (requestedLeadId === latestLeadId.current) setLoadingMore(false);
    }
  }, [leadId, loadedLeadId, loading, loadingMore, pagination, folder, pageSize]);

  const loadTemplates = useCallback(async () => {
    setTemplatesLoading(true);
    setTemplatesError(null);

    try {
      const response = await getEmailTemplates({ limit: 200 });
      const items = Array.isArray(response.items) ? response.items : [];
      setTemplates(items.filter((template) => template.is_active));
      return items.filter((template) => template.is_active);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to load email templates.";
      setTemplatesError(message);
      throw err;
    } finally {
      setTemplatesLoading(false);
    }
  }, []);

  const previewTemplate = useCallback(
    (templateId: number, payload: EmailTemplatePreviewRequest) =>
      previewEmailTemplate(templateId, payload),
    [],
  );

  const sendEmail = useCallback(
    async (payload: SendLeadEmailRequest) => {
      if (!leadId) throw new Error("Select a lead before composing an email.");

      const requestedLeadId = leadId;
      setSending(true);
      try {
        const response = await sendLeadEmail(requestedLeadId, payload);
        if (requestedLeadId === latestLeadId.current) await refresh();
        return response;
      } finally {
        setSending(false);
      }
    },
    [leadId, refresh],
  );

  // Never expose cached results from a different lead, even for the render
  // before the next effect has cleared and loaded the newly selected lead.
  const isCurrentLead = Boolean(leadId) && loadedLeadId === leadId;

  return {
    threads: isCurrentLead ? threads : [],
    lead: isCurrentLead ? lead : null,
    folder,
    setFolder,
    pagination: isCurrentLead ? pagination : null,
    messageTotals: isCurrentLead ? messageTotals : { sent: 0, received: 0, all: 0 },
    truncated: isCurrentLead && truncated,
    loading: Boolean(leadId) && (!isCurrentLead || loading),
    loadingMore,
    sending,
    templatesLoading,
    templates,
    error: isCurrentLead ? error : null,
    templatesError,
    refresh,
    loadMore,
    loadTemplates,
    previewTemplate,
    sendEmail,
  };
}

export default useLeadEmailInbox;
