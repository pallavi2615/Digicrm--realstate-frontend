
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "payments-overview",
    eyebrow: "Financial Services",
    title:
      "Payments CRM Software: Merchant Acquisition, KYB and Transaction Activation",
    paragraphs: [
      "Payments businesses need to manage merchant acquisition, verification, underwriting, onboarding and transaction activation across multiple sales and partner channels. Acquiring a merchant is only one part of the process. Businesses also need to track KYB and bank verification, monitor underwriting progress, complete onboarding and move merchants towards go-live and active transactions.",
      "DigiCRM AI for Payments is an industry-configured CRM workspace designed to organise this merchant lifecycle. It brings merchant acquisition, KYB, bank verification, onboarding and transaction activation into a structured pipeline.",
      "The solution is designed for payments teams that acquire merchants through direct sales and partner channels. Its configured pipeline follows seven stages: Lead, Qualified, KYB, Underwriting, Onboarded, Go-Live and Transacting.",
      "This structure separates initial merchant acquisition from qualification, verification, underwriting and operational activation. It also gives teams a defined stage for tracking when an onboarded merchant goes live and begins transacting.",
      "The workspace includes dedicated objects for Leads, Merchants, Partners, Products, KYB, Documents and Tickets. These provide areas for organising prospective merchants, merchant records, partner relationships, product information, verification-related records, documents and service requests.",
      "DigiCRM AI includes two specialised AI agents in its Payments industry pack: a KYB Agent and an Activation Agent. The dashboard tracks four industry-specific KPIs: Merchants Onboarded, Time to Go-Live, Activation Rate and GTV per Merchant.",
      "The platform also includes a client portal for documents, approvals, invoices and payments. Its wider verification product, DigiVerify, covers GST, Udyam, PAN and bank penny-drop checks.",
    ],
  },
  {
    type: "features",
    id: "payments-at-a-glance",
    eyebrow: "Industry at a Glance",
    title: "Payments CRM at a Glance",
    items: [
      {
        title: "Industry",
        description: "Payments and Payment Services.",
      },
      {
        title: "Solution",
        description: "DigiCRM AI Payments CRM.",
      },
      {
        title: "Primary Focus",
        description:
          "Merchant acquisition, KYB, bank verification, onboarding and transaction activation.",
      },
      {
        title: "Core Capabilities",
        description:
          "Merchant lead management, partner-channel tracking, KYB, bank verification and go-live monitoring.",
      },
      {
        title: "Pipeline Stages",
        description:
          "Lead, Qualified, KYB, Underwriting, Onboarded, Go-Live and Transacting.",
      },
      {
        title: "Workspace Objects",
        description:
          "Leads, Merchants, Partners, Products, KYB, Documents and Tickets.",
      },
      {
        title: "Dashboard KPIs",
        description:
          "Merchants Onboarded, Time to Go-Live, Activation Rate and GTV per Merchant.",
      },
      {
        title: "AI Agents",
        description: "KYB Agent and Activation Agent.",
      },
      {
        title: "Client Portal",
        description: "Documents, approvals, invoices and payments.",
      },
      {
        title: "Verification Capabilities",
        description:
          "GST, Udyam, PAN and bank penny-drop checks through DigiVerify.",
      },
      {
        title: "Primary Users",
        description: "Sales Heads, Risk Teams and Partner Managers.",
      },
      {
        title: "Platform Components",
        description:
          "DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
  {
    type: "benefits",
    id: "why-payments-teams-choose-digicrm",
    eyebrow: "Why DigiCRM AI",
    title: "Why Payments Teams Choose DigiCRM AI",
    description:
      "A structured environment for managing merchant acquisition, verification, onboarding and transaction activation.",
    items: [
      {
        title: "Merchant Acquisition Management",
        description:
          "The Leads object and merchant-focused pipeline allow teams to organise prospective merchants and monitor their progress from initial lead entry to qualification. The pipeline supports acquisition across sales and partner channels.",
      },
      {
        title: "Merchant Qualification",
        description:
          "The Qualified stage separates prospective merchants that have progressed beyond initial lead entry from those still at the beginning of the acquisition process. It provides a defined milestone before KYB and underwriting.",
      },
      {
        title: "KYB and Bank Verification",
        description:
          "A dedicated KYB stage and KYB Agent support configured verification activities. DigiVerify covers GST, Udyam, PAN and bank penny-drop checks. Exact verification methods, data sources, provider connections and approval rules depend on the configured implementation.",
      },
      {
        title: "Underwriting Workflow Tracking",
        description:
          "The Underwriting stage provides a separate milestone between KYB and Onboarded. It distinguishes verification-related progress from underwriting and subsequent onboarding activity. Specific underwriting models, risk-scoring methods, approval criteria and automated decision-making capabilities are not specified.",
      },
      {
        title: "Merchant Onboarding and Go-Live Tracking",
        description:
          "Merchant onboarding and go-live are represented as separate stages. The Time to Go-Live KPI provides an additional measure of the time taken for merchants to reach the go-live stage.",
      },
      {
        title: "Transaction Activation",
        description:
          "The Transacting stage represents the final stage in the configured merchant pipeline. Activation Rate and GTV per Merchant provide visibility into merchant activation and transaction-related business performance.",
      },
      {
        title: "Partner-Channel Management",
        description:
          "The Payments industry pack supports merchant acquisition across sales and partner channels. The Partners object provides a dedicated workspace area for partner-related records, and Partner Managers are identified as a primary user group.",
      },
      {
        title: "AI Agents for KYB and Activation",
        description:
          "The KYB Agent supports configured activities associated with the KYB stage. The Activation Agent supports configured activities associated with merchant activation. Their exact tasks and actions depend on implementation.",
      },
      {
        title: "Client Portal for Documents and Payments",
        description:
          "The client portal provides Documents, Approvals, Invoices and Payments, creating an external workspace for client-facing interactions associated with the wider business process.",
      },
    ],
  },
  {
    type: "steps",
    id: "payments-pipeline",
    eyebrow: "Merchant Lifecycle",
    title: "The Payments Pipeline",
    description:
      "DigiCRM AI provides a seven-stage pipeline designed around merchant acquisition, verification, onboarding and transaction activation.",
    items: [
      {
        title: "Lead",
        description:
          "Organises prospective merchants entering the acquisition process.",
      },
      {
        title: "Qualified",
        description:
          "Identifies leads that have progressed to the qualification stage.",
      },
      {
        title: "KYB",
        description:
          "Represents the Know Your Business verification stage.",
      },
      {
        title: "Underwriting",
        description:
          "Provides a separate stage for underwriting-related progress.",
      },
      {
        title: "Onboarded",
        description:
          "Identifies merchants who have reached the onboarding milestone.",
      },
      {
        title: "Go-Live",
        description:
          "Tracks merchants that have reached the go-live stage.",
      },
      {
        title: "Transacting",
        description:
          "Represents merchants that have progressed to transaction activity.",
      },
    ],
  },
  {
    type: "text",
    id: "payments-pipeline-customisation",
    eyebrow: "Workspace Configuration",
    title: "Customising the Payments Pipeline",
    paragraphs: [
      "The seven stages are configured for payments businesses. Teams can rename, reorder or add stages through workspace settings.",
      "This allows businesses to adapt the pipeline to their merchant acquisition, KYB, underwriting, onboarding and activation processes.",
    ],
  },
  {
    type: "features",
    id: "payments-workspace-objects",
    eyebrow: "Workspace Structure",
    title: "Payments Workspace Objects",
    description:
      "The industry workspace includes seven objects for organising merchant acquisition and operational information.",
    items: [
      {
        title: "Leads",
        description:
          "Organises prospective merchants and their progress through the acquisition pipeline.",
      },
      {
        title: "Merchants",
        description: "Maintains merchant-related records.",
      },
      {
        title: "Partners",
        description:
          "Provides a dedicated area for partner-related information.",
      },
      {
        title: "Products",
        description: "Organises product-related records.",
      },
      {
        title: "KYB",
        description:
          "Provides a workspace area for business verification-related records.",
      },
      {
        title: "Documents",
        description:
          "Organises documents associated with the merchant lifecycle.",
      },
      {
        title: "Tickets",
        description: "Maintains service-related records and support requests.",
      },
    ],
  },
  {
    type: "features",
    id: "payments-merchant-acquisition",
    eyebrow: "Merchant Acquisition",
    title: "Merchant Acquisition and Lead Management",
    description:
      "Sales teams need to identify prospective merchants, qualify them and move suitable prospects into the verification and onboarding process.",
    items: [
      {
        title: "Lead Tracking",
        description:
          "The Leads object provides a workspace area for organising prospective merchants. The Lead stage represents the starting point of the configured acquisition process.",
      },
      {
        title: "Merchant Qualification",
        description:
          "The Qualified stage provides a distinct milestone for leads that have progressed beyond initial acquisition. This helps sales teams separate newly entered prospects from those that have reached the qualification stage.",
      },
      {
        title: "Sales and Partner Channels",
        description:
          "The Payments solution is designed to track merchant acquisition across sales and partner channels. The Partners object provides a dedicated area for partner-related records, while the pipeline offers a common structure for monitoring merchant progression.",
      },
      {
        title: "Merchant Records",
        description:
          "Once a prospect progresses through the acquisition process, the Merchants object provides a dedicated area for merchant-related information. This separates merchant records from the initial lead management stage.",
      },
    ],
  },
  {
    type: "features",
    id: "payments-kyb-verification",
    eyebrow: "Verification",
    title: "KYB and Bank Verification",
    description:
      "Know Your Business verification is an important stage in merchant onboarding. Payments businesses need to organise business verification and bank-related checks before progressing through their onboarding processes.",
    items: [
      {
        title: "KYB Stage Tracking",
        description:
          "The KYB stage follows the Qualified stage in the configured payments pipeline. It provides a defined point for tracking business verification-related progress before underwriting.",
      },
      {
        title: "GST Verification",
        description:
          "DigiVerify covers GST verification as one of its listed business verification capabilities.",
      },
      {
        title: "Udyam Verification",
        description:
          "Udyam verification is included in DigiVerify's listed verification capabilities.",
      },
      {
        title: "PAN Verification",
        description:
          "DigiVerify covers PAN verification as part of its wider verification capabilities.",
      },
      {
        title: "Bank Penny-Drop Checks",
        description:
          "DigiVerify also covers bank penny-drop checks. The exact verification methods, providers, data returned, response times and integration requirements depend on the configured implementation.",
      },
      {
        title: "KYB Agent",
        description:
          "The KYB Agent is a specialised AI agent included in the Payments industry pack. It supports configured activities associated with the KYB stage. Its specific instructions, tools, data access and permitted actions depend on workspace configuration.",
      },
      {
        title: "Documents and Verification Records",
        description:
          "The Payments workspace includes separate KYB and Documents objects, providing dedicated areas for organising verification-related and document-related records within the merchant lifecycle.",
      },
    ],
  },
  {
    type: "features",
    id: "payments-underwriting-onboarding",
    eyebrow: "Merchant Onboarding",
    title: "Underwriting and Merchant Onboarding",
    description:
      "After qualification and KYB, merchants progress to the Underwriting stage. DigiCRM AI keeps underwriting separate from the verification and onboarding milestones.",
    items: [
      {
        title: "Underwriting Stage",
        description:
          "Provides a defined point for tracking underwriting-related progress. This allows teams to distinguish between merchants undergoing KYB and those who have moved to underwriting. The industry page does not specify particular underwriting models, risk-scoring calculations, approval criteria or automated underwriting decisions.",
      },
      {
        title: "Onboarded Stage",
        description:
          "Represents the next milestone after underwriting. It helps teams identify merchants who have reached the onboarding stage and distinguish them from merchants who are still undergoing earlier checks.",
      },
      {
        title: "Managing Documents",
        description:
          "The Documents object provides a dedicated area for document-related records. The client portal also includes document access, approvals, invoices and payments. Exact document requirements, submission rules and approval processes depend on the configured onboarding workflow.",
      },
    ],
  },
  {
    type: "features",
    id: "payments-go-live-activation",
    eyebrow: "Transaction Activation",
    title: "Merchant Go-Live and Transaction Activation",
    description:
      "Merchant onboarding does not necessarily mean that a merchant has gone live or started transacting. DigiCRM AI separates these milestones into Onboarded, Go-Live and Transacting stages.",
    items: [
      {
        title: "Go-Live Tracking",
        description:
          "The Go-Live stage provides a dedicated point for tracking merchants that have reached go-live. The Time to Go-Live KPI helps teams monitor how long merchants take to reach this milestone.",
      },
      {
        title: "Transaction Activation",
        description:
          "The Transacting stage represents merchants that have progressed to transaction activity. This distinguishes merchants who have completed onboarding from those who have begun transacting.",
      },
      {
        title: "Activation Rate",
        description:
          "Activation Rate is one of the four dashboard KPIs included in the Payments industry pack. It provides a measure of merchant activation according to the workspace's configured reporting rules.",
      },
      {
        title: "GTV per Merchant",
        description:
          "GTV per Merchant stands for Gross Transaction Value per merchant. It provides a transaction-value measure at the merchant level. The exact calculation, reporting period and data source depend on the configured reporting setup.",
      },
    ],
  },
  {
    type: "features",
    id: "payments-ai-agents",
    eyebrow: "DigiAI",
    title: "AI Agents for Payments Businesses",
    description:
      "DigiCRM AI includes two specialised agents in its Payments industry pack.",
    items: [
      {
        title: "KYB Agent",
        description:
          "The KYB Agent supports configured activities associated with merchant business verification. It is relevant to the KYB stage of the payments pipeline and works within the permissions, instructions and tools configured for the workspace. It should not be assumed to independently approve merchants or make unrestricted risk and compliance decisions.",
      },
      {
        title: "Activation Agent",
        description:
          "The Activation Agent supports configured activities associated with moving merchants towards activation. It is relevant to the stages between onboarding, go-live and transacting. Its exact triggers, communication channels, tasks and permitted record updates depend on configuration.",
      },
      {
        title: "Approved Knowledge and Record Permissions",
        description:
          "Policy-related answers require published, approved knowledge. Record updates must remain within the permissions assigned to the agent. This allows businesses to configure AI-supported activities within their operational rules rather than treating agents as unrestricted decision-makers.",
      },
    ],
  },
  {
    type: "features",
    id: "payments-partner-management",
    eyebrow: "Channel Management",
    title: "Partner-Channel Management",
    description:
      "Payments businesses may acquire merchants through direct sales teams and external partners. DigiCRM AI's Payments industry pack explicitly supports acquisition across sales and partner channels.",
    items: [
      {
        title: "Partner Records",
        description:
          "The Partners object provides a dedicated workspace area for organising partner-related information alongside merchant and lead records.",
      },
      {
        title: "Partner Managers",
        description:
          "Partner Managers are identified as one of the primary user groups for the Payments industry pack. They can work within the broader merchant acquisition environment, with partner-related information organised separately from merchant records.",
      },
      {
        title: "Merchant Acquisition Across Channels",
        description:
          "The industry pipeline provides a common structure for tracking merchant progression across sales and partner channels. Exact partner assignment rules, commission structures, partner hierarchies and channel-specific reporting capabilities are not specified by the industry page.",
      },
    ],
  },
  {
    type: "features",
    id: "payments-client-portal",
    eyebrow: "DigiPortal",
    title: "Client Portal for Payments Businesses",
    description:
      "DigiCRM AI includes a client portal with four listed areas.",
    items: [
      {
        title: "Documents",
        description:
          "The portal provides a place for document-related interactions relevant to merchant onboarding and the wider document-related activities of a payments business.",
      },
      {
        title: "Approvals",
        description:
          "Approvals are included as a client portal capability. Exact approval stages, decision rules and authorised users depend on the configured process.",
      },
      {
        title: "Invoices",
        description:
          "The portal includes invoice-related functionality for client-facing interactions.",
      },
      {
        title: "Payments",
        description:
          "Payments are listed as a portal capability. This should not be interpreted as confirmation of automatic payment processing, settlement management, transaction execution or bank reconciliation. The exact payment workflow and external connections depend on configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "payments-dashboard-kpis",
    eyebrow: "Reports & Dashboards",
    title: "Reports and Dashboards for Payments Teams",
    description:
      "DigiCRM AI provides four dashboard KPIs designed for the Payments industry pack.",
    items: [
      {
        title: "Merchants Onboarded",
        description:
          "Provides visibility into merchant onboarding activity and helps teams monitor how many merchants reach the Onboarded stage.",
      },
      {
        title: "Time to Go-Live",
        description:
          "Measures the time taken for merchants to reach the go-live milestone. It provides an indicator of the progression between onboarding and go-live.",
      },
      {
        title: "Activation Rate",
        description:
          "Provides visibility into the proportion or rate of merchants reaching the configured activation milestone. The precise calculation depends on the workspace's reporting configuration.",
      },
      {
        title: "GTV per Merchant",
        description:
          "Tracks gross transaction value at the merchant level, providing a transaction-related view alongside acquisition and onboarding measures.",
      },
    ],
  },
  {
    type: "features",
    id: "payments-team-workflows",
    eyebrow: "Team Workflows",
    title: "How DigiCRM AI Supports Different Payments Teams",
    items: [
      {
        title: "Sales Heads",
        description:
          "Sales heads can use the merchant acquisition pipeline to monitor leads, qualification, KYB, underwriting and onboarding progression. The Merchants and Leads objects provide dedicated areas for organising prospect and merchant records.",
      },
      {
        title: "Risk Teams",
        description:
          "Risk teams are identified as one of the primary user groups. The KYB stage and KYB Agent support configured business verification activities. DigiVerify also provides GST, Udyam, PAN and bank penny-drop checks. Specific risk-scoring models, underwriting rules and approval authority are not defined by the industry page.",
      },
      {
        title: "Partner Managers",
        description:
          "Partner Managers can work with the Partners object and the merchant pipeline designed for acquisition across sales and partner channels. This supports the organisation of partner-related information alongside merchant acquisition activities.",
      },
    ],
  },
  {
    type: "features",
    id: "payments-product-suite",
    eyebrow: "DigiCRM AI Platform",
    title: "How the DigiCRM AI Product Suite Supports Payments",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. The Payments workspace combines the wider product suite with a merchant acquisition, verification and activation pipeline.",
    items: [
      {
        title: "DigiCRM",
        description:
          "Core CRM for managing leads, merchants, partners and acquisition pipelines.",
      },
      {
        title: "DigiMarketing",
        description:
          "Supports campaigns, customer journeys, segmentation, lead capture and attribution.",
      },
      {
        title: "DigiSales",
        description:
          "Supports field and inside-sales execution.",
      },
      {
        title: "DigiService",
        description:
          "Supports customer support, tickets, escalations and SLA management.",
      },
      {
        title: "DigiAI",
        description:
          "Provides AI assistants and specialised agents.",
      },
      {
        title: "DigiFlow",
        description:
          "Provides no-code workflow building with triggers, conditions, AI decisions, actions, approvals and branching.",
      },
      {
        title: "DigiVerify",
        description:
          "Provides verification capabilities, including GST, Udyam, PAN and bank penny-drop checks.",
      },
      {
        title: "DigiPortal",
        description:
          "Provides portals for customers, partners and dealers.",
      },
    ],
  },
  {
    type: "features",
    id: "payments-use-cases",
    eyebrow: "Practical Applications",
    title: "Payments CRM Use Cases",
    items: [
      {
        title: "Merchant Lead Management",
        description:
          "Organise prospective merchants through the Leads object and track their progress through Lead and Qualified stages.",
      },
      {
        title: "Merchant KYB",
        description:
          "The KYB stage provides a dedicated milestone for business verification-related activities.",
      },
      {
        title: "GST and PAN Verification",
        description:
          "DigiVerify covers GST and PAN verification as part of its wider verification capabilities.",
      },
      {
        title: "Udyam Verification",
        description:
          "Udyam verification is included in DigiVerify's listed verification capabilities.",
      },
      {
        title: "Bank Penny-Drop Checks",
        description:
          "DigiVerify also covers bank penny-drop checks. The exact provider, process and response information depend on implementation.",
      },
      {
        title: "Underwriting Progress Tracking",
        description:
          "The Underwriting stage provides a separate milestone for tracking underwriting-related progress.",
      },
      {
        title: "Merchant Onboarding",
        description:
          "The Onboarded stage helps teams monitor merchants that have reached the onboarding milestone.",
      },
      {
        title: "Go-Live Monitoring",
        description:
          "The Go-Live stage and Time to Go-Live KPI provide visibility into merchant go-live progress.",
      },
      {
        title: "Transaction Activation",
        description:
          "The Transacting stage, Activation Rate and GTV per Merchant provide visibility into merchant transaction activation and transaction value.",
      },
      {
        title: "Partner-Channel Acquisition",
        description:
          "The Partners object and configured pipeline support merchant acquisition across sales and partner channels.",
      },
      {
        title: "KYB and Activation Workflows",
        description:
          "The KYB Agent and Activation Agent support configured activities associated with verification and merchant activation.",
      },
    ],
  },
  {
    type: "benefits",
    id: "payments-benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of an Industry-Specific Payments CRM",
    items: [
      {
        title: "A Merchant-Focused Pipeline",
        description:
          "The seven-stage pipeline follows the progression from Lead to Transacting, with separate milestones for qualification, KYB, underwriting, onboarding and go-live.",
      },
      {
        title: "Structured Business Verification",
        description:
          "The dedicated KYB stage and DigiVerify capabilities provide a foundation for organising business verification activities.",
      },
      {
        title: "Visibility into Merchant Onboarding",
        description:
          "The Merchants Onboarded KPI helps teams monitor onboarding activity.",
      },
      {
        title: "Better Go-Live Tracking",
        description:
          "Time to Go-Live provides a dedicated measure of the progression from onboarding to go-live.",
      },
      {
        title: "Transaction Activation Monitoring",
        description:
          "Activation Rate and GTV per Merchant provide transaction-related indicators alongside acquisition and onboarding measures.",
      },
      {
        title: "Dedicated AI Agents",
        description:
          "The KYB Agent and Activation Agent support configured verification and activation activities.",
      },
      {
        title: "Sales and Partner-Channel Support",
        description:
          "The solution is designed to track merchant acquisition across sales and partner channels, with a dedicated Partners object.",
      },
      {
        title: "Configurable Industry Workspace",
        description:
          "The pipeline can be renamed, reordered or expanded through workspace settings. The industry pack also inherits the wider platform's terminology, fields, stages and KPIs.",
      },
    ],
  },
  {
    type: "faq",
    id: "payments-faqs",
    eyebrow: "FAQs",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What is DigiCRM AI for Payments?",
        answer:
          "DigiCRM AI for Payments is an industry-configured CRM workspace designed to manage merchant acquisition, KYB, bank verification, underwriting, onboarding, go-live and transaction activation across sales and partner channels.",
      },
      {
        question: "Who can use DigiCRM AI Payments CRM?",
        answer:
          "The Payments industry pack is designed primarily for Sales Heads, Risk Teams and Partner Managers.",
      },
      {
        question:
          "What are the main features of DigiCRM AI for payments businesses?",
        answer:
          "Its main capabilities include merchant lead management, a configured merchant acquisition pipeline, KYB and bank verification tracking, underwriting stages, onboarding and go-live tracking, activation monitoring, AI agents, partner-channel support and client portals.",
      },
      {
        question: "Which stages are available in the Payments pipeline?",
        answer:
          "The seven configured stages are Lead, Qualified, KYB, Underwriting, Onboarded, Go-Live and Transacting.",
      },
      {
        question: "Can the Payments pipeline be customised?",
        answer:
          "Yes. Businesses can rename, reorder or add pipeline stages through workspace settings.",
      },
      {
        question:
          "Which workspace objects are available in the Payments industry pack?",
        answer:
          "The workspace includes Leads, Merchants, Partners, Products, KYB, Documents and Tickets.",
      },
      {
        question: "Does DigiCRM AI support merchant KYB?",
        answer:
          "Yes. KYB is a dedicated stage in the Payments pipeline, and the industry pack includes a specialised KYB Agent.",
      },
      {
        question: "Which business verification checks does DigiVerify cover?",
        answer:
          "DigiVerify covers GST, Udyam, PAN and bank penny-drop checks.",
      },
      {
        question: "Does DigiCRM AI support bank verification?",
        answer:
          "Yes. Bank penny-drop checks are included in DigiVerify's listed verification capabilities. The exact verification provider and implementation depend on configuration.",
      },
      {
        question: "What is the KYB Agent?",
        answer:
          "The KYB Agent is a specialised AI agent included in the Payments industry pack. It supports configured activities associated with the KYB stage.",
      },
      {
        question: "Does the Payments CRM include an underwriting stage?",
        answer:
          "Yes. Underwriting is a dedicated stage between KYB and Onboarded in the configured pipeline.",
      },
      {
        question: "Can DigiCRM AI track merchant onboarding?",
        answer:
          "Yes. Onboarded is a separate pipeline stage, and Merchants Onboarded is one of the four dashboard KPIs.",
      },
      {
        question: "What is the Time to Go-Live KPI?",
        answer:
          "Time to Go-Live measures how long merchants take to reach the go-live stage. It provides visibility into the progression from onboarding to go-live.",
      },
      {
        question: "Does DigiCRM AI track merchant activation?",
        answer:
          "Yes. The industry pack includes an Activation Agent and an Activation Rate dashboard KPI. The pipeline also separates Go-Live and Transacting stages.",
      },
      {
        question: "What is the Activation Agent?",
        answer:
          "The Activation Agent is a specialised AI agent designed to support configured activities associated with merchant activation.",
      },
      {
        question: "Can DigiCRM AI manage merchant acquisition through partners?",
        answer:
          "Yes. The Payments solution is designed to track acquisition across sales and partner channels. It also includes a dedicated Partners object.",
      },
      {
        question: "What is GTV per Merchant?",
        answer:
          "GTV per Merchant stands for Gross Transaction Value per merchant. It is one of the dashboard KPIs included in the Payments industry pack. Its reporting calculation and period depend on configuration.",
      },
      {
        question:
          "Does DigiCRM AI provide a client portal for payments businesses?",
        answer:
          "Yes. The client portal includes Documents, Approvals, Invoices and Payments.",
      },
      {
        question:
          "Which dashboard KPIs are available for payments businesses?",
        answer:
          "The four listed KPIs are Merchants Onboarded, Time to Go-Live, Activation Rate and GTV per Merchant.",
      },
      {
        question: "Which DigiCRM AI products are available to payments businesses?",
        answer:
          "The Payments industry pack inherits the full platform, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function PaymentsContent() {
  return <ProductContentRenderer sections={sections} />;
}
