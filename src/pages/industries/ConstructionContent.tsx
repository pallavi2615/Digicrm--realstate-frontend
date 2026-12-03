
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "construction-overview",
    eyebrow: "Industrial",
    title:
      "Construction CRM Software: Manage Leads, Estimates, BOQs, Contracts and Projects",
    paragraphs: [
      "Construction businesses manage a complex process that begins with a client enquiry and continues through requirement assessment, site visits, cost estimation, Bill of Quantities (BOQ) preparation, quotations, negotiations, contracts and project delivery. Each stage involves different teams, records, approvals, vendors and materials.",
      "When these activities are managed through disconnected spreadsheets, documents and communication channels, maintaining visibility into estimates, contract versions, project progress and collections can become difficult.",
      "DigiCRM AI Construction CRM provides a structured workspace for managing the construction business lifecycle, from the first enquiry to project completion. It connects lead management with site visits, estimates, BOQs, quotations, contracts and delivery-related records.",
      "The platform also includes dedicated records for projects, sites, contractors, vendors, materials and payments. Construction teams can manage their sales and project workflows in one environment, while dashboards provide visibility into win rates, contract values, estimate turnaround and milestone collections.",
      "The construction workspace includes two AI agents: the BOQ Drafting Agent and Follow-up Agent. These support selected activities within the configured construction workflow.",
      "The client portal includes Documents, Approvals, Invoices and Payments, providing a shared environment for client-facing activities.",
    ],
  },
  {
    type: "features",
    id: "construction-at-a-glance",
    eyebrow: "Industry at a Glance",
    title: "Construction CRM at a Glance",
    items: [
      {
        title: "Product",
        description: "DigiCRM AI Construction CRM.",
      },
      {
        title: "Industry",
        description: "Construction.",
      },
      {
        title: "Primary Purpose",
        description:
          "Manage construction enquiries, estimates, BOQs, quotations, contracts and project delivery.",
      },
      {
        title: "Core Workflow",
        description:
          "Lead to Requirement, Site Visit, Estimate, Quote, Negotiation, Contract, Project and Completion.",
      },
      {
        title: "Workspace Objects",
        description:
          "Leads, Projects, Sites, Contractors, Vendors, Estimates, BOQ, Quotations, Contracts, Materials and Payments.",
      },
      {
        title: "AI Agents",
        description: "BOQ Drafting Agent and Follow-up Agent.",
      },
      {
        title: "Dashboard KPIs",
        description:
          "Win Rate, Average Contract Value, Estimate Turnaround and Milestone Collections.",
      },
      {
        title: "Client Portal",
        description: "Documents, approvals, invoices and payments.",
      },
      {
        title: "Estimate Management",
        description:
          "Full version history for every estimate and quotation.",
      },
      {
        title: "Pipeline Configuration",
        description:
          "Rename, reorder or add stages through workspace settings.",
      },
      {
        title: "Primary Users",
        description: "Project Heads, Estimators and Procurement Teams.",
      },
    ],
  },
  {
    type: "text",
    id: "what-is-construction-crm",
    eyebrow: "Industry Overview",
    title: "What Is DigiCRM AI Construction CRM?",
    paragraphs: [
      "DigiCRM AI Construction CRM is an industry-focused CRM workspace designed to organise the commercial and operational activities involved in construction projects.",
      "It connects the initial customer enquiry with the processes required to prepare and finalise a construction proposal. Teams can track requirements, site visits, estimates, BOQs, quotations, negotiations and contracts through a dedicated construction pipeline.",
      "Once a contract progresses into project delivery, the workspace also provides records for projects, sites, contractors, vendors, materials and payments.",
      "This structure helps construction businesses maintain continuity between the sales process and project-related activities. Instead of treating enquiries, estimates, procurement-related records and contracts as isolated activities, teams can manage them within a common CRM environment.",
      "The platform also includes AI agents for BOQ drafting and follow-ups, alongside reporting dashboards and a client portal for documents, approvals, invoices and payments.",
    ],
  },
  {
    type: "benefits",
    id: "why-construction-businesses-need-crm",
    eyebrow: "Why DigiCRM AI",
    title: "Why Construction Businesses Need a Dedicated CRM",
    items: [
      {
        title: "Structured Enquiry and Requirement Management",
        description:
          "Construction businesses receive enquiries for different types of projects and services. Each enquiry may involve a different scope, site, budget and set of requirements. A structured lead and requirement workflow helps teams record enquiries and follow their progress before moving towards a site visit and estimation.",
      },
      {
        title: "Better Site-Visit Tracking",
        description:
          "A site visit can be an important step in understanding project requirements and may provide information needed to prepare an estimate or quotation. DigiCRM AI includes Site Visit as a dedicated pipeline stage and Sites as a workspace object, allowing site-related information to form part of the construction workflow.",
      },
      {
        title: "Organised Estimates and BOQs",
        description:
          "Estimates and Bills of Quantities are important commercial documents in construction. DigiCRM AI includes separate workspace objects for Estimates and BOQ, alongside a BOQ Drafting Agent. It also maintains full version history for every estimate and quotation, helping teams retain a record of document revisions.",
      },
      {
        title: "Controlled Quotation and Contract Progress",
        description:
          "A construction proposal may go through several discussions and revisions before a client accepts it. The construction pipeline includes Quote, Negotiation and Contract stages, providing a structured view of how enquiries progress towards a formal agreement.",
      },
      {
        title: "Coordination Across Project Delivery Records",
        description:
          "Construction delivery involves more than the client relationship. Projects may require coordination involving contractors, vendors and materials. The workspace includes dedicated records for these entities, providing a shared structure for managing information connected with project delivery.",
      },
      {
        title: "Visibility Into Collections and Commercial Performance",
        description:
          "Construction businesses need to monitor contract values and the progress of collections associated with project milestones. DigiCRM AI provides dashboards for average contract value and milestone collections, alongside win rate and estimate turnaround.",
      },
    ],
  },
  {
    type: "features",
    id: "construction-lead-management",
    eyebrow: "Lead Management",
    title: "Construction Lead Management",
    description:
      "Lead management provides the starting point for organising construction enquiries. DigiCRM AI allows businesses to track leads through a construction-specific pipeline, from the Lead stage towards Requirement, Site Visit, Estimate and subsequent commercial stages.",
    items: [
      {
        title: "Construction Enquiry Records",
        description:
          "Maintain records of construction enquiries and prospective projects.",
      },
      {
        title: "Client Requirement Tracking",
        description:
          "Track client requirements as the enquiry progresses through the construction workflow.",
      },
      {
        title: "Pipeline Progression",
        description:
          "Move leads through the construction-specific pipeline and monitor their progress.",
      },
      {
        title: "Site Visits and Estimates",
        description:
          "Connect enquiries with site visits and estimate-related activities.",
      },
      {
        title: "Quotation and Negotiation Progress",
        description:
          "Monitor quotation preparation and negotiation progress as commercial discussions develop.",
      },
      {
        title: "Contract Finalisation",
        description:
          "Track movement towards contract finalisation through the configured pipeline.",
      },
    ],
  },
  {
    type: "features",
    id: "construction-requirement-management",
    eyebrow: "Requirements",
    title: "Requirement Management",
    description:
      "The Requirement stage represents the process of understanding what a prospective client needs before the business moves further into estimation and commercial discussions.",
    items: [
      {
        title: "Requirement Records",
        description:
          "Keep requirement-related information connected with the lead as the enquiry progresses.",
      },
      {
        title: "Project Scope",
        description:
          "Construction projects can differ significantly in their scope and requirements. The workspace provides a structured way to organise this information.",
      },
      {
        title: "Configured Assessment",
        description:
          "The specific requirement fields and assessment criteria depend on workspace configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "construction-site-management",
    eyebrow: "Sites & Visits",
    title: "Site and Site-Visit Management",
    description:
      "Site visits can help construction teams understand the conditions and requirements associated with a proposed project. DigiCRM AI includes both Site Visit as a pipeline stage and Sites as a workspace object.",
    items: [
      {
        title: "Site Visit Stage",
        description:
          "Track the site-visit stage of a construction enquiry within the configured pipeline.",
      },
      {
        title: "Sites Object",
        description:
          "Maintain site-related information as dedicated workspace records.",
      },
      {
        title: "Connected Enquiry and Project Information",
        description:
          "Associate site-related information with construction enquiries and projects.",
      },
    ],
  },
  {
    type: "features",
    id: "construction-estimate-management",
    eyebrow: "Commercial Management",
    title: "Estimate Management",
    description:
      "Estimates are an important part of construction sales because they provide the commercial basis for discussions with prospective clients. DigiCRM AI includes Estimates as a dedicated workspace object.",
    items: [
      {
        title: "Estimate Records",
        description:
          "Manage estimate-related records within the construction pipeline as enquiries progress towards quotations and contracts.",
      },
      {
        title: "Full Version History",
        description:
          "Every estimate retains its full version history, helping businesses maintain a record of revisions rather than treating each updated estimate as an unrelated document.",
      },
      {
        title: "Revision Tracking",
        description:
          "Version history is particularly relevant when project requirements, quantities or commercial terms change during discussions.",
      },
      {
        title: "Estimate Turnaround",
        description:
          "The construction dashboard includes Estimate Turnaround as an industry-specific KPI for monitoring the time involved in preparing or completing estimates, according to configured measurement.",
      },
    ],
  },
  {
    type: "features",
    id: "construction-boq-management",
    eyebrow: "BOQ Management",
    title: "Bill of Quantities Management",
    description:
      "A Bill of Quantities (BOQ) is a structured document that lists the work items, quantities and related information associated with a construction project. BOQs form an important part of the estimation and commercial preparation process.",
    items: [
      {
        title: "Dedicated BOQ Records",
        description:
          "DigiCRM AI includes BOQ as a workspace object, providing a dedicated place for BOQ-related records.",
      },
      {
        title: "BOQ Drafting Agent",
        description:
          "The dedicated BOQ Drafting Agent is intended to support BOQ drafting activities within the construction workflow.",
      },
      {
        title: "Configured Drafting Process",
        description:
          "The exact drafting process, input requirements, calculation logic and review controls depend on implementation and configuration.",
      },
      {
        title: "Professional Review",
        description:
          "The agent's inclusion should not be interpreted as a guarantee of independently verified engineering quantities, measurements or final project costs. Final technical and commercial details may require review by relevant professionals.",
      },
    ],
  },
  {
    type: "features",
    id: "construction-quotation-management",
    eyebrow: "Quotations",
    title: "Quotation Management",
    description:
      "Quotations connect the estimation process with client-facing commercial discussions. DigiCRM AI includes Quotations as a dedicated workspace object.",
    items: [
      {
        title: "Quotation Records",
        description:
          "Manage quotations as dedicated records within the construction workspace.",
      },
      {
        title: "Pipeline Integration",
        description:
          "Quotations form part of the construction pipeline after the Estimate stage and before Negotiation.",
      },
      {
        title: "Quotation Version History",
        description:
          "The platform maintains full version history for every quotation, allowing teams to retain the history of revisions as proposals evolve.",
      },
    ],
  },
  {
    type: "features",
    id: "construction-contract-management",
    eyebrow: "Contracts",
    title: "Contract Management",
    description:
      "The Contract stage represents an important milestone in the construction sales process. Once negotiations progress, teams can move the opportunity towards contract finalisation.",
    items: [
      {
        title: "Contract Records",
        description:
          "DigiCRM AI includes Contracts as a workspace object, connecting contract-related records with the broader construction workflow.",
      },
      {
        title: "Contract Finalisation",
        description:
          "The Contract stage represents contract finalisation and related records in the configured pipeline.",
      },
      {
        title: "Connected Project Delivery",
        description:
          "The construction pipeline continues beyond Contract into Project and Completion, linking commercial progress with delivery milestones.",
      },
    ],
  },
  {
    type: "features",
    id: "construction-project-management",
    eyebrow: "Project Delivery",
    title: "Project Management Records",
    description:
      "After a contract progresses into delivery, the business needs to maintain information associated with the project.",
    items: [
      {
        title: "Projects Object",
        description:
          "Projects is a dedicated workspace object for maintaining project-related records alongside associated commercial and operational information.",
      },
      {
        title: "Project Stage",
        description:
          "The Project stage tracks the transition from a signed contract into project delivery.",
      },
      {
        title: "Completion Stage",
        description:
          "The Completion stage represents the completion milestone of the construction workflow.",
      },
    ],
  },
  {
    type: "features",
    id: "construction-contractor-vendor-management",
    eyebrow: "Partner Records",
    title: "Contractor and Vendor Management",
    description:
      "Construction projects frequently involve contractors and vendors who contribute to project execution and supply requirements.",
    items: [
      {
        title: "Contractors",
        description:
          "Contractors are included as a dedicated workspace object, allowing businesses to organise contractor-related information.",
      },
      {
        title: "Vendors",
        description:
          "Vendors are included as a separate workspace object for maintaining vendor-related records.",
      },
      {
        title: "Connected Project Information",
        description:
          "Contractor and vendor records can be organised within the same construction workspace as projects, sites, estimates and materials.",
      },
    ],
  },
  {
    type: "features",
    id: "construction-materials-management",
    eyebrow: "Materials",
    title: "Materials Management",
    description:
      "Materials are an important part of construction project planning and delivery. The Construction workspace includes Materials as a dedicated object.",
    items: [
      {
        title: "Materials Records",
        description:
          "Maintain material-related records within the broader project workflow.",
      },
      {
        title: "Configured Material Fields",
        description:
          "The exact material fields, stock controls, purchase processes and inventory calculations depend on workspace configuration.",
      },
      {
        title: "Scope of Material Management",
        description:
          "The presence of a Materials object does not by itself establish a complete warehouse or inventory management system.",
      },
    ],
  },
  {
    type: "features",
    id: "construction-payment-collections",
    eyebrow: "Payments & Collections",
    title: "Payment and Milestone Collection Tracking",
    description:
      "Construction businesses often organise payments around project milestones and contractual arrangements. DigiCRM AI includes Payments as a workspace object and Milestone Collections as a dashboard KPI.",
    items: [
      {
        title: "Payments Records",
        description:
          "Maintain payment-related records within the construction workspace.",
      },
      {
        title: "Milestone Collections",
        description:
          "Monitor milestone collection information through an industry-specific dashboard KPI.",
      },
      {
        title: "Configured Collection Workflow",
        description:
          "The specific collection stages and reporting logic depend on workspace configuration.",
      },
      {
        title: "Payment Processing Scope",
        description:
          "Payment records should not be interpreted as confirmation of automatic payment processing, bank transfers or bank reconciliation.",
      },
    ],
  },
  {
    type: "features",
    id: "construction-client-portal",
    eyebrow: "DigiPortal",
    title: "Client Portal for Construction Businesses",
    description:
      "The platform includes a client portal with four listed capabilities, providing a shared environment for client-facing document and approval activities as well as invoice and payment-related workflows.",
    items: [
      {
        title: "Documents",
        description:
          "Support client-facing document activities throughout the commercial and project lifecycle.",
      },
      {
        title: "Approvals",
        description:
          "Support approval-related activities within the configured business workflow.",
      },
      {
        title: "Invoices",
        description:
          "Include invoice-related workflows in the client-facing portal.",
      },
      {
        title: "Payments",
        description:
          "Include payment-related workflows in the client-facing portal.",
      },
      {
        title: "Configured Client Workflow",
        description:
          "The portal can support communication between the construction business and its clients. The exact portal process depends on how the business configures its workflows.",
      },
    ],
  },
  {
    type: "features",
    id: "construction-dashboard",
    eyebrow: "Reports & Dashboards",
    title: "Construction CRM Dashboard and KPIs",
    description:
      "DigiCRM AI includes reporting and dashboards for stage timing, revenue and team performance. The Construction industry pack identifies four specific KPIs.",
    items: [
      {
        title: "Win Rate",
        description:
          "The proportion of opportunities successfully converted into wins, based on configured reporting data. It helps businesses understand how effectively sales opportunities convert into successful contracts.",
      },
      {
        title: "Average Contract Value",
        description:
          "The average value of contracts recorded in the workspace. This indicator provides visibility into the typical commercial value of contracts and helps management review the value of secured projects.",
      },
      {
        title: "Estimate Turnaround",
        description:
          "The time taken to prepare or complete estimates, according to the configured measurement. It helps teams monitor an important step between understanding project requirements and submitting a commercial proposal.",
      },
      {
        title: "Milestone Collections",
        description:
          "Payment collections tracked against project or contractual milestones. This provides visibility into collection progress alongside project and contract activity.",
      },
      {
        title: "Reporting Configuration",
        description:
          "The exact calculation methods, reporting periods and data conditions depend on the workspace configuration.",
      },
    ],
  },
  {
    type: "steps",
    id: "construction-pipeline",
    eyebrow: "Construction Lifecycle",
    title: "The Construction CRM Pipeline",
    description:
      "DigiCRM AI provides a construction-specific pipeline with nine configured stages. The pipeline connects the initial enquiry with requirements, estimation, commercial discussions and project completion.",
    items: [
      {
        title: "Lead",
        description:
          "Records a new construction enquiry or prospective project.",
      },
      {
        title: "Requirement",
        description:
          "Tracks the process of understanding the client's project requirements.",
      },
      {
        title: "Site Visit",
        description:
          "Represents the site-visit stage of the enquiry.",
      },
      {
        title: "Estimate",
        description:
          "Tracks preparation and management of the project estimate.",
      },
      {
        title: "Quote",
        description:
          "Represents the quotation stage of the commercial process.",
      },
      {
        title: "Negotiation",
        description:
          "Tracks ongoing discussions around the proposed project and commercial terms.",
      },
      {
        title: "Contract",
        description:
          "Represents contract finalisation and related records.",
      },
      {
        title: "Project",
        description:
          "Tracks the transition into the project stage.",
      },
      {
        title: "Completion",
        description:
          "Represents the completion stage of the construction workflow.",
      },
    ],
  },
  {
    type: "text",
    id: "construction-pipeline-customisation",
    eyebrow: "Workspace Configuration",
    title: "Customising the Construction Pipeline",
    paragraphs: [
      "Different construction businesses may follow different commercial and delivery processes. A contractor handling residential construction may use a different workflow from a company undertaking commercial or industrial projects.",
      "DigiCRM AI allows businesses to rename existing pipeline stages, reorder stages according to their workflow, add additional stages through settings and configure the workspace around their construction process.",
      "This flexibility allows businesses to adapt pipeline terminology and progression to their operating model.",
    ],
  },
  {
    type: "features",
    id: "construction-workspace-objects",
    eyebrow: "Workspace Structure",
    title: "Construction Workspace Objects",
    description:
      "The Construction industry pack includes dedicated records for the major entities involved in the business workflow.",
    items: [
      {
        title: "Leads",
        description: "Construction enquiries and prospective projects.",
      },
      {
        title: "Projects",
        description: "Project-related records.",
      },
      {
        title: "Sites",
        description: "Site-related information.",
      },
      {
        title: "Contractors",
        description: "Contractor-related records.",
      },
      {
        title: "Vendors",
        description: "Vendor-related records.",
      },
      {
        title: "Estimates",
        description: "Project estimate records and their revisions.",
      },
      {
        title: "BOQ",
        description: "Bill of Quantities records.",
      },
      {
        title: "Quotations",
        description: "Commercial quotations and their revisions.",
      },
      {
        title: "Contracts",
        description: "Contract-related records.",
      },
      {
        title: "Materials",
        description: "Material-related records.",
      },
      {
        title: "Payments",
        description: "Payment-related records.",
      },
    ],
  },
  {
    type: "features",
    id: "construction-ai-agents",
    eyebrow: "DigiAI",
    title: "AI Agents in DigiCRM AI Construction CRM",
    description:
      "The Construction industry pack includes two AI agents: the BOQ Drafting Agent and the Follow-up Agent.",
    items: [
      {
        title: "BOQ Drafting Agent",
        description:
          "The BOQ Drafting Agent is designed to support the preparation of Bills of Quantities. BOQ preparation is an important activity in construction estimation because it involves organising the quantities and work items associated with a project. The agent provides AI-supported drafting capability within this process. Its exact functionality depends on the information supplied, configured instructions and implementation. Final quantities, measurements, technical specifications and commercial calculations may require review by relevant construction or estimation professionals.",
      },
      {
        title: "Follow-up Agent",
        description:
          "The Follow-up Agent supports follow-up activities within the construction workflow. Construction enquiries and proposals can require repeated communication as they move through requirements, site visits, estimates, quotations and negotiations. A follow-up agent can support these activities within its configured scope. Its triggers, communication channels, timing and permitted record updates depend on the implementation.",
      },
      {
        title: "AI Agents and Approved Business Knowledge",
        description:
          "DigiCRM AI agents can answer questions using approved business policies and update records within their configured permissions. For construction businesses, this can help keep AI-supported activities aligned with established processes and approved information. Agents should rely on published, approved knowledge rather than unpublished or unverified instructions. Their ability to update records depends on the permissions and actions configured for them.",
      },
    ],
  },
  {
    type: "features",
    id: "construction-business-models",
    eyebrow: "Business Models",
    title: "How DigiCRM AI Supports Different Construction Business Models",
    description:
      "Construction businesses operate across different project categories and delivery models. The Construction workspace provides configurable pipeline stages and records that can be organised according to the business's requirements.",
    items: [
      {
        title: "Residential Construction",
        description:
          "Residential construction businesses can use the workspace to manage enquiries, client requirements, site visits, estimates, BOQs, quotations and contracts. Project, contractor, vendor and material records can support the transition from the commercial stage into project delivery.",
      },
      {
        title: "Commercial Construction",
        description:
          "Commercial construction businesses can organise larger project enquiries and their associated estimation and contract processes through the construction pipeline. Dedicated records for projects, sites, contractors, vendors and materials provide a structure for maintaining project-related information.",
      },
      {
        title: "Civil Construction and Contracting",
        description:
          "Civil construction and contracting businesses can use the workspace to manage client enquiries, requirements, site visits, estimates, quotations and contracts. The pipeline can be adjusted to reflect the business's commercial process and project milestones.",
      },
      {
        title: "Interior and Fit-Out Projects",
        description:
          "Interior and fit-out businesses can configure the construction workflow around client requirements, site visits, estimates, BOQs, quotations and contracts. The project and material records provide a structure for organising information associated with delivery.",
      },
      {
        title: "Infrastructure and Industrial Construction",
        description:
          "Businesses handling infrastructure or industrial construction projects can use the workspace to organise enquiries, project records, sites, estimates, BOQs, contractors, vendors and materials. The exact project fields, approval processes and delivery milestones depend on the business's configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "construction-users",
    eyebrow: "Who It's Built For",
    title: "Who Is DigiCRM AI Construction CRM Built For?",
    items: [
      {
        title: "Project Heads",
        description:
          "Project heads can use the workspace to maintain visibility into project-related records and the progression from contract to project and completion. The Projects, Sites, Contractors, Vendors and Materials objects provide a shared structure for managing information connected with delivery.",
      },
      {
        title: "Estimators",
        description:
          "Estimators can work with the Estimate, BOQ and Quotation records as construction enquiries progress through the commercial pipeline. The BOQ Drafting Agent and estimate version history are particularly relevant to estimation-related activities.",
      },
      {
        title: "Procurement Teams",
        description:
          "Procurement teams can work with vendor and material records within the construction workspace. These records provide a place to organise information associated with vendors and materials. Specific purchasing, approval and stock-management processes depend on the configured implementation.",
      },
    ],
  },
  {
    type: "features",
    id: "construction-product-suite",
    eyebrow: "DigiCRM AI Platform",
    title: "DigiCRM AI Platform Capabilities for Construction",
    description:
      "Every industry pack inherits the broader DigiCRM AI platform. The Construction workspace can therefore be used alongside the platform's product suite.",
    items: [
      {
        title: "DigiCRM",
        description:
          "Core sales CRM for managing leads and sales relationships.",
      },
      {
        title: "DigiMarketing",
        description: "Campaigns, customer journeys and attribution.",
      },
      {
        title: "DigiSales",
        description: "Field and inside-sales execution.",
      },
      {
        title: "DigiService",
        description: "Customer support and service workflows.",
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
  },
  {
    type: "benefits",
    id: "construction-benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Construction Businesses",
    items: [
      {
        title: "One Connected Construction Workflow",
        description:
          "The pipeline connects enquiries with requirements, site visits, estimates, quotations, negotiations, contracts, projects and completion.",
      },
      {
        title: "Better Estimate and Quotation Version Control",
        description:
          "Every estimate and quotation maintains full version history. This helps teams retain a record of revisions during commercial discussions.",
      },
      {
        title: "Structured BOQ Preparation",
        description:
          "A dedicated BOQ workspace object and BOQ Drafting Agent support the quantity-document preparation process.",
      },
      {
        title: "Improved Project Record Organisation",
        description:
          "Projects, Sites, Contractors, Vendors and Materials are represented as dedicated workspace objects, providing a shared structure for project-related information.",
      },
      {
        title: "Visibility Into Commercial Performance",
        description:
          "Win rate and average contract value provide indicators of sales and contract performance.",
      },
      {
        title: "Better Understanding of Estimation Timelines",
        description:
          "Estimate turnaround gives businesses visibility into the time associated with an important commercial activity.",
      },
      {
        title: "Milestone Collection Tracking",
        description:
          "The milestone collections KPI provides a way to monitor payment collection progress associated with project milestones.",
      },
      {
        title: "Configurable Workflows",
        description:
          "Businesses can rename, reorder and add pipeline stages to reflect their construction processes.",
      },
      {
        title: "AI Support for Selected Activities",
        description:
          "The BOQ Drafting Agent and Follow-up Agent provide AI-supported capabilities for specific activities in the construction workflow, within their configured scope.",
      },
    ],
  },
  {
    type: "faq",
    id: "construction-faqs",
    eyebrow: "FAQs",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What is DigiCRM AI Construction CRM?",
        answer:
          "DigiCRM AI Construction CRM is an industry-focused CRM workspace for managing construction enquiries, requirements, site visits, estimates, BOQs, quotations, contracts and project delivery records.",
      },
      {
        question:
          "What activities can be managed through DigiCRM AI Construction CRM?",
        answer:
          "The workspace supports lead and requirement tracking, site visits, estimates, BOQ records, quotations, negotiations, contracts, projects and completion tracking. It also includes records for sites, contractors, vendors, materials and payments.",
      },
      {
        question:
          "What stages are included in the construction pipeline?",
        answer:
          "The default pipeline includes Lead, Requirement, Site Visit, Estimate, Quote, Negotiation, Contract, Project and Completion.",
      },
      {
        question:
          "Can the construction pipeline be customised?",
        answer:
          "Yes. Businesses can rename, reorder or add pipeline stages through workspace settings.",
      },
      {
        question:
          "Does DigiCRM AI support estimate management?",
        answer:
          "Yes. Estimates are included as a dedicated workspace object, allowing teams to manage estimate-related records within the construction workflow.",
      },
      {
        question: "Can estimates be revised and tracked?",
        answer:
          "Yes. Every estimate maintains full version history, allowing teams to retain a record of its revisions.",
      },
      {
        question: "What is a BOQ in construction?",
        answer:
          "A Bill of Quantities (BOQ) is a structured document that lists the work items and quantities associated with a construction project. It is commonly used as part of the estimation and commercial preparation process.",
      },
      {
        question:
          "Does DigiCRM AI include a BOQ Drafting Agent?",
        answer:
          "Yes. The Construction industry pack includes a BOQ Drafting Agent to support BOQ preparation. Its exact drafting process and calculation capabilities depend on implementation and configuration.",
      },
      {
        question:
          "Does the platform support quotation management?",
        answer:
          "Yes. Quotations are included as a dedicated workspace object, and the construction pipeline includes a separate Quote stage.",
      },
      {
        question: "Can quotation revisions be tracked?",
        answer:
          "Yes. Every quotation maintains full version history, helping teams retain a record of revisions.",
      },
      {
        question:
          "Does DigiCRM AI include contract management?",
        answer:
          "Yes. Contracts are included as a workspace object, and Contract is a dedicated stage in the construction pipeline.",
      },
      {
        question:
          "Can the CRM manage projects after contract finalisation?",
        answer:
          "The construction pipeline continues from Contract to Project and Completion. The workspace also includes Projects as a dedicated object for maintaining project-related records.",
      },
      {
        question:
          "Does DigiCRM AI support contractor and vendor records?",
        answer:
          "Yes. Contractors and Vendors are separate workspace objects, allowing businesses to organise information associated with these parties.",
      },
      {
        question:
          "Can construction teams manage material records?",
        answer:
          "Yes. Materials are included as a dedicated workspace object. The exact stock, procurement and inventory-management processes depend on workspace configuration.",
      },
      {
        question:
          "What AI agents are included in the Construction industry pack?",
        answer:
          "The pack includes a BOQ Drafting Agent and a Follow-up Agent.",
      },
      {
        question: "What does the Follow-up Agent do?",
        answer:
          "The Follow-up Agent supports follow-up activities within the configured construction workflow. Its triggers, timing, communication channels and permitted actions depend on implementation.",
      },
      {
        question:
          "What KPIs are available in the construction dashboard?",
        answer:
          "The four industry-specific KPIs are Win Rate, Average Contract Value, Estimate Turnaround and Milestone Collections.",
      },
      {
        question:
          "Does DigiCRM AI support milestone collection tracking?",
        answer:
          "Yes. Milestone Collections is one of the construction dashboard KPIs, and Payments is included as a workspace object. The exact collection workflow and reporting logic depend on configuration.",
      },
      {
        question:
          "Does DigiCRM AI provide a client portal for construction businesses?",
        answer:
          "Yes. The platform includes a client portal with Documents, Approvals, Invoices and Payments.",
      },
      {
        question: "Who can use DigiCRM AI Construction CRM?",
        answer:
          "The industry pack identifies Project Heads, Estimators and Procurement teams as its primary users. Other team members may participate according to the business's workspace configuration and permissions.",
      },
    ],
  },
];

export default function ConstructionContent() {
  return <ProductContentRenderer sections={sections} />;
}
