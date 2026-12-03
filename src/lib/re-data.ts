/**
 * Real Estate CRM — shared frontend utilities.
 *
 * Provides currency formatters, WhatsApp link builder, a typed config fetcher,
 * and the client-side property matching score.
 */

export interface ReConfig {
  deal_stages: string[];
  lead_sources: string[];
  lead_temperatures: string[];
  lead_statuses: string[];
  lost_reasons: string[];
  followup_kinds: string[];
  intents: string[];
  segments: string[];
  purposes: string[];
  property_types: string[];
  property_statuses: string[];
  inventory_statuses: string[];
  construction_statuses: string[];
  furnishing: string[];
  facings: string[];
  listing_types: string[];
  visit_statuses: string[];
  payment_statuses: string[];
  document_statuses: string[];
  document_types: string[];
  kyc_statuses: string[];
  loan_statuses: string[];
  commission_statuses: string[];
}

// ---------------------------------------------------------------------------
// FORMATTERS
// ---------------------------------------------------------------------------
export const inr = (n: number | string | null | undefined): string => {
  const v = Number(n ?? 0);
  return "₹" + v.toLocaleString("en-IN", { maximumFractionDigits: 0 });
};

export const cr = (n: number | string | null | undefined): string => {
  const v = Number(n ?? 0);
  if (v >= 1e7) return `₹${(v / 1e7).toFixed(2)} Cr`;
  if (v >= 1e5) return `₹${(v / 1e5).toFixed(2)} L`;
  return inr(v);
};

export const fmt = (n: number): string => {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
  return String(n);
};

export const today = (): string => new Date().toISOString().slice(0, 10);

// ---------------------------------------------------------------------------
// WHATSAPP
// ---------------------------------------------------------------------------
export const waLink = (phone: string | null | undefined, message: string): string => {
  const clean = (phone || "").replace(/\D/g, "");
  const withCountry = clean.startsWith("91") ? clean : `91${clean}`;
  return `https://wa.me/${withCountry}?text=${encodeURIComponent(message)}`;
};

// ---------------------------------------------------------------------------
// STATUS TONES
// ---------------------------------------------------------------------------
export const TEMP_TONE: Record<string, string> = {
  Hot: "bg-red-100 text-red-700 border-red-200",
  Warm: "bg-amber-100 text-amber-700 border-amber-200",
  Cold: "bg-gray-100 text-gray-700 border-gray-200",
};

export const INV_TONE: Record<string, string> = {
  Available: "border-emerald-300 bg-emerald-50",
  Hold: "border-amber-300 bg-amber-50",
  "Token Received": "border-blue-300 bg-blue-50",
  Booked: "border-purple-300 bg-purple-50",
  Sold: "border-gray-300 bg-gray-100",
};

// ---------------------------------------------------------------------------
// MATCH SCORE
// ---------------------------------------------------------------------------
export interface MatchReq {
  budget_min?: number | null;
  budget_max?: number | null;
  city?: string | null;
  location?: string | null;
  bhk?: number | null;
  size_min?: number | null;
  possession?: string | null;
  intent?: string | null;
  segment?: string | null;
  property_type?: string | null;
  furnishing?: string | null;
  occupant_type?: string | null;
  pets?: string | boolean | null;
  move_in_date?: string | null;
  timeline_days?: number | null;
}

export interface MatchUnit {
  price: number;
  city?: string | null;
  location?: string | null;
  bhk?: number | null;
  super_area?: number | null;
  area_sqft?: number | null;
  construction_status?: string | null;
  possession_date?: string | null;
  property_type?: string | null;
  listing_type?: string | null;
  furnishing?: string | null;
  availability_date?: string | null;
  allowed_tenant_type?: string | null;
  allows_pets?: boolean | null;
  allows_non_veg?: boolean | null;
  custom_fields?: Record<string, any> | null;
}

const cleanText = (value: unknown): string =>
  String(value ?? "").trim().toLowerCase().replace(/[\s_-]+/g, " ");

const asBoolean = (value: unknown): boolean | null => {
  if (typeof value === "boolean") return value;
  const normalized = cleanText(value);
  if (["yes", "true", "1", "allowed", "permitted"].includes(normalized)) return true;
  if (["no", "false", "0", "not allowed", "not permitted"].includes(normalized)) return false;
  return null;
};

