/**
 * Owners — property owner management for the Real Estate workspace.
 */

import { defineRoute } from "@/lib/router-compat";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@/lib/react-data-client";
import { useAuth } from "@/hooks/use-auth";
import { apiFetch } from "@/lib/api";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Plus, Pencil, UserX, UserCheck, Trash2, Loader2, Building2 } from "lucide-react";
import { toast } from "sonner";
import {
  listOwners,
  createOwner,
  updateOwner,
  setOwnerStatus,
  archiveOwner as archiveOwnerApi,
  listOwnerProperties,
  type Owner,
  type Property,
} from "@/lib/realestate.functions";

export const Route = defineRoute("/_authenticated/realestate/owners")({
  head: () => ({ meta: [{ title: "Owners | Real Estate CRM" }] }),
  component: OwnersPage,
});

const emptyForm = {
  full_name: "",
  assigned_agent_id: "",
  owner_type: "individual",
  phone: "",
  alternate_phone: "",
  email: "",
  whatsapp: "",
  address: "",
  city: "",
  locality: "",
  ownership_type: "non_exclusive",
  brokerage_type: "negotiable",
  brokerage_value: "",
  brokerage_notes: "",
  preferred_tenant_type: "",
  allows_non_veg: true,
  allows_pets: false,
  source: "",
  notes: "",
};

interface AssignableAgent {
  id: number;
  full_name: string;
  email: string;
  role: string;
  tenant_id?: number | null;
}

