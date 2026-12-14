import { MessageCircle, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface LeadCommunicationActionsProps {
  /** Show the call action only when the current user's role permits calling this lead. */
  canCall: boolean;
  /** Show the WhatsApp action only when the current user's role permits messaging this lead. */
  canSendWhatsApp: boolean;
  /** Whether DialShree is enabled and configured for the active tenant. */
  dialerEnabled: boolean;
  /** Whether Pipebot / WhatsApp is enabled for the active tenant. */
  whatsappEnabled: boolean;
  /** Opens the parent-controlled DialShree call dialog. */
  onCall: () => void;
  /** Opens the parent-controlled WhatsApp dialog. */
  onWhatsApp: () => void;
  /** Optional shared disabled state, e.g. while the lead is loading. */
  disabled?: boolean;
  /** Optional compact layout for narrow Lead 360 headers. */
  size?: "default" | "sm";
  className?: string;
}

/**
 * Reusable, industry-agnostic communication actions for a CRM lead.
 *
 * This component deliberately does not call provider APIs or determine roles.
 * The parent supplies permission and tenant integration state; backend
 * authorization remains authoritative when an action is submitted.
 */
export function LeadCommunicationActions({
  canCall,
  canSendWhatsApp,
  dialerEnabled,
  whatsappEnabled,
  onCall,
  onWhatsApp,
  disabled = false,
  size = "sm",
  className,
}: LeadCommunicationActionsProps) {
  if (!canCall && !canSendWhatsApp) return null;

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className ?? ""}`}>
      {canCall && (
        <Button
          type="button"
          size={size}
          variant="outline"
          onClick={onCall}
          disabled={disabled || !dialerEnabled}
          aria-label={dialerEnabled ? "Call lead" : "DialShree is not enabled"}
          title={dialerEnabled ? "Call lead" : "DialShree is not enabled for this tenant"}
        >
          <PhoneCall className="mr-2 h-4 w-4" />
          Call
        </Button>
      )}

      {canSendWhatsApp && (
        <Button
          type="button"
          size={size}
          variant="outline"
          onClick={onWhatsApp}
          disabled={disabled || !whatsappEnabled}
          aria-label={whatsappEnabled ? "Message lead on WhatsApp" : "WhatsApp is not enabled"}
          title={whatsappEnabled ? "Message on WhatsApp" : "WhatsApp is not enabled for this tenant"}
        >
          <MessageCircle className="mr-2 h-4 w-4" />
          WhatsApp
        </Button>
      )}
    </div>
  );
}

export default LeadCommunicationActions;
