import { defineRoute, Link, Outlet, useRouterState } from "@/lib/router-compat";
import { LayoutDashboard, Package, FileText, Coins, Tags } from "lucide-react";
import { cn } from "@/lib/utils";
import { Loader2, Lock } from "lucide-react";
import { useMyFeatures } from "@/hooks/use-my-features";
import { Button } from "@/components/ui/button";
import { Link as RouterLink } from "@/lib/router-compat";

export const Route = defineRoute("/_authenticated/productsales")({
  head: () => ({ meta: [{ title: "Products — DigiCRM AI" }] }),
  component: ProductSalesLayout,
});

const tabs = [
  { to: "/productsales", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/productsales/products", label: "Products", icon: Package },
  { to: "/productsales/categories", label: "Categories", icon: Tags },
  { to: "/productsales/orders", label: "Quotes & Orders", icon: FileText },
  { to: "/productsales/commissions", label: "Commissions", icon: Coins },
];

function ProductSalesLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { hasFeature, isLoading, error } = useMyFeatures();
  const productModuleEnabled = hasFeature("products_dashboard");

  const isActive = (to: string, exact?: boolean) =>
    exact ? pathname === to : pathname === to || pathname.startsWith(to + "/");

  if (isLoading) {
    return <div className="flex items-center justify-center py-24 text-muted-foreground"><Loader2 className="h-5 w-5 animate-spin mr-2" />Loading Products access…</div>;
  }

  if (error || !productModuleEnabled) {
    return (
      <div className="p-8 max-w-lg mx-auto mt-12 text-center space-y-3">
        <div className="mx-auto h-12 w-12 rounded-full bg-muted flex items-center justify-center"><Lock className="h-6 w-6 text-muted-foreground" /></div>
        <h2 className="text-lg font-semibold">Products module is not enabled</h2>
        <p className="text-sm text-muted-foreground">{error?.message || "Ask your tenant Admin to enable Products from the workspace module settings."}</p>
        <Button asChild size="sm" variant="outline"><RouterLink to="/dashboard">Back to dashboard</RouterLink></Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="border-b bg-card/50 backdrop-blur">
        <div className="px-6 pt-4 pb-2">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center text-primary-foreground"><Package className="h-4 w-4" /></div>
            <div>
              <h1 className="text-lg font-bold" style={{ fontFamily: "var(--font-display)" }}>Products</h1>
              <p className="text-xs text-muted-foreground">Catalogue · Categories · Quotes · Orders · Commissions</p>
            </div>
          </div>
          <nav className="flex gap-1 overflow-x-auto -mb-px">
            {tabs.map((t) => (
              <Link key={t.to} to={t.to} className={cn(
                "flex items-center gap-2 px-3 py-2 text-sm border-b-2 transition-colors whitespace-nowrap",
                isActive(t.to, t.exact) ? "border-primary text-primary font-medium" : "border-transparent text-muted-foreground hover:text-foreground",
              )}>
                <t.icon className="h-4 w-4" />{t.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="flex-1 overflow-auto"><Outlet /></div>
    </div>
  );
}
