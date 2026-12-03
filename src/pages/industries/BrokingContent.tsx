
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "broking-overview",
    eyebrow: "Financial Services",
    title:
      "Broking CRM Software: Account Opening, e-KYC and Trading Account Activation",
    paragraphs: [
      "Stockbroking businesses need to manage more than prospect acquisition. A potential client must move through several stages before becoming an active trading account. This journey can include initial lead engagement, e-KYC, account opening, account funding and the first trade. After activation, brokers also need to maintain client engagement and identify accounts that have become inactive.",
      "DigiCRM AI for Broking is an industry-configured CRM workspace designed to manage this journey from lead acquisition to active trading. It brings lead management, e-KYC tracking, account opening, funding, activation nudges and dealer-desk service workflows into a common operating environment.",
      "The broking pipeline contains seven configured stages: Lead, Contacted, eKYC, Account Opened, Funded, First Trade and Active. This structure helps acquisition and operations teams monitor where each prospective client stands in the account-opening and activation process.",
      "The workspace includes dedicated objects for Leads, Clients, Accounts, Segments, Documents, Tickets and Campaigns. These provide a structured foundation for organising prospect information, client records, trading accounts, customer segments, documents, service requests and campaign activities.",
      "DigiCRM AI also includes two specialised AI agents for broking businesses: an Activation Agent and a Reactivation Agent. Its dashboard tracks Accounts Opened, Funding Rate, First-Trade Conversion and Churn.",
      "A specific capability for dormant client management is also included. Inactivity can trigger reactivation journeys through DigiFlow, helping teams organise follow-up activities for clients who have stopped engaging or trading.",
      "The industry workspace also includes a client portal for documents, approvals, invoices and payments, alongside AI agents that answer from approved policy and update records within their configured permissions.",
    ],
  },
  {
    type: "features",
    id: "broking-at-a-glance",
    eyebrow: "Industry at a Glance",
    title: "Broking CRM at a Glance",
    items: [
      {
        title: "Industry",
        description: "Stockbroking and Investment Broking.",
      },
      {
        title: "Solution",
        description: "DigiCRM AI Broking CRM.",
      },
      {
        title: "Primary Focus",
        description:
          "Lead conversion, trading account opening, funding and activation.",
      },
      {
        title: "Core Capabilities",
        description:
          "Lead management, e-KYC tracking, activation nudges and dealer-desk service workflows.",
      },
      {
        title: "Pipeline Stages",
        description:
          "Lead, Contacted, eKYC, Account Opened, Funded, First Trade and Active.",
      },
      {
        title: "Workspace Objects",
        description:
          "Leads, Clients, Accounts, Segments, Documents, Tickets and Campaigns.",
      },
      {
        title: "Dashboard KPIs",
        description:
          "Accounts Opened, Funding Rate, First-Trade Conversion and Churn.",
      },
      {
        title: "AI Agents",
        description: "Activation Agent and Reactivation Agent.",
      },
      {
        title: "Client Portal",
        description: "Documents, approvals, invoices and payments.",
      },
      {
        title: "Dormant Client Management",
        description:
          "Inactivity-triggered reactivation journeys through DigiFlow.",
      },
      {
        title: "Primary Users",
        description: "Acquisition Heads, Dealers and Support Teams.",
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
    id: "why-broking-teams-choose-digicrm",
    eyebrow: "Why DigiCRM AI",
    title: "Why Broking Teams Choose DigiCRM AI",
    description:
      "A connected environment for managing the journey from lead acquisition to active trading and ongoing client engagement.",
    items: [
      {
        title: "Account Opening and Activation in One Pipeline",
        description:
          "Track the progression from Lead and Contacted through eKYC, Account Opened, Funded, First Trade and Active. This allows acquisition and operations teams to distinguish between newly acquired leads, clients who have completed account opening and clients who have funded their accounts and started trading.",
      },
      {
        title: "e-KYC Stage Tracking",
        description:
          "A dedicated eKYC stage provides a defined point in the account-opening journey for tracking verification-related progress. DigiVerify also provides verification and KYC capabilities as workflow steps. Exact verification methods, providers, checks and integrations depend on the configured implementation.",
      },
      {
        title: "Trading Account Opening Management",
        description:
          "The Account Opened stage represents an important milestone in the broking customer journey. The Accounts object provides a dedicated workspace area for account-related records, while the Clients object maintains client information.",
      },
      {
        title: "Funding and First-Trade Conversion",
        description:
          "Account opening, funding and first trade are separate pipeline stages. The dashboard also tracks Funding Rate and First-Trade Conversion, providing visibility into progression from account creation to funded accounts and initial trading activity.",
      },
      {
        title: "Activation Nudges",
        description:
          "The Activation Agent supports account activation activities and helps teams organise follow-ups with clients who have not progressed through the account-opening or activation journey. Exact triggers, communication channels, timing and actions depend on the configured agent and workflow.",
      },
      {
        title: "Dealer-Desk Service Workflows",
        description:
          "Dealer-desk service workflows are part of the broking solution. Dealers are a primary user group, and the Tickets object provides a dedicated workspace area for organising service-related records.",
      },
      {
        title: "Dormant Client Reactivation",
        description:
          "Inactivity-triggered reactivation journeys in DigiFlow support follow-up activities for clients who have become inactive. The Reactivation Agent supports this process, while the Churn dashboard KPI provides visibility into client churn.",
      },
      {
        title: "AI Agents for Activation and Reactivation",
        description:
          "The Activation Agent supports activities associated with client activation. The Reactivation Agent supports follow-up and reactivation activities for inactive clients. Their exact actions and communication capabilities depend on implementation.",
      },
      {
        title: "Client Portal for Documents and Payments",
        description:
          "The client portal brings documents, approvals, invoices and payments into one place, providing an external interface for client-facing interactions alongside the internal CRM workspace.",
      },
    ],
  },
  {
    type: "steps",
    id: "broking-pipeline",
    eyebrow: "Account Acquisition",
    title: "The Broking Pipeline",
    description:
      "DigiCRM AI provides a seven-stage pipeline designed around the journey from a new prospect to an active trading client.",
    items: [
      {
        title: "Lead",
        description:
          "Organises prospective clients entering the broking acquisition process.",
      },
      {
        title: "Contacted",
        description:
          "Tracks leads that have progressed to the contact stage.",
      },
      {
        title: "eKYC",
        description:
          "Represents the electronic KYC stage in the account-opening journey.",
      },
      {
        title: "Account Opened",
        description:
          "Identifies clients who have reached the account-opening milestone.",
      },
      {
        title: "Funded",
        description:
          "Tracks accounts that have progressed to the funding stage.",
      },
      {
        title: "First Trade",
        description:
          "Identifies clients who have reached their first trading activity.",
      },
      {
        title: "Active",
        description:
          "Represents clients who have progressed to the active stage.",
      },
    ],
  },
  {
    type: "text",
    id: "broking-pipeline-customisation",
    eyebrow: "Workspace Configuration",
    title: "Customising the Broking Pipeline",
    paragraphs: [
      "The stages are configured for broking businesses. Teams can rename, reorder or add stages through workspace settings.",
      "This allows businesses to adapt the pipeline to their internal acquisition, verification, account-opening and activation processes.",
    ],
  },
  {
    type: "features",
    id: "broking-workspace-objects",
    eyebrow: "Workspace Structure",
    title: "Broking Workspace Objects",
    description:
      "The industry workspace includes seven objects for organising acquisition, client, account and service information.",
    items: [
      {
        title: "Leads",
        description:
          "Organises prospective clients and their progress through the acquisition pipeline.",
      },
      {
        title: "Clients",
        description: "Maintains client-related records.",
      },
      {
        title: "Accounts",
        description: "Organises account-related information.",
      },
      {
        title: "Segments",
        description: "Provides a workspace area for organising client segments.",
      },
      {
        title: "Documents",
        description:
          "Organises documents associated with clients and account-related activities.",
      },
      {
        title: "Tickets",
        description: "Maintains service-related records and support requests.",
      },
      {
        title: "Campaigns",
        description: "Organises campaign-related records and activities.",
      },
    ],
  },
  {
    type: "features",
    id: "broking-lead-management",
    eyebrow: "Lead Acquisition",
    title: "Lead Management for Broking Businesses",
    description:
      "Lead acquisition is the starting point of the broking customer journey. Leads may enter through different acquisition activities and need to be tracked as they progress towards account opening.",
    items: [
      {
        title: "Lead Tracking",
        description:
          "The Leads object provides a place to organise prospective clients. The Lead stage identifies newly entered prospects, while the Contacted stage provides a separate milestone for leads that have progressed to the contact stage.",
      },
      {
        title: "Contact Progression",
        description:
          "The Contacted stage helps teams distinguish between newly acquired prospects and leads that have moved forward in the acquisition process, before e-KYC and account opening.",
      },
      {
        title: "Lead-to-Account Journey",
        description:
          "The pipeline connects lead management with e-KYC, account opening, funding and first-trade activity. This allows acquisition teams to track the broader conversion journey rather than measuring lead generation alone.",
      },
    ],
  },
  {
    type: "features",
    id: "broking-ekyc-account-opening",
    eyebrow: "Verification & Onboarding",
    title: "e-KYC and Trading Account Opening",
    description:
      "Electronic KYC is a dedicated stage in the broking pipeline, providing a point for tracking verification-related progress before the Account Opened stage.",
    items: [
      {
        title: "e-KYC Tracking",
        description:
          "Teams can use the pipeline to distinguish e-KYC progress from other acquisition and account-opening activities. Specific documents, identity checks, verification sources and approval rules depend on the configured workflow.",
      },
      {
        title: "Account Opening",
        description:
          "Once the account-opening milestone is reached, the record can progress to Account Opened. The Accounts and Clients objects provide separate workspace areas for organising account-related and client-related records.",
      },
      {
        title: "Verification Within the Wider Platform",
        description:
          "DigiCRM AI includes DigiVerify for verification and KYC capabilities that can be used within workflows and records. The broking page identifies e-KYC as a pipeline stage but does not specify a particular verification provider, integration or automatic approval process.",
      },
    ],
  },
  {
    type: "features",
    id: "broking-funding-first-trade",
    eyebrow: "Client Activation",
    title: "Account Funding and First-Trade Conversion",
    description:
      "A trading account may be opened without immediately becoming a funded or actively used account. DigiCRM AI separates account opening, funding and first trade into distinct pipeline stages.",
    items: [
      {
        title: "Funded Stage",
        description:
          "Represents accounts that have progressed to the funding milestone. This helps teams distinguish account-opening numbers from accounts that have moved further into the customer activation journey.",
      },
      {
        title: "First Trade Stage",
        description:
          "Tracks the next milestone after funding and provides a separate point for monitoring clients who have completed their first trading activity.",
      },
      {
        title: "Active Stage",
        description:
          "Represents clients who have progressed through the configured activation journey. Separating these stages allows broking teams to monitor the movement from account creation to funding, first trade and active status.",
      },
    ],
  },
  {
    type: "features",
    id: "broking-ai-agents",
    eyebrow: "DigiAI",
    title: "AI Agents for Broking",
    description:
      "DigiCRM AI includes two specialised agents in its broking industry pack.",
    items: [
      {
        title: "Activation Agent",
        description:
          "Supports activities associated with moving clients towards account activation. This is relevant to the stages between account opening, funding and first trade. The agent's instructions, available tools, communication channels and permitted record updates depend on configuration.",
      },
      {
        title: "Reactivation Agent",
        description:
          "Supports activities associated with bringing inactive clients back into an engagement journey. It works alongside the dormant-client reactivation capability available through DigiFlow. The precise inactivity criteria, follow-up schedules, communication methods and actions depend on the configured workflow.",
      },
      {
        title: "Approved Policy and Record Updates",
        description:
          "Policy-related responses should be based on published, approved knowledge. Any record updates must operate within the agent's authorised permissions. AI agents should not be treated as independent financial advisers or as systems that make unrestricted investment, trading or compliance decisions.",
      },
    ],
  },
  {
    type: "features",
    id: "broking-dormant-client-management",
    eyebrow: "Client Retention",
    title: "Dormant Client Management and Reactivation",
    description:
      "A client may complete account opening and funding but later stop engaging with the platform or trading. DigiCRM AI supports dormant client tracking through inactivity-triggered reactivation journeys in DigiFlow.",
    items: [
      {
        title: "Inactivity Triggers",
        description:
          "Inactivity can trigger reactivation journeys in DigiFlow, connecting dormant-client identification with a configured follow-up workflow.",
      },
      {
        title: "Reactivation Journeys",
        description:
          "DigiFlow is the platform's no-code AI workflow builder. It supports triggers, conditions, AI decisions, actions, human approvals, branching and run history. In the broking context, it is used to support reactivation journeys triggered by inactivity. Exact inactivity thresholds, follow-up sequences, communication channels and actions depend on workflow configuration.",
      },
      {
        title: "Reactivation Agent",
        description:
          "The Reactivation Agent supports the reactivation process by working within configured agent instructions and permissions. It is designed for follow-up activities involving clients who have become inactive.",
      },
      {
        title: "Churn Monitoring",
        description:
          "Churn is one of the four dashboard KPIs in the broking industry pack. It provides visibility into client churn alongside account opening, funding and first-trade conversion.",
      },
    ],
  },
  {
    type: "features",
    id: "broking-dealer-desk",
    eyebrow: "Service Operations",
    title: "Dealer-Desk Service Workflows",
    description:
      "Dealer-desk service workflows are specifically included in the broking solution's positioning. Dealers are identified as a primary user group, and the workspace includes a Tickets object for organising service-related records.",
    items: [
      {
        title: "Dealer Operations",
        description:
          "Dealers can work within the broader client and account environment while handling service-related activities. Specific dealer-desk tasks, assignment rules and escalation procedures depend on the organisation's configured workflows.",
      },
      {
        title: "Ticket Management",
        description:
          "The Tickets object provides a dedicated area for service-related records. DigiCRM AI's wider Service Cloud includes ticket management capabilities such as SLA timers, macros and canned replies. The precise features enabled in a particular broking workspace depend on the configured product setup.",
      },
      {
        title: "Support Team Coordination",
        description:
          "Support teams are listed as primary users of the broking industry pack. The shared workspace connects service records with the broader client and account management environment.",
      },
    ],
  },
  {
    type: "features",
    id: "broking-client-portal",
    eyebrow: "DigiPortal",
    title: "Client Portal for Broking Businesses",
    description:
      "DigiCRM AI includes a client portal with four listed areas.",
    items: [
      {
        title: "Documents",
        description:
          "The portal provides a place for client-facing document interactions. This can support document-related activities associated with the account-opening journey.",
      },
      {
        title: "Approvals",
        description:
          "Approval functionality is included in the portal experience. Specific approval stages and permissions depend on the configured process.",
      },
      {
        title: "Invoices",
        description:
          "The portal includes invoice-related functionality, providing a place for clients to interact with invoice information.",
      },
      {
        title: "Payments",
        description:
          "Payments are listed as a client portal capability. This should not be interpreted as automatic trading-account funding, payment processing or bank reconciliation. The exact payment workflow and external connections depend on configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "broking-dashboard-kpis",
    eyebrow: "Reports & Dashboards",
    title: "Reports and Dashboards for Broking Teams",
    description:
      "DigiCRM AI includes four dashboard KPIs designed for the broking industry.",
    items: [
      {
        title: "Accounts Opened",
        description:
          "Provides visibility into account-opening activity and helps acquisition teams monitor the number of clients reaching the account-opening milestone.",
      },
      {
        title: "Funding Rate",
        description:
          "Tracks the rate at which opened accounts progress to funding, helping teams distinguish between accounts that have been opened and those that have progressed to funding.",
      },
      {
        title: "First-Trade Conversion",
        description:
          "Measures progression to the first-trade milestone and provides a view of how effectively the business moves clients beyond account opening and funding.",
      },
      {
        title: "Churn",
        description:
          "Provides visibility into client loss or inactivity according to the workspace's configured measurement rules. It complements the Reactivation Agent and DigiFlow's inactivity-triggered reactivation journeys.",
      },
    ],
  },
  {
    type: "features",
    id: "broking-team-workflows",
    eyebrow: "Team Workflows",
    title: "How DigiCRM AI Supports Different Broking Teams",
    items: [
      {
        title: "Acquisition Heads",
        description:
          "Acquisition heads can use the pipeline and dashboard to monitor lead progression, account openings, funding and first-trade conversion. The Leads and Campaigns objects provide dedicated areas for organising acquisition-related records and campaign activities.",
      },
      {
        title: "Dealers",
        description:
          "Dealers are identified as a primary user group. The workspace includes dealer-desk service workflows and a Tickets object for organising service-related records.",
      },
      {
        title: "Support Teams",
        description:
          "Support teams can work with client records and tickets within the broader broking workspace. The wider platform also includes DigiService for ticketing and support workflows.",
      },
    ],
  },
  {
    type: "features",
    id: "broking-product-suite",
    eyebrow: "DigiCRM AI Platform",
    title: "How the DigiCRM AI Product Suite Supports Broking",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. The broking workspace combines the platform's products with an account-opening and trading-activation pipeline.",
    items: [
      {
        title: "DigiCRM",
        description:
          "Core CRM for managing leads, clients, accounts and acquisition pipelines.",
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
    id: "broking-use-cases",
    eyebrow: "Practical Applications",
    title: "Broking CRM Use Cases",
    items: [
      {
        title: "New Client Acquisition",
        description:
          "Organise prospects through the Leads object and track their progression through Lead and Contacted stages.",
      },
      {
        title: "e-KYC Progress Tracking",
        description:
          "The eKYC stage provides a dedicated point for tracking verification-related progress in the account-opening journey.",
      },
      {
        title: "Trading Account Opening",
        description:
          "The Account Opened stage and Accounts object help teams organise account-opening milestones and account-related records.",
      },
      {
        title: "Funded Account Tracking",
        description:
          "The Funded stage and Funding Rate KPI provide visibility into accounts that progress beyond account opening.",
      },
      {
        title: "First-Trade Conversion",
        description:
          "The First Trade stage and First-Trade Conversion KPI help teams monitor the transition from account funding to initial trading activity.",
      },
      {
        title: "Client Activation",
        description:
          "The Activation Agent supports configured activities associated with moving clients towards active status.",
      },
      {
        title: "Dormant Client Reactivation",
        description:
          "Inactivity-triggered DigiFlow journeys and the Reactivation Agent support follow-up activities for dormant clients.",
      },
      {
        title: "Dealer-Desk Support",
        description:
          "Dealers and support teams can organise service-related records through the Tickets object and broader client workspace.",
      },
      {
        title: "Campaign Management",
        description:
          "The Campaigns and Segments objects provide dedicated areas for organising campaign-related and client-segment records.",
      },
    ],
  },
  {
    type: "benefits",
    id: "broking-benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of an Industry-Specific Broking CRM",
    items: [
      {
        title: "A Pipeline Designed Around Trading Account Activation",
        description:
          "The seven-stage pipeline follows the progression from Lead to Active, with separate milestones for e-KYC, account opening, funding and first trade.",
      },
      {
        title: "Better Visibility into Account Conversion",
        description:
          "Accounts Opened, Funding Rate and First-Trade Conversion provide separate indicators for monitoring the account acquisition and activation journey.",
      },
      {
        title: "Structured e-KYC Tracking",
        description:
          "A dedicated eKYC stage helps teams organise verification-related progress within the account-opening pipeline.",
      },
      {
        title: "Dedicated Activation and Reactivation Agents",
        description:
          "The Activation Agent and Reactivation Agent support configured workflows for client activation and follow-up.",
      },
      {
        title: "Dormant Client Reactivation",
        description:
          "DigiFlow can trigger reactivation journeys based on inactivity, providing a structured approach to dormant-client follow-up.",
      },
      {
        title: "Dealer-Desk and Support Coordination",
        description:
          "Dealer-desk service workflows, the Tickets object and support-oriented platform capabilities provide a shared environment for customer service activities.",
      },
      {
        title: "Client-Facing Portal",
        description:
          "Documents, approvals, invoices and payments are available through the client portal.",
      },
      {
        title: "Configurable Industry Workspace",
        description:
          "The pipeline can be renamed, reordered or expanded. The industry pack also inherits the wider platform's terminology, fields, stages and KPIs.",
      },
    ],
  },
  {
    type: "faq",
    id: "broking-faqs",
    eyebrow: "FAQs",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What is DigiCRM AI for Broking?",
        answer:
          "DigiCRM AI for Broking is an industry-configured CRM workspace designed to manage the journey from lead acquisition to active trading. It supports lead tracking, e-KYC, account opening, funding, first-trade conversion, client activation and dealer-desk service workflows.",
      },
      {
        question: "Who can use DigiCRM AI Broking CRM?",
        answer:
          "The broking workspace is designed primarily for acquisition heads, dealers and support teams.",
      },
      {
        question:
          "What are the main features of DigiCRM AI for broking businesses?",
        answer:
          "Its main capabilities include lead management, a configured account-opening pipeline, e-KYC tracking, activation and reactivation agents, dormant-client reactivation journeys, dealer-desk service workflows, client portals and performance dashboards.",
      },
      {
        question: "Which stages are available in the broking pipeline?",
        answer:
          "The configured stages are Lead, Contacted, eKYC, Account Opened, Funded, First Trade and Active.",
      },
      {
        question: "Can the broking pipeline be customised?",
        answer:
          "Yes. Businesses can rename, reorder or add stages through workspace settings.",
      },
      {
        question: "Which workspace objects are available?",
        answer:
          "The broking workspace includes Leads, Clients, Accounts, Segments, Documents, Tickets and Campaigns.",
      },
      {
        question: "Does DigiCRM AI support e-KYC tracking?",
        answer:
          "Yes. eKYC is a dedicated stage in the broking pipeline. The specific verification methods, providers and approval processes depend on the configured implementation.",
      },
      {
        question:
          "Does DigiCRM AI automatically complete trading account opening?",
        answer:
          "The platform provides a pipeline for tracking account-opening progress. The industry page does not specify automatic completion of every account-opening procedure or external broker integration.",
      },
      {
        question: "Can the platform track funded trading accounts?",
        answer:
          "Yes. Funded is a separate pipeline stage, and Funding Rate is one of the dashboard KPIs.",
      },
      {
        question: "Does DigiCRM AI track first-trade conversion?",
        answer:
          "Yes. First Trade is a dedicated pipeline stage, and First-Trade Conversion is a dashboard KPI.",
      },
      {
        question: "What is the Activation Agent?",
        answer:
          "The Activation Agent is a specialised AI agent included in the broking industry pack. It supports configured activities associated with moving clients towards account activation.",
      },
      {
        question: "What is the Reactivation Agent?",
        answer:
          "The Reactivation Agent supports follow-up and reactivation activities for clients who have become inactive.",
      },
      {
        question: "Can DigiCRM AI track dormant clients?",
        answer:
          "Yes. The broking page confirms that dormant clients can be tracked and that inactivity triggers reactivation journeys in DigiFlow.",
      },
      {
        question: "How does dormant client reactivation work?",
        answer:
          "DigiFlow supports inactivity-triggered reactivation journeys. The exact inactivity criteria, follow-up sequence, communication channels and actions depend on the configured workflow.",
      },
      {
        question: "Does DigiCRM AI include dealer-desk workflows?",
        answer:
          "Yes. Dealer-desk service workflows are part of the broking solution's positioning. Dealers are also listed as a primary user group.",
      },
      {
        question: "Can support teams manage client service requests?",
        answer:
          "The workspace includes a Tickets object for organising service-related records. The wider platform also includes DigiService for customer support and ticket management.",
      },
      {
        question: "What dashboard KPIs are available for broking businesses?",
        answer:
          "The four listed KPIs are Accounts Opened, Funding Rate, First-Trade Conversion and Churn.",
      },
      {
        question: "Does DigiCRM AI provide a client portal?",
        answer:
          "Yes. The client portal includes documents, approvals, invoices and payments.",
      },
      {
        question: "Which AI capabilities are available in the broking industry pack?",
        answer:
          "The industry pack includes an Activation Agent and a Reactivation Agent. These operate within configured instructions, approved knowledge, tools and permissions.",
      },
      {
        question:
          "Which other DigiCRM AI products are available to broking businesses?",
        answer:
          "The broking industry pack inherits the full platform, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function BrokingContent() {
  return <ProductContentRenderer sections={sections} />;
}
