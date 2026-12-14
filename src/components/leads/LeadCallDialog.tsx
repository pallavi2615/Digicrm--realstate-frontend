import { useEffect, useState } from "react";
import { Loader2, PhoneCall } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { manualDialLead, type DialShreeYesNo } from "@/lib/communication.api";

interface LeadCallDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  leadId: number | null;
  leadName?: string | null;
  /** DialShree agent login mapped to the currently authenticated CRM user. */
  agentUser: string | null;
  /** Called after the backend accepts the dial request. */
  onCallSubmitted?: () => void;
}

interface DialRequestResult {
  message?: string;
  status?: string;
  [key: string]: unknown;
}

/**
 * Starts a DialShree call for a CRM lead.
 *
 * The backend resolves the lead's phone number and enforces tenant/lead access.
 * This dialog receives the signed-in CRM user's mapped DialShree agent login;
 * it does not let the user dial an arbitrary number or choose another agent.
 */
export function LeadCallDialog({
  open,
  onOpenChange,
  leadId,
  leadName,
  agentUser,
  onCallSubmitted,
}: LeadCallDialogProps) {
  const [search, setSearch] = useState<DialShreeYesNo | "">("");
  const [preview, setPreview] = useState<DialShreeYesNo | "">("");
  const [focus, setFocus] = useState<DialShreeYesNo | "">("");
  const [vendorId, setVendorId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setSearch("");
      setPreview("");
      setFocus("");
      setVendorId("");
      setSubmitting(false);
    }
  }, [open, leadId]);

  const canSubmit =
    Boolean(leadId) &&
    Boolean(agentUser?.trim()) &&
    search !== "" &&
    preview !== "" &&
    focus !== "" &&
    !submitting;

  const handleSubmit = async () => {
    if (!leadId || !agentUser?.trim() || !canSubmit) return;

    setSubmitting(true);
    try {
      const result = (await manualDialLead(leadId, {
        agent_user: agentUser.trim(),
        search,
        preview,
        focus,
        vendor_id: vendorId.trim() || null,
      })) as DialRequestResult;

      toast.success(
        result?.message || "Dial request submitted to DialShree.",
      );
      onOpenChange(false);
      onCallSubmitted?.();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to start the DialShree call.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !submitting && onOpenChange(nextOpen)}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <PhoneCall className="h-5 w-5" />
            Call lead
          </DialogTitle>
          <DialogDescription>
            {leadName
              ? `Start a DialShree call with ${leadName}.`
              : "Start a DialShree call for this lead."}
            {" "}The phone number will be taken from the CRM lead record.
          </DialogDescription>
        </DialogHeader>

        {!agentUser?.trim() ? (
          <div className="rounded-md border border-amber-500/30 bg-amber-500/5 p-3 text-sm text-amber-700 dark:text-amber-300">
            Your CRM user is not mapped to a DialShree agent. Ask your administrator
            to configure your agent mapping before placing calls.
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="dialshree-agent">Mapped DialShree agent</Label>
              <Input id="dialshree-agent" value={agentUser} readOnly />
            </div>

            {([
              { id: "dialshree-search", label: "Search", value: search, setValue: setSearch },
              { id: "dialshree-preview", label: "Preview", value: preview, setValue: setPreview },
              { id: "dialshree-focus", label: "Focus", value: focus, setValue: setFocus },
            ] as const).map((field) => (
              <div className="space-y-1.5" key={field.id}>
                <Label htmlFor={field.id}>{field.label}</Label>
                <select
                  id={field.id}
                  value={field.value}
                  onChange={(event) =>
                    field.setValue(event.target.value as DialShreeYesNo | "")
                  }
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">Select {field.label.toLowerCase()} option</option>
                  <option value="YES">Yes</option>
                  <option value="NO">No</option>
                </select>
              </div>
            ))}

            <div className="space-y-1.5">
              <Label htmlFor="dialshree-vendor-id">
                Vendor ID <span className="text-muted-foreground">(optional)</span>
              </Label>
              <Input
                id="dialshree-vendor-id"
                value={vendorId}
                onChange={(event) => setVendorId(event.target.value)}
                placeholder="Enter vendor ID if required"
              />
            </div>
          </div>
        )}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={!canSubmit}
          >
            {submitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Starting call...
              </>
            ) : (
              <>
                <PhoneCall className="mr-2 h-4 w-4" />
                Start call
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default LeadCallDialog;
