
import { defineRoute, Link, notFound } from "@/lib/router-compat";
import { SiteShell } from "@/components/site-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Sparkles,
} from "lucide-react";
import * as LucideIcons from "lucide-react";

import { getSubIndustry } from "@/lib/industry-taxonomy";
import { PRODUCTS } from "@/lib/products";
import { INDUSTRY_PACKS } from "@/lib/industry-packs";
import { buildRouteMeta, breadcrumbJsonLd, absoluteUrl } from "@/lib/seo";

// Financial Services
import FintechContent from "@/pages/industries/FintechContent";
import LendingNBFCContent from "@/pages/industries/LendingNBFCContent";
import BankingContent from "@/pages/industries/BankingContent";
import InsuranceContent from "@/pages/industries/InsuranceContent";
import WealthInvestmentContent from "@/pages/industries/WealthInvestmentContent";
import BrokingContent from "@/pages/industries/BrokingContent";
import PaymentsContent from "@/pages/industries/PaymentsContent";

// Property
import RealEstateContent from "@/pages/industries/RealEstateContent";
import ConstructionContent from "@/pages/industries/ConstructionContent";
import PropertyManagementContent from "@/pages/industries/PropertyManagementContent";

// Commerce
import RetailContent from "@/pages/industries/RetailContent";
import EcommerceContent from "@/pages/industries/EcommerceContent";
import ConsumerGoodsContent from "@/pages/industries/ConsumerGoodsContent";
import DistributionContent from "@/pages/industries/DistributionContent";

// Mobility and Supply Chain
import LogisticsContent from "@/pages/industries/LogisticsContent";
import TransportationContent from "@/pages/industries/TransportationContent";
import AutomotiveContent from "@/pages/industries/AutomotiveContent";
import TravelHospitalityContent from "@/pages/industries/TravelHospitalityContent";

// Healthcare
import HospitalsContent from "@/pages/industries/HospitalsContent";
import ClinicsContent from "@/pages/industries/ClinicsContent";
import DiagnosticsContent from "@/pages/industries/DiagnosticsContent";
import HealthTechContent from "@/pages/industries/HealthTechContent";

// Education
import HigherEducationContent from "@/pages/industries/HigherEducationContent";
import EdTechContent from "@/pages/industries/EdTechContent";
import CoachingContent from "@/pages/industries/CoachingContent";
import CareerTrainingContent from "@/pages/industries/CareerTrainingContent";

// Industrial
import ManufacturingContent from "@/pages/industries/ManufacturingContent";
import EnergyContent from "@/pages/industries/EnergyContent";
import EngineeringContent from "@/pages/industries/EngineeringContent";
import B2BServicesContent from "@/pages/industries/B2BServicesContent";

// Professional Services
import ConsultingContent from "@/pages/industries/ConsultingContent";
import AgenciesContent from "@/pages/industries/AgenciesContent";
import LegalContent from "@/pages/industries/LegalContent";
import ITServicesContent from "@/pages/industries/ITServicesContent";
import StaffingContent from "@/pages/industries/StaffingContent";

const INDUSTRY_CONTENT = {
  // Financial Services
  "financial-services/fintech": FintechContent,
  "financial-services/lending": LendingNBFCContent,
  "financial-services/banking": BankingContent,
  "financial-services/insurance": InsuranceContent,
  "financial-services/wealth-investment": WealthInvestmentContent,
  "financial-services/broking": BrokingContent,
  "financial-services/payments": PaymentsContent,

  // Property
  "property/real-estate": RealEstateContent,
  "property/construction": ConstructionContent,
  "property/property-management": PropertyManagementContent,

  // Commerce
  "commerce/retail": RetailContent,
  "commerce/ecommerce": EcommerceContent,
  "commerce/consumer-goods": ConsumerGoodsContent,
  "commerce/distribution": DistributionContent,

  // Mobility and Supply Chain
  "mobility-supply-chain/logistics": LogisticsContent,
  "mobility-supply-chain/transportation": TransportationContent,
  "mobility-supply-chain/automotive": AutomotiveContent,
  "mobility-supply-chain/travel-hospitality": TravelHospitalityContent,

  // Healthcare
  "healthcare/hospitals": HospitalsContent,
  "healthcare/clinics": ClinicsContent,
  "healthcare/diagnostics": DiagnosticsContent,
  "healthcare/healthtech": HealthTechContent,

  // Education
  "education/higher-education": HigherEducationContent,
  "education/edtech": EdTechContent,
  "education/coaching": CoachingContent,
  "education/career-training": CareerTrainingContent,

  // Industrial
  "industrial/manufacturing": ManufacturingContent,
  "industrial/energy": EnergyContent,
  "industrial/engineering": EngineeringContent,
  "industrial/b2b-services": B2BServicesContent,

  // Professional Services
  "professional-services/consulting": ConsultingContent,
  "professional-services/agencies": AgenciesContent,
  "professional-services/legal": LegalContent,
  "professional-services/it-services": ITServicesContent,
  "professional-services/staffing": StaffingContent,
};

