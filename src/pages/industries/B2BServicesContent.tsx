
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    id: "overview",
    type: "text",
    eyebrow: "B2B Services CRM",
    title: "Manage Enterprise Clients, Contracts, SLAs, Renewals and Account Growth",
    description:
      "A centralised CRM for service businesses to manage enterprise sales opportunities, client accounts, proposals, contracts, service-level agreements (SLAs), renewals and account expansion.",
    paragraphs: [
      "A B2B Services CRM (Customer Relationship Management) helps service businesses manage enterprise sales opportunities, client accounts, proposals, contracts, service-level agreements (SLAs), renewals and account expansion through a centralised platform.",
      "Businesses selling services to other organisations often manage long sales cycles and ongoing client relationships. A potential customer may move through discovery, proposal preparation and commercial negotiations before signing a contract. After the contract is signed, the relationship continues through service delivery, SLA monitoring, renewals and opportunities to expand the account.",
      "DigiCRM AI provides an industry-specific B2B Services CRM designed around this business lifecycle. Its B2B Services industry pack includes a configured pipeline covering Lead, Discovery, Proposal, Negotiation, Contract, Delivery and Renewal.",
      "The workspace includes dedicated objects for Leads, Accounts, Opportunities, Contracts, SLAs, Renewals, Tickets and Invoices. It also includes two AI agents, a Renewal Risk Agent and a QBR Prep Agent, alongside dashboards for Win Rate, Contract Value, Renewal Rate and Net Revenue Retention.",
      "The platform also supports client portal access to documents, approvals, invoices and payments, while its SLA policies can raise escalations before a breach.",
    ],
  },
  {
    id: "what-is-b2b-services-crm",
    type: "text",
    eyebrow: "B2B Services CRM Basics",
    title: "What Is a B2B Services CRM?",
    description:
      "Understand how B2B Services CRM software helps manage enterprise relationships, contracts, service delivery and recurring revenue opportunities.",
    paragraphs: [
      "A B2B Services CRM is software that helps businesses selling services to other organisations manage customer relationships, enterprise sales, contracts, service delivery and recurring revenue opportunities.",
      "Unlike a CRM designed primarily for one-time product sales, a B2B Services CRM needs to support relationships that continue after the initial deal is closed.",
      "A dedicated B2B Services CRM connects the sales pipeline with ongoing account and service management activities.",
    ],
    items: [
      "Enterprise lead management",
      "Account and client management",
      "Opportunity tracking",
      "Discovery and requirement discussions",
      "Proposal management",
      "Commercial negotiations",
      "Contract management",
      "Service-level agreement tracking",
      "Service delivery coordination",
      "Ticket management",
      "Invoice management",
      "Contract renewals",
      "Account expansion",
      "Quarterly Business Review (QBR) preparation",
      "Revenue and retention reporting",
    ],
  },
  {
    id: "why-b2b-services-needs-crm",
    type: "features",
    eyebrow: "Why B2B Service Businesses Need a CRM",
    title: "Manage Enterprise Sales and Long-Term Client Relationships",
    description:
      "Winning a contract is only one part of the customer lifecycle. Businesses must also deliver agreed services, monitor service commitments, manage client requests and maintain renewal opportunities.",
    items: [
      {
        title: "Manage Enterprise Leads",
        description:
          "Enterprise sales teams need to capture prospective customers, maintain their details and track opportunities from initial contact to commercial agreement. DigiCRM AI includes Leads as a dedicated workspace object and Lead as the first stage in its B2B Services pipeline.",
      },
      {
        title: "Organise Client Accounts",
        description:
          "Account management is central to B2B services because businesses often work with customers over extended periods. Teams need to connect opportunities, contracts, service requests and renewal activities with the relevant client relationship. DigiCRM AI includes Accounts as a dedicated workspace object.",
      },
      {
        title: "Manage Discovery and Proposals",
        description:
          "Before preparing a commercial proposal, service providers need to understand the client's requirements, business objectives and expected scope of work. DigiCRM AI includes separate Discovery and Proposal stages in its configured pipeline, helping teams distinguish requirement discussions from proposal-related activities.",
      },
      {
        title: "Track Commercial Negotiations",
        description:
          "Enterprise contracts may involve discussions around pricing, service scope, contract duration and commercial terms. DigiCRM AI includes Negotiation as a dedicated pipeline stage, allowing teams to identify opportunities that have progressed beyond proposal preparation but have not yet reached the contract stage.",
      },
      {
        title: "Organise Contracts and SLAs",
        description:
          "Contracts and service-level agreements define important aspects of a B2B service relationship. DigiCRM AI includes Contracts and SLAs as dedicated workspace objects. Its SLA policies can also raise escalations before a breach, helping teams respond to service commitments that may be at risk.",
      },
      {
        title: "Monitor Service Delivery",
        description:
          "After a contract is signed, the business moves into service delivery. Delivery teams need visibility into client accounts, service-related tickets and contractual commitments. DigiCRM AI includes Delivery as a stage in its B2B Services pipeline, along with Tickets as a dedicated workspace object.",
      },
      {
        title: "Manage Renewals and Account Retention",
        description:
          "Teams need to identify contracts approaching renewal, monitor renewal performance and maintain relationships with existing accounts. DigiCRM AI includes Renewals as a dedicated workspace object and Renewal as the final stage in its configured pipeline. The Renewal Risk Agent also supports renewal-related workflows.",
      },
    ],
  },
  {
    id: "b2b-services-pipeline",
    type: "steps",
    eyebrow: "B2B Services Sales Pipeline",
    title: "Track Seven Stages from Lead to Renewal",
    description:
      "The B2B Services industry pack includes a configured pipeline covering seven stages. It is editable at the workspace level: businesses can rename stages, reorder them or add new stages through settings.",
    items: [
      {
        title: "Lead",
        description:
          "Records a prospective business customer or enterprise opportunity.",
      },
      {
        title: "Discovery",
        description: "Tracks requirement discussions and discovery activities.",
      },
      {
        title: "Proposal",
        description: "Tracks proposal-related progress.",
      },
      {
        title: "Negotiation",
        description:
          "Identifies opportunities undergoing commercial negotiations.",
      },
      {
        title: "Contract",
        description: "Tracks opportunities that have reached the contract stage.",
      },
      {
        title: "Delivery",
        description: "Tracks the service delivery stage.",
      },
      {
        title: "Renewal",
        description: "Tracks renewal-related opportunities and activities.",
      },
    ],
    paragraphs: [
      "This pipeline is configured for B2B service businesses but remains editable at the workspace level. Organisations can adapt it to their service offerings, contract structures and internal workflows.",
    ],
  },
  {
    id: "workspace-objects",
    type: "features",
    eyebrow: "B2B Services CRM Workspace",
    title: "Eight Dedicated Workspace Objects",
    description:
      "The B2B Services industry pack includes eight dedicated workspace objects for managing enterprise sales, account relationships, service commitments and recurring business.",
    items: [
      {
        title: "Leads",
        description: "Maintain prospective customer and lead records.",
      },
      {
        title: "Accounts",
        description: "Organise client account information.",
      },
      {
        title: "Opportunities",
        description: "Maintain business opportunities and sales records.",
      },
      {
        title: "Contracts",
        description: "Organise contract-related information.",
      },
      {
        title: "SLAs",
        description: "Maintain service-level agreement records.",
      },
      {
        title: "Renewals",
        description: "Organise contract renewal information.",
      },
      {
        title: "Tickets",
        description: "Maintain customer service and support requests.",
      },
      {
        title: "Invoices",
        description: "Organise invoice-related information.",
      },
    ],
  },
  {
    id: "account-opportunity-management",
    type: "features",
    eyebrow: "Enterprise Account Management",
    title: "Manage Enterprise Accounts and Opportunities",
    description:
      "B2B service providers often manage multiple opportunities across existing and prospective enterprise accounts. A single account may involve several discussions, proposals, contracts and service-related activities.",
    items: [
      {
        title: "Leads",
        description: "Maintain prospective customer records.",
      },
      {
        title: "Accounts",
        description:
          "Organise existing and prospective client account information.",
      },
      {
        title: "Opportunities",
        description:
          "Maintain sales opportunities and commercial progress.",
      },
    ],
    paragraphs: [
      "The configured pipeline connects these records with Discovery, Proposal, Negotiation and Contract stages.",
      "This helps businesses maintain visibility into enterprise sales activities and the progression of opportunities towards signed contracts.",
    ],
  },
  {
    id: "contract-management",
    type: "features",
    eyebrow: "Contract and SLA Management",
    title: "Manage Contracts and Service-Level Agreements",
    description:
      "Contracts and SLAs are important to enterprise service relationships because they establish commercial arrangements and service commitments.",
    items: [
      {
        title: "Contract Management",
        description:
          "The Contracts object provides a dedicated place to maintain contract-related information within the B2B Services workspace. Contract is also a separate stage in the sales pipeline, allowing businesses to track opportunities that have progressed to the contractual stage.",
      },
      {
        title: "Service-Level Agreement Management",
        description:
          "A Service-Level Agreement defines service commitments between a provider and its client. Depending on the agreement, these commitments may cover response times, resolution targets, availability or other service expectations. DigiCRM AI includes SLAs as a dedicated workspace object.",
      },
      {
        title: "Configurable Contract Information",
        description:
          "The exact contract fields, approval requirements, renewal terms and document workflows depend on the organisation's configuration.",
      },
    ],
  },
  {
    id: "sla-monitoring",
    type: "features",
    eyebrow: "SLA Monitoring and Escalations",
    title: "Identify SLA Risks Before a Breach",
    description:
      "SLA management is particularly important for businesses providing ongoing services to enterprise customers. A delayed response or unresolved service request may affect the customer relationship and the provider's ability to meet contractual commitments.",
    items: [
      {
        title: "SLA Workspace Object",
        description:
          "Maintain service-level agreement records within a dedicated workspace object.",
      },
      {
        title: "Early Escalations",
        description:
          "SLA policies can raise escalations before a breach, helping teams identify and respond to service commitments that require attention.",
      },
      {
        title: "Configurable SLA Rules",
        description:
          "The specific SLA rules, thresholds, escalation recipients, notification channels and workflow actions depend on the organisation's configuration.",
      },
    ],
    paragraphs: [
      "The wider DigiCRM AI Service Cloud also includes ticket management, SLA timers, escalations, macros and customer support workflows.",
    ],
  },
  {
    id: "service-delivery",
    type: "features",
    eyebrow: "Service Delivery and Ticket Management",
    title: "Connect Service Delivery with Customer Support",
    description:
      "After an enterprise contract is signed, service providers need to manage ongoing delivery and customer interactions.",
    items: [
      {
        title: "Delivery Pipeline Stage",
        description:
          "Delivery is a dedicated stage in the B2B Services pipeline for tracking service delivery progress.",
      },
      {
        title: "Tickets Workspace Object",
        description:
          "Tickets provides a dedicated place to maintain customer service and support request records.",
      },
      {
        title: "Omnichannel Ticketing",
        description: "DigiService supports omnichannel ticketing.",
      },
      {
        title: "SLA Policies and Timers",
        description: "DigiService supports SLA policies and timers.",
      },
      {
        title: "Escalations",
        description: "DigiService supports service escalations.",
      },
      {
        title: "Macros and Canned Replies",
        description: "DigiService supports macros and canned replies.",
      },
      {
        title: "Knowledge Base",
        description: "DigiService includes knowledge base capabilities.",
      },
      {
        title: "Customer Support Portals",
        description: "DigiService supports customer support portals.",
      },
      {
        title: "WhatsApp Support",
        description: "DigiService includes WhatsApp support.",
      },
    ],
    paragraphs: [
      "The exact channels and workflows available to an organisation depend on its implementation and configuration.",
    ],
  },
  {
    id: "renewal-management",
    type: "text",
    eyebrow: "Contract Renewal Management",
    title: "Manage Renewals and Protect Existing Client Relationships",
    description:
      "Contract renewals are important for service businesses because they help maintain existing customer relationships and recurring revenue.",
    paragraphs: [
      "Businesses need to monitor renewal opportunities and identify accounts that may require additional attention before a contract expires.",
      "DigiCRM AI includes Renewals as a dedicated workspace object and Renewal as the final stage in its B2B Services pipeline.",
      "The platform also includes a Renewal Risk Agent to support renewal-related workflows.",
    ],
  },
  {
    id: "renewal-risk-agent",
    type: "text",
    eyebrow: "AI Agent",
    title: "Renewal Risk Agent",
    description:
      "Support renewal-risk-related workflows and help teams focus on renewal opportunities that may need attention.",
    paragraphs: [
      "The Renewal Risk Agent is one of the two AI agents included in the B2B Services industry pack.",
      "It supports renewal-risk-related workflows, helping businesses focus on renewal opportunities that may need attention.",
      "The exact risk indicators, data inputs, criteria, triggers and actions depend on the configured implementation.",
      "It should not be interpreted as an independent guarantee of customer retention or a substitute for account manager review.",
    ],
  },
  {
    id: "qbr-preparation",
    type: "text",
    eyebrow: "AI Agent",
    title: "QBR Prep Agent for Quarterly Business Reviews",
    description:
      "Support account managers in preparing for structured business reviews with enterprise clients.",
    paragraphs: [
      "A Quarterly Business Review (QBR) is a structured review between a service provider and its client. It can cover service performance, business priorities, ongoing work, challenges and future opportunities.",
      "QBRs help account management teams maintain communication with enterprise clients and review the overall relationship.",
      "DigiCRM AI includes a QBR Prep Agent as one of the two AI agents in its B2B Services industry pack.",
      "The QBR Prep Agent supports preparation for Quarterly Business Reviews. It is relevant to account managers who regularly review client relationships and prepare for business discussions with enterprise customers.",
      "The exact information used, report structure, output format and data sources depend on the organisation's configuration. The agent supports preparation activities; it should not be treated as an automatic substitute for account manager analysis or client discussions.",
    ],
  },
  {
    id: "dashboard-kpis",
    type: "features",
    eyebrow: "B2B Services Analytics",
    title: "B2B Services CRM Dashboard and KPIs",
    description:
      "DigiCRM AI includes four industry-specific dashboard KPIs for B2B service businesses.",
    items: [
      {
        title: "Win Rate",
        description:
          "Measures the conversion of business opportunities into successful deals. It helps businesses understand how effectively sales opportunities convert into successful business and provides visibility across the Lead, Discovery, Proposal, Negotiation and Contract stages.",
      },
      {
        title: "Contract Value",
        description:
          "Provides visibility into the value of contracts. It helps businesses review the value of their enterprise agreements and understand the commercial scale of their client relationships.",
      },
      {
        title: "Renewal Rate",
        description:
          "Measures the proportion of contracts or accounts renewed under the configured reporting definition. It helps account managers and business leaders understand how effectively existing customer relationships continue through renewed contracts.",
      },
      {
        title: "Net Revenue Retention",
        description:
          "Measures revenue retained from existing customers over a defined period, taking account of changes such as expansion and contraction according to the reporting methodology. The exact calculation, reporting period and revenue inputs depend on dashboard configuration.",
      },
    ],
  },
  {
    id: "client-portal",
    type: "features",
    eyebrow: "Client Portal",
    title: "Client Portal for B2B Service Businesses",
    description:
      "The wider DigiCRM AI platform includes a client portal that brings four types of interactions into one place.",
    items: [
      {
        title: "Documents",
        description: "Document-related interactions and records.",
      },
      {
        title: "Approvals",
        description: "Approval-related activities.",
      },
      {
        title: "Invoices",
        description: "Invoice information and access.",
      },
      {
        title: "Payments",
        description: "Payment-related information and interactions.",
      },
    ],
    paragraphs: [
      "For B2B service providers, these capabilities can support client interactions around contractual documents, approvals, invoices and payment-related information.",
      "The exact portal access, document requirements, approval steps and payment-related functionality depend on the organisation's configuration.",
    ],
  },
  {
    id: "platform-products",
    type: "features",
    eyebrow: "Connected Platform",
    title: "How the Full DigiCRM AI Platform Supports B2B Services",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. B2B service businesses can therefore use the wider product ecosystem alongside their industry-specific workspace.",
    items: [
      {
        title: "DigiCRM",
        description: "Core sales CRM for leads, accounts and opportunities.",
      },
      {
        title: "DigiMarketing",
        description: "Campaigns, marketing journeys and attribution.",
      },
      {
        title: "DigiSales",
        description: "Field and inside-sales execution.",
      },
      {
        title: "DigiService",
        description: "Customer support and service workflows with SLA management.",
      },
      {
        title: "DigiAI",
        description: "AI agents and assistant capabilities.",
      },
      {
        title: "DigiFlow",
        description: "No-code AI workflow builder.",
      },
      {
        title: "DigiVerify",
        description: "Verification and KYC as a workflow step.",
      },
      {
        title: "DigiPortal",
        description: "Portals for customers, partners and dealers.",
      },
    ],
    paragraphs: [
      "Together, these products provide a broader environment for managing enterprise sales, customer communication, service delivery, AI assistance and workflow automation.",
      "The specific capabilities available depend on the products, integrations and workflows configured for the organisation.",
    ],
  },
  {
    id: "user-groups",
    type: "features",
    eyebrow: "Who Can Use It",
    title: "Who Can Use a B2B Services CRM?",
    description:
      "DigiCRM AI's B2B Services industry pack identifies three primary user groups.",
    items: [
      {
        title: "Account Managers",
        description:
          "Account managers oversee ongoing client relationships, contract renewals and account growth. The CRM provides dedicated Accounts, Contracts and Renewals objects, along with a Renewal Risk Agent and QBR Prep Agent.",
      },
      {
        title: "Delivery Leads",
        description:
          "Delivery leads coordinate service delivery and maintain visibility into customer commitments. The platform includes Delivery as a pipeline stage, SLAs as a workspace object and Tickets for service-related records. SLA policies can raise escalations before a breach.",
      },
      {
        title: "Finance Teams",
        description:
          "Finance teams manage financial information associated with enterprise contracts and client accounts. The B2B Services workspace includes Contracts and Invoices as dedicated objects, while the wider platform includes Finance Cloud for invoice, ledger and payout workflows. The exact financial workflows available depend on configuration.",
      },
    ],
  },
  {
    id: "business-types",
    type: "features",
    eyebrow: "Business Types",
    title: "Types of B2B Service Businesses That Can Benefit from CRM Software",
    description:
      "A dedicated B2B Services CRM can support organisations that sell ongoing services to enterprise customers and manage contracts, SLAs, delivery and renewals.",
    items: [
      {
        title: "IT and Technology Service Providers",
        description:
          "IT service providers often manage enterprise accounts, service contracts, support requests and SLA commitments. A B2B Services CRM helps organise these customer relationships and service activities.",
      },
      {
        title: "Managed Service Providers",
        description:
          "Managed Service Providers (MSPs) deliver ongoing technology or operational services to business customers. They can use a CRM to manage opportunities, contracts, delivery, tickets and renewals.",
      },
      {
        title: "Facilities Management Companies",
        description:
          "Facilities management businesses provide ongoing services to commercial and enterprise clients. A CRM helps manage client accounts, proposals, contracts and service commitments.",
      },
      {
        title: "Industrial Service Providers",
        description:
          "Industrial service providers may offer maintenance, technical support, equipment-related services or ongoing operational assistance. A dedicated CRM helps organise their enterprise sales and service relationships.",
      },
      {
        title: "Corporate Consulting Firms",
        description:
          "Consulting firms manage client opportunities, proposals, commercial agreements and ongoing engagements. A B2B Services CRM provides a structured environment for managing these relationships.",
      },
      {
        title: "Enterprise Outsourcing Companies",
        description:
          "Businesses providing outsourced services often manage long-term contracts, delivery teams, SLAs and recurring renewals. A CRM helps connect sales and account management with service delivery.",
      },
      {
        title: "Technical and Professional B2B Service Providers",
        description:
          "Businesses providing specialised technical or professional services can use a CRM to manage client discovery, proposals, negotiations, contracts and account retention.",
      },
    ],
  },
  {
    id: "benefits",
    type: "benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for B2B Service Businesses",
    description:
      "Connect enterprise sales, account management, contracts, service delivery, SLA monitoring and recurring renewals.",
    items: [
      {
        title: "Centralised lead management",
        description:
          "Maintain prospective enterprise customer records within one workspace.",
      },
      {
        title: "Account management",
        description:
          "Organise client account information alongside opportunities and contracts.",
      },
      {
        title: "Opportunity tracking",
        description:
          "Monitor enterprise deals through a configured sales pipeline.",
      },
      {
        title: "Discovery management",
        description:
          "Track requirement discussions before proposal preparation.",
      },
      {
        title: "Proposal management",
        description: "Organise proposal-stage opportunities.",
      },
      {
        title: "Negotiation tracking",
        description:
          "Maintain visibility into opportunities undergoing commercial discussions.",
      },
      {
        title: "Contract management",
        description:
          "Maintain contract-related records within a dedicated workspace object.",
      },
      {
        title: "SLA management",
        description: "Organise service-level agreement information.",
      },
      {
        title: "Early SLA escalations",
        description:
          "Use SLA policies that raise escalations before a breach.",
      },
      {
        title: "Service delivery visibility",
        description:
          "Track the Delivery stage within the B2B Services pipeline.",
      },
      {
        title: "Ticket management",
        description:
          "Maintain customer support and service request records.",
      },
      {
        title: "Renewal management",
        description:
          "Organise renewal records and monitor the Renewal stage.",
      },
      {
        title: "Renewal risk support",
        description:
          "Use the Renewal Risk Agent for configured renewal-related workflows.",
      },
      {
        title: "QBR preparation",
        description:
          "Use the QBR Prep Agent to support Quarterly Business Review preparation.",
      },
      {
        title: "Invoice management",
        description: "Maintain invoice-related records.",
      },
      {
        title: "Sales performance monitoring",
        description: "Review Win Rate and Contract Value.",
      },
      {
        title: "Customer retention reporting",
        description: "Monitor Renewal Rate and Net Revenue Retention.",
      },
      {
        title: "Client portal",
        description:
          "Support document, approval, invoice and payment-related interactions.",
      },
      {
        title: "Configurable pipeline",
        description:
          "Rename, reorder or add stages according to business requirements.",
      },
      {
        title: "Connected platform capabilities",
        description:
          "Use the wider DigiCRM AI product suite alongside the B2B Services workspace.",
      },
    ],
  },
  {
    id: "faq",
    type: "faq",
    eyebrow: "FAQs",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What is a B2B Services CRM?",
        answer:
          "A B2B Services CRM is software that helps service businesses manage enterprise leads, client accounts, opportunities, proposals, contracts, SLAs, service delivery, tickets and renewals.",
      },
      {
        question: "What is DigiCRM AI's B2B Services CRM?",
        answer:
          "DigiCRM AI's B2B Services CRM is an industry-specific workspace designed for service businesses selling to enterprises. It supports opportunities, contracts, SLAs, renewals and account growth.",
      },
      {
        question: "Which stages are included in the B2B Services pipeline?",
        answer:
          "The configured pipeline includes Lead, Discovery, Proposal, Negotiation, Contract, Delivery and Renewal.",
      },
      {
        question: "Can businesses customise the B2B Services pipeline?",
        answer:
          "Yes. The pipeline is editable at the workspace level. Businesses can rename stages, reorder them or add their own stages through settings.",
      },
      {
        question: "Which workspace objects are available in the B2B Services industry pack?",
        answer:
          "The eight workspace objects are Leads, Accounts, Opportunities, Contracts, SLAs, Renewals, Tickets and Invoices.",
      },
      {
        question: "Does DigiCRM AI support enterprise account management?",
        answer:
          "Yes. Accounts is included as a dedicated workspace object, allowing businesses to organise client account information alongside opportunities, contracts and renewals.",
      },
      {
        question: "Can businesses manage proposals and negotiations?",
        answer:
          "Yes. Proposal and Negotiation are separate stages in the configured B2B Services pipeline, helping teams track commercial opportunities through these activities.",
      },
      {
        question: "Does DigiCRM AI support contract management?",
        answer:
          "Yes. Contracts is included as a dedicated workspace object, and Contract is a stage in the B2B Services pipeline.",
      },
      {
        question: "Can businesses manage SLAs through DigiCRM AI?",
        answer:
          "Yes. SLAs is included as a dedicated workspace object. The platform also supports SLA policies that raise escalations before a breach.",
      },
      {
        question: "Does DigiCRM AI alert teams before an SLA breach?",
        answer:
          "SLA policies can raise escalations before a breach. The specific thresholds, escalation recipients and actions depend on the configured SLA rules.",
      },
      {
        question: "Does the B2B Services CRM include ticket management?",
        answer:
          "Yes. Tickets is included as a dedicated workspace object for maintaining customer service and support request records.",
      },
      {
        question: "What is the Renewal Risk Agent?",
        answer:
          "The Renewal Risk Agent is an AI agent included in the B2B Services industry pack. It supports renewal-risk-related workflows, with its exact indicators and actions depending on configuration.",
      },
      {
        question: "What is the QBR Prep Agent?",
        answer:
          "The QBR Prep Agent supports preparation for Quarterly Business Reviews. Its information sources, report structure and output format depend on the organisation's configuration.",
      },
      {
        question: "Can businesses track contract renewals?",
        answer:
          "Yes. Renewals is included as a dedicated workspace object, and Renewal is the final stage in the configured B2B Services pipeline.",
      },
      {
        question: "Which KPIs are available in the B2B Services dashboard?",
        answer:
          "The four listed KPIs are Win Rate, Contract Value, Renewal Rate and Net Revenue Retention.",
      },
      {
        question: "What is Net Revenue Retention?",
        answer:
          "Net Revenue Retention measures revenue retained from existing customers over a defined period, accounting for expansion and contraction according to the configured reporting methodology.",
      },
      {
        question: "Who is DigiCRM AI's B2B Services CRM designed for?",
        answer:
          "The B2B Services industry pack is built for Account Managers, Delivery Leads and Finance teams.",
      },
      {
        question: "Can clients access documents and invoices through DigiCRM AI?",
        answer:
          "The wider platform includes a client portal with Documents, Approvals, Invoices and Payments. Availability and functionality depend on the organisation's portal configuration.",
      },
      {
        question: "Does DigiCRM AI support account growth and retention reporting?",
        answer:
          "Yes. The B2B Services dashboard includes Renewal Rate and Net Revenue Retention, which help businesses monitor customer retention and revenue performance.",
      },
      {
        question: "Does the B2B Services industry pack include the full DigiCRM AI platform?",
        answer:
          "Yes. Every industry pack inherits the full platform, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function B2BServicesContent() {
  return <ProductContentRenderer sections={sections} />;
}