function OwnersPage() {
  const qc = useQueryClient();
  const { isAdmin, isManager, user } = useAuth();

  const { data: assignableAgentsResponse = [] } = useQuery({
    queryKey: ["re-owner-assignable-agents", user?.tenant_id],
    enabled: isManager && user?.tenant_id != null,
    queryFn: () =>
      apiFetch<AssignableAgent[]>("/api/v1/users?status=active&limit=200"),
  });

  // Keep the selector tenant-scoped, including for Super Admin sessions.
  const assignableAgents = assignableAgentsResponse.filter(
    (agent) => user?.tenant_id != null && agent.tenant_id === user.tenant_id
  );

  // Keep listing state in the URL so refresh, browser navigation and sharing
  // preserve the exact search/filter/page selection.
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const status = searchParams.get("status") ?? "all";
  const city = searchParams.get("city") ?? "";
  const locality = searchParams.get("locality") ?? "";
  const page = Math.max(1, Number(searchParams.get("page") ?? 1) || 1);
  const pageSizeValue = Number(searchParams.get("page_size") ?? 10);
  const pageSize = [10, 20, 50].includes(pageSizeValue) ? pageSizeValue : 10;
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState<Owner | null>(null);
  const [form, setForm] = useState<any>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [actionOwnerId, setActionOwnerId] = useState<number | null>(null);
  const [propertiesOwner, setPropertiesOwner] = useState<Owner | null>(null);

  const {
    data: linkedProperties = [],
    isLoading: linkedPropertiesLoading,
    isError: linkedPropertiesIsError,
    error: linkedPropertiesError,
  } = useQuery({
    queryKey: ["re-owner-properties", propertiesOwner?.id],
    enabled: propertiesOwner != null,
    queryFn: () => listOwnerProperties(propertiesOwner!.id),
  });

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["re-owners", search, status, city, locality, page, pageSize],
    queryFn: () =>
      listOwners({
        search: search.trim() || undefined,
        status: status === "all" ? undefined : (status as "active" | "inactive" | "deleted"),
        city: city.trim() || undefined,
        locality: locality.trim() || undefined,
        page,
        page_size: pageSize,
      }),
  });

  const rows = data?.items ?? [];
  const pagination = data?.meta ?? {
    total: 0,
    page,
    page_size: pageSize,
    total_pages: 0,
    has_next: false,
    has_previous: false,
  };

  const updateListingParams = (updates: Record<string, string | number | null | undefined>, resetPage = false) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === undefined || value === "") next.delete(key);
      else next.set(key, String(value));
    });
    if (resetPage) next.delete("page");
    setSearchParams(next, { replace: true });
  };


  const openCreate = () => {
    setEdit(null);
    setForm({ ...emptyForm, assigned_agent_id: "" });
    setOpen(true);
  };

  const openEdit = (owner: Owner) => {
    setEdit(owner);
    setForm({
      ...emptyForm,
      ...owner,
      assigned_agent_id: owner.assigned_agent_id != null ? String(owner.assigned_agent_id) : "",
      alternate_phone: owner.alternate_phone ?? "",
      email: owner.email ?? "",
      whatsapp: owner.whatsapp ?? "",
      address: owner.address ?? "",
      city: owner.city ?? "",
      locality: owner.locality ?? "",
      brokerage_value: owner.brokerage_value ?? "",
      brokerage_notes: owner.brokerage_notes ?? "",
      preferred_tenant_type: owner.preferred_tenant_type ?? "",
      source: owner.source ?? "",
      notes: owner.notes ?? "",
    });
    setOpen(true);
  };

  const save = async () => {
    if (!form.full_name.trim()) {
      toast.error("Owner name is required");
      return;
    }

    if (!form.phone.trim()) {
      toast.error("Phone number is required");
      return;
    }

    const body = {
      full_name: form.full_name.trim(),
      owner_type: form.owner_type,
      phone: form.phone.trim(),
      alternate_phone: form.alternate_phone || null,
      email: form.email || null,
      whatsapp: form.whatsapp || null,
      address: form.address || null,
      city: form.city || null,
      locality: form.locality || null,
      ownership_type: form.ownership_type,
      brokerage_type: form.brokerage_type,
      brokerage_value:
        form.brokerage_value === "" ? null : Number(form.brokerage_value),
      brokerage_notes: form.brokerage_notes || null,
      preferred_tenant_type: form.preferred_tenant_type || null,
      allows_non_veg: form.allows_non_veg,
      allows_pets: form.allows_pets,
      source: form.source || null,
      notes: form.notes || null,
      ...(isManager && form.assigned_agent_id !== ""
        ? { assigned_agent_id: Number(form.assigned_agent_id) }
        : {}),
    };

    if (
      body.brokerage_value !== null &&
      (!Number.isFinite(body.brokerage_value) || body.brokerage_value < 0)
    ) {
      toast.error("Enter a valid brokerage value");
      return;
    }

    setSaving(true);
    try {
      if (edit) {
        await updateOwner(edit.id, body);
        toast.success("Owner updated");
      } else {
        await createOwner(body);
        toast.success("Owner added");
      }

      setOpen(false);
      setEdit(null);
      setForm({ ...emptyForm });
      await qc.invalidateQueries({ queryKey: ["re-owners"] });
    } catch (e: any) {
      toast.error(e?.message || "Unable to save owner");
    } finally {
      setSaving(false);
    }
  };

  const changeOwnerStatus = async (owner: Owner, nextStatus: "active" | "inactive") => {
    const action = nextStatus === "active" ? "activate" : "deactivate";
    if (!window.confirm(`${action[0].toUpperCase()}${action.slice(1)} ${owner.full_name}?`)) return;
    setActionOwnerId(owner.id);
    try {
      await setOwnerStatus(owner.id, nextStatus);
      toast.success(`Owner ${nextStatus === "active" ? "activated" : "deactivated"}`);
      await qc.invalidateQueries({ queryKey: ["re-owners"] });
    } catch (e: any) {
      toast.error(e?.message || `Unable to ${action} owner`);
    } finally {
      setActionOwnerId(null);
    }
  };

  const archiveOwner = async (owner: Owner) => {
    if (!window.confirm(`Move ${owner.full_name} to Deleted owners? This keeps the record for recovery and preserves linked property/deal history.`)) return;
    setActionOwnerId(owner.id);
    try {
      await archiveOwnerApi(owner.id);
      toast.success("Owner moved to Deleted owners");
      await qc.invalidateQueries({ queryKey: ["re-owners"] });
    } catch (e: any) {
      toast.error(e?.message || "Unable to delete owner");
    } finally {
      setActionOwnerId(null);
    }
  };

  const field = (
    key: string,
    label: string,
    placeholder = label,
    type = "text",
  ) => (
    <div className="space-y-1" key={key}>
      <Label className="text-xs">{label}</Label>
      <Input
        type={type}
        placeholder={placeholder}
        value={form[key] ?? ""}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
      />
    </div>
  );

  return (
    <div className="p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">Property Owners</h2>
          <p className="text-sm text-muted-foreground">
            Manage property owners, contact details and brokerage terms.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Input
            placeholder="Search name, phone, email or city"
            value={search}
            onChange={(e) => updateListingParams({ search: e.target.value }, true)}
            className="w-64"
          />
          <Input
            placeholder="City"
            value={city}
            onChange={(e) => updateListingParams({ city: e.target.value }, true)}
            className="w-36"
          />
          <Input
            placeholder="Locality"
            value={locality}
            onChange={(e) => updateListingParams({ locality: e.target.value }, true)}
            className="w-36"
          />
          <Select value={status} onValueChange={(value) => updateListingParams({ status: value === "all" ? null : value }, true)}>
            <SelectTrigger className="w-36">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All owners</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
              <SelectItem value="deleted">Deleted</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4 mr-1" />
            Add Owner
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <div>{pagination.total} owner{pagination.total === 1 ? "" : "s"} found</div>
        <div className="flex items-center gap-2">
          <span>Rows per page</span>
          <Select
            value={String(pageSize)}
            onValueChange={(value) => {
              updateListingParams({ page_size: Number(value), page: null });
            }}
          >
            <SelectTrigger className="w-20"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="20">20</SelectItem>
              <SelectItem value="50">50</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Owner</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Ownership</TableHead>
                <TableHead>Brokerage</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-36 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8">
                    <Loader2 className="h-5 w-5 animate-spin mx-auto" />
                  </TableCell>
                </TableRow>
              ) : isError ? (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className="text-center py-8 text-destructive"
                  >
                    {(error as Error)?.message || "Unable to load owners."}
                  </TableCell>
                </TableRow>
              ) : rows.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className="text-center py-12 text-muted-foreground"
                  >
                    No owners found. Add your first property owner.
                  </TableCell>
                </TableRow>
              ) : (
                rows.map((owner: Owner) => (
                  <TableRow key={owner.id}>
                    <TableCell>
                      <div className="font-medium">{owner.full_name}</div>
                      <div className="text-xs text-muted-foreground capitalize">
                        {owner.owner_type?.replace(/_/g, " ") || "—"}
                      </div>
                    </TableCell>

                    <TableCell className="text-xs">
                      <div>{owner.phone || "—"}</div>
                      <div className="text-muted-foreground">
                        {owner.email || owner.alternate_phone || "—"}
                      </div>
                    </TableCell>

                    <TableCell className="text-xs">
                      <div>{owner.locality || "—"}</div>
                      <div className="text-muted-foreground">
                        {owner.city || "—"}
                      </div>
                    </TableCell>

                    <TableCell className="text-xs capitalize">
                      {owner.ownership_type?.replace(/_/g, " ") || "—"}
                    </TableCell>

                    <TableCell className="text-xs">
                      <div className="capitalize">
                        {owner.brokerage_type?.replace(/_/g, " ") || "—"}
                      </div>
                      {owner.brokerage_value != null && (
                        <div className="text-muted-foreground">
                          {owner.brokerage_value}
                        </div>
                      )}
                    </TableCell>

                    <TableCell className="text-xs">
                      {owner.assigned_agent_id == null
                        ? "—"
                        : assignableAgents.find((agent) => agent.id === owner.assigned_agent_id)?.full_name
                          || (Number(user?.id) === owner.assigned_agent_id
                            ? "You"
                            : `Agent #${owner.assigned_agent_id}`)}
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant={owner.status === "active" ? "secondary" : "outline"}
                        className={
                          owner.status === "active"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-muted text-muted-foreground"
                        }
                      >
                        {owner.status}
                      </Badge>
                    </TableCell>

                    <TableCell className="text-right whitespace-nowrap">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setPropertiesOwner(owner)}
                        title="View linked properties"
                      >
                        <Building2 className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => openEdit(owner)}
                        title="Edit owner"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      {isAdmin && owner.status !== "deleted" && (
                        <>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => changeOwnerStatus(owner, owner.status === "active" ? "inactive" : "active")}
                            disabled={actionOwnerId === owner.id}
                            title={owner.status === "active" ? "Deactivate owner" : "Activate owner"}
                          >
                            {actionOwnerId === owner.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : owner.status === "active" ? (
                              <UserX className="h-4 w-4 text-destructive" />
                            ) : (
                              <UserCheck className="h-4 w-4 text-emerald-600" />
                            )}
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => archiveOwner(owner)}
                            disabled={actionOwnerId === owner.id}
                            title="Delete owner (archive)"
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </>
                      )}
                      {isAdmin && owner.status === "deleted" && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => changeOwnerStatus(owner, "active")}
                          disabled={actionOwnerId === owner.id}
                          title="Restore owner"
                        >
                          <UserCheck className="h-4 w-4 text-emerald-600" />
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Page {pagination.total_pages === 0 ? 0 : pagination.page} of {pagination.total_pages}
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={!pagination.has_previous || isLoading}
            onClick={() => updateListingParams({ page: Math.max(1, page - 1) })}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={!pagination.has_next || isLoading}
            onClick={() => updateListingParams({ page: page + 1 })}
          >
            Next
          </Button>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{edit ? "Edit Owner" : "Add Property Owner"}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div>
              <h3 className="text-sm font-semibold mb-3">Owner Information</h3>
              <div className="grid gap-3 md:grid-cols-2">
                {field("full_name", "Full name *")}
                {field("owner_type", "Owner type")}
                {field("phone", "Phone *")}
                {field("alternate_phone", "Alternate phone")}
                {field("email", "Email", "Email", "email")}
                {field("whatsapp", "WhatsApp")}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-3">Address</h3>
              <div className="grid gap-3 md:grid-cols-2">
                {field("city", "City")}
                {field("locality", "Locality")}
                <div className="md:col-span-2 space-y-1">
                  <Label className="text-xs">Full address</Label>
                  <Textarea
                    value={form.address}
                    onChange={(e) =>
                      setForm({ ...form, address: e.target.value })
                    }
                    placeholder="Owner address"
                  />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-3">Ownership & Brokerage</h3>
              <div className="grid gap-3 md:grid-cols-2">
                {field("ownership_type", "Ownership type")}
                {field("brokerage_type", "Brokerage type")}
                {field("brokerage_value", "Brokerage value", "Brokerage value", "number")}
                {field("preferred_tenant_type", "Preferred tenant type")}
                <div className="md:col-span-2 space-y-1">
                  <Label className="text-xs">Brokerage notes</Label>
                  <Textarea
                    value={form.brokerage_notes}
                    onChange={(e) =>
                      setForm({ ...form, brokerage_notes: e.target.value })
                    }
                    placeholder="Brokerage terms or conditions"
                  />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-3">Preferences & CRM Details</h3>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="flex items-center justify-between rounded-md border p-3">
                  <Label htmlFor="owner-allows-non-veg" className="text-sm">
                    Allows non-veg
                  </Label>
                  <Switch
                    id="owner-allows-non-veg"
                    checked={!!form.allows_non_veg}
                    onCheckedChange={(checked) =>
                      setForm({ ...form, allows_non_veg: checked })
                    }
                  />
                </div>
                <div className="flex items-center justify-between rounded-md border p-3">
                  <Label htmlFor="owner-allows-pets" className="text-sm">
                    Allows pets
                  </Label>
                  <Switch
                    id="owner-allows-pets"
                    checked={!!form.allows_pets}
                    onCheckedChange={(checked) =>
                      setForm({ ...form, allows_pets: checked })
                    }
                  />
                </div>
                {isManager && (
                  <div className="space-y-1">
                    <Label className="text-xs">Assigned to</Label>
                    <Select
                      value={form.assigned_agent_id || "default"}
                      onValueChange={(value) =>
                        setForm({
                          ...form,
                          assigned_agent_id: value === "default" ? "" : value,
                        })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select an agent" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="default">{edit ? "Keep current assignment" : "Default (me)"}</SelectItem>
                        {form.assigned_agent_id &&
                          !assignableAgents.some(
                            (agent) => String(agent.id) === String(form.assigned_agent_id)
                          ) && (
                            <SelectItem value={String(form.assigned_agent_id)}>
                              Current assignment (Agent #{form.assigned_agent_id})
                            </SelectItem>
                          )}
                        {assignableAgents.map((agent) => (
                          <SelectItem key={agent.id} value={String(agent.id)}>
                            {agent.full_name} ({agent.email})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
                {field("source", "Source")}
                <div className="md:col-span-2 space-y-1">
                  <Label className="text-xs">Notes</Label>
                  <Textarea
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Additional owner notes"
                  />
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)} disabled={saving}>
              Cancel
            </Button>
            <Button onClick={save} disabled={saving || !form.full_name.trim() || !form.phone.trim()}>
              {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              {edit ? "Save Changes" : "Create Owner"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={propertiesOwner != null}
        onOpenChange={(isOpen) => {
          if (!isOpen) setPropertiesOwner(null);
        }}
      >
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              Linked Properties{propertiesOwner ? ` — ${propertiesOwner.full_name}` : ""}
            </DialogTitle>
          </DialogHeader>

          {linkedPropertiesLoading ? (
            <div className="py-10 flex justify-center">
              <Loader2 className="h-5 w-5 animate-spin" />
            </div>
          ) : linkedPropertiesIsError ? (
            <div className="py-8 text-center text-sm text-destructive">
              {(linkedPropertiesError as Error)?.message || "Unable to load linked properties."}
            </div>
          ) : linkedProperties.length === 0 ? (
            <div className="py-10 text-center text-sm text-muted-foreground">
              No active properties are currently linked to this owner.
            </div>
          ) : (
            <>
              <p className="text-sm text-muted-foreground">
                {linkedProperties.length} linked propert{linkedProperties.length === 1 ? "y" : "ies"}
              </p>
              <div className="overflow-x-auto rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Property</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>City</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {linkedProperties.map((property: Property) => (
                      <TableRow key={property.id}>
                        <TableCell>
                          <div className="font-medium">{property.title || "Untitled property"}</div>
                          {(property.tower || property.unit_no) && (
                            <div className="text-xs text-muted-foreground">
                              {[property.tower, property.unit_no].filter(Boolean).join(" · ")}
                            </div>
                          )}
                        </TableCell>
                        <TableCell className="text-sm">
                          {property.property_type?.replace(/_/g, " ") || "—"}
                          {property.bhk ? ` · ${property.bhk} BHK` : ""}
                        </TableCell>
                        <TableCell className="text-sm">{property.location || "—"}</TableCell>
                        <TableCell className="text-sm">{property.city || "—"}</TableCell>
                        <TableCell className="text-sm whitespace-nowrap">
                          {property.price ? `₹${property.price}` : "—"}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{property.status || property.inventory_status || "—"}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setPropertiesOwner(null)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
