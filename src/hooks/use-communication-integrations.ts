import { useCallback, useEffect, useMemo, useState } from "react";
import {
  getCommunicationIntegrations,
  type CommunicationIntegration,
  type CommunicationProvider,
} from "@/lib/communication.api";

interface UseCommunicationIntegrationsResult {
  integrations: CommunicationIntegration[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  getIntegration: (provider: CommunicationProvider | string) => CommunicationIntegration | undefined;
  isEnabled: (provider: CommunicationProvider | string) => boolean;
}

/**
 * Loads communication provider configuration for the currently authenticated
 * tenant. The backend scopes the request to the signed-in user's tenant.
 *
 * This hook does not accept a tenant ID and never handles provider credentials.
 */
export function useCommunicationIntegrations(): UseCommunicationIntegrationsResult {
  const [integrations, setIntegrations] = useState<CommunicationIntegration[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await getCommunicationIntegrations();
      setIntegrations(Array.isArray(response?.items) ? response.items : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load communication settings.");
      setIntegrations([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const load = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await getCommunicationIntegrations();
        if (active) {
          setIntegrations(Array.isArray(response?.items) ? response.items : []);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Unable to load communication settings.");
          setIntegrations([]);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void load();
    return () => {
      active = false;
    };
  }, []);

  const getIntegration = useCallback(
    (provider: CommunicationProvider | string) =>
      integrations.find(
        (integration) => integration.provider.toLowerCase() === provider.toLowerCase(),
      ),
    [integrations],
  );

  const isEnabled = useCallback(
    (provider: CommunicationProvider | string) => getIntegration(provider)?.is_enabled === true,
    [getIntegration],
  );

  return useMemo(
    () => ({ integrations, loading, error, refresh, getIntegration, isEnabled }),
    [integrations, loading, error, refresh, getIntegration, isEnabled],
  );
}

export default useCommunicationIntegrations;
