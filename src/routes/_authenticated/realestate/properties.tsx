/**
 * Listings — property inventory with URL-persistent search, filters and pagination.
 */

import { defineRoute } from "@/lib/router-compat";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@/lib/react-data-client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Table, TableBody, TableCell, TableHead,
  TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader,
  DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil, Trash2, Loader2, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import {
  listProperties, listOwners, createProperty, updateProperty, deleteProperty,
} from "@/lib/realestate.functions";
import { cr } from "@/lib/re-data";

export const Route = defineRoute("/_authenticated/realestate/properties")({
  component: PropertiesPage,
});

const TYPES = ["Apartment", "Villa", "Row House", "Plot", "Commercial", "Shop", "Office"];
const STATUSES = ["Available", "Hold", "Token Received", "Booked", "Rented", "Sold"];

const empty: any = {
  title: "", property_type: "Apartment", city: "", location: "",
  price: "", bhk: "", area_sqft: "", inventory_status: "Available", images: [],
  re_owner_id: "",
};

function PropertiesPage() {
  const qc = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState<any>(null);
  const [form, setForm] = useState<any>(empty);

  const search = searchParams.get("search") ?? "";
  const city = searchParams.get("city") ?? "";
  const inventoryStatus = searchParams.get("status") ?? "all";
  const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);
  const pageSize = [10, 20, 50].includes(Number(searchParams.get("page_size")))
    ? Number(searchParams.get("page_size"))
    : 10;

  const updateUrl = (changes: Record<string, string | null>, resetPage = true) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(changes).forEach(([key, value]) => {
      if (value === null || value.trim() === "") next.delete(key);
      else next.set(key, value);
    });
    if (resetPage) next.set("page", "1");
    setSearchParams(next, { replace: true });
  };

  const { data: ownersData } = useQuery({
    queryKey: ["re-property-owners"],
    queryFn: () => listOwners({ status: "active", page_size: 100 }),
  });

  const owners = ownersData?.items ?? [];

  const { data, isLoading } = useQuery({
    queryKey: ["re-properties", search, city, inventoryStatus, page, pageSize],
    queryFn: () => listProperties({
      search: search.trim() || undefined,
      city: city.trim() || undefined,
      status: inventoryStatus === "all" ? undefined : inventoryStatus,
      page,
      page_size: pageSize,
    }),
  });

  const rows = data?.items ?? [];
  const meta = data?.meta;

  const save = async () => {
    if (!form.title?.trim()) return toast.error("Title is required");
    const body = {
      ...form,
      price: form.price ? Number(form.price) : 0,
      bhk: form.bhk ? Number(form.bhk) : null,
      area_sqft: form.area_sqft ? Number(form.area_sqft) : null,
      re_owner_id: form.re_owner_id ? Number(form.re_owner_id) : null,
    };
    try {
      if (edit) await updateProperty(edit.id, body);
      else await createProperty(body);
      toast.success(edit ? "Property updated" : "Property added");
      setOpen(false);
      setEdit(null);
      setForm(empty);
      qc.invalidateQueries({ queryKey: ["re-properties"] });
    } catch (e: any) { toast.error(e.message); }
  };

  const del = async (id: number) => {
    if (!confirm("Delete this property?")) return;
    try {
      await deleteProperty(id);
      toast.success("Deleted");
      qc.invalidateQueries({ queryKey: ["re-properties"] });
    } catch (e: any) { toast.error(e.message); }
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">Listings</h2>
          <p className="text-sm text-muted-foreground">Inventory across all cities.</p>
        </div>
        <Button onClick={() => { setEdit(null); setForm(empty); setOpen(true); }}>
          <Plus className="h-4 w-4 mr-1" />Add Property
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Input
          placeholder="Search title/city"
          value={search}
          onChange={(e) => updateUrl({ search: e.target.value })}
          className="w-64"
        />
        <Input
          placeholder="Filter by city"
          value={city}
          onChange={(e) => updateUrl({ city: e.target.value })}
          className="w-48"
        />
        <Select
          value={inventoryStatus}
          onValueChange={(value) => updateUrl({ status: value === "all" ? null : value })}
        >
          <SelectTrigger className="w-44"><SelectValue placeholder="All statuses" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {STATUSES.map((status) => (
              <SelectItem key={status} value={status}>{status[0].toUpperCase() + status.slice(1)}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={String(pageSize)}
          onValueChange={(value) => updateUrl({ page_size: value })}
        >
          <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="10">10 / page</SelectItem>
            <SelectItem value="20">20 / page</SelectItem>
            <SelectItem value="50">50 / page</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>City</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Config</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-28 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8">
                  <Loader2 className="h-5 w-5 animate-spin mx-auto" />
                </TableCell>
              </TableRow>
            ) : !rows.length ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-12 text-muted-foreground">No properties found.</TableCell>
              </TableRow>
            ) : (
              rows.map((r: any) => (
                <TableRow key={r.id}>
                  <TableCell className="font-medium">{r.title}</TableCell>
                  <TableCell><Badge variant="outline">{r.property_type}</Badge></TableCell>
                  <TableCell className="text-sm">{r.city || "—"}</TableCell>
                  <TableCell className="text-sm">{r.price ? cr(r.price) : "—"}</TableCell>
                  <TableCell className="text-xs">{r.bhk ? `${r.bhk}BHK` : "—"} · {r.area_sqft || "—"} sqft</TableCell>
                  <TableCell className="text-sm">
                    {owners.find((owner: any) => owner.id === r.re_owner_id)?.full_name || "—"}
                  </TableCell>
                  <TableCell><Badge variant={(r.inventory_status || "").toLowerCase() === "sold" ? "default" : "secondary"}>{r.inventory_status || r.status}</Badge></TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="ghost" onClick={() => { setEdit(r); setForm({ ...empty, ...r, re_owner_id: r.re_owner_id ? String(r.re_owner_id) : "" }); setOpen(true); }}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => del(r.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {meta ? `Showing ${rows.length ? (meta.page - 1) * meta.page_size + 1 : 0}–${(meta.page - 1) * meta.page_size + rows.length} of ${meta.total} properties` : " "}
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={isLoading || !meta?.has_previous}
            onClick={() => updateUrl({ page: String(Math.max(1, page - 1)) }, false)}
          >
            <ChevronLeft className="h-4 w-4 mr-1" />Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {meta?.page ?? page} of {meta?.total_pages ?? 0}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={isLoading || !meta?.has_next}
            onClick={() => updateUrl({ page: String(page + 1) }, false)}
          >
            Next<ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader><DialogTitle>{edit ? "Edit Property" : "New Property"}</DialogTitle></DialogHeader>
          <div className="grid gap-3 md:grid-cols-2 py-2">
            <Input className="md:col-span-2" placeholder="Title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <Select value={form.property_type} onValueChange={(v) => setForm({ ...form, property_type: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
            </Select>
            <Select value={form.inventory_status} onValueChange={(v) => setForm({ ...form, inventory_status: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
            </Select>
            <Select
              value={form.re_owner_id ? String(form.re_owner_id) : "none"}
              onValueChange={(value) => setForm({ ...form, re_owner_id: value === "none" ? "" : value })}
            >
              <SelectTrigger><SelectValue placeholder="Select owner (optional)" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No owner linked</SelectItem>
                {owners.map((owner: any) => (
                  <SelectItem key={owner.id} value={String(owner.id)}>
                    {owner.full_name} · {owner.phone}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            <Input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            <Input placeholder="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <Input placeholder="Area (sqft)" type="number" value={form.area_sqft} onChange={(e) => setForm({ ...form, area_sqft: e.target.value })} />
            <Input placeholder="BHK" type="number" value={form.bhk} onChange={(e) => setForm({ ...form, bhk: e.target.value })} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={save} disabled={!form.title}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
