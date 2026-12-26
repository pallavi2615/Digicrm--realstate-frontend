import { defineRoute } from "@/lib/router-compat";
import { useQuery } from "@/lib/react-data-client";
import { apiFetch } from "@/lib/api";
import { Card } from "@/components/ui/card";
import { Package, FileText, CheckCircle2, Coins, Loader2, AlertTriangle } from "lucide-react";

type DashboardSummary = {
  active_products: number;
  low_stock_products: number;
  open_quotes: number;
  confirmed_revenue: number | string;
  pending_commission: number | string;
  paid_commission: number | string;
  currency?: string;
};

export const Route = defineRoute("/_authenticated/productsales/")({
  component: ProductSalesDashboard,
});

function ProductSalesDashboard() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["products-dashboard"],
    queryFn: () => apiFetch<DashboardSummary>("/api/v1/products/dashboard"),
  });

  if (isLoading) return <div className="p-8 flex justify-center"><Loader2 className="h-6 w-6 animate-spin" /></div>;

  if (error) return (
    <div className="p-8 flex items-center gap-2 text-destructive">
      <AlertTriangle className="h-5 w-5" />{(error as Error).message || "Unable to load Products dashboard"}
    </div>
  );

  const currency = data?.currency || "INR";
  const money = (value: number | string | undefined) =>
    new Intl.NumberFormat(undefined, { style: "currency", currency, maximumFractionDigits: 2 }).format(Number(value || 0));

  const cards = [
    { label: "Active Products", value: data?.active_products ?? 0, icon: Package, hint: `${data?.low_stock_products ?? 0} low stock` },
    { label: "Open Quotes", value: data?.open_quotes ?? 0, icon: FileText, hint: "Draft or sent" },
    { label: "Confirmed Revenue", value: money(data?.confirmed_revenue), icon: CheckCircle2, hint: "Confirmed & fulfilled" },
    { label: "Commission (Pending)", value: money(data?.pending_commission), icon: Coins, hint: `${money(data?.paid_commission)} paid` },
  ];

  return (
    <div className="p-6 space-y-4">
      <div>
        <h2 className="text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>Overview</h2>
        <p className="text-sm text-muted-foreground">Catalogue, quotes, orders and commissions at a glance.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <Card key={c.label} className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">{c.label}</p>
                <p className="text-2xl font-bold mt-1">{c.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{c.hint}</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <c.icon className="h-5 w-5" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