export const Route = defineRoute("/industries/$group/$slug")({
  loader: ({ params }) => {
    const found = getSubIndustry(params.group, params.slug);

    if (!found) {
      throw notFound();
    }

    return found;
  },

  head: ({ loaderData, params }) => {
    const path = `/industries/${params.group}/${params.slug}`;
    const sub = loaderData?.sub;

    if (!sub) {
      return buildRouteMeta({
        path,
        title: "Industry not found — DigiCRM AI",
        description: "This industry pack isn't available.",
        noindex: true,
      });
    }

    const title = `${sub.name} CRM — ${sub.tagline} | DigiCRM AI`;

    return buildRouteMeta({
      path,
      title,
      description: sub.description,
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          {
            name: loaderData!.group.name,
            path: `/industries/${params.group}`,
          },
          { name: sub.name, path },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "Product",
          name: `${sub.name} CRM by DigiCRM AI`,
          description: sub.description,
          url: absoluteUrl(path),
          brand: {
            "@type": "Brand",
            name: "DigiCRM AI",
          },
        },
      ],
    });
  },

  component: SubIndustryPage,

  notFoundComponent: () => (
    <SiteShell>
      <div className="max-w-2xl mx-auto py-24 px-6 text-center">
        <h1 className="text-3xl font-bold">
          Industry pack not found
        </h1>

        <Button asChild className="mt-6">
          <Link to="/industries">Browse industries</Link>
        </Button>
      </div>
    </SiteShell>
  ),
});

function SubIndustryPage() {
  const { group, sub } = Route.useLoaderData();

  const Icon =
    (LucideIcons as unknown as Record<string, typeof Sparkles>)[group.icon] ??
    Sparkles;

  const siblings = group.children.filter(
    (child) => child.slug !== sub.slug,
  );

  const hasPack = INDUSTRY_PACKS.some(
    (pack) => pack.group === group.slug && pack.slug === sub.slug,
  );

  const Content =
    INDUSTRY_CONTENT[
      `${group.slug}/${sub.slug}` as keyof typeof INDUSTRY_CONTENT
    ];

  return (
    <SiteShell>
      {/* EXISTING INDUSTRY HERO */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{ background: group.gradient }}
        />

        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-16">
          <div className="text-sm text-muted-foreground flex items-center gap-2">
            <Link to="/industries" className="hover:text-foreground">
              Industries
            </Link>

            <span>/</span>

            <Link
              to="/industries/$group"
              params={{ group: group.slug }}
              className="hover:text-foreground"
            >
              {group.name}
            </Link>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div
              className="h-14 w-14 rounded-2xl flex items-center justify-center text-white shadow-lg"
              style={{ background: group.gradient }}
            >
              <Icon className="h-7 w-7" />
            </div>

            {sub.live ? (
              <Badge variant="secondary">Live workspace</Badge>
            ) : (
              <Badge variant="outline">Industry pack</Badge>
            )}
          </div>

          <h1
            className="mt-6 text-4xl md:text-5xl font-bold tracking-tight max-w-3xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {sub.name} CRM —{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: group.gradient }}
            >
              {sub.tagline}
            </span>
          </h1>

          <p className="mt-5 text-lg text-muted-foreground max-w-3xl">
            {sub.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/auth">
                Start free trial
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>

            {sub.live && sub.liveHref === "/fintech" && (
              <Button asChild size="lg" variant="outline">
                <Link to="/fintech">Open the live workspace</Link>
              </Button>
            )}

            {sub.live && sub.liveHref === "/realestate" && (
              <Button asChild size="lg" variant="outline">
                <Link to="/realestate">Open the live workspace</Link>
              </Button>
            )}

            {sub.live && sub.liveHref === "/it" && (
              <Button asChild size="lg" variant="outline">
                <Link to="/it">Open the live workspace</Link>
              </Button>
            )}

            {hasPack && (
              <>
                <Button asChild size="lg" variant="outline">
                  <Link
                    to="/packs/$group/$slug"
                    params={{
                      group: group.slug,
                      slug: sub.slug,
                    }}
                  >
                    Open the pack workspace
                  </Link>
                </Button>

                <Button asChild size="lg" variant="outline">
                  <Link
                    to="/portal/apply/$group/$slug"
                    params={{
                      group: group.slug,
                      slug: sub.slug,
                    }}
                  >
                    Apply in the client portal
                  </Link>
                </Button>
              </>
            )}

            <Button asChild size="lg" variant="ghost">
              <Link to="/contact">Talk to us</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* DETAILED INDUSTRY CONTENT */}
      {Content ? (
        <Content />
      ) : (
        <section className="max-w-6xl mx-auto px-6 py-14">
          <p className="text-muted-foreground">
            Industry content is not connected for this page yet.
          </p>
        </section>
      )}

      {/* EXISTING SIBLING INDUSTRIES */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <h2
          className="text-xl font-bold mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          More in {group.name}
        </h2>

        <div className="flex flex-wrap gap-2">
          {siblings.map((child) => (
            <Link
              key={child.slug}
              to="/industries/$group/$slug"
              params={{
                group: group.slug,
                slug: child.slug,
              }}
              className="rounded-full border px-4 py-1.5 text-sm hover:border-primary hover:text-primary transition-colors"
            >
              {child.name}
            </Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
