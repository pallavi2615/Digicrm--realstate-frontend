/**
 * Real Estate CRM layout route.
 *
 * Real Estate module navigation is provided by the main application sidebar.
 * This layout intentionally contains no second horizontal navigation bar.
 */

import { defineRoute, Outlet } from "@/lib/router-compat";
import { Home as HomeIcon } from "lucide-react";

export const Route = defineRoute("/_authenticated/realestate")({
  head: () => ({
    meta: [{ title: "Real Estate CRM — DigiCRM AI" }],
  }),
  component: RealEstateLayout,
});

function RealEstateLayout() {
  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="border-b bg-card/50 backdrop-blur">
        <div className="px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
              <HomeIcon className="h-4 w-4" />
            </div>
            <div>
              <h1 className="text-lg font-bold">Real Estate Workspace</h1>
              <p className="text-xs text-muted-foreground">
                Properties · Owners · Documents · Brokerage · Site Visits · Deals Pipeline · Matching
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
}