const sameCategory = (left: unknown, right: unknown): boolean => {
  const a = cleanText(left);
  const b = cleanText(right);
  if (!a || !b) return false;
  if (a === b) return true;
  const aliases: Record<string, string[]> = {
    rent: ["rent", "rental", "lease"],
    buy: ["buy", "sale", "resale", "purchase"],
    residential: ["residential", "flat", "apartment", "house", "villa", "builder floor", "pg", "room"],
    commercial: ["commercial", "office", "shop", "retail", "warehouse"],
    furnished: ["furnished", "fully furnished"],
    "semi furnished": ["semi furnished", "semi-furnished"],
    unfurnished: ["unfurnished", "bare shell"],
  };
  for (const values of Object.values(aliases)) {
    if (values.includes(a) && values.includes(b)) return true;
  }
  return false;
};

export function matchScore(req: MatchReq, unit: MatchUnit) {
  const checks: { label: string; ok: boolean }[] = [];
  let score = 0;
  let total = 0;

  const push = (label: string, ok: boolean, weight = 1) => {
    checks.push({ label, ok });
    total += weight;
    if (ok) score += weight;
  };

  const fields = unit.custom_fields ?? {};

  if (req.budget_min != null || req.budget_max != null) {
    const price = Number(unit.price || 0);
    const minOk = req.budget_min == null || price >= req.budget_min;
    const maxOk = req.budget_max == null || price <= req.budget_max;
    push("Budget", minOk && maxOk, 3);
  }
  if (req.city) push("City", cleanText(unit.city) === cleanText(req.city), 2);
  if (req.location) {
    const wanted = cleanText(req.location);
    const actual = cleanText(unit.location);
    push("Location", !!actual && (actual.includes(wanted) || wanted.includes(actual)), 1);
  }
  if (req.bhk != null) push("BHK", Number(unit.bhk || 0) === req.bhk, 2);

  if (req.size_min != null) {
    const area = Number(unit.super_area || unit.area_sqft || 0);
    push("Size", area >= req.size_min, 1);
  }

  if (req.possession) {
    const wanted = cleanText(req.possession);
    const construction = cleanText(unit.construction_status);
    const date = cleanText(unit.possession_date);
    const ready = ["ready to move", "ready", "completed", "immediate"].includes(wanted)
      ? ["ready to move", "ready", "completed", "ready possession"].includes(construction)
      : construction.includes(wanted) || date.includes(wanted);
    push("Possession", ready, 1);
  }

  if (req.intent) {
    const actualIntent = unit.listing_type ?? fields.listing_type ?? fields.intent;
    if (actualIntent) push("Rent / Buy", sameCategory(req.intent, actualIntent), 3);
  }

  if (req.segment) {
    const actualSegment = fields.segment ?? fields.property_segment ?? unit.property_type;
    if (actualSegment) push("Segment", sameCategory(req.segment, actualSegment), 1);
  }

  if (req.property_type) {
    const actualType = unit.property_type ?? fields.property_type;
    if (actualType) push("Property type", sameCategory(req.property_type, actualType), 2);
  }

  if (req.furnishing) {
    const actualFurnishing = unit.furnishing ?? fields.furnishing;
    if (actualFurnishing) push("Furnishing", sameCategory(req.furnishing, actualFurnishing), 1);
  }

  if (req.occupant_type) {
    const allowed = unit.allowed_tenant_type ?? fields.allowed_tenant_type ?? fields.preferred_tenant_type;
    if (allowed) {
      const allowedValues = String(allowed).split(/[,;/]/).map(cleanText).filter(Boolean);
      const wanted = cleanText(req.occupant_type);
      push("Occupant", allowedValues.includes("any") || allowedValues.includes("all") || allowedValues.includes(wanted), 2);
    }
  }

  if (req.pets != null && req.pets !== "") {
    const allowsPets = asBoolean(unit.allows_pets ?? fields.allows_pets ?? fields.pets_allowed);
    if (allowsPets !== null) {
      const needsPets = asBoolean(req.pets) ?? cleanText(req.pets) === "yes";
      push("Pets", !needsPets || allowsPets, 1);
    }
  }

  if (req.move_in_date || req.timeline_days != null) {
    const availableOn = unit.availability_date ?? unit.possession_date ?? fields.available_from;
    if (availableOn) {
      const target = req.move_in_date ? new Date(req.move_in_date) : null;
      const available = new Date(availableOn);
      if (!Number.isNaN(available.getTime())) {
        let withinWindow = true;
        if (target && !Number.isNaN(target.getTime())) {
          withinWindow = available.getTime() <= target.getTime();
        } else if (req.timeline_days != null) {
          const latest = new Date();
          latest.setDate(latest.getDate() + req.timeline_days);
          withinWindow = available.getTime() <= latest.getTime();
        }
        push("Move-in", withinWindow, 1);
      }
    }
  }

  const pct = total ? Math.round((score / total) * 100) : 0;
  return { score: pct, checks };
}
