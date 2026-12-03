/**
 * Clients & Buyers — read-only directory of Real Estate client profiles.
 *
 * Lead creation and editing are handled by the shared Leads workspace.
 * This page remains available for viewing buyer requirements and KYC status.
 */

import { defineRoute } from "@/lib/router-compat";
import { useState } from "react";
import { useQuery } from "@/lib/react-data-client";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead,
  TableHeader, TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import { listLeads } from "@/lib/realestate.functions";
import { cr } from "@/lib/re-data";

export const Route = defineRoute("/_authenticated/realestate/clients")({
  component: ClientsPage,
});

function ClientsPage() {
  const [q, setQ] = useState("");

  const { data: rows = [], isLoading } = useQuery({
    queryKey: ["re-leads", q],
    queryFn: () => listLeads({ search: q || undefined }),
  });

  const kycColor = (status: string) =>
    status === "verified" ? "bg-emerald-100 text-emerald-700"
    : status === "rejected" ? "bg-red-100 text-red-700"
    : "bg-amber-100 text-amber-700";

  return (
    <div className="p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">Clients & Buyers</h2>
          <p className="text-sm text-muted-foreground">
            View buyer details, property requirements and KYC status. Create and edit leads from the shared Leads workspace.
          </p>
        </div>
        <Input
          placeholder="Search name/phone/email"
          value={q}
          onChange={(event) => setQ(event.target.value)}
          className="w-64"
        />
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Budget</TableHead>
              <TableHead>Preferences</TableHead>
              <TableHead>KYC</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8">
                  <Loader2 className="h-5 w-5 animate-spin mx-auto" />
                </TableCell>
              </TableRow>
            ) : !rows.length ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">
                  No clients found.
                </TableCell>
              </TableRow>
            ) : (
              rows.map((row: any) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{row.full_name || "—"}</TableCell>
                  <TableCell className="text-xs">
                    {row.phone || "—"}<br />
                    <span className="text-muted-foreground">{row.email || "—"}</span>
                  </TableCell>
                  <TableCell className="text-xs">
                    {row.budget_min != null ? cr(row.budget_min) : "—"}
                    {" – "}
                    {row.budget_max != null ? cr(row.budget_max) : "—"}
                  </TableCell>
                  <TableCell className="text-xs">
                    {row.preferred_city || "—"} · {row.preferred_location || "any"}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={kycColor(row.kyc_status)}>
                      {row.kyc_status || "pending"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
