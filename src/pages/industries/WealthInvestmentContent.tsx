
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "wealth-investment-overview",
    eyebrow: "Financial Services",
    title:
      "Wealth Management CRM Software: Client Onboarding, Portfolio Reviews and Investment Tracking",
    paragraphs: [
      "Wealth management and investment advisory businesses handle long-term client relationships that involve prospect management, financial discovery, risk profiling, investment proposals, onboarding, mandates and periodic portfolio reviews. Advisors and operations teams need an organised way to track these activities while maintaining visibility into client relationships and review-related responsibilities.",
      "DigiCRM AI for Wealth & Investment is an industry-configured CRM workspace designed for advisors and investment teams. It brings prospect tracking, onboarding, risk profiling, SIP mandates and periodic portfolio reviews into a common operating environment.",
      "The workspace follows a seven-stage pipeline: Prospect, Discovery, Risk Profile, Proposal, Onboarded, Invested and Review. Businesses can rename, reorder or add stages according to their operating requirements.",
      "The platform includes dedicated workspace objects for Prospects, Clients, Portfolios, Products, Mandates, Reviews and Documents. It also includes a Portfolio Review Agent and a Nudge Agent, alongside dashboard visibility into AUM Added, Client Retention, SIP Mandates and Review Compliance.",
      "An additional capability is family grouping. Households can roll up portfolios across members, providing a consolidated view of portfolios associated with a family rather than treating every member's portfolio as an entirely separate relationship.",
      "The wealth and investment workspace also includes a client portal for documents, approvals, invoices and payments, alongside compliance-safe audit trails.",
    ],
  },
  {
    type: "features",
    id: "wealth-investment-at-a-glance",
    eyebrow: "Industry at a Glance",
    title: "Wealth & Investment CRM at a Glance",
    description:
      "A workspace configured around advisor-client management, investment onboarding and portfolio reviews.",
    items: [
      {
        title: "Industry",
        description: "Wealth Management and Investment Services.",
      },
      {
        title: "Solution",
        description: "DigiCRM AI Wealth & Investment CRM.",
      },
      {
        title: "Primary Focus",
        description:
          "Advisor-client management, investment onboarding and portfolio reviews.",
      },
      {
        title: "Core Capabilities",
        description:
          "Prospect tracking, risk profiling, SIP mandates, portfolio reviews and audit trails.",
      },
      {
        title: "Pipeline Stages",
        description:
          "Prospect, Discovery, Risk Profile, Proposal, Onboarded, Invested and Review.",
      },
      {
        title: "Workspace Objects",
        description:
          "Prospects, Clients, Portfolios, Products, Mandates, Reviews and Documents.",
      },
      {
        title: "Dashboard KPIs",
        description:
          "AUM Added, Client Retention, SIP Mandates and Review Compliance.",
      },
      {
        title: "AI Agents",
        description: "Portfolio Review Agent and Nudge Agent.",
      },
      {
        title: "Client Portal",
        description: "Documents, approvals, invoices and payments.",
      },
      {
        title: "Family Grouping",
        description:
          "Household-level portfolio roll-up across members.",
      },
      {
        title: "Primary Users",
        description: "Advisors, Compliance and Operations teams.",
      },
      {
        title: "Governance",
        description: "Compliance-safe audit trails.",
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
    id: "why-wealth-investment-teams-choose-digicrm",
    eyebrow: "Why DigiCRM AI",
    title: "Why Wealth & Investment Teams Choose DigiCRM AI",
    description:
      "A structured environment for managing advisor-client relationships and investment-related activities.",
    items: [
      {
        title: "A Structured Advisor-Client Pipeline",
        description:
          "Track prospects, discovery, risk profiling, proposals, onboarding, investment and ongoing reviews through a common pipeline. Businesses can adapt its stages to their advisory and investment processes.",
      },
      {
        title: "Risk Profiling Within the Client Journey",
        description:
          "Risk Profile is a dedicated pipeline stage, distinct from initial discovery, proposal preparation and onboarding. Profiling questions, categories, assessment methods and approval procedures depend on the organisation's configuration.",
      },
      {
        title: "Portfolio and Product Management",
        description:
          "Dedicated Portfolios and Products objects provide separate records for organising portfolio-related information and investment product records alongside client relationships.",
      },
      {
        title: "SIP Mandate Tracking",
        description:
          "The Mandates object provides a dedicated workspace record for mandate-related information, while SIP Mandates is one of the dashboard KPIs.",
      },
      {
        title: "Periodic Portfolio Reviews",
        description:
          "The Review stage, Reviews object and Portfolio Review Agent provide a structured environment for organising portfolio review activities and monitoring review-related responsibilities.",
      },
      {
        title: "AI Agents for Review and Follow-ups",
        description:
          "The Portfolio Review Agent supports portfolio review-related activities, while the Nudge Agent supports reminder and follow-up activities. Their exact actions, timing and permissions depend on configuration.",
      },
      {
        title: "Compliance-Safe Audit Trails",
        description:
          "Compliance-safe audit trails support visibility into activities associated with client onboarding, portfolio reviews and investment operations. Exact audit events, retention arrangements and governance controls depend on configuration.",
      },
    ],
  },
  {
    type: "steps",
    id: "wealth-investment-pipeline",
    eyebrow: "Client Journey",
    title: "The Wealth & Investment Pipeline",
    description:
      "DigiCRM AI provides a configured pipeline that follows the client journey from prospect identification to investment and periodic review.",
    items: [
      {
        title: "Prospect",
        description:
          "Organises prospective clients entering the advisory or investment process.",
      },
      {
        title: "Discovery",
        description:
          "Tracks the discovery stage, where teams engage with prospects and understand their requirements.",
      },
      {
        title: "Risk Profile",
        description:
          "Represents the risk-profiling stage in the client journey.",
      },
      {
        title: "Proposal",
        description:
          "Tracks the proposal stage before onboarding.",
      },
      {
        title: "Onboarded",
        description:
          "Identifies clients who have progressed through onboarding.",
      },
      {
        title: "Invested",
        description:
          "Tracks clients who have reached the investment stage.",
      },
      {
        title: "Review",
        description:
          "Organises ongoing portfolio review activities.",
      },
    ],
  },
  {
    type: "text",
    id: "wealth-investment-workspace-objects",
    eyebrow: "Workspace Structure",
    title: "Wealth & Investment Workspace Objects",
    description:
      "The industry workspace includes seven dedicated objects for organising client and investment-related records.",
    paragraphs: [
      "Prospects organises prospective clients and their progress through the advisory pipeline. Clients maintains client-related records.",
      "Portfolios organises portfolio-related records and information, while Products maintains investment product records.",
      "Mandates organises mandate-related information, including SIP mandate activities. Reviews tracks portfolio review-related records and activities.",
      "Documents organises documents associated with clients and investment processes.",
      "Together, these objects provide a common structure for managing prospect relationships, client records, portfolios, products, mandates, reviews and documents.",
    ],
  },
  {
    type: "features",
    id: "wealth-client-onboarding",
    eyebrow: "Client Acquisition",
    title: "Prospect Management and Client Onboarding",
    description:
      "Organise the client journey from the first interaction through discovery, risk profiling, proposal preparation and onboarding.",
    items: [
      {
        title: "Prospect Management",
        description:
          "The Prospects object provides a place to organise potential clients entering the advisory process. The Prospect stage gives teams a starting point for tracking these relationships before they progress into discovery.",
      },
      {
        title: "Discovery",
        description:
          "The Discovery stage represents the part of the client journey where advisors engage with prospects and understand their requirements. Exact discovery activities, information fields and assessment procedures depend on workspace configuration.",
      },
      {
        title: "Risk Profile",
        description:
          "A separate pipeline stage that distinguishes risk profiling from general discovery and subsequent proposal activities.",
      },
      {
        title: "Proposal",
        description:
          "Tracks progress after discovery and risk profiling, providing a dedicated point in the pipeline before onboarding.",
      },
      {
        title: "Onboarding",
        description:
          "The Onboarded stage identifies clients who have progressed through onboarding. The Documents object and client portal provide additional capabilities for organising document-related interactions.",
      },
    ],
  },
  {
    type: "features",
    id: "wealth-portfolio-management",
    eyebrow: "Investment Records",
    title: "Portfolio and Investment Management",
    description:
      "Organise client portfolios and investment product records within the broader client relationship environment.",
    items: [
      {
        title: "Portfolio Records",
        description:
          "The Portfolios object provides a dedicated place for portfolio-related records. It can be used alongside Clients to organise portfolio information within the broader client relationship environment.",
      },
      {
        title: "Product Records",
        description:
          "The Products object provides a separate workspace area for investment product records, distinguishing product information from client and portfolio records.",
      },
      {
        title: "Invested Stage",
        description:
          "The Invested stage represents a distinct point in the client journey after onboarding. It allows teams to track clients who have progressed to the investment stage.",
      },
      {
        title: "Family and Household Portfolio Grouping",
        description:
          "Households can roll up portfolios across members, providing a household-level view rather than viewing each member's portfolio entirely in isolation. The exact household structure, member relationships and access permissions depend on configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "wealth-sip-mandates",
    eyebrow: "Mandate Management",
    title: "SIP Mandate Management",
    description:
      "The wealth and investment workspace includes a dedicated Mandates object and a SIP Mandates dashboard KPI.",
    items: [
      {
        title: "Mandates Object",
        description:
          "Provides a structured place for maintaining mandate-related records.",
      },
      {
        title: "SIP Mandate Tracking",
        description:
          "SIP Mandates is one of the four industry-specific dashboard indicators, providing visibility into SIP mandate activity within the wealth and investment workspace.",
      },
      {
        title: "Mandates Within the Client Journey",
        description:
          "Mandate records can be organised alongside client and portfolio information, creating a common environment for managing investment-related records.",
      },
    ],
  },
  {
    type: "features",
    id: "wealth-portfolio-reviews",
    eyebrow: "Ongoing Client Relationships",
    title: "Periodic Portfolio Reviews",
    description:
      "DigiCRM AI includes portfolio review functionality across its pipeline, workspace objects, AI agents and dashboard.",
    items: [
      {
        title: "Review Pipeline Stage",
        description:
          "The Review stage provides a dedicated point in the client journey for ongoing review activities.",
      },
      {
        title: "Reviews Object",
        description:
          "The Reviews object provides a separate place for organising portfolio review-related records.",
      },
      {
        title: "Portfolio Review Agent",
        description:
          "Designed to support portfolio review activities. Its instructions, approved knowledge, available tools and permitted actions depend on configuration.",
      },
      {
        title: "Review Compliance KPI",
        description:
          "One of the four dashboard KPIs, providing visibility into review-related compliance within the configured workspace.",
      },
    ],
  },
  {
    type: "features",
    id: "wealth-ai-agents",
    eyebrow: "DigiAI",
    title: "AI Agents for Wealth & Investment",
    description:
      "The industry pack includes two specialised AI agents designed around portfolio reviews and client follow-ups.",
    items: [
      {
        title: "Portfolio Review Agent",
        description:
          "Supports portfolio review-related activities within a workspace that includes Clients, Portfolios, Products and Reviews as dedicated objects. Its instructions and available tools determine how it participates in the review process. It should not be assumed to provide independent investment advice, guarantee portfolio performance or make investment decisions without authorised human oversight.",
      },
      {
        title: "Nudge Agent",
        description:
          "Supports reminder and follow-up activities. In a wealth management environment, reminders may be relevant to ongoing client engagement and review-related workflows. Exact reminder scenarios, timing, communication channels and actions depend on the configured agent and workflow.",
      },
      {
        title: "Approved Knowledge and Record Updates",
        description:
          "Policy-related answers should be grounded in published, approved business knowledge. Any record updates must operate within the permissions configured for the agent.",
      },
    ],
  },
  {
    type: "features",
    id: "wealth-client-portal",
    eyebrow: "DigiPortal",
    title: "Client Portal for Wealth Management",
    description:
      "The wealth and investment workspace includes a client portal with four listed areas.",
    items: [
      {
        title: "Documents",
        description:
          "A customer-facing place for document-related interactions, supporting document activities associated with client onboarding and ongoing investment relationships.",
      },
      {
        title: "Approvals",
        description:
          "Approval-related functionality is included in the portal experience. Exact approval stages, permissions and actions depend on the configured process.",
      },
      {
        title: "Invoices",
        description:
          "Invoice-related functionality provides a place for customers to interact with invoice information.",
      },
      {
        title: "Payments",
        description:
          "Payments are listed as a portal capability. This should not be interpreted as automatic investment execution, payment processing or bank reconciliation. Specific payment workflows and external connections depend on configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "wealth-dashboard-kpis",
    eyebrow: "Reports & Dashboards",
    title: "Reports and Dashboards for Wealth & Investment Teams",
    description:
      "DigiCRM AI includes four dashboard KPIs for the wealth and investment industry.",
    items: [
      {
        title: "AUM Added",
        description:
          "Measures assets under management added during the relevant reporting period. Helps track growth in managed assets.",
      },
      {
        title: "Client Retention",
        description:
          "Provides a view of client retention performance and helps monitor the continuity of client relationships.",
      },
      {
        title: "SIP Mandates",
        description:
          "Provides visibility into SIP mandate activity and complements the Mandates workspace object.",
      },
      {
        title: "Review Compliance",
        description:
          "Provides visibility into review-related compliance and helps monitor completion of required review activities.",
      },
    ],
  },
  {
    type: "features",
    id: "wealth-team-workflows",
    eyebrow: "Team Workflows",
    title: "How DigiCRM AI Supports Wealth & Investment Teams",
    items: [
      {
        title: "Advisors",
        description:
          "Advisors can organise prospects, clients, portfolios, products and reviews. The pipeline provides a structured view of client progression, while the Portfolio Review Agent supports configured review activities.",
      },
      {
        title: "Compliance Teams",
        description:
          "Compliance teams can work within a workspace that includes risk profiling, reviews and compliance-safe audit trails. Review Compliance is also available as a dashboard KPI. Exact compliance procedures, audit requirements and review controls depend on the organisation's policies and configuration.",
      },
      {
        title: "Operations Teams",
        description:
          "Operations teams can work with client records, portfolios, mandates, documents and reviews. The Nudge Agent supports reminder and follow-up activities, while the SIP Mandates and Review Compliance KPIs provide visibility into relevant operational activities.",
      },
    ],
  },
  {
    type: "features",
    id: "wealth-product-suite",
    eyebrow: "DigiCRM AI Platform",
    title: "How the DigiCRM AI Product Suite Supports Wealth & Investment",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. The wealth and investment workspace brings the wider product suite into an advisory and investment-oriented environment.",
    items: [
      {
        title: "DigiCRM",
        description:
          "Core CRM for managing prospects, clients and customer pipelines.",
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
          "Provides no-code workflow building with triggers, conditions, AI decisions, actions and human approvals.",
      },
      {
        title: "DigiVerify",
        description:
          "Provides verification and KYC capabilities that can be used within workflows and records.",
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
    id: "wealth-use-cases",
    eyebrow: "Practical Applications",
    title: "Wealth & Investment Use Cases",
    items: [
      {
        title: "Advisor Prospect Management",
        description:
          "Organise prospective clients through the Prospects object and track their progress through Discovery, Risk Profile and Proposal stages.",
      },
      {
        title: "Client Onboarding",
        description:
          "The Onboarded stage, Clients object and Documents workspace object support the organisation of onboarding-related activities.",
      },
      {
        title: "Portfolio Record Management",
        description:
          "The Portfolios object provides a dedicated place for portfolio-related records, which can be organised alongside client information.",
      },
      {
        title: "Family Wealth Relationship Management",
        description:
          "Household-level portfolio roll-ups across members support family grouping for businesses managing wealth relationships across multiple members of the same household.",
      },
      {
        title: "SIP Mandate Tracking",
        description:
          "The Mandates object and SIP Mandates KPI provide a structured way to organise and monitor mandate-related activity.",
      },
      {
        title: "Periodic Portfolio Reviews",
        description:
          "The Review stage, Reviews object and Portfolio Review Agent support the organisation of periodic portfolio review activities.",
      },
      {
        title: "Review Compliance Monitoring",
        description:
          "The Review Compliance KPI provides visibility into review-related compliance within the configured workspace.",
      },
      {
        title: "Client Retention Monitoring",
        description:
          "The Client Retention KPI helps teams monitor the continuity of client relationships.",
      },
    ],
  },
  {
    type: "benefits",
    id: "wealth-investment-benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of an Industry-Specific Wealth Management CRM",
    items: [
      {
        title: "A Pipeline Built Around Advisory Relationships",
        description:
          "The configured pipeline follows the progression from Prospect and Discovery to Risk Profile, Proposal, Onboarded, Invested and Review.",
      },
      {
        title: "Organised Client and Portfolio Records",
        description:
          "Dedicated Prospects, Clients, Portfolios and Products objects provide a structured environment for managing client and investment-related information.",
      },
      {
        title: "Family-Level Portfolio Visibility",
        description:
          "Household grouping allows portfolios to be rolled up across members, supporting a consolidated view of family relationships.",
      },
      {
        title: "SIP Mandate Tracking",
        description:
          "The Mandates object and SIP Mandates KPI provide visibility into mandate-related activities.",
      },
      {
        title: "Periodic Review Management",
        description:
          "The Reviews object, Review stage and Portfolio Review Agent support the organisation of portfolio review activities.",
      },
      {
        title: "Compliance-Safe Audit Trails",
        description:
          "The industry workspace identifies compliance-safe audit trails as part of its offering, supporting governance across relevant client and investment workflows.",
      },
      {
        title: "Dedicated AI Agents",
        description:
          "The Portfolio Review Agent and Nudge Agent support review and follow-up activities within the configured workspace.",
      },
      {
        title: "Configurable Industry Workspace",
        description:
          "Businesses can rename, reorder or add pipeline stages according to their requirements. The industry pack also inherits the wider platform's terminology, fields, stages and KPIs.",
      },
    ],
  },
  {
    type: "faq",
    id: "wealth-investment-faqs",
    eyebrow: "FAQs",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What is DigiCRM AI for Wealth & Investment?",
        answer:
          "DigiCRM AI for Wealth & Investment is an industry-configured CRM workspace designed for advisors and investment businesses. It supports prospect tracking, client onboarding, risk profiling, SIP mandates, portfolio reviews and compliance-safe audit trails.",
      },
      {
        question: "Who can use DigiCRM AI Wealth Management CRM?",
        answer:
          "The wealth and investment workspace is designed primarily for advisors, compliance teams and operations teams.",
      },
      {
        question: "What are the main features of DigiCRM AI for wealth management?",
        answer:
          "Its main capabilities include prospect and client management, risk profiling, portfolio and product records, SIP mandate tracking, periodic portfolio reviews, family grouping, AI agents, a client portal and dashboards.",
      },
      {
        question: "Which stages are available in the wealth and investment pipeline?",
        answer:
          "The configured stages are Prospect, Discovery, Risk Profile, Proposal, Onboarded, Invested and Review.",
      },
      {
        question: "Can the wealth management pipeline be customised?",
        answer:
          "Yes. Businesses can rename, reorder or add stages through workspace settings.",
      },
      {
        question: "Which workspace objects are available?",
        answer:
          "The workspace includes Prospects, Clients, Portfolios, Products, Mandates, Reviews and Documents.",
      },
      {
        question: "Does DigiCRM AI support risk profiling?",
        answer:
          "Yes. Risk Profile is a dedicated stage in the wealth and investment pipeline. The exact profiling questions, categories and assessment procedures depend on configuration.",
      },
      {
        question: "Can DigiCRM AI manage portfolio records?",
        answer:
          "Yes. Portfolios is a dedicated workspace object for organising portfolio-related records.",
      },
      {
        question: "Does DigiCRM AI support family grouping?",
        answer:
          "Yes. Households can roll up portfolios across members, providing a household-level view of portfolios associated with different family members.",
      },
      {
        question: "What is SIP mandate tracking in DigiCRM AI?",
        answer:
          "SIP mandate tracking is part of the wealth and investment workspace. The platform includes a Mandates object and a SIP Mandates dashboard KPI.",
      },
      {
        question: "Does the platform automatically register SIP mandates?",
        answer:
          "The industry page identifies SIP mandates and mandate tracking but does not specify automatic bank mandate registration or transaction execution. Exact mandate processes depend on the configured setup.",
      },
      {
        question: "Can DigiCRM AI support periodic portfolio reviews?",
        answer:
          "Yes. The workspace includes a Review pipeline stage, a Reviews object and a Portfolio Review Agent to support portfolio review activities.",
      },
      {
        question: "What is the Portfolio Review Agent?",
        answer:
          "The Portfolio Review Agent is a specialised AI agent designed to support portfolio review-related activities. Its instructions, knowledge sources, tools and permitted actions depend on configuration.",
      },
      {
        question: "What is the Nudge Agent?",
        answer:
          "The Nudge Agent supports reminder and follow-up activities. Its timing, communication channels and available actions depend on the configured workflow.",
      },
      {
        question:
          "Which dashboard KPIs are available for wealth and investment businesses?",
        answer:
          "The four listed KPIs are AUM Added, Client Retention, SIP Mandates and Review Compliance.",
      },
      {
        question: "Does DigiCRM AI support compliance-related tracking?",
        answer:
          "The wealth and investment workspace includes compliance-safe audit trails and a Review Compliance KPI. The exact audit events, controls and review procedures depend on configuration.",
      },
      {
        question: "Does DigiCRM AI provide a client portal?",
        answer:
          "Yes. The wealth and investment workspace includes a client portal with documents, approvals, invoices and payments.",
      },
      {
        question: "Can the platform manage different investment products?",
        answer:
          "The workspace includes a dedicated Products object for organising investment product records. The exact product categories and related workflows depend on the business configuration.",
      },
      {
        question: "Can AI agents update client records?",
        answer:
          "The industry page describes agents that answer from approved policy and update records. Record access and updates must operate within the permissions configured for each agent.",
      },
      {
        question:
          "Which other DigiCRM AI products are available to wealth and investment businesses?",
        answer:
          "The industry pack inherits the full platform, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function WealthInvestmentContent() {
  return <ProductContentRenderer sections={sections} />;
}
