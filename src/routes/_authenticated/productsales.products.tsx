import { defineRoute } from "@/lib/router-compat";
import { useQuery, useQueryClient } from "@/lib/react-data-client";
import { apiFetch } from "@/lib/api";
import { useMemo, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Pencil, Trash2, Loader2, Search, Package } from "lucide-react";
import { toast } from "sonner";
import { StaffGuard } from "@/components/staff-guard";

type Product = {
  id: number;
  name: string;
  sku?: string | null;
  product_type: string;
  category?: string | null;
  subcategory?: string | null;
  brand?: string | null;
  short_description?: string | null;
  description?: string | null;
  image_url?: string | null;
  currency: string;
  price: number | string;
  cost_price?: number | string | null;
  tax_percent: number | string;
  discount_allowed: boolean;
  track_inventory: boolean;
  stock_quantity?: number | string | null;
  low_stock_threshold?: number | string | null;
  unit?: string | null;
  commission_percent?: number | string | null;
  is_active: boolean;
  is_featured: boolean;
  is_public: boolean;
};

type ProductList = { items: Product[]; total: number; page: number; page_size: number };

const emptyForm = {
  name: "", sku: "", product_type: "product", category: "", subcategory: "",
  brand: "", short_description: "", description: "", image_url: "",
  currency: "INR", price: "0", cost_price: "", tax_percent: "0",
  discount_allowed: true, track_inventory: false, stock_quantity: "0",
  low_stock_threshold: "0", unit: "", commission_percent: "5",
  is_active: true, is_featured: false, is_public: false,
};

export const Route = defineRoute("/_authenticated/productsales/products")({
  component: () => (
    <StaffGuard module="ps_products">
      <ProductsPage />
    </StaffGuard>
  ),
});

