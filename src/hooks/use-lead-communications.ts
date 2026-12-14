import { useCallback, useEffect, useState } from "react";
import {
  getLeadCommunicationActivities,
  getLeadWhatsAppConsent,
  getLeadWhatsAppConsentHistory,
  getLeadWhatsAppWindow,
  type CommunicationActivity,
  type CommunicationChannel,
  type WhatsAppConsent,
  type WhatsAppConsentHistoryItem,
  type WhatsAppWindow,
} from "@/lib/communication.api";

interface UseLeadCommunicationsOptions {
  /** CRM lead ID. Pass null/undefined when no lead is selected. */
  leadId: number | null | undefined;
  /** Optional channel filter for the activity timeline. */
  channel?: CommunicationChannel;
  /** Number of activity records requested per page. */
  pageSize?: number;
  /** Whether to load consent change history as well as the current consent. */
  includeConsentHistory?: boolean;
}

interface UseLeadCommunicationsResult {
  activities: CommunicationActivity[];
  activityPage: number;
  activityTotal: number;
  activityTotalPages: number;
  consent: WhatsAppConsent | null;
  consentHistory: WhatsAppConsentHistoryItem[];
  whatsappWindow: WhatsAppWindow | null;
  loading: boolean;
  loadingMore: boolean;
  refreshing: boolean;
  errors: {
    activities: string | null;
    consent: string | null;
    consentHistory: string | null;
    whatsappWindow: string | null;
  };
  refresh: () => Promise<void>;
  loadMoreActivities: () => Promise<void>;
}

/**
 * Loads communication information for one CRM lead.
 *
 * Each endpoint is handled independently: for example, a user who can view
 * lead activities but cannot view WhatsApp consent still gets the activity
 * timeline. The backend remains authoritative for tenant scoping, permissions,
 * consent enforcement and WhatsApp sending-window enforcement.
 */
export function useLeadCommunications({
  leadId,
  channel,
  pageSize = 20,
  includeConsentHistory = false,
}: UseLeadCommunicationsOptions): UseLeadCommunicationsResult {
  const [activities, setActivities] = useState<CommunicationActivity[]>([]);
  const [activityPage, setActivityPage] = useState(1);
  const [activityTotal, setActivityTotal] = useState(0);
  const [activityTotalPages, setActivityTotalPages] = useState(0);
  const [consent, setConsent] = useState<WhatsAppConsent | null>(null);
  const [consentHistory, setConsentHistory] = useState<WhatsAppConsentHistoryItem[]>([]);
  const [whatsappWindow, setWhatsappWindow] = useState<WhatsAppWindow | null>(null);
  const [loading, setLoading] = useState(Boolean(leadId));
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [errors, setErrors] = useState({
    activities: null as string | null,
    consent: null as string | null,
    consentHistory: null as string | null,
    whatsappWindow: null as string | null,
  });

  const refresh = useCallback(async () => {
    if (!leadId) {
      setActivities([]);
      setActivityPage(1);
      setActivityTotal(0);
      setActivityTotalPages(0);
      setConsent(null);
      setConsentHistory([]);
      setWhatsappWindow(null);
      setErrors({
        activities: null,
        consent: null,
        consentHistory: null,
        whatsappWindow: null,
      });
      setLoading(false);
      return;
    }

    setRefreshing(true);
    setLoading(true);
    setErrors({
      activities: null,
      consent: null,
      consentHistory: null,
      whatsappWindow: null,
    });

    const [activityResult, consentResult, windowResult, consentHistoryResult] =
      await Promise.allSettled([
        getLeadCommunicationActivities(leadId, { page: 1, limit: pageSize, channel }),
        getLeadWhatsAppConsent(leadId),
        getLeadWhatsAppWindow(leadId),
        includeConsentHistory
          ? getLeadWhatsAppConsentHistory(leadId, { page: 1, limit: pageSize })
          : Promise.resolve(null),
      ]);

    if (activityResult.status === "fulfilled") {
      setActivities(activityResult.value.items ?? []);
      setActivityPage(activityResult.value.pagination?.page ?? 1);
      setActivityTotal(activityResult.value.pagination?.total ?? 0);
      setActivityTotalPages(activityResult.value.pagination?.total_pages ?? 0);
    } else {
      setActivities([]);
      setActivityPage(1);
      setActivityTotal(0);
      setActivityTotalPages(0);
      setErrors((current) => ({
        ...current,
        activities:
          activityResult.reason instanceof Error
            ? activityResult.reason.message
            : "Unable to load lead communication history.",
      }));
    }

    if (consentResult.status === "fulfilled") {
      setConsent(consentResult.value);
    } else {
      setConsent(null);
      setErrors((current) => ({
        ...current,
        consent:
          consentResult.reason instanceof Error
            ? consentResult.reason.message
            : "Unable to load WhatsApp consent.",
      }));
    }

    if (windowResult.status === "fulfilled") {
      setWhatsappWindow(windowResult.value);
    } else {
      setWhatsappWindow(null);
      setErrors((current) => ({
        ...current,
        whatsappWindow:
          windowResult.reason instanceof Error
            ? windowResult.reason.message
            : "Unable to load the WhatsApp messaging window.",
      }));
    }

    if (includeConsentHistory && consentHistoryResult.status === "fulfilled") {
      setConsentHistory(consentHistoryResult.value?.items ?? []);
    } else if (includeConsentHistory) {
      setConsentHistory([]);
      setErrors((current) => ({
        ...current,
        consentHistory:
          consentHistoryResult.status === "rejected"
            ? consentHistoryResult.reason instanceof Error
              ? consentHistoryResult.reason.message
              : "Unable to load WhatsApp consent history."
            : null,
      }));
    } else {
      setConsentHistory([]);
    }

    setLoading(false);
    setRefreshing(false);
  }, [leadId, channel, pageSize, includeConsentHistory]);

  const loadMoreActivities = useCallback(async () => {
    if (!leadId || loadingMore || activityPage >= activityTotalPages) return;

    const nextPage = activityPage + 1;
    setLoadingMore(true);

    try {
      const response = await getLeadCommunicationActivities(leadId, {
        page: nextPage,
        limit: pageSize,
        channel,
      });
      setActivities((current) => {
        const existingIds = new Set(current.map((item) => item.id));
        return [
          ...current,
          ...(response.items ?? []).filter((item) => !existingIds.has(item.id)),
        ];
      });
      setActivityPage(response.pagination?.page ?? nextPage);
      setActivityTotal(response.pagination?.total ?? activityTotal);
      setActivityTotalPages(response.pagination?.total_pages ?? activityTotalPages);
      setErrors((current) => ({ ...current, activities: null }));
    } catch (err) {
      setErrors((current) => ({
        ...current,
        activities:
          err instanceof Error
            ? err.message
            : "Unable to load more communication history.",
      }));
    } finally {
      setLoadingMore(false);
    }
  }, [
    leadId,
    loadingMore,
    activityPage,
    activityTotalPages,
    pageSize,
    channel,
    activityTotal,
  ]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return {
    activities,
    activityPage,
    activityTotal,
    activityTotalPages,
    consent,
    consentHistory,
    whatsappWindow,
    loading,
    loadingMore,
    refreshing,
    errors,
    refresh,
    loadMoreActivities,
  };
}

export default useLeadCommunications;
