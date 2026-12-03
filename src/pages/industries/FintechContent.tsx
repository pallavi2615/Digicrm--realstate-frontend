
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  // -------------------------------------------------------------------------
  // 1. FINTECH OVERVIEW
  // PDF pages 1–2
  // -------------------------------------------------------------------------
  {
    type: "text",
    id: "fintech-overview",
    eyebrow: "Financial Services | Fintech",
    title:
      "Fintech CRM Software: Digital Onboarding, KYC Verification and Customer Management",
    description:
      "DigiCRM AI Fintech CRM is designed around digital customer acquisition and onboarding.",
    paragraphs: [
      "Fintech businesses operate in a digital-first environment where customer acquisition, application processing, identity verification, underwriting and activation are closely connected. Managing these activities across disconnected systems can make it difficult to track application progress, identify onboarding delays and maintain a consistent view of each customer.",
      "DigiCRM AI for Fintech provides an industry-configured CRM workspace designed around digital acquisition and customer onboarding. It connects lead management, application stages, verification activities, customer documents, AI agents and reporting within a common operating environment.",
      "The fintech workspace comes with a predefined pipeline that moves prospects from initial contact through qualification, application, verification and underwriting to approval and activation. Teams can rename, reorder or add pipeline stages according to their operational requirements.",
      "The setup also includes fintech-specific workspace objects such as Applications, Customers, Products, Deals, Documents, Verification and Tickets. These records help organise information around the customer and their onboarding journey.",
      "A central part of the solution is verification within the application pipeline. The platform supports PAN, GST, bank account and bureau verification through DigiVerify. Its fintech page also describes verification steps running inside DigiFlow when a lead is created.",
      "DigiCRM AI combines these capabilities with a client portal, AI agents and dashboards to support the teams responsible for acquisition, risk, compliance and customer support.",
    ],
  },

  // -------------------------------------------------------------------------
  // 2. WHY FINTECH TEAMS CHOOSE DIGICRM AI
  // PDF pages 2–4
  // -------------------------------------------------------------------------
  {
    type: "benefits",
    id: "fintech-why-choose",
    eyebrow: "Why DigiCRM AI for Fintech",
    title: "Why Fintech Teams Choose DigiCRM AI",
    description:
      "An industry-configured environment connects application progress, verification, customer interaction and onboarding visibility.",
    items: [
      {
        title: "Industry-Specific Application Pipeline",
        description:
          "The fintech workspace comes with a pipeline designed around the stages of digital customer onboarding. Instead of adapting a generic sales pipeline from scratch, teams begin with stages that reflect the movement from a new lead to an activated customer. The configured stages include New, Contacted, Qualified, Application, Verification, Underwriting, Approved and Activated. Each stage provides a way to organise applications according to their current progress. Teams can also edit the pipeline to match their internal processes.",
      },
      {
        title: "Verification Within the Onboarding Journey",
        description:
          "Identity and business verification are important parts of fintech onboarding. DigiCRM AI connects verification capabilities to the application pipeline through DigiVerify. The fintech setup specifically identifies PAN, GST, bank account and bureau verification. The fintech page also describes verification steps running inside DigiFlow when a lead is created, placing verification within the workflow rather than treating it as an entirely separate activity. Exact verification methods, data returned and provider connections depend on the configured verification services.",
      },
      {
        title: "Client Portal for Documents and Applications",
        description:
          "The client portal provides a common place for customers to interact with the business during the onboarding process. The fintech workspace highlights documents, approvals, invoices and payments within the portal. This gives customers a designated interface for activities associated with their applications. Exact portal permissions and payment-processing arrangements depend on the configured setup.",
      },
      {
        title: "AI Agents for Onboarding Activities",
        description:
          "DigiCRM AI includes three fintech-specific agent types: Lead Qualification Agent, KYC Nudge Agent and WhatsApp Onboarding Agent. These agents are designed around common fintech workflows. Their exact instructions, knowledge sources, available tools and permissions depend on configuration. AI responses concerning policies should use published and approved business knowledge. Actions that affect CRM records or send communications must follow applicable permissions and approval settings.",
      },
      {
        title: "Reports and Dashboards",
        description:
          "Fintech teams need visibility into how prospects move through acquisition and onboarding. DigiCRM AI includes dashboard indicators for activation rate, drop-off by step, customer acquisition cost by channel and time to activate. These KPIs help teams examine different parts of the customer journey. For example, drop-off by step can help identify where applications are losing momentum, while time to activate provides a measure of how long customers take to move through the onboarding process.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 3. FINTECH PIPELINE
  // PDF pages 4–5
  // -------------------------------------------------------------------------
  {
    type: "steps",
    id: "fintech-pipeline",
    eyebrow: "Application Management",
    title: "The Fintech Pipeline",
    description:
      "DigiCRM AI provides a configured fintech pipeline with eight stages. These stages can be renamed, reordered or expanded from workspace settings.",
    items: [
      {
        title: "New",
        description:
          "Records a newly captured prospect or lead.",
      },
      {
        title: "Contacted",
        description:
          "Tracks leads that have entered the initial communication stage.",
      },
      {
        title: "Qualified",
        description:
          "Organises prospects identified as qualified for the next step.",
      },
      {
        title: "Application",
        description:
          "Tracks prospects who have entered the application process.",
      },
      {
        title: "Verification",
        description:
          "Represents the identity, business or other verification stage.",
      },
      {
        title: "Underwriting",
        description:
          "Tracks applications undergoing underwriting.",
      },
      {
        title: "Approved",
        description:
          "Organises applications that have reached the approval stage.",
      },
      {
        title: "Activated",
        description:
          "Tracks customers who have reached activation.",
      },
    ],
  },
  {
    type: "text",
    id: "fintech-pipeline-configuration",
    eyebrow: "Configurable Workflows",
    title: "Editable Pipeline Configuration",
    description:
      "The predefined fintech pipeline provides a starting structure that businesses can adapt to their own onboarding processes.",
    paragraphs: [
      "The predefined stages are not fixed. Fintech businesses can rename existing stages, change their order or introduce additional stages to reflect their internal operating procedures.",
      "This is useful for organisations with different onboarding journeys for products, customer categories or application types.",
      "The pipeline provides a shared view of application progress for teams involved in growth, risk, compliance and support.",
    ],
  },

  // -------------------------------------------------------------------------
  // 4. FINTECH WORKSPACE OBJECTS
  // PDF pages 4–5
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "fintech-workspace-objects",
    eyebrow: "Workspace Structure",
    title: "Fintech Workspace Objects",
    description:
      "The fintech setup includes dedicated workspace objects for organising customer and application information. Their fields and relationships can be configured to reflect the information a business needs to maintain.",
    items: [
      {
        title: "Leads",
        description:
          "Organises prospective customers entering the acquisition process.",
      },
      {
        title: "Customers",
        description:
          "Maintains customer-related records.",
      },
      {
        title: "Applications",
        description:
          "Tracks customer applications through the onboarding pipeline.",
      },
      {
        title: "Products",
        description:
          "Organises product-related records.",
      },
      {
        title: "Deals",
        description:
          "Maintains deal-related information.",
      },
      {
        title: "Documents",
        description:
          "Organises documents associated with customer or application processes.",
      },
      {
        title: "Verification",
        description:
          "Represents verification-related records and activities.",
      },
      {
        title: "Tickets",
        description:
          "Organises support requests and customer issues.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 5. VERIFICATION AND KYC MANAGEMENT
  // PDF pages 5–6
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "fintech-verification",
    eyebrow: "DigiVerify",
    title: "Verification and KYC Management",
    description:
      "Verification is a central part of the DigiCRM AI fintech setup. The platform connects verification capabilities to the customer onboarding process through DigiVerify.",
    items: [
      {
        title: "PAN Verification",
        label: "Fintech-specific capability",
        description:
          "Supports PAN-related identity checks.",
      },
      {
        title: "GST Verification",
        label: "Fintech-specific capability",
        description:
          "Supports business and GST-related verification.",
      },
      {
        title: "Bank Account Verification",
        label: "Fintech-specific capability",
        description:
          "Supports bank account verification activities.",
      },
      {
        title: "Bureau Verification",
        label: "Fintech-specific capability",
        description:
          "Supports bureau-related verification processes.",
      },
      {
        title: "Aadhaar Verification",
        label: "Wider DigiVerify capability",
        description:
          "Available within the wider DigiVerify capability set.",
      },
      {
        title: "Udyam Verification",
        label: "Wider DigiVerify capability",
        description:
          "Available within the wider DigiVerify capability set.",
      },
      {
        title: "DL / RC Verification",
        label: "Wider DigiVerify capability",
        description:
          "Available within the wider DigiVerify capability set.",
      },
      {
        title: "KYC / KYB",
        label: "Wider DigiVerify capability",
        description:
          "Supports identity and business verification workflows.",
      },
      {
        title: "Document OCR",
        label: "Wider DigiVerify capability",
        description:
          "Supports document data extraction workflows.",
      },
    ],
  },
  {
    type: "text",
    id: "fintech-verification-qualification",
    eyebrow: "Verification Scope",
    title: "Verification Through DigiFlow",
    description:
      "DigiFlow provides the workflow layer through which verification steps can be included in business processes.",
    paragraphs: [
      "The fintech page describes DigiVerify steps running inside DigiFlow when a lead is created. This allows verification to form part of the configured lead and onboarding workflow.",
      "A verification workflow can be organised around the relevant lead or application record, with subsequent steps determined by the configured process.",
      "The fintech page specifically highlights PAN, GST, bank and bureau verification. Other capabilities are listed in the wider DigiVerify product offering and should be configured according to the business's requirements.",
      "The exact checks, verification providers, decision rules and actions following a verification result depend on the implementation.",
    ],
  },

  // -------------------------------------------------------------------------
  // 6. CLIENT PORTAL FOR FINTECH CUSTOMERS
  // PDF page 6
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "fintech-client-portal",
    eyebrow: "DigiPortal",
    title: "Client Portal for Fintech Customers",
    description:
      "The client portal provides an external interface for customers interacting with a fintech business. The fintech workspace highlights four main areas.",
    items: [
      {
        title: "Documents",
        description:
          "Customers can use the portal for document-related activities associated with their applications. This provides a designated place for document interaction during onboarding.",
      },
      {
        title: "Approvals",
        description:
          "The portal includes approval-related functionality, allowing approval activities to form part of the customer-facing process. The exact approval stages and permissions depend on configuration.",
      },
      {
        title: "Invoices",
        description:
          "Invoice-related information is included within the portal experience, giving customers a place to interact with invoice records.",
      },
      {
        title: "Payments",
        description:
          "Payments are also included in the portal's listed capabilities. This should be distinguished from automatic payment processing or bank reconciliation. Payment records and external payment connections depend on the configured setup.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 7. AI AGENTS IN THE FINTECH WORKSPACE
  // PDF pages 7–8
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "fintech-ai-agents",
    eyebrow: "DigiAI",
    title: "AI Agents in the Fintech Workspace",
    description:
      "DigiCRM AI includes three agents specifically identified for the fintech industry pack.",
    items: [
      {
        title: "Lead Qualification Agent",
        description:
          "The Lead Qualification Agent is designed for the lead qualification stage. It supports the process of organising and assessing incoming prospects before they move further into the application pipeline. Its exact qualification criteria and actions depend on the instructions and tools configured for the agent.",
      },
      {
        title: "KYC Nudge Agent",
        description:
          "The KYC Nudge Agent supports follow-up activities related to KYC. It is intended for onboarding processes in which customers may need reminders or additional communication to progress through verification. The messages, timing and communication permissions depend on the configured workflow and channels.",
      },
      {
        title: "WhatsApp Onboarding Agent",
        description:
          "The WhatsApp Onboarding Agent is designed around customer communication during onboarding. WhatsApp messaging requires the relevant configuration. WhatsApp functionality should not be interpreted as unrestricted or automatic WhatsApp Business API messaging in every setup.",
      },
    ],
  },
  {
    type: "text",
    id: "fintech-ai-agent-governance",
    eyebrow: "Agent Configuration",
    title: "Configured AI Instructions, Tools and Permissions",
    description:
      "Fintech AI agents operate according to the instructions and configuration established for the business.",
    paragraphs: [
      "The exact instructions, knowledge sources, available tools and permissions of the fintech agents depend on configuration.",
      "AI responses concerning policies should use published and approved business knowledge.",
      "Actions that affect CRM records or send communications must follow the applicable permissions and approval settings.",
      "The messages, timing and communication permissions for KYC follow-ups depend on the configured workflow and channels.",
    ],
  },

  // -------------------------------------------------------------------------
  // 8. REPORTS AND DASHBOARDS
  // PDF pages 7–8
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "fintech-dashboard-kpis",
    eyebrow: "Reports and Analytics",
    title: "Reports and Dashboards for Fintech Teams",
    description:
      "DigiCRM AI includes four fintech-specific dashboard KPIs. These indicators provide growth and operations teams with a shared view of acquisition and onboarding performance.",
    items: [
      {
        title: "Activation Rate",
        label: "Customer activation",
        description:
          "Measures the proportion of customers or applications reaching activation. Helps assess how effectively acquisition and onboarding processes convert prospects into activated customers.",
      },
      {
        title: "Drop-off by Step",
        label: "Onboarding progression",
        description:
          "Measures the stages where customers or applications stop progressing. Helps identify friction in the onboarding journey.",
      },
      {
        title: "CAC per Channel",
        label: "Acquisition cost",
        description:
          "Measures customer acquisition cost associated with different channels. Helps compare acquisition channels and understand their relative costs.",
      },
      {
        title: "Time to Activate",
        label: "Activation timeline",
        description:
          "Measures the time taken to move a customer through the process to activation. Helps assess onboarding timelines and operational delays.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 9. HOW DIGICRM AI SUPPORTS FINTECH TEAMS
  // PDF page 8
  // -------------------------------------------------------------------------
  {
    type: "benefits",
    id: "fintech-teams",
    eyebrow: "Teams and Operations",
    title: "How DigiCRM AI Supports Fintech Teams",
    description:
      "The fintech workspace identifies growth, risk and compliance, and customer support as its primary teams.",
    items: [
      {
        title: "Growth Teams",
        description:
          "Growth teams can use the lead and application pipeline to organise prospects, monitor progression and understand where customers drop out of the onboarding journey. The activation rate, CAC per channel and time-to-activate KPIs provide additional visibility into acquisition performance.",
      },
      {
        title: "Risk and Compliance Teams",
        description:
          "Risk and compliance teams are among the primary groups identified for the fintech workspace. They can work with verification-related records and the underwriting stage as part of the configured application process. The platform's verification capabilities and workflow configuration can help organise these activities. Specific compliance checks, regulatory controls and approval requirements must be established for each business.",
      },
      {
        title: "Customer Support Teams",
        description:
          "Support teams are also identified as a primary user group. The fintech workspace includes Tickets as a workspace object, while the wider DigiCRM AI suite includes DigiService for support ticket and SLA management. This creates a connected environment for handling customer issues alongside application and customer records, subject to the configured workspace and permissions.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 10. HOW THE PRODUCT SUITE WORKS FOR FINTECH
  // PDF pages 8–9
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "fintech-product-suite",
    eyebrow: "DigiCRM AI Product Ecosystem",
    title: "How the DigiCRM AI Product Suite Works for Fintech",
    description:
      "Every industry pack inherits the wider DigiCRM AI platform. Fintech businesses can use the product suite to organise different parts of their customer and operational workflows.",
    items: [
      {
        title: "DigiCRM",
        label: "Core CRM",
        description:
          "Core CRM for managing leads, customers, deals and the sales pipeline.",
      },
      {
        title: "DigiMarketing",
        label: "Marketing",
        description:
          "Supports campaigns, customer journeys, segmentation, lead capture and attribution.",
      },
      {
        title: "DigiSales",
        label: "Sales execution",
        description:
          "Supports field and inside-sales execution.",
      },
      {
        title: "DigiService",
        label: "Customer service",
        description:
          "Supports customer service, tickets, escalations and SLA management.",
      },
      {
        title: "DigiAI",
        label: "AI assistants and agents",
        description:
          "Provides AI assistants and specialised agents.",
      },
      {
        title: "DigiFlow",
        label: "Workflow automation",
        description:
          "Provides no-code workflow building with triggers, conditions, actions, AI decisions and human approvals.",
      },
      {
        title: "DigiVerify",
        label: "Verification",
        description:
          "Provides verification capabilities that can be included in workflows and records.",
      },
      {
        title: "DigiPortal",
        label: "External portals",
        description:
          "Provides customer, partner and dealer portals.",
      },
    ],
  },
  {
    type: "text",
    id: "fintech-industry-configuration",
    eyebrow: "Industry-Specific Configuration",
    title: "A Fintech-Oriented Workspace",
    description:
      "The industry configuration brings the wider platform capabilities into a fintech-oriented workspace.",
    paragraphs: [
      "The industry configuration brings these capabilities into a fintech-oriented workspace, with terminology, records, pipeline stages and KPIs suited to the industry.",
    ],
  },

  // -------------------------------------------------------------------------
  // 11. FINTECH USE CASES
  // PDF pages 9–10
  // -------------------------------------------------------------------------
  {
    type: "benefits",
    id: "fintech-use-cases",
    eyebrow: "Practical Applications",
    title: "Fintech Use Cases",
    description:
      "DigiCRM AI brings together customer acquisition, application progression, verification and onboarding visibility for common fintech workflows.",
    items: [
      {
        title: "Digital Customer Onboarding",
        description:
          "Fintech businesses can organise prospects through the configured pipeline, from initial contact to application, verification, underwriting, approval and activation. The client portal provides an additional interface for document and application-related interactions.",
      },
      {
        title: "KYC Follow-ups",
        description:
          "The KYC Nudge Agent is designed to support communication associated with KYC activities. It can form part of a configured onboarding process in which customers need reminders to progress through verification.",
      },
      {
        title: "Lead Qualification",
        description:
          "The Lead Qualification Agent supports the qualification stage, while the industry pipeline provides a common structure for tracking prospects as they move towards application.",
      },
      {
        title: "Verification Workflows",
        description:
          "DigiVerify capabilities can be included in workflows through DigiFlow. The fintech setup specifically identifies PAN, GST, bank and bureau verification.",
      },
      {
        title: "Customer Acquisition Analysis",
        description:
          "The CAC per channel dashboard KPI helps teams examine acquisition costs across channels. Activation rate and time to activate provide additional measures for evaluating the customer journey.",
      },
      {
        title: "Application Drop-off Monitoring",
        description:
          "The drop-off by step KPI helps identify where applicants stop progressing. Teams can use this information to investigate onboarding friction and review their application processes.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 12. BENEFITS OF AN INDUSTRY-SPECIFIC FINTECH CRM
  // PDF pages 10–11
  // -------------------------------------------------------------------------
  {
    type: "benefits",
    id: "fintech-benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of an Industry-Specific Fintech CRM",
    description:
      "A fintech-oriented workspace connects application stages, verification capabilities, customer information, portal access, AI agents and onboarding performance indicators.",
    items: [
      {
        title: "A Pipeline Designed Around Fintech Applications",
        description:
          "The configured stages reflect a fintech onboarding journey rather than a generic sales process. Teams can also adapt the stages to match their own products and procedures.",
      },
      {
        title: "Verification Connected to Customer Workflows",
        description:
          "PAN, GST, bank and bureau verification are identified within the fintech setup. DigiVerify and DigiFlow provide the verification and workflow components.",
      },
      {
        title: "A Common Workspace for Customer Information",
        description:
          "Leads, Customers, Applications, Products, Deals, Documents, Verification and Tickets are included as workspace objects, giving teams a structured environment for related records.",
      },
      {
        title: "Customer-Facing Portal Access",
        description:
          "The client portal brings documents, approvals, invoices and payments into one customer-facing experience.",
      },
      {
        title: "Dedicated AI Agents",
        description:
          "The fintech pack identifies agents for lead qualification, KYC nudges and WhatsApp onboarding, aligning AI capabilities with common onboarding activities.",
      },
      {
        title: "Visibility Into Acquisition and Activation",
        description:
          "The dashboard KPIs cover activation rate, drop-off by step, CAC per channel and time to activate. These indicators help teams understand acquisition and onboarding performance.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 13. FINTECH FAQs
  // PDF pages 11–13
  // Uses the exact expandable FAQ UI from ProductContentRenderer.
  // -------------------------------------------------------------------------
  {
    type: "faq",
    id: "fintech-faq",
    eyebrow: "Frequently Asked Questions",
    title: "Frequently Asked Questions About DigiCRM AI for Fintech",
    description:
      "Answers to common questions about the fintech CRM workspace, onboarding pipeline, verification capabilities, AI agents and reporting.",
    items: [
      {
        question: "What is DigiCRM AI for Fintech?",
        answer:
          "DigiCRM AI for Fintech is an industry-configured CRM workspace designed for digital customer acquisition and onboarding. It includes a fintech application pipeline, verification capabilities, a client portal, AI agents, workspace objects and industry-specific dashboards.",
      },
      {
        question: "Who can use DigiCRM AI for Fintech?",
        answer:
          "The fintech workspace is designed for fintech businesses and teams involved in customer acquisition, onboarding, risk, compliance and support.",
      },
      {
        question: "What are the main features of DigiCRM AI for Fintech?",
        answer:
          "Its main features include an industry-specific application pipeline, PAN/GST/bank/bureau verification, client portal, AI agents, workspace objects and reports and dashboards.",
      },
      {
        question: "Which pipeline stages are available in the fintech setup?",
        answer:
          "The configured pipeline includes New, Contacted, Qualified, Application, Verification, Underwriting, Approved and Activated.",
      },
      {
        question: "Can fintech businesses customise the pipeline?",
        answer:
          "Yes. The stages can be renamed, reordered or expanded through workspace settings.",
      },
      {
        question: "Which verification capabilities are included in the fintech setup?",
        answer:
          "The fintech page specifically identifies PAN, GST, bank account and bureau verification. The wider DigiVerify product also lists Aadhaar, Udyam, DL/RC, KYC/KYB and document OCR capabilities.",
      },
      {
        question: "Can verification run automatically?",
        answer:
          "The fintech page states that DigiVerify steps run inside DigiFlow when a lead is created. The exact checks, decision rules and subsequent actions depend on the configured workflow.",
      },
      {
        question: "What is DigiVerify?",
        answer:
          "DigiVerify is the verification component of DigiCRM AI. It provides verification capabilities that can be included in workflows or associated with records.",
      },
      {
        question: "What is DigiFlow used for?",
        answer:
          "DigiFlow is the no-code workflow builder within the DigiCRM AI suite. It provides workflow capabilities such as triggers, conditions, actions, AI decisions, branching and human approvals.",
      },
      {
        question: "Which AI agents are available in the fintech workspace?",
        answer:
          "The fintech pack identifies a Lead Qualification Agent, KYC Nudge Agent and WhatsApp Onboarding Agent.",
      },
      {
        question: "What does the Lead Qualification Agent do?",
        answer:
          "It supports the lead qualification process. Its exact qualification criteria and available actions depend on how the agent is configured.",
      },
      {
        question: "What is the purpose of the KYC Nudge Agent?",
        answer:
          "The KYC Nudge Agent supports follow-up communication associated with KYC activities during customer onboarding.",
      },
      {
        question:
          "Does DigiCRM AI provide a customer portal for fintech businesses?",
        answer:
          "Yes. The fintech setup includes a client portal for documents, approvals, invoices and payments.",
      },
      {
        question: "Which workspace objects are available?",
        answer:
          "The fintech workspace includes Leads, Customers, Applications, Products, Deals, Documents, Verification and Tickets.",
      },
      {
        question: "Which KPIs are available in the fintech dashboard?",
        answer:
          "The listed KPIs are activation rate, drop-off by step, CAC per channel and time to activate.",
      },
      {
        question: "Can DigiCRM AI help identify onboarding drop-offs?",
        answer:
          "The fintech dashboard includes drop-off by step, which helps teams identify where customers or applications stop progressing through the onboarding pipeline.",
      },
      {
        question: "Which teams can use the fintech workspace?",
        answer:
          "The fintech page identifies growth leads, risk and compliance teams, and support teams as its primary users.",
      },
      {
        question: "Does the fintech setup include customer support management?",
        answer:
          "The fintech workspace includes Tickets as a workspace object. DigiService, another component of the wider platform, provides customer support capabilities such as ticket management, escalations and SLA management.",
      },
      {
        question:
          "Can the fintech workspace be adapted to different business processes?",
        answer:
          "Yes. The pipeline stages can be edited, and the workspace is based on an industry configuration that inherits the platform's terminology, fields, stages and KPIs.",
      },
      {
        question:
          "Which other DigiCRM AI products are available to fintech businesses?",
        answer:
          "The fintech pack inherits the wider suite, which includes DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function FintechContent() {
  return <ProductContentRenderer sections={sections} />;
}
