
import { useState } from "react";

/* -------------------------------------------------------------------------- */
/*                               Type Definitions                             */
/* -------------------------------------------------------------------------- */

export interface ProductFeature {
  title: string;
  description: string;
  label?: string;
}

export interface ProductBenefit {
  title: string;
  description: string;
}

export interface ProductStep {
  title: string;
  description: string;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface ProductTextSection {
  type: "text";
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  paragraphs?: string[];
}

export interface ProductFeaturesSection {
  type: "features";
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  items: ProductFeature[];
}

export interface ProductBenefitsSection {
  type: "benefits";
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  items: ProductBenefit[];
}

export interface ProductStepsSection {
  type: "steps";
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  items: ProductStep[];
}

export interface ProductIndustriesSection {
  type: "industries";
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  items: string[];
}

export interface ProductFAQSection {
  type: "faq";
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  items: ProductFAQ[];
}

export interface ProductCTASection {
  type: "cta";
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export type ProductContentSection =
  | ProductTextSection
  | ProductFeaturesSection
  | ProductBenefitsSection
  | ProductStepsSection
  | ProductIndustriesSection
  | ProductFAQSection
  | ProductCTASection;

interface ProductContentRendererProps {
  sections: ProductContentSection[];
}

/* -------------------------------------------------------------------------- */
/*                             Shared UI Components                           */
/* -------------------------------------------------------------------------- */

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
          {eyebrow}
        </p>
      )}

      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

interface SectionWrapperProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
}

function SectionWrapper({
  id,
  children,
  className = "",
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`py-16 sm:py-20 ${className}`}
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Text Section                                  */
/* -------------------------------------------------------------------------- */

function TextSection({
  section,
}: {
  section: ProductTextSection;
}) {
  return (
    <SectionWrapper id={section.id}>
      <SectionHeader
        eyebrow={section.eyebrow}
        title={section.title}
        description={section.description}
      />

      {section.paragraphs && section.paragraphs.length > 0 && (
        <div className="mx-auto max-w-4xl space-y-5">
          {section.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-base leading-8 text-muted-foreground"
            >
              {paragraph}
            </p>
          ))}
        </div>
      )}
    </SectionWrapper>
  );
}

/* -------------------------------------------------------------------------- */
/*                             Features Section                               */
/* -------------------------------------------------------------------------- */

function FeaturesSection({
  section,
}: {
  section: ProductFeaturesSection;
}) {
  return (
    <SectionWrapper id={section.id}>
      <SectionHeader
        eyebrow={section.eyebrow}
        title={section.title}
        description={section.description}
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {section.items.map((feature, index) => (
          <article
            key={`${feature.title}-${index}`}
            className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
          >
            {feature.label && (
              <span className="mb-4 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {feature.label}
              </span>
            )}

            <h3 className="text-lg font-semibold text-foreground">
              {feature.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              {feature.description}
            </p>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}

/* -------------------------------------------------------------------------- */
/*                             Benefits Section                               */
/* -------------------------------------------------------------------------- */

function BenefitsSection({
  section,
}: {
  section: ProductBenefitsSection;
}) {
  return (
    <SectionWrapper id={section.id}>
      <SectionHeader
        eyebrow={section.eyebrow}
        title={section.title}
        description={section.description}
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {section.items.map((benefit, index) => (
          <article
            key={`${benefit.title}-${index}`}
            className="flex gap-4 rounded-2xl border border-border bg-card p-6"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
              {index + 1}
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground">
                {benefit.title}
              </h3>

              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Steps Section                                 */
/* -------------------------------------------------------------------------- */

function StepsSection({
  section,
}: {
  section: ProductStepsSection;
}) {
  return (
    <SectionWrapper id={section.id}>
      <SectionHeader
        eyebrow={section.eyebrow}
        title={section.title}
        description={section.description}
      />

      <div className="mx-auto max-w-4xl">
        <div className="space-y-6">
          {section.items.map((step, index) => (
            <div
              key={`${step.title}-${index}`}
              className="flex gap-5 rounded-2xl border border-border bg-card p-6"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

/* -------------------------------------------------------------------------- */
/*                           Industries Section                               */
/* -------------------------------------------------------------------------- */

function IndustriesSection({
  section,
}: {
  section: ProductIndustriesSection;
}) {
  return (
    <SectionWrapper id={section.id}>
      <SectionHeader
        eyebrow={section.eyebrow}
        title={section.title}
        description={section.description}
      />

      <div className="flex flex-wrap justify-center gap-3">
        {section.items.map((industry, index) => (
          <span
            key={`${industry}-${index}`}
            className="rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground"
          >
            {industry}
          </span>
        ))}
      </div>
    </SectionWrapper>
  );
}

/* -------------------------------------------------------------------------- */
/*                              FAQ Section                                   */
/* -------------------------------------------------------------------------- */

function FAQSection({
  section,
}: {
  section: ProductFAQSection;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <SectionWrapper id={section.id}>
      <SectionHeader
        eyebrow={section.eyebrow}
        title={section.title}
        description={section.description}
      />

      <div className="mx-auto max-w-3xl divide-y divide-border rounded-2xl border border-border bg-card px-6">
        {section.items.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div key={`${faq.question}-${index}`}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() =>
                  setOpenIndex(isOpen ? null : index)
                }
                className="flex w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span className="text-base font-semibold text-foreground">
                  {faq.question}
                </span>

                <span
                  aria-hidden="true"
                  className={`shrink-0 text-xl text-muted-foreground transition-transform ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>

              {isOpen && (
                <div className="pb-5 pr-8">
                  <p className="text-sm leading-7 text-muted-foreground">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}

/* -------------------------------------------------------------------------- */
/*                               CTA Section                                  */
/* -------------------------------------------------------------------------- */

function CTASection({
  section,
}: {
  section: ProductCTASection;
}) {
  return (
    <SectionWrapper id={section.id}>
      <div className="rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12 sm:py-16">
        {section.eyebrow && (
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider opacity-80">
            {section.eyebrow}
          </p>
        )}

        <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
          {section.title}
        </h2>

        {section.description && (
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 opacity-85">
            {section.description}
          </p>
        )}

        {(section.primaryLabel || section.secondaryLabel) && (
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {section.primaryLabel && section.primaryHref && (
              <a
                href={section.primaryHref}
                className="inline-flex items-center justify-center rounded-lg bg-background px-6 py-3 text-sm font-semibold text-foreground transition-opacity hover:opacity-90"
              >
                {section.primaryLabel}
              </a>
            )}

            {section.secondaryLabel && section.secondaryHref && (
              <a
                href={section.secondaryHref}
                className="inline-flex items-center justify-center rounded-lg border border-primary-foreground/40 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                {section.secondaryLabel}
              </a>
            )}
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}

/* -------------------------------------------------------------------------- */
/*                         Main Content Renderer                              */
/* -------------------------------------------------------------------------- */

export default function ProductContentRenderer({
  sections,
}: ProductContentRendererProps) {
  return (
    <div className="product-content-renderer">
      {sections.map((section, index) => {
        const key = section.id ?? `${section.type}-${index}`;

        switch (section.type) {
          case "text":
            return <TextSection key={key} section={section} />;

          case "features":
            return <FeaturesSection key={key} section={section} />;

          case "benefits":
            return <BenefitsSection key={key} section={section} />;

          case "steps":
            return <StepsSection key={key} section={section} />;

          case "industries":
            return <IndustriesSection key={key} section={section} />;

          case "faq":
            return <FAQSection key={key} section={section} />;

          case "cta":
            return <CTASection key={key} section={section} />;

          default:
            return null;
        }
      })}
    </div>
  );
}
