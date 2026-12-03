
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    id: "overview",
    type: "text",
    eyebrow: "IT Services CRM",
    title: "Manage RFPs, Projects, SLAs, Tickets and Renewals",
    description:
      "An industry-specific CRM for IT service providers to manage client acquisition, business opportunities, proposals, project delivery, user acceptance testing (UAT), support tickets, service-level agreements (SLAs), consultant utilisation and contract renewals.",
    paragraphs: [
      "IT services companies manage a continuous client lifecycle. It begins with understanding client requirements and responding to proposals or requests for proposals (RFPs). Once a deal is signed, teams move into project delivery, testing, go-live and ongoing support. Account managers must also monitor service performance, ticket resolution and renewal opportunities.",
      "DigiCRM AI provides an industry-specific IT Services CRM designed around this lifecycle. Its configured pipeline covers Discovery, Proposal, Signed, Delivery, UAT, Live and Renewal.",
      "The workspace includes nine dedicated objects: Leads, Clients, Opportunities, Projects, Tickets, SLAs, Consultants, Timesheets and Invoices.",
      "The IT Services industry pack also includes two AI agents: a Ticket Triage Agent and a Renewal Agent.",
      "Its dashboard focuses on four KPIs: Win Rate, Delivery Health, Ticket SLA and Utilisation.",
      "The platform connects sales and delivery workflows, supports SLA-aware ticket management and provides account managers with visibility into delivery health and utilisation.",
    ],
  },
  {
    id: "what-is-it-services-crm",
    type: "text",
    eyebrow: "IT Services CRM Basics",
    title: "What Is an IT Services CRM?",
    description:
      "An IT Services CRM is software that helps IT consulting companies, software development firms, managed service providers and technology service businesses manage client relationships, sales opportunities, projects, support tickets, service-level agreements and renewals.",
    paragraphs: [
      "Unlike a conventional sales CRM, an IT services CRM needs to support the activities that continue after a deal is signed. It connects business development with project execution and ongoing client support.",
    ],
    items: [
      "Lead and prospect management",
      "Client relationship management",
      "Opportunity tracking",
      "Discovery and requirement management",
      "Proposal and RFP management",
      "Contract and deal tracking",
      "Project management records",
      "User acceptance testing tracking",
      "Go-live milestone tracking",
      "Support ticket management",
      "SLA monitoring and routing",
      "Consultant management",
      "Timesheet management",
      "Invoice management",
      "Renewal tracking",
      "Delivery health reporting",
      "Ticket SLA reporting",
      "Consultant utilisation monitoring",
      "Sales performance reporting",
    ],
    paragraphs: [
      "DigiCRM AI's IT Services industry pack brings these activities into one configured workspace, connecting the commercial pipeline with delivery, support and renewal workflows.",
    ],
  },
  {
    id: "why-it-companies-need-crm",
    type: "features",
    eyebrow: "Why IT Services Companies Need a CRM",
    title: "Connect Sales, Project Delivery and Customer Support",
    description:
      "IT services businesses need to coordinate sales, project delivery and customer support. Managing these activities separately can make it difficult for account managers to understand the status of client engagements and identify service issues that may affect renewals.",
    items: [
      {
        title: "Manage Leads and Client Relationships",
        description:
          "IT services engagements often begin with a prospective client approaching a technology provider for software development, IT consulting, implementation or ongoing support. The Leads and Clients objects provide dedicated places for organising prospective and existing client records. This allows sales and account management teams to maintain client-related information alongside opportunities, projects and support activities.",
      },
      {
        title: "Track Discovery and Proposals",
        description:
          "Before signing an IT services agreement, teams need to understand client requirements and prepare a suitable proposal. DigiCRM AI includes Discovery and Proposal as separate pipeline stages. This creates a structured progression from understanding the client's requirements to presenting the proposed services.",
      },
      {
        title: "Convert Deals into Projects",
        description:
          "Winning a deal is only the beginning of an IT services engagement. Once an opportunity is signed, teams need to coordinate the work required to deliver the agreed services. DigiCRM AI connects its sales pipeline with project delivery through the Signed and Delivery stages. Projects is also included as a dedicated workspace object. This supports the transition from commercial opportunity management to project execution.",
      },
      {
        title: "Manage User Acceptance Testing",
        description:
          "User Acceptance Testing (UAT) is an important milestone in many technology implementation and software delivery engagements. DigiCRM AI includes UAT as a separate stage in its IT Services pipeline. This allows teams to track the UAT milestone between Delivery and Live.",
      },
      {
        title: "Track Go-Live and Ongoing Service",
        description:
          "After delivery and testing, an IT services engagement may progress to the Live stage. DigiCRM AI includes Live as a separate pipeline stage, helping teams distinguish active service engagements from those still progressing through delivery or testing.",
      },
      {
        title: "Manage Support Tickets and SLAs",
        description:
          "Ongoing support is an important part of IT services delivery. Clients may raise tickets that require prioritisation, ownership and escalation according to agreed service-level requirements. DigiCRM AI includes Tickets and SLAs as dedicated workspace objects. Its SLA routing rules can automatically select priority owners and escalate tickets on breach.",
      },
      {
        title: "Monitor Consultant Utilisation",
        description:
          "IT services companies depend on consultants and technical teams to deliver client projects and support services. DigiCRM AI includes Consultants and Timesheets as dedicated workspace objects. Utilisation is also one of the four dashboard KPIs, providing visibility into how effectively consulting resources are being used.",
      },
      {
        title: "Manage Renewals and Invoicing",
        description:
          "Ongoing IT services relationships may involve recurring service arrangements and renewal opportunities. DigiCRM AI includes Renewal as the final stage of its configured pipeline and provides a Renewal Agent for renewal-related workflows. Invoices is also included as a dedicated workspace object.",
      },
    ],
  },
  {
    id: "it-services-pipeline",
    type: "steps",
    eyebrow: "IT Services Sales and Delivery Pipeline",
    title: "Seven Stages from Discovery to Renewal",
    description:
      "The configured IT Services pipeline connects business development with project delivery, testing, live service and renewal activities.",
    items: [
      {
        title: "Discovery",
        description:
          "Tracks requirement discovery and discussions with prospective clients.",
      },
      {
        title: "Proposal",
        description: "Tracks proposal preparation and progress.",
      },
      {
        title: "Signed",
        description: "Marks opportunities that have reached the signed stage.",
      },
      {
        title: "Delivery",
        description: "Tracks the project delivery stage.",
      },
      {
        title: "UAT",
        description: "Tracks User Acceptance Testing.",
      },
      {
        title: "Live",
        description:
          "Identifies engagements that have reached the live stage.",
      },
      {
        title: "Renewal",
        description:
          "Tracks the renewal stage of an ongoing client relationship.",
      },
    ],
    paragraphs: [
      "The pipeline is configured for IT services but remains editable per workspace. Businesses can rename stages, reorder them or add their own stages through settings.",
      "This allows IT services providers to adapt the pipeline to their sales process, delivery model and client engagement lifecycle.",
    ],
  },
  {
    id: "workspace-objects",
    type: "features",
    eyebrow: "IT Services CRM Workspace",
    title: "Nine Dedicated Workspace Objects",
    description:
      "These objects provide a common workspace for managing sales opportunities, client projects, support operations, consultant records and billing.",
    items: [
      {
        title: "Leads",
        description: "Organises prospective client records.",
      },
      {
        title: "Clients",
        description: "Maintains client-related records.",
      },
      {
        title: "Opportunities",
        description: "Tracks potential IT services engagements.",
      },
      {
        title: "Projects",
        description: "Organises project-related records.",
      },
      {
        title: "Tickets",
        description: "Maintains customer support ticket records.",
      },
      {
        title: "SLAs",
        description: "Organises service-level agreement records.",
      },
      {
        title: "Consultants",
        description: "Maintains consultant-related information.",
      },
      {
        title: "Timesheets",
        description:
          "Records time associated with consulting and delivery work.",
      },
      {
        title: "Invoices",
        description: "Organises invoice-related records.",
      },
    ],
  },
  {
    id: "lead-client-opportunity-management",
    type: "features",
    eyebrow: "Lead, Client and Opportunity Management",
    title: "Organise Prospects, Clients and IT Services Opportunities",
    description:
      "Business development is an important part of IT services operations. Technology service providers need to identify prospective clients, understand their requirements and track opportunities as they move towards signed engagements.",
    items: [
      {
        title: "Lead Management",
        description:
          "The Leads object provides a dedicated place for organising prospective client records. This helps sales teams maintain visibility into new business enquiries and track their progression through the pipeline.",
      },
      {
        title: "Client Management",
        description:
          "The Clients object provides a structured place for maintaining client-related records. Client information can be organised alongside opportunities, projects, tickets and invoices.",
      },
      {
        title: "Opportunity Management",
        description:
          "The Opportunities object provides a dedicated place for tracking potential IT services engagements. The Discovery, Proposal and Signed stages help teams monitor opportunities as they progress towards becoming active projects.",
      },
    ],
  },
  {
    id: "discovery-rfp-proposal",
    type: "features",
    eyebrow: "Discovery, RFP and Proposal Management",
    title: "Track Client Requirements, RFPs and Proposals",
    description:
      "IT services engagements often begin with a discovery process in which teams understand the client's technical requirements, business objectives and expected deliverables. Some opportunities may also involve responding to a Request for Proposal (RFP).",
    items: [
      {
        title: "Discovery Stage",
        description:
          "DigiCRM AI includes Discovery as a separate pipeline stage, allowing teams to track requirement discussions and the early commercial process.",
      },
      {
        title: "Proposal Stage",
        description:
          "The Proposal stage provides a dedicated point for tracking proposal preparation and progress before a deal is signed.",
      },
      {
        title: "Opportunity Records",
        description:
          "The Opportunities object provides a dedicated place for maintaining potential engagement records alongside discovery and proposal activities.",
      },
    ],
    paragraphs: [
      "The platform supports proposal-related progression within the pipeline. Specific RFP document extraction, proposal generation templates, technical estimation and automated bid preparation should not be assumed unless separately configured.",
    ],
  },
  {
    id: "project-delivery",
    type: "features",
    eyebrow: "Project Delivery Management",
    title: "Connect Signed Opportunities with Project Delivery",
    description:
      "After an opportunity reaches the Signed stage, the engagement can progress into Delivery. DigiCRM AI includes Projects as a dedicated workspace object and Delivery as a separate pipeline stage.",
    items: [
      {
        title: "Project Records",
        description:
          "The Projects object provides a dedicated place for organising project-related records alongside client and opportunity information.",
      },
      {
        title: "Delivery Tracking",
        description:
          "The Delivery stage provides visibility into the execution phase of an IT services engagement. It helps account managers and delivery teams distinguish projects that are being delivered from opportunities that have not yet been signed or engagements that have reached the Live stage.",
      },
      {
        title: "Delivery Health",
        description:
          "Delivery Health is one of the four KPIs in the IT Services dashboard. It provides visibility into the health of project delivery. The exact inputs, status definitions, thresholds and calculation methodology depend on the configured reporting setup.",
      },
    ],
  },
  {
    id: "uat-go-live",
    type: "steps",
    eyebrow: "User Acceptance Testing and Go-Live Management",
    title: "Track UAT and the Transition to Live Service",
    description:
      "UAT is an important stage in technology delivery because it provides a milestone for tracking the process before an engagement reaches the live stage.",
    items: [
      {
        title: "Delivery",
        description:
          "Tracks the project delivery stage before testing and go-live.",
      },
      {
        title: "UAT",
        description:
          "Tracks User Acceptance Testing as a distinct pipeline milestone.",
      },
      {
        title: "Live",
        description:
          "Identifies engagements that have progressed beyond delivery and testing.",
      },
    ],
    paragraphs: [
      "This provides a structured view of the transition from project execution to live service.",
      "The pipeline stages do not by themselves establish automated software testing, test case execution, defect tracking, deployment management or production monitoring.",
    ],
  },
  {
    id: "ticket-sla-management",
    type: "features",
    eyebrow: "IT Support Ticket and SLA Management",
    title: "Manage Support Tickets with SLA-Aware Routing and Escalation",
    description:
      "IT services providers often support clients after project delivery or as part of ongoing managed services. Support tickets need to be prioritised and assigned according to service requirements.",
    items: [
      {
        title: "Ticket Management",
        description:
          "The Tickets object provides a dedicated place for maintaining customer support ticket records. This helps teams organise support-related activities alongside client and project information.",
      },
      {
        title: "SLA Management",
        description:
          "Service-Level Agreements define service expectations between an IT provider and its client. DigiCRM AI includes SLAs as a dedicated workspace object and Ticket SLA as one of the four dashboard KPIs.",
      },
      {
        title: "Automated SLA Routing",
        description:
          "The IT Services industry pack confirms that automation rules can automatically select priority owners for tickets. This supports SLA-aware ticket routing and helps direct support requests according to configured priority and assignment rules.",
      },
      {
        title: "Breach Escalation",
        description:
          "Automation rules can escalate tickets on breach. This supports workflows that trigger escalation when a ticket breaches its applicable SLA conditions.",
      },
      {
        title: "Ticket SLA KPI",
        description:
          "Ticket SLA provides visibility into support ticket performance against applicable service-level requirements. It is relevant to support teams monitoring SLA compliance and escalation activity.",
      },
    ],
    paragraphs: [
      "The exact SLA thresholds, priority rules, assignment logic, escalation recipients and communication channels depend on the configured implementation.",
    ],
  },
  {
    id: "ticket-triage-agent",
    type: "features",
    eyebrow: "AI-Powered Ticket Triage",
    title: "Ticket Triage Agent for IT Support Workflows",
    description:
      "The Ticket Triage Agent is one of the two AI agents included in the IT Services industry pack. It supports ticket triage workflows.",
    items: [
      {
        title: "Incoming Ticket Triage",
        description:
          "Ticket triage is relevant to IT support teams that need to organise incoming support requests and direct them through the appropriate workflow.",
      },
      {
        title: "Configured Classification and Assignment",
        description:
          "The agent's exact classification criteria, priority rules, assignment behaviour, record updates and approval requirements depend on configuration.",
      },
      {
        title: "SLA-Aware Support Operations",
        description:
          "The wider IT Services workspace includes SLA routing rules that can select priority owners and escalate tickets on breach. The specific interaction between the Ticket Triage Agent and these automation rules depends on the configured implementation.",
      },
    ],
    paragraphs: [
      "The agent should not automatically be interpreted as independently resolving technical incidents, diagnosing infrastructure failures or guaranteeing ticket resolution within an SLA.",
    ],
  },
  {
    id: "renewal-management",
    type: "features",
    eyebrow: "Renewal Management",
    title: "Track Ongoing Client Relationships and Renewal Opportunities",
    description:
      "Renewals are important for IT services businesses that maintain ongoing client relationships. An engagement may progress through discovery, proposal, signing, delivery, UAT and live operations before reaching the renewal stage.",
    items: [
      {
        title: "Renewal Pipeline Stage",
        description:
          "DigiCRM AI includes Renewal as the final stage in its configured IT Services pipeline. This provides a dedicated point for tracking renewal activities associated with ongoing client relationships.",
      },
      {
        title: "Renewal Agent",
        description:
          "The Renewal Agent is one of the two AI agents included in the industry pack. It supports renewal-related workflows and provides a dedicated AI capability for managing renewal activities within the IT services workspace.",
      },
    ],
    paragraphs: [
      "The exact renewal triggers, timing, information sources, follow-up rules and communication channels depend on the configured implementation.",
      "The agent should not automatically be interpreted as guaranteeing renewals, independently negotiating contracts or processing contract extensions without the required approval.",
    ],
  },
  {
    id: "consultant-timesheet-management",
    type: "features",
    eyebrow: "Consultant and Timesheet Management",
    title: "Organise Consultants, Timesheets and Resource Utilisation",
    description:
      "IT services companies rely on consultants and technical professionals to deliver projects and maintain client services. DigiCRM AI includes Consultants and Timesheets as dedicated workspace objects.",
    items: [
      {
        title: "Consultant Management",
        description:
          "The Consultants object provides a dedicated place for maintaining consultant records. This helps organise consultant information alongside project and client records.",
      },
      {
        title: "Timesheet Management",
        description:
          "The Timesheets object provides a dedicated place for recording time associated with consulting and delivery work. This is relevant to firms that need visibility into resource utilisation and time spent on client engagements.",
      },
      {
        title: "Utilisation KPI",
        description:
          "Utilisation is one of the four KPIs in the IT Services dashboard. It provides visibility into how effectively consultant resources are being used. The exact calculation depends on the configured working capacity, timesheet data and reporting definitions.",
      },
    ],
  },
  {
    id: "invoice-management",
    type: "text",
    eyebrow: "Invoice Management",
    title: "Organise Invoice Records Across IT Services Engagements",
    description:
      "Invoicing is an important part of the commercial lifecycle of IT services engagements.",
    paragraphs: [
      "DigiCRM AI includes Invoices as a dedicated workspace object. This provides a structured place for maintaining invoice-related records alongside clients, opportunities and projects.",
      "The presence of an Invoices object does not by itself establish automatic invoice generation, recurring billing, payment processing or bank reconciliation.",
    ],
  },
  {
    id: "dashboard-kpis",
    type: "features",
    eyebrow: "IT Services CRM Dashboard and KPIs",
    title: "Four Industry-Specific KPIs for IT Services Businesses",
    description:
      "DigiCRM AI includes four industry-specific dashboard KPIs for IT services businesses.",
    items: [
      {
        title: "Win Rate",
        description:
          "Measures the conversion of business opportunities into successful deals. Win Rate helps IT services companies review how effectively their business development activities convert opportunities into signed engagements. It provides visibility into the movement from Discovery and Proposal to Signed.",
      },
      {
        title: "Delivery Health",
        description:
          "Provides visibility into project delivery status. It helps account managers and delivery leads monitor engagements as they progress through Delivery, UAT and Live. The exact inputs, status definitions, thresholds and calculation methodology depend on the configured reporting setup.",
      },
      {
        title: "Ticket SLA",
        description:
          "Tracks ticket performance against applicable service-level agreements. It provides visibility into support ticket performance against service-level requirements and is relevant to support teams monitoring SLA compliance and escalation activity.",
      },
      {
        title: "Utilisation",
        description:
          "Provides visibility into consultant and resource utilisation. It helps firms review how effectively their consultants and delivery resources are being used, particularly when managing multiple client engagements. The exact calculation depends on configured working capacity, timesheet data and reporting definitions.",
      },
    ],
  },
  {
    id: "client-portal",
    type: "features",
    eyebrow: "Client Portal for IT Services Companies",
    title: "Bring Project Documents, Approvals, Invoices and Payments Together",
    description:
      "The wider DigiCRM AI platform includes a client portal that brings documents, approvals, invoices and payments together in one place.",
    items: [
      {
        title: "Documents",
        description: "Document-related records and interactions.",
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
      "For IT services companies, these capabilities can support client-facing interactions associated with project documentation, approvals and billing.",
      "The exact portal access, document requirements, approval processes and payment-related functionality depend on the configured implementation.",
    ],
  },
  {
    id: "platform-products",
    type: "features",
    eyebrow: "Connected DigiCRM AI Platform",
    title: "How the Full DigiCRM AI Platform Supports IT Services Companies",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. IT services companies can therefore use the wider product ecosystem alongside their industry-specific workspace.",
    items: [
      {
        title: "DigiCRM",
        description: "Core sales CRM for leads, clients and opportunities.",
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
      "Together, these products provide a broader environment for managing business development, client relationships, project delivery, support operations, AI assistance and workflow automation.",
      "The specific capabilities available depend on the products, integrations and workflows configured for the IT services provider.",
    ],
  },
  {
    id: "user-groups",
    type: "features",
    eyebrow: "Who Can Use It",
    title: "Who Can Use an IT Services CRM?",
    description:
      "DigiCRM AI's IT Services industry pack identifies three primary user groups.",
    items: [
      {
        title: "Account Managers",
        description:
          "Account managers oversee client relationships and commercial engagements. The Leads, Clients and Opportunities objects help organise business development records, while the configured pipeline provides visibility into discovery, proposals, signed deals and renewals. Delivery Health and Win Rate also provide dashboard metrics for reviewing client and commercial performance.",
      },
      {
        title: "Delivery Leads",
        description:
          "Delivery leads coordinate project execution and monitor the progress of client engagements. The Projects object and Delivery, UAT and Live pipeline stages provide a structured view of the delivery lifecycle. The Delivery Health and Utilisation KPIs provide additional visibility into project and resource performance.",
      },
      {
        title: "Support Engineers",
        description:
          "Support engineers manage customer support activities and SLA-related work. The Tickets and SLAs objects provide dedicated places for maintaining support records and service-level information. The Ticket Triage Agent supports configured triage workflows, while automation rules can select priority owners and escalate tickets on breach.",
      },
    ],
  },
  {
    id: "business-types",
    type: "features",
    eyebrow: "Business Types",
    title: "Types of IT Services Businesses That Can Benefit from CRM Software",
    description:
      "An IT Services CRM can support technology businesses that manage client acquisition, projects, support tickets, consultants and ongoing service relationships.",
    items: [
      {
        title: "IT Consulting Companies",
        description:
          "IT consulting firms advise businesses on technology strategy, implementation and digital transformation. A dedicated CRM helps organise client enquiries, opportunities, proposals, projects and ongoing support activities.",
      },
      {
        title: "Software Development Companies",
        description:
          "Software development companies manage client projects involving discovery, proposals, development, testing and deployment. An IT Services CRM provides a structured way to track opportunities and monitor delivery milestones such as UAT and Live.",
      },
      {
        title: "Managed Service Providers",
        description:
          "Managed Service Providers (MSPs) provide ongoing IT support and technology services to clients. A CRM with ticket and SLA management capabilities helps organise support records and monitor service-level performance.",
      },
      {
        title: "IT Infrastructure Service Providers",
        description:
          "IT infrastructure companies provide technology infrastructure-related services and ongoing support. They can use an IT Services CRM to manage client relationships, projects, support tickets, SLAs and renewals.",
      },
      {
        title: "System Integration Companies",
        description:
          "System integrators manage technology implementation and integration engagements for business clients. A CRM helps organise opportunities, proposals, signed deals, project delivery, UAT and go-live milestones.",
      },
      {
        title: "Cloud and Technology Service Providers",
        description:
          "Cloud service providers and technology companies manage client engagements involving implementation and ongoing services. An IT Services CRM can help maintain client, project, ticket, SLA and renewal records in one workspace.",
      },
      {
        title: "Independent IT Consultants",
        description:
          "Independent IT consultants and smaller technology teams need to manage prospects, clients, projects, working hours and invoices. An IT Services CRM provides a structured environment for maintaining these business records.",
      },
    ],
  },
  {
    id: "benefits",
    type: "benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for IT Services Companies",
    description:
      "Connect business development, project delivery, support operations, consultant management and renewals through an IT services-specific workspace.",
    items: [
      {
        title: "Centralised lead management",
        description: "Organise prospective client records in one workspace.",
      },
      {
        title: "Client relationship management",
        description:
          "Maintain client information alongside opportunities, projects and support records.",
      },
      {
        title: "Opportunity tracking",
        description:
          "Monitor potential IT services engagements through a configured pipeline.",
      },
      {
        title: "Discovery management",
        description: "Track client requirement discussions.",
      },
      {
        title: "Proposal tracking",
        description: "Organise proposals before deals are signed.",
      },
      {
        title: "Deal-to-project transition",
        description:
          "Connect signed opportunities with the delivery stage and project records.",
      },
      {
        title: "Project delivery tracking",
        description: "Maintain project-related records and monitor delivery progress.",
      },
      {
        title: "UAT tracking",
        description: "Track User Acceptance Testing as a separate pipeline milestone.",
      },
      {
        title: "Go-live tracking",
        description: "Identify engagements that have reached the Live stage.",
      },
      {
        title: "Ticket management",
        description: "Maintain customer support ticket records.",
      },
      {
        title: "SLA management",
        description: "Organise service-level agreement records.",
      },
      {
        title: "Automated ticket routing",
        description: "Use automation rules to select priority owners.",
      },
      {
        title: "SLA escalation",
        description:
          "Escalate tickets when applicable SLA conditions are breached.",
      },
      {
        title: "AI-assisted ticket triage",
        description: "Use the Ticket Triage Agent for configured support workflows.",
      },
      {
        title: "Renewal management",
        description: "Track renewal opportunities through a dedicated pipeline stage.",
      },
      {
        title: "AI renewal support",
        description: "Use the Renewal Agent for configured renewal workflows.",
      },
      {
        title: "Consultant management",
        description: "Maintain consultant-related records.",
      },
      {
        title: "Timesheet management",
        description: "Record time associated with consulting and delivery work.",
      },
      {
        title: "Utilisation reporting",
        description: "Monitor resource utilisation through the dashboard.",
      },
      {
        title: "Delivery health reporting",
        description: "Review project delivery status.",
      },
      {
        title: "Ticket SLA reporting",
        description: "Monitor ticket performance against service-level requirements.",
      },
      {
        title: "Invoice management",
        description: "Maintain invoice-related records.",
      },
      {
        title: "Client portal",
        description:
          "Bring documents, approvals, invoices and payments together in one place.",
      },
      {
        title: "Configurable pipeline",
        description:
          "Rename, reorder or add stages to match business processes.",
      },
      {
        title: "Connected platform capabilities",
        description:
          "Use the wider DigiCRM AI product suite alongside the IT Services workspace.",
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
        question: "What is an IT Services CRM?",
        answer:
          "An IT Services CRM is software that helps technology service providers manage leads, clients, opportunities, projects, support tickets, SLAs, consultants, timesheets, invoices and renewals.",
      },
      {
        question: "What is DigiCRM AI's IT Services CRM?",
        answer:
          "DigiCRM AI's IT Services CRM is an industry-specific workspace designed to connect sales opportunities with project delivery, UAT, go-live, support ticket management and renewals.",
      },
      {
        question: "Which stages are included in DigiCRM AI's IT Services pipeline?",
        answer:
          "The configured pipeline includes Discovery, Proposal, Signed, Delivery, UAT, Live and Renewal.",
      },
      {
        question: "Can IT services companies customise their CRM pipeline?",
        answer:
          "Yes. The pipeline is editable per workspace. Businesses can rename stages, reorder them or add their own stages through settings.",
      },
      {
        question: "Which workspace objects are included in the IT Services industry pack?",
        answer:
          "The nine objects are Leads, Clients, Opportunities, Projects, Tickets, SLAs, Consultants, Timesheets and Invoices.",
      },
      {
        question: "Does DigiCRM AI connect sales with project delivery?",
        answer:
          "Yes. The configured pipeline moves from Discovery and Proposal to Signed and Delivery, while Projects is included as a dedicated workspace object.",
      },
      {
        question: "Can DigiCRM AI track UAT and go-live milestones?",
        answer:
          "Yes. UAT and Live are separate stages in the configured IT Services pipeline.",
      },
      {
        question: "Does DigiCRM AI support IT support ticket management?",
        answer:
          "Yes. Tickets is included as a dedicated workspace object for maintaining customer support ticket records.",
      },
      {
        question: "How does SLA routing work in DigiCRM AI?",
        answer:
          "Automation rules pick priority owners and escalate tickets on breach. The exact priority rules, thresholds and escalation settings depend on configuration.",
      },
      {
        question: "What is the Ticket Triage Agent?",
        answer:
          "The Ticket Triage Agent is an AI agent included in the IT Services industry pack. It supports ticket triage workflows, with its exact classification and assignment behaviour depending on configuration.",
      },
      {
        question: "Does DigiCRM AI support SLA management?",
        answer:
          "Yes. SLAs is included as a dedicated workspace object, and Ticket SLA is one of the four dashboard KPIs.",
      },
      {
        question: "Can IT services companies track project delivery health?",
        answer:
          "Yes. Delivery Health is one of the dashboard KPIs and provides visibility into project delivery status.",
      },
      {
        question: "What is the Renewal Agent?",
        answer:
          "The Renewal Agent is an AI agent included in the IT Services industry pack. It supports renewal-related workflows, with exact triggers and actions depending on configuration.",
      },
      {
        question: "Does DigiCRM AI support consultant management?",
        answer:
          "Yes. Consultants is included as a dedicated workspace object for maintaining consultant-related information.",
      },
      {
        question: "Can IT services companies track consultant utilisation?",
        answer:
          "Yes. Utilisation is one of the four dashboard KPIs. Its calculation depends on configured working capacity, timesheet data and reporting definitions.",
      },
      {
        question: "Which KPIs are available in the IT Services dashboard?",
        answer:
          "The four KPIs are Win Rate, Delivery Health, Ticket SLA and Utilisation.",
      },
      {
        question: "Does DigiCRM AI support timesheet management?",
        answer:
          "Yes. Timesheets is included as a dedicated workspace object for recording time associated with consulting and delivery work.",
      },
      {
        question: "Can IT services companies manage invoices through DigiCRM AI?",
        answer:
          "Yes. Invoices is included as a dedicated workspace object for maintaining invoice-related records.",
      },
      {
        question: "Who is DigiCRM AI's IT Services CRM designed for?",
        answer:
          "The industry pack is built for Account Managers, Delivery Leads and Support Engineers.",
      },
      {
        question: "Does the IT Services industry pack include the full DigiCRM AI platform?",
        answer:
          "Yes. Every industry pack inherits DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function ITServicesContent() {
  return <ProductContentRenderer sections={sections} />;
}