function ProductsPage() {
  const qc = useQueryClient();
  const { isManager, isAdmin } = useAuth();
  const canWrite = isManager || isAdmin;
  const canDelete = isAdmin;
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState<Product | null>(null);
  const [form, setForm] = useState<any>(emptyForm);

  const queryString = useMemo(() => {
    const params = new URLSearchParams({ page: "1", page_size: "100" });
    if (q.trim()) params.set("search", q.trim());
    return params.toString();
  }, [q]);

  const { data, isLoading, error } = useQuery({
    queryKey: ["products-catalogue", q],
    queryFn: () => apiFetch<ProductList>(`/api/v1/products?${queryString}`),
  });
  const rows = data?.items ?? [];

  const setField = (key: string, value: any) => setForm((current: any) => ({ ...current, [key]: value }));

  const openCreate = () => {
    setEdit(null);
    setForm({ ...emptyForm });
    setOpen(true);
  };

  const openEdit = (row: Product) => {
    setEdit(row);
    setForm({
      ...emptyForm,
      ...row,
      price: String(row.price ?? 0),
      cost_price: row.cost_price == null ? "" : String(row.cost_price),
      tax_percent: String(row.tax_percent ?? 0),
      stock_quantity: row.stock_quantity == null ? "0" : String(row.stock_quantity),
      low_stock_threshold: row.low_stock_threshold == null ? "0" : String(row.low_stock_threshold),
      commission_percent: row.commission_percent == null ? "" : String(row.commission_percent),
    });
    setOpen(true);
  };

  const save = async () => {
    if (!form.name.trim()) {
      toast.error("Product name is required");
      return;
    }
    const payload = {
      ...form,
      name: form.name.trim(),
      sku: form.sku.trim() || null,
      category: form.category.trim() || null,
      subcategory: form.subcategory.trim() || null,
      brand: form.brand.trim() || null,
      short_description: form.short_description.trim() || null,
      description: form.description.trim() || null,
      image_url: form.image_url.trim() || null,
      price: Number(form.price || 0),
      cost_price: form.cost_price === "" ? null : Number(form.cost_price),
      tax_percent: Number(form.tax_percent || 0),
      stock_quantity: form.track_inventory ? Number(form.stock_quantity || 0) : null,
      low_stock_threshold: form.track_inventory ? Number(form.low_stock_threshold || 0) : null,
      commission_percent: form.commission_percent === "" ? null : Number(form.commission_percent),
      display_order: edit ? undefined : 0,
    };
    delete (payload as any).display_order;
    try {
      if (edit) {
        await apiFetch(`/api/v1/products/${edit.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        toast.success("Product updated");
      } else {
        await apiFetch("/api/v1/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        toast.success("Product added");
      }
      setOpen(false);
      setEdit(null);
      setForm({ ...emptyForm });
      await qc.invalidateQueries({ queryKey: ["products-catalogue"] });
    } catch (err: any) {
      toast.error(err?.message || "Unable to save product");
    }
  };

  const del = async (id: number) => {
    if (!window.confirm("Delete this product? This action cannot be undone.")) return;
    try {
      await apiFetch(`/api/v1/products/${id}`, { method: "DELETE" });
      toast.success("Product deleted");
      await qc.invalidateQueries({ queryKey: ["products-catalogue"] });
    } catch (err: any) {
      toast.error(err?.message || "Unable to delete product");
    }
  };

  const money = (amount: number | string, currency = "INR") =>
    new Intl.NumberFormat(undefined, { style: "currency", currency, maximumFractionDigits: 2 }).format(Number(amount || 0));

  return (
    <div className="p-6 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>Product Catalogue</h2>
          <p className="text-sm text-muted-foreground">Manage products, services, software, subscriptions and property listings.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search name, SKU or description" value={q} onChange={(e) => setQ(e.target.value)} className="pl-9 w-full sm:w-72" />
          </div>
          {canWrite && <Button onClick={openCreate}><Plus className="h-4 w-4 mr-1" /> Add Product</Button>}
        </div>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Inventory</TableHead>
              <TableHead>Commission</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-28 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={8} className="text-center py-10"><Loader2 className="h-5 w-5 animate-spin mx-auto" /></TableCell></TableRow>
            ) : error ? (
              <TableRow><TableCell colSpan={8} className="text-center py-10 text-destructive">{(error as Error).message || "Unable to load products"}</TableCell></TableRow>
            ) : rows.length === 0 ? (
              <TableRow><TableCell colSpan={8} className="text-center py-14 text-muted-foreground">
                <Package className="h-8 w-8 mx-auto mb-2 opacity-40" />No products found. Add your first catalogue item.
              </TableCell></TableRow>
            ) : rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell>
                  <div className="font-medium">{row.name}</div>
                  <div className="text-xs text-muted-foreground">{row.sku || "No SKU"}{row.brand ? ` · ${row.brand}` : ""}</div>
                </TableCell>
                <TableCell className="capitalize">{row.product_type}</TableCell>
                <TableCell>{row.category || "—"}</TableCell>
                <TableCell className="font-medium">{money(row.price, row.currency)}</TableCell>
                <TableCell>{row.track_inventory ? (
                  <span>{Number(row.stock_quantity || 0)} {row.unit || ""}</span>
                ) : <span className="text-muted-foreground">Not tracked</span>}</TableCell>
                <TableCell>{row.commission_percent == null ? "—" : `${Number(row.commission_percent)}%`}</TableCell>
                <TableCell>{row.is_active ? <Badge>Active</Badge> : <Badge variant="outline">Inactive</Badge>}</TableCell>
                <TableCell className="text-right whitespace-nowrap">
                  {canWrite && <Button variant="ghost" size="icon" onClick={() => openEdit(row)} aria-label="Edit product"><Pencil className="h-4 w-4" /></Button>}
                  {canDelete && <Button variant="ghost" size="icon" onClick={() => del(row.id)} aria-label="Delete product"><Trash2 className="h-4 w-4" /></Button>}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
      <div className="text-xs text-muted-foreground">Showing {rows.length} of {data?.total ?? 0} products.</div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>{edit ? "Edit Product" : "Add Product"}</DialogTitle></DialogHeader>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1"><label className="text-xs font-medium">Product name *</label><Input value={form.name} onChange={(e) => setField("name", e.target.value)} placeholder="Product or service name" /></div>
            <div className="space-y-1"><label className="text-xs font-medium">SKU</label><Input value={form.sku} onChange={(e) => setField("sku", e.target.value)} placeholder="Optional unique SKU" /></div>
            <div className="space-y-1"><label className="text-xs font-medium">Product type</label>
              <Select value={form.product_type} onValueChange={(v) => setField("product_type", v)}>
                <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="product">Physical product</SelectItem>
                  <SelectItem value="service">Service</SelectItem>
                  <SelectItem value="software">Software</SelectItem>
                  <SelectItem value="subscription">Subscription</SelectItem>
                  <SelectItem value="property">Property</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1"><label className="text-xs font-medium">Category</label><Input value={form.category} onChange={(e) => setField("category", e.target.value)} placeholder="Category" /></div>
            <div className="space-y-1"><label className="text-xs font-medium">Subcategory</label><Input value={form.subcategory} onChange={(e) => setField("subcategory", e.target.value)} placeholder="Subcategory" /></div>
            <div className="space-y-1"><label className="text-xs font-medium">Brand</label><Input value={form.brand} onChange={(e) => setField("brand", e.target.value)} placeholder="Brand / provider" /></div>
            <div className="space-y-1"><label className="text-xs font-medium">Price</label><Input type="number" min="0" step="0.01" value={form.price} onChange={(e) => setField("price", e.target.value)} /></div>
            <div className="space-y-1"><label className="text-xs font-medium">Currency</label><Input maxLength={3} value={form.currency} onChange={(e) => setField("currency", e.target.value.toUpperCase())} /></div>
            <div className="space-y-1"><label className="text-xs font-medium">Cost price</label><Input type="number" min="0" step="0.01" value={form.cost_price} onChange={(e) => setField("cost_price", e.target.value)} /></div>
            <div className="space-y-1"><label className="text-xs font-medium">Tax %</label><Input type="number" min="0" max="100" step="0.01" value={form.tax_percent} onChange={(e) => setField("tax_percent", e.target.value)} /></div>
            <div className="space-y-1"><label className="text-xs font-medium">Commission %</label><Input type="number" min="0" max="100" step="0.01" value={form.commission_percent} onChange={(e) => setField("commission_percent", e.target.value)} /></div>
            <div className="space-y-1"><label className="text-xs font-medium">Unit</label><Input value={form.unit} onChange={(e) => setField("unit", e.target.value)} placeholder="piece, month, license, sq.ft." /></div>
            <div className="space-y-1 sm:col-span-2"><label className="text-xs font-medium">Short description</label><Input value={form.short_description} onChange={(e) => setField("short_description", e.target.value)} maxLength={500} /></div>
            <div className="space-y-1 sm:col-span-2"><label className="text-xs font-medium">Image URL</label><Input value={form.image_url} onChange={(e) => setField("image_url", e.target.value)} placeholder="https://..." /></div>
            <div className="space-y-1 sm:col-span-2"><label className="text-xs font-medium">Description</label><Textarea rows={4} value={form.description} onChange={(e) => setField("description", e.target.value)} /></div>
            <div className="sm:col-span-2 rounded-lg border p-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.track_inventory} onChange={(e) => setField("track_inventory", e.target.checked)} /> Track inventory</label>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.discount_allowed} onChange={(e) => setField("discount_allowed", e.target.checked)} /> Allow discounts</label>
              {form.track_inventory && <>
                <div className="space-y-1"><label className="text-xs font-medium">Stock quantity</label><Input type="number" min="0" step="0.001" value={form.stock_quantity} onChange={(e) => setField("stock_quantity", e.target.value)} /></div>
                <div className="space-y-1"><label className="text-xs font-medium">Low-stock threshold</label><Input type="number" min="0" step="0.001" value={form.low_stock_threshold} onChange={(e) => setField("low_stock_threshold", e.target.value)} /></div>
              </>}
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.is_active} onChange={(e) => setField("is_active", e.target.checked)} /> Active</label>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.is_featured} onChange={(e) => setField("is_featured", e.target.checked)} /> Featured</label>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.is_public} onChange={(e) => setField("is_public", e.target.checked)} /> Public catalogue visibility</label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={save}>{edit ? "Save changes" : "Create product"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
