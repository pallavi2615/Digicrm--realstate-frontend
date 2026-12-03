/**
 * MatchAI — match leads to available inventory and listings to suitable leads.
 * Uses saved Real Estate qualification fields and property custom fields.
 */

import { defineRoute } from "@/lib/router-compat";
import { useMemo, useState } from "react";
import { useQuery } from "@/lib/react-data-client";
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Check, X, MessageCircle, Search, Users, Building2, SlidersHorizontal } from "lucide-react";
import { listLeads, listProperties } from "@/lib/realestate.functions";
import { cr, matchScore, waLink, type MatchReq, type MatchUnit } from "@/lib/re-data";

export const Route = defineRoute("/_authenticated/realestate/match")({
  head: () => ({ meta: [{ title: "MatchAI | Real Estate CRM" }] }),
  component: MatchPage,
});

const blank: MatchReq = {
  budget_min: null,
  budget_max: null,
  city: "",
  location: "",
  bhk: null,
  size_min: null,
  possession: "",
  intent: "",
  segment: "",
  property_type: "",
  furnishing: "",
  occupant_type: "",
  pets: "",
  move_in_date: "",
  timeline_days: null,
};

type MatchMode = "properties-for-lead" | "leads-for-property";

type MatchRecord = Record<string, any>;

const numeric = (value: unknown): number | null => {
  if (value === null || value === undefined || value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const firstValue = (record: MatchRecord, ...keys: string[]) => {
  for (const key of keys) {
    const value = record?.[key];
    if (value !== undefined && value !== null && value !== "") return value;
  }
  return undefined;
};

/** Map the saved client profile and its qualification JSON to match criteria. */
const requirementFromClient = (client: MatchRecord): MatchReq => {
  const custom = client.custom_fields ?? {};
  return {
    budget_min: numeric(client.budget_min),
    budget_max: numeric(client.budget_max),
    city: client.preferred_city ?? "",
    location: client.preferred_location ?? "",
    bhk: numeric(client.bhk),
    size_min: numeric(client.size_min),
    possession: client.possession_pref ?? "",
    intent: firstValue(client, "intent") ?? firstValue(custom, "intent", "requirement_type") ?? "",
    segment: firstValue(client, "segment") ?? firstValue(custom, "segment", "property_segment") ?? "",
    property_type: firstValue(custom, "property_type", "preferred_property_type") ?? "",
    furnishing: firstValue(custom, "furnishing", "preferred_furnishing") ?? "",
    occupant_type: firstValue(custom, "occupant_type", "preferred_tenant_type") ?? "",
    pets: firstValue(custom, "pets", "pets_required") ?? "",
    move_in_date: firstValue(custom, "move_in_date", "preferred_move_in_date") ?? "",
    timeline_days: numeric(client.timeline_days),
  };
};

/** Map the listing's model fields and custom JSON to the matching helper. */
const matchUnitFromProperty = (property: MatchRecord): MatchUnit => {
  const custom = property.custom_fields ?? {};
  return {
    price: Number(property.price ?? 0),
    city: property.city,
    location: property.location,
    bhk: numeric(property.bhk),
    super_area: numeric(property.super_area),
    area_sqft: numeric(property.area_sqft),
    construction_status: property.construction_status,
    possession_date: property.possession_date,
    property_type: property.property_type ?? custom.property_type,
    listing_type: property.listing_type ?? custom.listing_type ?? custom.intent,
    furnishing: property.furnishing ?? custom.furnishing,
    availability_date: firstValue(custom, "availability_date", "available_from", "possession_date"),
    allowed_tenant_type: firstValue(custom, "allowed_tenant_type", "preferred_tenant_type", "tenant_type"),
    allows_pets: firstValue(custom, "allows_pets", "pets_allowed"),
    allows_non_veg: firstValue(custom, "allows_non_veg", "non_veg_allowed"),
    custom_fields: custom,
  };
};

function MatchPage() {
  const [mode, setMode] = useState<MatchMode>("properties-for-lead");
  const [leadId, setLeadId] = useState("");
  const [propertyId, setPropertyId] = useState("");
  const [req, setReq] = useState<MatchReq>(blank);
  const [picked, setPicked] = useState<number[]>([]);

  const { data: leads = [] } = useQuery({
    queryKey: ["re-leads"],
    queryFn: () => listLeads(),
  });

  // Properties endpoint returns { items, meta }, not a bare array.
  const { data: propertiesResponse } = useQuery({
    queryKey: ["re-properties", "matching", 500],
    queryFn: () => listProperties({ limit: 500 }),
  });
  const units = propertiesResponse?.items ?? [];

  const lead = leads.find((item: MatchRecord) => String(item.id) === leadId);
  const selectedProperty = units.find(
    (item: MatchRecord) => String(item.id) === propertyId
  );

  const loadLead = (id: string) => {
    setLeadId(id);
    const selectedLead = leads.find((item: MatchRecord) => String(item.id) === id);
    setReq(selectedLead ? requirementFromClient(selectedLead) : blank);
    setPicked([]);
  };

  const availableUnits = useMemo(
    () => units.filter(
      (unit: MatchRecord) => (unit.inventory_status ?? "Available") === "Available"
    ),
    [units],
  );

  const propertyResults = useMemo(
    () => availableUnits
      .map((unit: MatchRecord) => ({
        u: unit,
        ...matchScore(req, matchUnitFromProperty(unit)),
      }))
      .sort((a: any, b: any) => b.score - a.score)
      .slice(0, 30),
    [availableUnits, req],
  );

  // Reverse matching scores each saved Real Estate client against the chosen listing.
  const leadResults = useMemo(() => {
    if (!selectedProperty) return [];
    const propertyFacts = matchUnitFromProperty(selectedProperty);

    return leads
      .map((client: MatchRecord) => ({
        client,
        ...matchScore(requirementFromClient(client), propertyFacts),
      }))
      .filter((result: any) => result.score > 0)
      .sort((a: any, b: any) => b.score - a.score)
      .slice(0, 30);
  }, [leads, selectedProperty]);

  const shareProperties = () => {
    const chosen = propertyResults.filter(
      (result: any) => picked.includes(result.u.id)
    );
    if (!chosen.length) return;

    const lines = chosen.map((result: any, index: number) =>
      `${index + 1}. ${result.u.title} · ${result.u.bhk ?? "?"} BHK · ${result.u.super_area ?? "?"} sqft · ${cr(result.u.price)}`
    );
    const message = `Hi${lead ? " " + lead.full_name.split(" ")[0] : ""}, here are properties matching your requirement:\n\n${lines.join("\n\n")}\n\nShall I book a site visit?`;
    window.open(waLink(lead?.whatsapp || lead?.phone, message), "_blank");
  };

  const sharePropertyToLead = (client: MatchRecord) => {
    if (!selectedProperty) return;
    const message =
      `Hi ${client.full_name.split(" ")[0]}, we have a property that may match your requirement:\n\n` +
      `${selectedProperty.title}\n` +
      `${[selectedProperty.city, selectedProperty.location].filter(Boolean).join(" · ")}\n` +
      `${selectedProperty.bhk ? `${selectedProperty.bhk} BHK · ` : ""}${cr(selectedProperty.price)}\n\n` +
      `Would you like more details or to schedule a site visit?`;

    window.open(waLink(client.whatsapp || client.phone, message), "_blank");
  };

  const updateField = (key: keyof MatchReq, value: string | number | null) => {
    setReq((current) => ({ ...current, [key]: value } as MatchReq));
  };

  const F = (key: keyof MatchReq, label: string, type = "text") => (
    <div className="space-y-1">
      <Label className="text-xs">{label}</Label>
      <Input
        type={type}
        value={(req[key] as any) ?? ""}
        onChange={(event) => updateField(
          key,
          type === "number"
            ? (event.target.value ? Number(event.target.value) : null)
            : event.target.value
        )}
      />
    </div>
  );

  const Choice = (
    key: keyof MatchReq,
    label: string,
    options: string[],
  ) => (
    <div className="space-y-1">
      <Label className="text-xs">{label}</Label>
      <Select
        value={String(req[key] ?? "") || "__any__"}
        onValueChange={(value) => updateField(key, value === "__any__" ? "" : value)}
      >
        <SelectTrigger><SelectValue placeholder={`Any ${label.toLowerCase()}`} /></SelectTrigger>
        <SelectContent>
          <SelectItem value="__any__">Any</SelectItem>
          {options.map((option) => (
            <SelectItem key={option} value={option}>{option}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );

  return (
    <div className="p-4 md:p-6 space-y-4">
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant={mode === "properties-for-lead" ? "default" : "outline"}
          onClick={() => {
            setMode("properties-for-lead");
            setPicked([]);
          }}
        >
          <Search className="h-3 w-3 mr-1" />
          Find properties for a lead
        </Button>
        <Button
          size="sm"
          variant={mode === "leads-for-property" ? "default" : "outline"}
          onClick={() => {
            setMode("leads-for-property");
            setPicked([]);
          }}
        >
          <Users className="h-3 w-3 mr-1" />
          Find leads for a property
        </Button>
      </div>

      {mode === "properties-for-lead" ? (
        <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
          <Card className="h-fit">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4" /> Matching requirements
              </CardTitle>
              <CardDescription>
                Select a saved lead to load its requirements, or enter criteria manually. Unspecified fields won't affect the score.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <Label className="text-xs">Saved lead</Label>
                <Select value={leadId} onValueChange={loadLead}>
                  <SelectTrigger><SelectValue placeholder="Choose a lead (optional)" /></SelectTrigger>
                  <SelectContent>
                    {leads.map((item: MatchRecord) => (
                      <SelectItem key={item.id} value={String(item.id)}>
                        {item.full_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-medium text-muted-foreground">Budget and location</div>
                <div className="grid grid-cols-2 gap-2">
                  {F("budget_min", "Budget min", "number")}
                  {F("budget_max", "Budget max", "number")}
                  {F("city", "City")}
                  {F("location", "Area / locality")}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-medium text-muted-foreground">Property preferences</div>
                <div className="grid grid-cols-2 gap-2">
                  {Choice("intent", "Requirement", ["Rent", "Buy"])}
                  {Choice("segment", "Segment", ["Residential", "Commercial", "Plot / Land", "Other"])}
                  {Choice("property_type", "Property type", ["Apartment", "Flat", "Room", "PG", "Studio", "Villa", "Plot", "Office", "Shop"])}
                  {Choice("furnishing", "Furnishing", ["Furnished", "Semi furnished", "Unfurnished"])}
                  {F("bhk", "BHK", "number")}
                  {F("size_min", "Minimum sqft", "number")}
                  {Choice("possession", "Possession", ["Ready to move", "Under construction", "Immediate", "Flexible"])}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-medium text-muted-foreground">Tenant and move-in preferences</div>
                <div className="grid grid-cols-2 gap-2">
                  {Choice("occupant_type", "Occupant", ["Family", "Bachelor", "Company", "Other"])}
                  {Choice("pets", "Pets", ["Yes", "No"])}
                  {F("move_in_date", "Move-in date", "date")}
                  {F("timeline_days", "Required within (days)", "number")}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3">
                <span className="text-xs text-muted-foreground">Only entered preferences are scored.</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setReq(blank);
                    setLeadId("");
                    setPicked([]);
                  }}
                >
                  Clear criteria
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            <div className="flex flex-wrap gap-2 items-center">
              <div className="text-sm text-muted-foreground">
                {propertyResults.length} available properties ranked by match
              </div>
              <Button
                size="sm"
                onClick={shareProperties}
                disabled={!picked.length}
                className="ml-auto"
              >
                <MessageCircle className="h-3 w-3 mr-1" />
                Share {picked.length || ""} on WhatsApp
              </Button>
            </div>

            {propertyResults.length === 0 ? (
              <Card>
                <CardContent className="p-6 text-sm text-muted-foreground text-center">
                  No available properties found. Try broadening the criteria or add an available listing.
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {propertyResults.map(({ u, score, checks }: any) => (
                  <Card key={u.id} className={picked.includes(u.id) ? "ring-2 ring-primary" : ""}>
                    <CardContent className="p-3 space-y-2">
                      <div className="flex items-start gap-2">
                        <Checkbox
                          checked={picked.includes(u.id)}
                          onCheckedChange={(value) =>
                            setPicked(value
                              ? [...picked, u.id]
                              : picked.filter((id) => id !== u.id)
                            )
                          }
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-medium truncate">{u.title}</div>
                          <div className="text-xs text-muted-foreground">
                            {[u.city, u.location].filter(Boolean).join(" · ") || "Location not specified"}
                          </div>
                        </div>
                        <Badge variant={score >= 80 ? "default" : "outline"}>{score}%</Badge>
                      </div>
                      <div className="text-xs">
                        {[
                          u.property_type,
                          u.bhk && `${u.bhk} BHK`,
                          (u.super_area || u.area_sqft) && `${u.super_area || u.area_sqft} sqft`,
                          u.furnishing,
                        ].filter(Boolean).join(" · ")}
                      </div>
                      <div className="font-semibold">{cr(u.price)}</div>
                      <div className="flex flex-wrap gap-1">
                        {checks.map((check: any) => (
                          <Badge
                            key={check.label}
                            variant="outline"
                            className={check.ok ? "text-emerald-600 border-emerald-300" : "text-muted-foreground"}
                          >
                            {check.ok
                              ? <Check className="h-3 w-3 mr-0.5" />
                              : <X className="h-3 w-3 mr-0.5" />}
                            {check.label}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <Card className="max-w-2xl">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Building2 className="h-4 w-4" /> Select a property
              </CardTitle>
              <CardDescription>
                Find leads whose saved requirements fit this available listing.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Select
                value={propertyId}
                onValueChange={(value) => setPropertyId(value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose an available property" />
                </SelectTrigger>
                <SelectContent>
                  {availableUnits.map((unit: MatchRecord) => (
                    <SelectItem key={unit.id} value={String(unit.id)}>
                      {unit.title} — {[unit.city, unit.location].filter(Boolean).join(" · ")} — {cr(unit.price)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedProperty && (
                <div className="mt-3 rounded-md border p-3 space-y-1">
                  <div className="font-medium">{selectedProperty.title}</div>
                  <div className="text-xs text-muted-foreground">
                    {[selectedProperty.city, selectedProperty.location].filter(Boolean).join(" · ")}
                  </div>
                  <div className="text-sm">
                    {[
                      selectedProperty.property_type,
                      selectedProperty.bhk && `${selectedProperty.bhk} BHK`,
                      selectedProperty.furnishing,
                    ].filter(Boolean).join(" · ")}
                    {selectedProperty.price != null ? ` · ${cr(selectedProperty.price)}` : ""}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {selectedProperty && (
            <>
              <div className="text-sm text-muted-foreground">
                {leadResults.length} leads with matching saved requirements
              </div>

              {leadResults.length === 0 ? (
                <Card>
                  <CardContent className="p-6 text-sm text-muted-foreground text-center">
                    No leads currently have saved requirements that match this property.
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-3 md:grid-cols-2">
                  {leadResults.map(({ client, score, checks }: any) => (
                    <Card key={client.id}>
                      <CardContent className="p-3 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="font-medium truncate">{client.full_name}</div>
                            <div className="text-xs text-muted-foreground">
                              {[client.preferred_city, client.preferred_location]
                                .filter(Boolean).join(" · ") || "Location not specified"}
                            </div>
                          </div>
                          <Badge variant={score >= 80 ? "default" : "outline"}>{score}%</Badge>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {[
                            client.budget_min || client.budget_max
                              ? `${client.budget_min ? cr(client.budget_min) : "Any"} – ${client.budget_max ? cr(client.budget_max) : "Any"}`
                              : null,
                            client.bhk ? `${client.bhk} BHK` : null,
                            client.size_min ? `Min ${client.size_min} sqft` : null,
                            client.intent,
                            client.segment,
                          ].filter(Boolean).join(" · ") || "Requirement details are limited"}
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {checks.map((check: any) => (
                            <Badge
                              key={check.label}
                              variant="outline"
                              className={check.ok ? "text-emerald-600 border-emerald-300" : "text-muted-foreground"}
                            >
                              {check.ok
                                ? <Check className="h-3 w-3 mr-0.5" />
                                : <X className="h-3 w-3 mr-0.5" />}
                              {check.label}
                            </Badge>
                          ))}
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          className="w-full"
                          onClick={() => sharePropertyToLead(client)}
                          disabled={!client.whatsapp && !client.phone}
                        >
                          <MessageCircle className="h-3 w-3 mr-1" />
                          Share property on WhatsApp
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
