import { defineRoute } from "@/lib/router-compat";
import { useQuery, useQueryClient } from "@/lib/react-data-client";
import { apiFetch } from "@/lib/api";
import { useMemo, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Plus, Pencil, Trash2, Loader2, Tags } from "lucide-react";
import { toast } from "sonner";

type Category = {
  id: number;
  name: string;
  description?: string | null;
  product_type?: string | null;
  parent_id?: number | null;
  is_active: boolean;
  display_order: number;
};
type CategoryList = { items: Category[]; total: number; page: number; page_size: number };

const TYPE_OPTIONS = [
  ["product", "Physical product"], ["service", "Service"], ["software", "Software"],
  ["subscription", "Subscription"], ["property", "Property"], ["other", "Other"],
] as const;
const EMPTY = { name: "", description: "", product_type: "all", parent_id: "none", is_active: true, display_order: "0" };

export const Route = defineRoute("/_authenticated/productsales/categories")({
  component: CategoriesPage,
});

function CategoriesPage() {
  const qc = useQueryClient();
  const { isManager, isAdmin } = useAuth();
  const canManage = isManager || isAdmin;
  const canDelete = isAdmin;
  const [search, setSearch] = useState("");
  const [includeInactive, setIncludeInactive] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [form, setForm] = useState<any>({ ...EMPTY });

  const params = useMemo(() => {
    const p = new URLSearchParams({ page: "1", page_size: "200", include_inactive: String(includeInactive) });
    if (search.trim()) p.set("search", search.trim());
    return p.toString();
  }, [search, includeInactive]);

  const { data, isLoading, error } = useQuery({
    queryKey: ["product-categories", search, includeInactive],
    queryFn: () => apiFetch<CategoryList>(`/api/v1/product-categories?${params}`),
  });
  const rows = data?.items ?? [];
  const parentOptions = rows.filter((c) => !editing || c.id !== editing.id);

  const openNew = () => {
    setEditing(null);
    setForm({ ...EMPTY });
    setOpen(true);
  };
  const openEdit = (category: Category) => {
    setEditing(category);
    setForm({
      name: category.name,
      description: category.description ?? "",
      product_type: category.product_type ?? "all",
      parent_id: category.parent_id ? String(category.parent_id) : "none",
      is_active: category.is_active,
      display_order: String(category.display_order ?? 0),
    });
    setOpen(true);
  };
  const save = async () => {
    if (!form.name.trim()) { toast.error("Category name is required"); return; }
    const payload = {
      name: form.name.trim(),
      description: form.description.trim() || null,
      product_type: form.product_type === "all" ? null : form.product_type,
      parent_id: form.parent_id === "none" ? null : Number(form.parent_id),
      is_active: form.is_active,
      display_order: Number(form.display_order || 0),
    };
    try {
      await apiFetch(editing ? `/api/v1/product-categories/${editing.id}` : "/api/v1/product-categories", {
        method: editing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      toast.success(editing ? "Category updated" : "Category created");
      setOpen(false);
      await qc.invalidateQueries({ queryKey: ["product-categories"] });
    } catch (e: any) { toast.error(e?.message || "Unable to save category"); }
  };
  const remove = async (id: number) => {
    if (!window.confirm("Delete this category? Products assigned to it may need recategorizing.")) return;
    try {
      await apiFetch(`/api/v1/product-categories/${id}`, { method: "DELETE" });
      toast.success("Category deleted");
      await qc.invalidateQueries({ queryKey: ["product-categories"] });
    } catch (e: any) { toast.error(e?.message || "Unable to delete category"); }
  };
  const typeLabel = (type?: string | null) => TYPE_OPTIONS.find(([v]) => v === type)?.[1] ?? "All types";

  return (
    <div className="p-6 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>Product Categories</h2>
          <p className="text-sm text-muted-foreground">Organize catalogue items by product type and parent category.</p>
        </div>
        <div className="flex gap-2">
          <Input placeholder="Search categories" value={search} onChange={(e) => setSearch(e.target.value)} className="w-60" />
          {canManage && <Button onClick={openNew}><Plus className="h-4 w-4 mr-1" /> Add Category</Button>}
        </div>
      </div>
      <label className="flex items-center gap-2 text-sm text-muted-foreground">
        <input type="checkbox" checked={includeInactive} onChange={(e) => setIncludeInactive(e.target.checked)} /> Include inactive categories
      </label>
      <Card>
        <Table>
          <TableHeader><TableRow>
            <TableHead>Category</TableHead><TableHead>Product type</TableHead><TableHead>Parent</TableHead>
            <TableHead>Display order</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead>
          </TableRow></TableHeader>
          <TableBody>
            {isLoading ? <TableRow><TableCell colSpan={6} className="text-center py-10"><Loader2 className="h-5 w-5 animate-spin mx-auto" /></TableCell></TableRow>
            : error ? <TableRow><TableCell colSpan={6} className="text-center py-10 text-destructive">{(error as Error).message}</TableCell></TableRow>
            : rows.length === 0 ? <TableRow><TableCell colSpan={6} className="text-center py-12 text-muted-foreground"><Tags className="h-8 w-8 mx-auto mb-2 opacity-40" />No categories created yet.</TableCell></TableRow>
            : rows.map((c) => (
              <TableRow key={c.id}>
                <TableCell><div className="font-medium">{c.name}</div>{c.description && <div className="text-xs text-muted-foreground line-clamp-1">{c.description}</div>}</TableCell>
                <TableCell>{typeLabel(c.product_type)}</TableCell>
                <TableCell>{rows.find((p) => p.id === c.parent_id)?.name ?? "—"}</TableCell>
                <TableCell>{c.display_order}</TableCell>
                <TableCell>{c.is_active ? <Badge>Active</Badge> : <Badge variant="outline">Inactive</Badge>}</TableCell>
                <TableCell className="text-right whitespace-nowrap">
                  {canManage && <Button variant="ghost" size="icon" onClick={() => openEdit(c)} aria-label="Edit category"><Pencil className="h-4 w-4" /></Button>}
                  {canDelete && <Button variant="ghost" size="icon" onClick={() => remove(c.id)} aria-label="Delete category"><Trash2 className="h-4 w-4" /></Button>}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
      <div className="text-xs text-muted-foreground">Showing {rows.length} of {data?.total ?? 0} categories.</div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader><DialogTitle>{editing ? "Edit Category" : "Add Category"}</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1"><label className="text-xs font-medium">Category name *</label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="space-y-1"><label className="text-xs font-medium">Product type</label>
              <Select value={form.product_type} onValueChange={(v) => setForm({ ...form, product_type: v })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>
                <SelectItem value="all">All types</SelectItem>{TYPE_OPTIONS.map(([v, label]) => <SelectItem key={v} value={v}>{label}</SelectItem>)}
              </SelectContent></Select>
            </div>
            <div className="space-y-1"><label className="text-xs font-medium">Parent category</label>
              <Select value={form.parent_id} onValueChange={(v) => setForm({ ...form, parent_id: v })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>
                <SelectItem value="none">No parent (top level)</SelectItem>{parentOptions.map((p) => <SelectItem key={p.id} value={String(p.id)}>{p.name}</SelectItem>)}
              </SelectContent></Select>
            </div>
            <div className="space-y-1"><label className="text-xs font-medium">Description</label><Textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1"><label className="text-xs font-medium">Display order</label><Input type="number" value={form.display_order} onChange={(e) => setForm({ ...form, display_order: e.target.value })} /></div>
              <label className="flex items-center gap-2 text-sm pt-6"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} /> Active</label>
            </div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={save}>{editing ? "Save changes" : "Create category"}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
