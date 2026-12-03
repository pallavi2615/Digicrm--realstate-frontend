
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    id: "overview",
    type: "text",
    eyebrow: "Legal CRM",
    title: "Manage Client Enquiries, Conflict Checks, Matters, Hearings and Billing",
    description:
      "An industry-specific CRM for law firms to manage client enquiries, conflict checks, consultations, engagement letters, legal matters, hearings, documents, retainers and time-based billing.",
    paragraphs: [
      "A Legal CRM (Customer Relationship Management) helps law firms manage client enquiries, conflict checks, consultations, engagement letters, legal matters, hearings, documents, retainers and time-based billing through a centralised workspace.",
      "Law firms handle multiple client relationships and legal matters simultaneously. Each new enquiry may require an initial review, a conflict check, a consultation and an engagement letter before a matter can formally begin. Once a matter is open, teams need to coordinate hearings, maintain documents, record billable hours and manage invoices.",
      "DigiCRM AI provides an industry-specific Legal CRM designed around these operational requirements. Its Legal industry pack includes a configured pipeline covering Enquiry, Conflict Check, Consultation, Engagement Letter, Matter Open, In Progress and Closed.",
      "The workspace includes nine dedicated objects: Enquiries, Clients, Matters, Hearings, Documents, Retainers, Timesheets, Invoices and Compliance.",
      "The platform also includes two AI agents for legal workflows: an Intake Agent and a Hearing Reminder Agent.",
      "The Legal dashboard focuses on four KPIs: Engagement Rate, Billable Hours, Realisation and Matter Cycle Time. Matter-level access control restricts data to the assigned team, providing a defined access boundary for client and matter information.",
    ],
  },
  {
    id: "what-is-legal-crm",
    type: "text",
    eyebrow: "Legal CRM Basics",
    title: "What Is a Legal CRM?",
    description:
      "A Legal CRM is software that helps law firms manage prospective clients, existing client relationships, legal matter records, consultations, engagement documentation, hearings, retainers, timesheets and billing.",
    paragraphs: [
      "Unlike a general sales CRM, legal CRM software needs to support the operational lifecycle of a legal engagement. This includes the activities that take place before a law firm accepts an engagement, as well as the records and administrative processes associated with an active matter.",
      "DigiCRM AI's Legal industry pack brings these activities into a structured workspace with a legal-specific pipeline, dedicated records, AI agents and reporting.",
    ],
    items: [
      "Client enquiry management",
      "Client relationship management",
      "Conflict check tracking",
      "Consultation management",
      "Engagement letter tracking",
      "Legal matter management",
      "Hearing management",
      "Legal document management",
      "Retainer management",
      "Timesheet management",
      "Billable hour tracking",
      "Invoice management",
      "Compliance-related records",
      "Matter-level access control",
      "Engagement performance reporting",
      "Matter cycle time monitoring",
    ],
  },
  {
    id: "why-law-firms-need-crm",
    type: "features",
    eyebrow: "Why Law Firms Need a CRM",
    title: "Organise Client Acquisition and Legal Matter Administration",
    description:
      "Law firms need to manage client acquisition and legal matter administration while maintaining visibility into the progress of each engagement. A dedicated Legal CRM helps organise these activities through a defined process.",
    items: [
      {
        title: "Manage Client Enquiries",
        description:
          "New legal engagements often begin when an individual or organisation contacts a law firm for legal assistance. The firm needs to record the enquiry and organise the information required for initial review. DigiCRM AI includes Enquiries as a dedicated workspace object and Enquiry as the first stage of its Legal pipeline. This provides a structured starting point for managing prospective clients and incoming legal work.",
      },
      {
        title: "Track Conflict Checks",
        description:
          "Before accepting a new legal engagement, law firms may need to check whether a potential conflict of interest exists. DigiCRM AI includes Conflict Check as a separate pipeline stage, allowing firms to track this step as part of their intake process. The presence of this stage does not by itself establish automated conflict detection, database-wide name matching or legal conflict determination. The actual checking process depends on the firm's configured workflow and review requirements.",
      },
      {
        title: "Manage Consultations",
        description:
          "Consultations are an important part of the process through which law firms understand prospective clients' requirements. DigiCRM AI includes Consultation as a separate stage in its Legal pipeline. This helps teams track enquiries that have progressed beyond the initial intake and conflict-check stages.",
      },
      {
        title: "Track Engagement Letters",
        description:
          "An engagement letter establishes the terms under which a law firm agrees to provide legal services. DigiCRM AI includes Engagement Letter as a dedicated pipeline stage. This gives firms a structured way to track the engagement documentation stage before a matter is formally opened.",
      },
      {
        title: "Organise Legal Matters",
        description:
          "Once an engagement progresses to the matter-opening stage, law firms need to maintain records associated with the legal work. DigiCRM AI includes Matters as a dedicated workspace object and Matter Open as a separate pipeline stage. This helps firms organise matter records alongside clients, hearings, documents, retainers and timesheets.",
      },
      {
        title: "Track Hearings",
        description:
          "Law firms need visibility into hearing-related activities associated with their legal matters. DigiCRM AI includes Hearings as a dedicated workspace object and a Hearing Reminder Agent within the Legal industry pack. This supports hearing-related record management and reminder workflows.",
      },
      {
        title: "Manage Documents and Compliance Records",
        description:
          "Legal work involves important documents and compliance-related information that must be organised alongside client and matter records. DigiCRM AI includes Documents and Compliance as separate workspace objects, providing dedicated places for maintaining these records within the legal workspace.",
      },
      {
        title: "Track Retainers and Billable Hours",
        description:
          "Many law firms work with retainers and charge clients based on time spent on legal matters. DigiCRM AI includes Retainers and Timesheets as dedicated workspace objects. The Billable Hours and Realisation KPIs provide visibility into time-based work and billing performance.",
      },
      {
        title: "Manage Invoices and Matter Closure",
        description:
          "Billing is an important part of legal practice administration. DigiCRM AI includes Invoices as a dedicated workspace object and Closed as the final stage of its configured Legal pipeline. This provides a structured environment for managing invoice records and tracking matters through their lifecycle.",
      },
    ],
  },
  {
    id: "legal-pipeline",
    type: "steps",
    eyebrow: "Legal Matter Pipeline",
    title: "Seven Configured Stages for Legal Engagements",
    description:
      "The configured Legal pipeline covers the process from initial client enquiry through matter closure. It remains editable per workspace, allowing law firms to rename stages, reorder them or add their own stages through settings.",
    items: [
      {
        title: "Enquiry",
        description: "Records a prospective client's enquiry.",
      },
      {
        title: "Conflict Check",
        description: "Tracks the conflict-check stage before engagement.",
      },
      {
        title: "Consultation",
        description: "Tracks the consultation stage.",
      },
      {
        title: "Engagement Letter",
        description: "Tracks engagement letter preparation and progress.",
      },
      {
        title: "Matter Open",
        description: "Marks the stage at which a legal matter is opened.",
      },
      {
        title: "In Progress",
        description: "Tracks active legal work.",
      },
      {
        title: "Closed",
        description: "Provides the final stage in the configured matter lifecycle.",
      },
    ],
    paragraphs: [
      "The pipeline is configured for legal workflows but remains editable per workspace. This allows firms to adapt it to their practice areas and internal matter-management processes.",
    ],
  },
  {
    id: "workspace-objects",
    type: "features",
    eyebrow: "Legal CRM Workspace",
    title: "Nine Dedicated Workspace Objects",
    description:
      "These objects provide a common workspace for managing client intake, legal matters, hearing records, documentation, time recording and billing.",
    items: [
      {
        title: "Enquiries",
        description: "Organises prospective client enquiries.",
      },
      {
        title: "Clients",
        description: "Maintains client-related records.",
      },
      {
        title: "Matters",
        description: "Organises legal matter records.",
      },
      {
        title: "Hearings",
        description: "Maintains hearing-related records.",
      },
      {
        title: "Documents",
        description: "Organises legal and engagement documents.",
      },
      {
        title: "Retainers",
        description: "Maintains retainer-related records.",
      },
      {
        title: "Timesheets",
        description: "Records time associated with legal work.",
      },
      {
        title: "Invoices",
        description: "Organises invoice-related records.",
      },
      {
        title: "Compliance",
        description: "Maintains compliance-related records.",
      },
    ],
  },
  {
    id: "client-intake",
    type: "features",
    eyebrow: "Client Enquiry and Intake",
    title: "Organise Incoming Enquiries and Initial Client Engagement",
    description:
      "Client intake is the starting point of the legal engagement lifecycle. Law firms need to organise incoming enquiries, identify prospective clients and track the steps required before accepting a matter.",
    items: [
      {
        title: "Enquiries and Clients",
        description:
          "DigiCRM AI includes Enquiries and Clients as separate workspace objects, allowing firms to maintain prospective client enquiries and client-related records.",
      },
      {
        title: "Configured Intake Pipeline",
        description:
          "The configured pipeline provides distinct stages for Enquiry, Conflict Check, Consultation and Engagement Letter, creating a structured progression through the initial engagement process.",
      },
      {
        title: "Intake Agent",
        description:
          "The Intake Agent is one of the two AI agents included in the Legal industry pack. It supports legal intake workflows and is relevant to law firms that need to organise the initial stages of prospective client engagement.",
      },
    ],
    paragraphs: [
      "The Intake Agent's exact information inputs, intake questions, record updates, routing rules and approval requirements depend on the configured implementation.",
      "The Intake Agent should not automatically be interpreted as independently providing legal advice, determining whether a firm should accept a matter or making final conflict-of-interest decisions.",
    ],
  },
  {
    id: "conflict-checks",
    type: "text",
    eyebrow: "Conflict Check Management",
    title: "Track Conflict Checks Before Accepting New Matters",
    description:
      "Conflict checks are an important part of legal practice administration. Before accepting a new client or matter, law firms may need to review whether the proposed engagement creates a conflict with existing or previous client relationships.",
    paragraphs: [
      "DigiCRM AI includes Conflict Check as a separate stage in its configured Legal pipeline. This provides visibility into the conflict-check step within the client intake process.",
      "The actual conflict-check procedure, information sources, matching criteria, review responsibilities and approval requirements depend on the firm's implementation.",
      "A dedicated pipeline stage should not be confused with an automated legal conflict-checking engine or a guarantee that all potential conflicts have been identified.",
    ],
  },
  {
    id: "consultations-engagement",
    type: "text",
    eyebrow: "Consultation and Engagement Letters",
    title: "Track Consultations and Formal Engagement Documentation",
    description:
      "After the initial enquiry and conflict-check stages, a prospective client may proceed to consultation.",
    paragraphs: [
      "The consultation stage helps firms organise the point at which they discuss the client's requirements and the proposed legal engagement.",
      "DigiCRM AI includes Consultation as a separate pipeline stage.",
      "The next configured stage is Engagement Letter, which provides a milestone for tracking the engagement documentation process.",
      "This creates a structured progression from initial enquiry to formal engagement.",
    ],
  },
  {
    id: "matter-management",
    type: "features",
    eyebrow: "Legal Matter Management",
    title: "Maintain Organised Legal Matter Records and Access Boundaries",
    description:
      "A legal matter represents a specific piece of legal work associated with a client. Law firms may manage several matters for the same client, making it important to maintain organised records and access boundaries.",
    items: [
      {
        title: "Dedicated Matter Records",
        description:
          "DigiCRM AI includes Matters as a dedicated workspace object. Matter records can be organised alongside clients, hearings, documents, retainers, timesheets, invoices and compliance records.",
      },
      {
        title: "Matter Lifecycle Stages",
        description:
          "The pipeline includes Matter Open and In Progress as separate stages. This allows firms to distinguish between matters that have been opened and those progressing through active work.",
      },
      {
        title: "Matter-Level Access Control",
        description:
          "DigiCRM AI confirms that matter-level access control restricts data to the assigned team. Access to matter data is restricted according to the team assigned to that matter. This is particularly relevant to law firms where different teams handle different clients and legal matters.",
      },
    ],
    paragraphs: [
      "The exact permission roles, assignment rules, administrative privileges and audit behaviour depend on the configured access-control setup.",
    ],
  },
  {
    id: "hearing-management",
    type: "features",
    eyebrow: "Hearing Management and Reminders",
    title: "Organise Hearing Records and Configured Reminder Workflows",
    description:
      "Hearings are important milestones in many legal matters. Law firms need to maintain hearing-related information and ensure that relevant teams have visibility into upcoming hearing activities.",
    items: [
      {
        title: "Hearings Workspace Object",
        description:
          "DigiCRM AI includes Hearings as a dedicated workspace object for maintaining hearing-related records.",
      },
      {
        title: "Hearing Reminder Agent",
        description:
          "The Hearing Reminder Agent is the second AI agent included in the Legal industry pack. It supports hearing reminder workflows and provides a dedicated AI capability for hearing-related reminders within the legal workspace.",
      },
    ],
    paragraphs: [
      "The exact reminder triggers, scheduling rules, communication channels, recipients and escalation process depend on the configured implementation.",
      "The agent should not automatically be interpreted as checking court cause lists, retrieving live court schedules, filing documents or guaranteeing that a hearing will not be missed.",
    ],
  },
  {
    id: "documents-compliance",
    type: "features",
    eyebrow: "Legal Document and Compliance Management",
    title: "Organise Legal Documents and Compliance Records",
    description:
      "Legal matters involve documentation associated with client engagement and ongoing legal work.",
    items: [
      {
        title: "Documents",
        description:
          "DigiCRM AI includes Documents as a dedicated workspace object, allowing firms to organise document-related records alongside matters and clients.",
      },
      {
        title: "Compliance",
        description:
          "The platform includes Compliance as a separate workspace object, providing a dedicated place for maintaining compliance-related records within the Legal industry pack.",
      },
    ],
    paragraphs: [
      "The presence of these objects does not by itself establish automated document review, legal research, statutory filing, regulatory monitoring or compliance certification.",
    ],
  },
  {
    id: "retainers-timesheets",
    type: "features",
    eyebrow: "Retainer and Timesheet Management",
    title: "Maintain Retainer Records and Record Time Spent on Legal Work",
    description:
      "Law firms may use retainers and time-based billing arrangements for different client engagements. Managing these activities requires visibility into retainer records and the time associated with legal work.",
    items: [
      {
        title: "Retainer Management",
        description:
          "The Retainers object provides a dedicated place for maintaining retainer-related records. This is relevant to firms that work with clients under ongoing or advance-fee arrangements. The exact retainer structures, fee rules, renewal processes and balance calculations depend on the configured implementation.",
      },
      {
        title: "Timesheet Management",
        description:
          "The Timesheets object provides a dedicated place for recording time associated with legal work. This supports firms that monitor working hours across matters and need visibility into billable activity.",
      },
      {
        title: "Billable Hours",
        description:
          "Billable Hours is one of the four dashboard KPIs included in the Legal industry pack. It provides visibility into time recorded as billable work. The exact calculation depends on the configured timesheet fields, billing rules and reporting definitions.",
      },
    ],
  },
  {
    id: "invoices-realisation",
    type: "features",
    eyebrow: "Invoice Management and Realisation",
    title: "Organise Invoice Records and Review Billing Performance",
    description:
      "Legal billing often depends on the time recorded against matters and the commercial arrangements agreed with clients. DigiCRM AI includes Invoices as a dedicated workspace object, and its dashboard also includes Realisation as a KPI.",
    items: [
      {
        title: "Invoice Management",
        description:
          "The Invoices object provides a dedicated place for organising invoice-related records within the Legal workspace.",
      },
      {
        title: "Realisation",
        description:
          "Realisation provides visibility into the relationship between recorded legal work and the value realised through billing or collections, depending on the firm's reporting definition. It is an important metric for law firms that use time-based billing arrangements.",
      },
    ],
    paragraphs: [
      "The exact Realisation calculation, including treatment of write-offs, discounts, billed amounts and collected amounts, depends on the configured reporting setup.",
      "The Legal industry pack identifies time-based billing as a core requirement, but does not specify automatic invoice generation, payment collection or bank reconciliation.",
    ],
  },
  {
    id: "legal-dashboard",
    type: "features",
    eyebrow: "Legal CRM Dashboard and KPIs",
    title: "Four Industry-Specific KPIs for Legal Teams",
    description:
      "DigiCRM AI includes four industry-specific dashboard KPIs for reviewing engagement conversion, billable time, billing performance and matter progression.",
    items: [
      {
        title: "Engagement Rate",
        description:
          "Tracks the conversion of enquiries into legal engagements. It helps law firms understand how effectively prospective client enquiries progress into formal engagements and provides visibility into the intake process, including movement through Conflict Check, Consultation and Engagement Letter.",
      },
      {
        title: "Billable Hours",
        description:
          "Provides visibility into time recorded as billable work. It helps firms monitor billable legal work across matters and understand billing activity.",
      },
      {
        title: "Realisation",
        description:
          "Tracks the value realised from legal work according to the configured reporting definition. Its calculation depends on the firm's billing and reporting configuration.",
      },
      {
        title: "Matter Cycle Time",
        description:
          "Measures the time associated with the lifecycle of a legal matter. It can help law firms review matter progression and identify stages where delays may occur. The exact start and end points used in the calculation depend on the configured reporting definition.",
      },
    ],
  },
  {
    id: "client-portal",
    type: "features",
    eyebrow: "Client Portal for Law Firms",
    title: "Bring Client Documents, Approvals, Invoices and Payments Together",
    description:
      "The wider DigiCRM AI platform includes a client portal that brings document, approval, invoice and payment-related interactions into one place.",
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
      "For law firms, these capabilities can support client-facing interactions associated with legal engagement documents, approvals and billing.",
      "The exact portal access, permissions, document requirements and payment-related functionality depend on the configured implementation.",
    ],
  },
  {
    id: "platform-products",
    type: "features",
    eyebrow: "Connected DigiCRM AI Platform",
    title: "How the Full DigiCRM AI Platform Supports Law Firms",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. Law firms can therefore use the wider product ecosystem alongside their Legal workspace.",
    items: [
      {
        title: "DigiCRM",
        description: "Core sales CRM for enquiries, clients and pipelines.",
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
      "Together, these products provide a broader environment for managing client acquisition, legal intake, matter administration, service workflows, AI assistance and document-related interactions.",
      "The specific capabilities available depend on the products, integrations and workflows configured for the law firm.",
    ],
  },
  {
    id: "user-groups",
    type: "features",
    eyebrow: "Who Can Use It",
    title: "Who Can Use a Legal CRM?",
    description:
      "DigiCRM AI's Legal industry pack identifies three primary user groups.",
    items: [
      {
        title: "Partners",
        description:
          "Partners oversee client relationships, legal engagements and practice performance. The Legal pipeline provides visibility into the progression from enquiry and conflict check to engagement and matter closure. The Engagement Rate and Realisation KPIs also provide visibility into engagement conversion and commercial performance.",
      },
      {
        title: "Associates",
        description:
          "Associates work on legal matters and need organised access to relevant matter information. The Matters, Hearings, Documents and Timesheets objects provide a structured workspace for maintaining records associated with legal work. Matter-level access control restricts data to the assigned team.",
      },
      {
        title: "Practice Managers",
        description:
          "Practice managers coordinate the administrative and operational activities of a law firm. The Legal workspace provides dedicated objects for enquiries, clients, matters, hearings, retainers, timesheets, invoices and compliance. The Hearing Reminder Agent and dashboard KPIs also support configured operational workflows and reporting.",
      },
    ],
  },
  {
    id: "law-firm-types",
    type: "features",
    eyebrow: "Business Types",
    title: "Types of Law Firms That Can Benefit from CRM Software",
    description:
      "A Legal CRM can support law firms and legal practices that need to manage client intake, matter records, hearings, documentation, retainers and billing.",
    items: [
      {
        title: "Corporate Law Firms",
        description:
          "Corporate law firms manage business clients and legal engagements involving corporate matters. A Legal CRM can help organise client enquiries, conflict checks, consultations, engagement letters, matters and associated documents.",
      },
      {
        title: "Litigation Law Firms",
        description:
          "Litigation practices handle legal matters involving court proceedings and hearings. A Legal CRM provides dedicated matter and hearing records, along with a Hearing Reminder Agent for configured reminder workflows.",
      },
      {
        title: "Family Law Firms",
        description:
          "Family law practices manage client enquiries and legal matters that may require ongoing communication and documentation. A Legal CRM helps organise client records, consultations, engagement letters, matters and invoices.",
      },
      {
        title: "Intellectual Property Law Firms",
        description:
          "Intellectual property practices manage client engagements involving patents, trademarks, copyrights and related legal matters. A dedicated CRM can help organise client relationships, matter records, documents and billing activities.",
      },
      {
        title: "Tax and Commercial Law Practices",
        description:
          "Tax and commercial law practices handle advisory and legal engagements for individuals and businesses. A Legal CRM provides a structured environment for managing enquiries, consultations, engagement documentation, matters and time-based billing.",
      },
      {
        title: "Independent Legal Practices",
        description:
          "Independent lawyers and smaller legal practices need to manage enquiries, client records, matter information, hearings and invoices. A Legal CRM provides a centralised workspace for organising these activities.",
      },
    ],
  },
  {
    id: "benefits",
    type: "benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Law Firms",
    description:
      "Organise client intake, matter administration, hearing records, legal documentation, time recording and billing in a legal-specific workspace.",
    items: [
      {
        title: "Centralised enquiry management",
        description: "Organise prospective client enquiries in a dedicated workspace.",
      },
      {
        title: "Client management",
        description: "Maintain client-related records alongside legal matters and engagements.",
      },
      {
        title: "Conflict-check tracking",
        description: "Track conflict checks as a distinct stage in the intake pipeline.",
      },
      {
        title: "Consultation management",
        description: "Organise the consultation stage of prospective legal engagements.",
      },
      {
        title: "Engagement letter tracking",
        description: "Monitor the engagement documentation stage.",
      },
      {
        title: "Matter management",
        description: "Maintain legal matter records in a dedicated workspace object.",
      },
      {
        title: "Hearing management",
        description: "Organise hearing-related records.",
      },
      {
        title: "Hearing reminders",
        description: "Use the Hearing Reminder Agent for configured reminder workflows.",
      },
      {
        title: "Document management",
        description: "Maintain legal and engagement-related document records.",
      },
      {
        title: "Compliance records",
        description: "Organise compliance-related information through a dedicated object.",
      },
      {
        title: "Retainer management",
        description: "Maintain retainer-related records.",
      },
      {
        title: "Timesheet management",
        description: "Record time associated with legal work.",
      },
      {
        title: "Billable hour reporting",
        description: "Monitor billable hours through the Legal dashboard.",
      },
      {
        title: "Invoice management",
        description: "Maintain invoice-related records.",
      },
      {
        title: "Realisation reporting",
        description: "Review the value realised from legal work according to configured reporting rules.",
      },
      {
        title: "Matter cycle time tracking",
        description: "Monitor the time associated with matter progression.",
      },
      {
        title: "Engagement reporting",
        description: "Review Engagement Rate across the intake process.",
      },
      {
        title: "Matter-level access control",
        description: "Restrict matter data to the assigned team.",
      },
      {
        title: "Configurable pipeline",
        description: "Rename, reorder or add stages to match the firm's workflow.",
      },
      {
        title: "Connected platform capabilities",
        description: "Use the wider DigiCRM AI product suite alongside the Legal industry pack.",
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
        question: "What is a Legal CRM?",
        answer:
          "A Legal CRM is software that helps law firms manage client enquiries, conflict checks, consultations, engagement letters, legal matters, hearings, documents, retainers, timesheets and invoices.",
      },
      {
        question: "What is DigiCRM AI's Legal CRM?",
        answer:
          "DigiCRM AI's Legal CRM is an industry-specific workspace designed for law firms to manage client intake, legal matters, hearings, documentation, retainers and time-based billing.",
      },
      {
        question: "Which stages are included in DigiCRM AI's Legal pipeline?",
        answer:
          "The configured pipeline includes Enquiry, Conflict Check, Consultation, Engagement Letter, Matter Open, In Progress and Closed.",
      },
      {
        question: "Can law firms customise their Legal CRM pipeline?",
        answer:
          "Yes. The Legal pipeline is editable per workspace. Firms can rename stages, reorder them or add their own stages through settings.",
      },
      {
        question: "Which workspace objects are available in the Legal industry pack?",
        answer:
          "The nine objects are Enquiries, Clients, Matters, Hearings, Documents, Retainers, Timesheets, Invoices and Compliance.",
      },
      {
        question: "Does DigiCRM AI support conflict-check tracking?",
        answer:
          "Yes. Conflict Check is a separate stage in the configured Legal pipeline. The actual checking process and matching rules depend on the firm's implementation.",
      },
      {
        question: "What is the Intake Agent?",
        answer:
          "The Intake Agent is an AI agent included in the Legal industry pack. It supports legal intake workflows, with its exact inputs, record updates and approval requirements depending on configuration.",
      },
      {
        question: "Can law firms manage legal matters through DigiCRM AI?",
        answer:
          "Yes. Matters is a dedicated workspace object, while Matter Open and In Progress are separate stages in the Legal pipeline.",
      },
      {
        question: "Does DigiCRM AI support hearing management?",
        answer:
          "Yes. Hearings is included as a dedicated workspace object, and the Legal industry pack also includes a Hearing Reminder Agent.",
      },
      {
        question: "What does the Hearing Reminder Agent do?",
        answer:
          "The Hearing Reminder Agent supports hearing reminder workflows. Its scheduling rules, triggers, recipients and communication channels depend on configuration.",
      },
      {
        question: "Does DigiCRM AI support legal document management?",
        answer:
          "Yes. Documents is included as a dedicated workspace object for organising document-related records.",
      },
      {
        question: "Can law firms manage compliance records?",
        answer:
          "Yes. Compliance is included as a separate workspace object in the Legal industry pack.",
      },
      {
        question: "Does DigiCRM AI support retainer management?",
        answer:
          "Yes. Retainers is included as a dedicated workspace object for maintaining retainer-related records.",
      },
      {
        question: "Can law firms track billable hours?",
        answer:
          "Yes. The Legal industry pack includes Timesheets as a workspace object and Billable Hours as a dashboard KPI.",
      },
      {
        question: "Which KPIs are available in the Legal dashboard?",
        answer:
          "The four KPIs are Engagement Rate, Billable Hours, Realisation and Matter Cycle Time.",
      },
      {
        question: "What does Engagement Rate measure?",
        answer:
          "Engagement Rate provides visibility into the conversion of prospective client enquiries into legal engagements. Its exact calculation depends on the configured reporting definition.",
      },
      {
        question: "What is Realisation in a Legal CRM?",
        answer:
          "Realisation is a KPI that provides visibility into the value realised from legal work. Its calculation depends on the firm's billing and reporting setup.",
      },
      {
        question: "What does Matter Cycle Time measure?",
        answer:
          "Matter Cycle Time measures the time associated with the lifecycle of a legal matter. Its calculation depends on the configured start and end points.",
      },
      {
        question: "Is client data isolated in DigiCRM AI's Legal workspace?",
        answer:
          "Yes. Matter-level access control restricts data to the assigned team.",
      },
      {
        question: "Who is DigiCRM AI's Legal CRM designed for?",
        answer:
          "The Legal industry pack is built for Partners, Associates and Practice Managers.",
      },
      {
        question: "Does the Legal industry pack include the full DigiCRM AI platform?",
        answer:
          "Yes. Every industry pack inherits DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function LegalContent() {
  return <ProductContentRenderer sections={sections} />;
}
