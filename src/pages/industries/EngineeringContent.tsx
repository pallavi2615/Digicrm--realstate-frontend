
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    id: "overview",
    type: "text",
    eyebrow: "Engineering CRM",
    title: "Manage Technical Enquiries, Submittals, Quotations, Approvals and Project Execution",
    description:
      "A centralised CRM for engineering companies to manage specification-led enquiries, technical documentation, quotations, approval workflows and project handovers.",
    paragraphs: [
      "An Engineering CRM (Customer Relationship Management) helps engineering companies manage specification-led enquiries, technical documentation, quotations, approval workflows and project handovers through a centralised platform.",
      "Engineering sales often involve more than conventional lead management. A customer enquiry may require technical specifications, design inputs, submittal documents, commercial quotations and approvals from multiple stakeholders before an order is confirmed. Once the order is received, the business must also coordinate project execution and handover.",
      "DigiCRM AI provides an industry-specific Engineering CRM designed around these requirements. Its Engineering industry pack includes a configured pipeline covering Enquiry, Specification, Submittal, Quote, Approval, Order, Execution and Handover.",
      "The workspace includes dedicated records for leads, clients, specifications, submittals, quotations, approvals, projects, vendors and documents. It also includes AI agents for submittal drafting and approval follow-ups, along with dashboards for spec-in rate, approval cycle time, win rate and project margin.",
      "The platform supports multi-approver deal workflows, with approval chains configured according to deal value through DigiFlow.",
    ],
  },
  {
    id: "what-is-engineering-crm",
    type: "text",
    eyebrow: "Engineering CRM Basics",
    title: "What Is an Engineering CRM?",
    description:
      "Understand how engineering CRM software connects customer relationships, technical sales opportunities, documentation, quotations, approvals and project activities.",
    paragraphs: [
      "An Engineering CRM is software that helps engineering businesses manage customer relationships, technical sales opportunities, documentation, quotations, approvals and project-related activities.",
      "Engineering companies frequently work with customers who have specific technical requirements. Sales teams may need to coordinate with design engineers, project managers, vendors and other stakeholders before a proposal can be finalised.",
      "A dedicated Engineering CRM provides a structured environment for managing these interactions.",
    ],
    items: [
      "Lead and enquiry management",
      "Client relationship management",
      "Technical specification tracking",
      "Technical submittal management",
      "Quotation preparation and tracking",
      "Multi-level approval workflows",
      "Order management",
      "Project execution tracking",
      "Project handover management",
      "Vendor information management",
      "Document management",
      "Approval follow-ups",
      "Sales pipeline monitoring",
      "Project margin reporting",
      "Team performance reporting",
    ],
  },
  {
    id: "why-engineering-needs-crm",
    type: "features",
    eyebrow: "Why Engineering Companies Need a CRM",
    title: "Organise the Process from First Enquiry to Project Handover",
    description:
      "Engineering businesses often manage complex sales cycles involving technical requirements, documentation and several decision-makers. A dedicated Engineering CRM helps organise these activities.",
    items: [
      {
        title: "Manage Specification-Led Enquiries",
        description:
          "Engineering opportunities often begin with an enquiry that includes specific product, system or project requirements. Sales and business development teams need to understand the customer's requirements before progressing towards technical evaluation. DigiCRM AI includes Leads and Clients as dedicated workspace objects. Enquiry is also the first stage in its Engineering pipeline.",
      },
      {
        title: "Organise Technical Specifications",
        description:
          "Technical specifications are central to engineering sales. Businesses need to maintain information about customer requirements and the specifications relevant to a proposed solution. DigiCRM AI includes Specifications as a dedicated workspace object and Specification as a separate pipeline stage.",
      },
      {
        title: "Manage Technical Submittals",
        description:
          "A technical submittal is documentation submitted for review or approval during an engineering procurement or project process. It may contain information required by the customer or project stakeholders to evaluate a proposed product or solution. DigiCRM AI includes Submittals as a dedicated workspace object and Submittal as a stage in the Engineering pipeline. The platform also includes a Submittal Drafting Agent to support submittal-related drafting activities.",
      },
      {
        title: "Manage Quotations and Commercial Discussions",
        description:
          "After technical requirements and submittals have progressed, engineering businesses need to prepare and manage commercial quotations. DigiCRM AI includes Quotations as a dedicated workspace object and Quote as a pipeline stage, allowing businesses to organise quotation records alongside specifications, submittals and client information.",
      },
      {
        title: "Coordinate Multi-Approver Workflows",
        description:
          "Engineering deals may require approval from multiple stakeholders before an opportunity can progress. Approval requirements can vary according to deal value and internal business rules. DigiCRM AI supports approval chains configured per deal value through DigiFlow. The Engineering industry pack also includes Approvals as a dedicated workspace object and Approval as a separate pipeline stage.",
      },
      {
        title: "Track Orders and Project Execution",
        description:
          "Once a quotation has been approved and an order is received, the opportunity progresses towards execution. DigiCRM AI includes Projects as a dedicated workspace object and separate Order and Execution stages in the Engineering pipeline.",
      },
      {
        title: "Organise Project Handover",
        description:
          "Project handover marks the transition of a project towards completion and the transfer of relevant project information. DigiCRM AI includes Handover as the final stage in its configured Engineering pipeline, helping teams maintain visibility into projects that have progressed through execution and reached handover.",
      },
    ],
  },
  {
    id: "engineering-pipeline",
    type: "steps",
    eyebrow: "Engineering Sales Pipeline",
    title: "Track Eight Stages from Enquiry to Handover",
    description:
      "The Engineering industry pack includes a configured pipeline covering eight stages. It is editable at the workspace level: businesses can rename stages, reorder them or add new stages through settings.",
    items: [
      {
        title: "Enquiry",
        description:
          "Records an initial customer enquiry or business opportunity.",
      },
      {
        title: "Specification",
        description:
          "Tracks specification-related requirements and activities.",
      },
      {
        title: "Submittal",
        description: "Tracks technical submittal-related activities.",
      },
      {
        title: "Quote",
        description: "Tracks quotation preparation and commercial progress.",
      },
      {
        title: "Approval",
        description: "Identifies opportunities requiring approval.",
      },
      {
        title: "Order",
        description: "Tracks opportunities that have progressed to an order.",
      },
      {
        title: "Execution",
        description: "Tracks project execution-related progress.",
      },
      {
        title: "Handover",
        description: "Identifies projects that have reached the handover stage.",
      },
    ],
    paragraphs: [
      "This allows engineering companies to adapt the sales process to their project types, technical requirements and internal approval procedures.",
    ],
  },
  {
    id: "workspace-objects",
    type: "features",
    eyebrow: "Engineering CRM Workspace",
    title: "Nine Dedicated Workspace Objects",
    description:
      "The Engineering industry pack includes nine dedicated workspace objects for managing customer, technical, commercial and project-related information.",
    items: [
      {
        title: "Leads",
        description: "Maintain lead and enquiry-related records.",
      },
      {
        title: "Clients",
        description: "Organise client information and relationships.",
      },
      {
        title: "Specifications",
        description: "Maintain technical specification records.",
      },
      {
        title: "Submittals",
        description: "Organise technical submittal records.",
      },
      {
        title: "Quotations",
        description: "Maintain quotation-related information.",
      },
      {
        title: "Approvals",
        description: "Organise approval-related records.",
      },
      {
        title: "Projects",
        description: "Maintain project-related information.",
      },
      {
        title: "Vendors",
        description: "Organise vendor information.",
      },
      {
        title: "Documents",
        description: "Maintain relevant business and project documents.",
      },
    ],
  },
  {
    id: "specifications-submittals",
    type: "features",
    eyebrow: "Technical Documentation",
    title: "Technical Specification and Submittal Management",
    description:
      "Specification and submittal management are important parts of engineering sales and project workflows.",
    items: [
      {
        title: "Specifications",
        description:
          "Maintain specification-related records and organise technical information relevant to customer requirements.",
      },
      {
        title: "Submittals",
        description:
          "Organise technical submittal records for review by relevant stakeholders.",
      },
      {
        title: "Specification Pipeline Stage",
        description:
          "Track specification-related requirements and activities through a dedicated pipeline stage.",
      },
      {
        title: "Submittal Pipeline Stage",
        description:
          "Track technical submittal-related activities before the opportunity progresses towards quotation and approval.",
      },
    ],
    paragraphs: [
      "The Submittal Drafting Agent is one of the two AI agents included in the Engineering industry pack. It supports the preparation of submittal-related content and drafting activities. This can be relevant to engineering teams that regularly organise technical documentation as part of customer and project workflows.",
      "The exact drafting inputs, document formats, technical references and review requirements depend on the organisation's configuration.",
      "The agent should be treated as a drafting support capability rather than an independent engineering authority that verifies technical compliance or guarantees the correctness of submitted specifications.",
    ],
  },
  {
    id: "quotation-management",
    type: "text",
    eyebrow: "Quotation Management",
    title: "Manage Quotations for Engineering Projects",
    description:
      "Connect quotation-related records with the wider opportunity lifecycle.",
    paragraphs: [
      "Engineering quotations may involve technical requirements, commercial terms and coordination between multiple departments.",
      "Sales teams need to maintain quotation records and understand whether an opportunity is awaiting a quotation, under approval or ready to progress towards an order.",
      "DigiCRM AI includes Quotations as a dedicated workspace object and Quote as a stage in the Engineering pipeline.",
      "The platform also provides reports and dashboards covering revenue and team performance, alongside the engineering-specific Win Rate KPI.",
    ],
  },
  {
    id: "multi-approver-workflows",
    type: "features",
    eyebrow: "DigiFlow Approval Workflows",
    title: "Multi-Approver Deal Management Through DigiFlow",
    description:
      "Engineering projects may involve commercial decisions that require approval from more than one stakeholder.",
    items: [
      {
        title: "Approval Chains by Deal Value",
        description:
          "Approval chains are configured according to deal value through DigiFlow. This provides businesses with a way to structure approval requirements around commercial thresholds and internal authorisation procedures.",
      },
      {
        title: "Approvals Workspace Object",
        description:
          "Maintain approval-related records within a dedicated workspace object.",
      },
      {
        title: "Approval Pipeline Stage",
        description:
          "Track opportunities that require approval through a separate stage in the Engineering pipeline.",
      },
      {
        title: "Configurable Approval Procedures",
        description:
          "The exact approval thresholds, approver roles, sequence, escalation rules and workflow actions depend on configuration.",
      },
    ],
    paragraphs: [
      "For example, a high-value opportunity may require review by a sales head, finance representative or authorised management member before the business proceeds.",
      "This capability helps engineering businesses organise approval-related activities without treating every commercial opportunity as an identical approval process.",
    ],
  },
  {
    id: "project-execution-handover",
    type: "text",
    eyebrow: "Project Execution",
    title: "Project Execution and Handover Tracking",
    description:
      "Maintain visibility after a customer accepts a quotation and places an order.",
    paragraphs: [
      "The project progresses towards execution and eventually handover. DigiCRM AI includes Projects as a dedicated workspace object, with Order, Execution and Handover as separate pipeline stages.",
      "This connects the commercial sales process with project-related records and handover progress. Project managers can use the configured pipeline to maintain visibility into where opportunities stand after order confirmation.",
      "The platform's project-related workspace should not automatically be treated as a complete engineering project management or project scheduling system. Detailed resource allocation, engineering calculations, site execution controls and technical quality management depend on the organisation's wider systems and configuration.",
    ],
  },
  {
    id: "vendor-document-management",
    type: "features",
    eyebrow: "Vendor and Document Management",
    title: "Organise Vendors and Project Documents",
    description:
      "Engineering businesses frequently work with external vendors and maintain documentation across sales and project activities.",
    items: [
      {
        title: "Vendors",
        description:
          "Maintain vendor-related information through a dedicated workspace object.",
      },
      {
        title: "Documents",
        description:
          "Organise business and project documents alongside client, specification, quotation and project records.",
      },
    ],
    paragraphs: [
      "The exact vendor onboarding process, procurement workflows, document approval rules and file requirements depend on the organisation's configuration.",
    ],
  },
  {
    id: "dashboard-kpis",
    type: "features",
    eyebrow: "Engineering Analytics",
    title: "Engineering CRM Dashboard and KPIs",
    description:
      "DigiCRM AI includes four industry-specific dashboard KPIs for engineering businesses.",
    items: [
      {
        title: "Spec-in Rate",
        description:
          "Tracks the rate at which products or solutions are specified or included in relevant opportunities. It is particularly relevant to specification-led sales processes where technical acceptance can influence the progress of a commercial opportunity. The exact calculation and qualifying criteria depend on reporting configuration.",
      },
      {
        title: "Approval Cycle Time",
        description:
          "Measures the time taken for approval processes. It helps businesses review how long opportunities spend in approval-related activities and identify stages where approvals may take longer.",
      },
      {
        title: "Win Rate",
        description:
          "Measures how effectively business opportunities convert into successful deals and provides visibility into sales performance across the Engineering pipeline.",
      },
      {
        title: "Project Margin",
        description:
          "Provides visibility into the margin associated with engineering projects. The exact calculation depends on the cost and revenue information maintained in the workspace or connected systems.",
      },
    ],
  },
  {
    id: "client-portal",
    type: "features",
    eyebrow: "Client Portal",
    title: "Client Portal for Engineering Businesses",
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
      "For engineering companies, these capabilities can support customer interactions involving technical documents, approval-related activities, invoices and payments.",
      "The exact portal access, document requirements, approval process and payment-related functionality depend on the organisation's configuration.",
    ],
  },
  {
    id: "platform-products",
    type: "features",
    eyebrow: "Connected Platform",
    title: "How the Full DigiCRM AI Platform Supports Engineering Companies",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. Engineering companies can therefore use the wider product ecosystem alongside their industry-specific workspace.",
    items: [
      {
        title: "DigiCRM",
        description: "Core sales CRM for leads, clients and sales pipelines.",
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
        description:
          "No-code AI workflow builder, including configured approval chains.",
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
      "Together, these products provide a broader environment for managing customer relationships, technical sales, approvals, service, AI assistance and workflow automation.",
      "The specific functionality available depends on the products, integrations and workflows configured for the engineering business.",
    ],
  },
  {
    id: "user-groups",
    type: "features",
    eyebrow: "Who Can Use It",
    title: "Who Can Use an Engineering CRM?",
    description:
      "DigiCRM AI's Engineering industry pack identifies three primary user groups.",
    items: [
      {
        title: "Business Development Teams",
        description:
          "Business development teams manage customer enquiries, sales opportunities, quotations and commercial relationships. The Engineering CRM provides a configured pipeline and dedicated workspace objects for leads, clients, specifications, submittals and quotations.",
      },
      {
        title: "Design Engineers",
        description:
          "Design engineers may participate in specification reviews, technical documentation and submittal-related activities. The Specifications and Submittals workspace objects provide a structured environment for maintaining relevant technical records. The Submittal Drafting Agent also supports drafting-related workflows.",
      },
      {
        title: "Project Management Office (PMO)",
        description:
          "The Project Management Office oversees project-related coordination and progress. DigiCRM AI includes Projects as a dedicated workspace object and separate Order, Execution and Handover stages in the Engineering pipeline.",
      },
    ],
  },
  {
    id: "business-types",
    type: "features",
    eyebrow: "Business Types",
    title: "Types of Engineering Businesses That Can Benefit from CRM Software",
    description:
      "A dedicated Engineering CRM can support businesses managing specification-led sales, technical documentation, quotations, approvals and project handovers.",
    items: [
      {
        title: "Engineering Consultancy Firms",
        description:
          "Engineering consultancy firms often manage client enquiries, technical requirements, proposals and project engagements. A CRM helps organise client relationships and opportunity progress.",
      },
      {
        title: "EPC Companies",
        description:
          "Engineering, Procurement and Construction companies manage complex commercial and project workflows. An Engineering CRM can provide visibility into enquiries, specifications, quotations, approvals, orders and handovers.",
      },
      {
        title: "Industrial Engineering Companies",
        description:
          "Industrial engineering businesses may handle specification-led customer requirements and technical quotations. A dedicated CRM helps organise these activities alongside vendor and project records.",
      },
      {
        title: "Electrical and Mechanical Engineering Firms",
        description:
          "Electrical and mechanical engineering companies often coordinate technical requirements, submittals, quotations and project execution. An Engineering CRM provides a structured way to track these stages.",
      },
      {
        title: "Engineering Equipment and System Integrators",
        description:
          "Businesses supplying engineered equipment or integrated systems can use a CRM to manage enquiries, technical specifications, submittals, quotations and commercial approvals.",
      },
      {
        title: "B2B Engineering Service Providers",
        description:
          "Engineering service providers can use a CRM to manage client relationships, commercial opportunities, project execution and handover activities.",
      },
    ],
  },
  {
    id: "benefits",
    type: "benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Engineering Businesses",
    description:
      "Connect customer relationships, technical documentation, commercial approvals and project handover activities.",
    items: [
      {
        title: "Centralised lead management",
        description:
          "Maintain customer enquiries and business opportunities within one workspace.",
      },
      {
        title: "Client management",
        description:
          "Organise client information alongside sales and project records.",
      },
      {
        title: "Specification tracking",
        description: "Maintain technical specification-related information.",
      },
      {
        title: "Submittal management",
        description:
          "Organise technical submittal records through a dedicated workspace object.",
      },
      {
        title: "Submittal drafting support",
        description:
          "Use the Submittal Drafting Agent for configured drafting activities.",
      },
      {
        title: "Quotation management",
        description:
          "Maintain quotation-related records and track the Quote stage.",
      },
      {
        title: "Multi-approver workflows",
        description:
          "Configure approval chains according to deal value through DigiFlow.",
      },
      {
        title: "Approval tracking",
        description:
          "Maintain approval-related records and monitor the Approval stage.",
      },
      {
        title: "Order tracking",
        description: "Track opportunities that have progressed to the Order stage.",
      },
      {
        title: "Project visibility",
        description:
          "Maintain project-related records within the Engineering workspace.",
      },
      {
        title: "Execution tracking",
        description:
          "Monitor opportunities progressing through the Execution stage.",
      },
      {
        title: "Handover tracking",
        description:
          "Maintain visibility into projects reaching the Handover stage.",
      },
      {
        title: "Vendor management",
        description: "Organise vendor-related information.",
      },
      {
        title: "Document management",
        description: "Maintain business and project documentation.",
      },
      {
        title: "Approval cycle monitoring",
        description: "Review Approval Cycle Time through the dashboard.",
      },
      {
        title: "Specification performance reporting",
        description: "Monitor Spec-in Rate.",
      },
      {
        title: "Sales performance reporting",
        description: "Review Win Rate.",
      },
      {
        title: "Project profitability visibility",
        description:
          "Monitor Project Margin based on configured reporting data.",
      },
      {
        title: "Configurable pipeline",
        description:
          "Rename, reorder or add stages according to business requirements.",
      },
      {
        title: "Connected platform capabilities",
        description:
          "Use the wider DigiCRM AI product suite alongside the Engineering workspace.",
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
        question: "What is an Engineering CRM?",
        answer:
          "An Engineering CRM is software that helps engineering businesses manage customer enquiries, technical specifications, submittals, quotations, approvals, orders, project execution and handovers.",
      },
      {
        question: "What is DigiCRM AI's Engineering CRM?",
        answer:
          "DigiCRM AI's Engineering CRM is an industry-specific workspace designed for engineering firms managing specification-led enquiries, technical submittals, multi-approver quotations and project handovers.",
      },
      {
        question: "Which stages are included in the Engineering pipeline?",
        answer:
          "The configured pipeline includes Enquiry, Specification, Submittal, Quote, Approval, Order, Execution and Handover.",
      },
      {
        question: "Can engineering businesses customise their CRM pipeline?",
        answer:
          "Yes. The Engineering pipeline is editable at the workspace level. Businesses can rename stages, reorder them or add new stages through settings.",
      },
      {
        question: "Which workspace objects are available in the Engineering industry pack?",
        answer:
          "The nine workspace objects are Leads, Clients, Specifications, Submittals, Quotations, Approvals, Projects, Vendors and Documents.",
      },
      {
        question: "Does DigiCRM AI support technical specification management?",
        answer:
          "Yes. Specifications is included as a dedicated workspace object, and Specification is a separate stage in the Engineering pipeline.",
      },
      {
        question: "Can engineering teams manage technical submittals?",
        answer:
          "Yes. Submittals is included as a dedicated workspace object and a separate pipeline stage.",
      },
      {
        question: "What is the Submittal Drafting Agent?",
        answer:
          "The Submittal Drafting Agent is an AI agent included in the Engineering industry pack. It supports submittal-related drafting activities, with its exact inputs, outputs and review requirements depending on configuration.",
      },
      {
        question: "Does DigiCRM AI support quotation management?",
        answer:
          "Yes. Quotations is included as a dedicated workspace object, and Quote is a stage in the Engineering pipeline.",
      },
      {
        question: "Can engineering companies manage multi-approver deals?",
        answer:
          "Yes. Approval chains are configured per deal value through DigiFlow, allowing businesses to structure approval workflows around commercial thresholds.",
      },
      {
        question: "How are approval chains configured?",
        answer:
          "Approval chains are configured according to deal value in DigiFlow. Specific thresholds, approver roles and workflow sequences depend on the organisation's setup.",
      },
      {
        question: "Does the Engineering CRM include project management records?",
        answer:
          "Yes. Projects is included as a dedicated workspace object, allowing businesses to maintain project-related information within the Engineering workspace.",
      },
      {
        question: "Can businesses track project execution and handover?",
        answer:
          "Yes. Execution and Handover are separate stages in the configured Engineering pipeline, providing visibility into project progression.",
      },
      {
        question: "Does DigiCRM AI support vendor management?",
        answer:
          "Yes. Vendors is included as a dedicated workspace object for organising vendor-related information.",
      },
      {
        question: "What documents can engineering businesses manage?",
        answer:
          "The Engineering industry pack includes Documents as a dedicated workspace object. The specific document categories, fields and approval requirements depend on configuration.",
      },
      {
        question: "Which KPIs are available in the Engineering dashboard?",
        answer:
          "The four listed KPIs are Spec-in Rate, Approval Cycle Time, Win Rate and Project Margin.",
      },
      {
        question: "What is Approval Cycle Time?",
        answer:
          "Approval Cycle Time measures the time taken for approval-related processes. It helps businesses monitor the duration of approval workflows.",
      },
      {
        question: "Who is DigiCRM AI's Engineering CRM designed for?",
        answer:
          "The Engineering industry pack is built for BD teams, Design Engineers and the Project Management Office (PMO).",
      },
      {
        question: "Can clients access documents and approvals through DigiCRM AI?",
        answer:
          "The wider DigiCRM AI platform includes a client portal with Documents, Approvals, Invoices and Payments. Access and functionality depend on the organisation's portal configuration.",
      },
      {
        question: "Does the Engineering industry pack include the full DigiCRM AI platform?",
        answer:
          "Yes. Every industry pack inherits the full platform, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function EngineeringContent() {
  return <ProductContentRenderer sections={sections} />;
}
