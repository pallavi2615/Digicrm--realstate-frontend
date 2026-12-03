
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    id: "overview",
    type: "text",
    eyebrow: "Consulting CRM",
    title: "Manage Proposals, Projects, Consultants, Timesheets and Billing",
    description:
      "An industry-specific CRM for consulting firms to manage client relationships, business opportunities, discovery meetings, proposals, negotiations, contracts, project delivery, consultant staffing, timesheets and billing.",
    paragraphs: [
      "A Consulting CRM (Customer Relationship Management) helps consulting firms manage client relationships, business opportunities, discovery meetings, proposals, negotiations, contracts, project delivery, consultant staffing, timesheets and billing through a centralised workspace.",
      "Consulting businesses manage a continuous process that begins with identifying potential clients and understanding their requirements. Teams then develop proposals, negotiate engagement terms, sign contracts, allocate consultants, deliver projects, record working hours and raise invoices.",
      "DigiCRM AI provides an industry-specific Consulting CRM designed around this business lifecycle. Its Consulting industry pack includes a configured pipeline covering Lead, Discovery, Proposal, Negotiation, Signed, Delivery, Invoiced and Closed.",
      "The workspace includes dedicated objects for Leads, Clients, Opportunities, Projects, Consultants, Proposals, Contracts, Timesheets, Billing and Documents. It also includes two AI agents: a Proposal Drafting Agent and a Staffing Agent.",
      "The dashboard provides four industry-specific KPIs: Win Rate, Utilisation, Realised Rate and Days to Invoice.",
      "A key capability of the Consulting industry pack is its timesheet-to-invoice workflow. Approved timesheets automatically roll into invoices, connecting consultant time records with billing activities.",
    ],
  },
  {
    id: "what-is-consulting-crm",
    type: "text",
    eyebrow: "Consulting CRM Basics",
    title: "What Is a Consulting CRM?",
    description:
      "A Consulting CRM is software that helps consulting firms manage client acquisition, business opportunities, proposals, contracts, consultant allocation, project delivery, timesheets and billing.",
    paragraphs: [
      "Unlike a general-purpose sales CRM, consulting CRM software needs to support both business development and engagement delivery. Consulting firms must manage client relationships while also coordinating the people, time and commercial activities associated with each engagement.",
      "A dedicated Consulting CRM connects business development with project delivery and financial administration, helping consulting firms manage engagements from initial enquiry through invoicing.",
    ],
    items: [
      "Lead and prospect management",
      "Client relationship management",
      "Opportunity tracking",
      "Discovery and requirement management",
      "Proposal preparation",
      "Proposal drafting assistance",
      "Negotiation tracking",
      "Contract management",
      "Project management records",
      "Consultant management",
      "Staffing coordination",
      "Timesheet management",
      "Timesheet approval",
      "Billing management",
      "Invoice preparation",
      "Document management",
      "Sales performance reporting",
      "Consultant utilisation tracking",
      "Realised rate monitoring",
      "Invoice turnaround reporting",
    ],
  },
  {
    id: "why-consulting-firms-need-crm",
    type: "features",
    eyebrow: "Why Consulting Firms Need a CRM",
    title: "Manage the Complete Consulting Engagement Lifecycle",
    description:
      "Consulting businesses need to coordinate clients, commercial opportunities, project scope, consultants, delivery activities and billing. A dedicated CRM provides a structured workspace for organising the complete consulting engagement lifecycle.",
    items: [
      {
        title: "Manage Leads and Client Relationships",
        description:
          "Consulting engagements often begin with a prospective client approaching a firm for professional advice or specialised services. The business needs to record the enquiry, understand the client's requirements and determine whether the opportunity is suitable. DigiCRM AI includes Leads and Clients as dedicated workspace objects, with Lead as the first stage of its Consulting pipeline.",
      },
      {
        title: "Track Opportunities and Discovery",
        description:
          "After receiving a lead, consulting teams need to understand the client's requirements, expected outcomes and potential engagement scope. DigiCRM AI includes Opportunities as a dedicated workspace object and Discovery as a separate pipeline stage. This provides a structured way to track opportunities as they progress from initial enquiry to a clearer understanding of the client's needs.",
      },
      {
        title: "Prepare and Manage Proposals",
        description:
          "Consulting firms need to communicate their proposed services, scope and commercial terms before securing an engagement. DigiCRM AI includes Proposals as a dedicated workspace object and Proposal as a pipeline stage. The industry pack also includes a Proposal Drafting Agent to support proposal preparation workflows.",
      },
      {
        title: "Manage Negotiations and Contracts",
        description:
          "After submitting a proposal, consulting firms may enter discussions with prospective clients about the engagement. These discussions can involve scope, commercial terms and contract conditions. DigiCRM AI includes Negotiation as a separate pipeline stage and Contracts as a dedicated workspace object. The Signed stage provides a milestone for tracking opportunities that have progressed to the signed engagement stage.",
      },
      {
        title: "Manage Projects and Consultant Staffing",
        description:
          "Once an engagement is signed, the consulting firm needs to organise project delivery and allocate suitable consultants. DigiCRM AI includes Projects and Consultants as dedicated workspace objects. It also provides a Staffing Agent to support staffing-related workflows.",
      },
      {
        title: "Record Consultant Working Hours",
        description:
          "Consulting firms often need to track the time consultants spend on client engagements. Timesheets provide a structured record of working hours associated with consulting work. DigiCRM AI includes Timesheets as a dedicated workspace object. Approved timesheets also feed into the invoicing workflow automatically, connecting recorded working time with billing activities.",
      },
      {
        title: "Manage Billing and Invoicing",
        description:
          "Billing is an important part of consulting engagement management. Firms need to translate completed work and approved time records into invoices. DigiCRM AI includes Billing as a dedicated workspace object and Invoiced as a separate pipeline stage. The platform specifically confirms that approved timesheets roll into invoices automatically.",
      },
      {
        title: "Maintain Engagement Documents",
        description:
          "Consulting engagements involve documents associated with proposals, contracts, project delivery and billing. DigiCRM AI includes Documents as a dedicated workspace object, providing a structured place for maintaining engagement-related document records.",
      },
    ],
  },
  {
    id: "consulting-pipeline",
    type: "steps",
    eyebrow: "Consulting Sales and Engagement Pipeline",
    title: "Eight Configured Stages from Lead to Closed",
    description:
      "The Consulting industry pack includes eight configured pipeline stages. The pipeline is editable at the workspace level. Firms can rename stages, reorder them or add their own stages through settings.",
    items: [
      {
        title: "Lead",
        description: "Records a prospective client or business opportunity.",
      },
      {
        title: "Discovery",
        description: "Tracks requirement discovery and client discussions.",
      },
      {
        title: "Proposal",
        description: "Tracks proposal preparation and submission activities.",
      },
      {
        title: "Negotiation",
        description: "Tracks discussions around the proposed engagement.",
      },
      {
        title: "Signed",
        description: "Identifies opportunities that have reached the signed stage.",
      },
      {
        title: "Delivery",
        description: "Tracks the engagement delivery stage.",
      },
      {
        title: "Invoiced",
        description: "Tracks the invoicing stage.",
      },
      {
        title: "Closed",
        description: "Provides the final stage for completed opportunities or engagements.",
      },
    ],
    paragraphs: [
      "This allows consulting organisations to adapt the pipeline to their service offerings, sales processes and engagement structures.",
    ],
  },
  {
    id: "workspace-objects",
    type: "features",
    eyebrow: "Consulting CRM Workspace",
    title: "Ten Dedicated Workspace Objects",
    description:
      "The Consulting industry pack includes ten dedicated workspace objects for managing business development, client relationships, consulting engagements, staffing, time records and billing.",
    items: [
      {
        title: "Leads",
        description: "Organises prospective client enquiries.",
      },
      {
        title: "Clients",
        description: "Maintains client-related records.",
      },
      {
        title: "Opportunities",
        description: "Tracks potential consulting engagements.",
      },
      {
        title: "Projects",
        description: "Organises consulting project records.",
      },
      {
        title: "Consultants",
        description: "Maintains consultant-related information.",
      },
      {
        title: "Proposals",
        description: "Organises proposal records.",
      },
      {
        title: "Contracts",
        description: "Maintains contract-related records.",
      },
      {
        title: "Timesheets",
        description: "Records consultant working hours.",
      },
      {
        title: "Billing",
        description: "Organises billing-related information.",
      },
      {
        title: "Documents",
        description: "Maintains engagement-related documents.",
      },
    ],
  },
  {
    id: "lead-client-opportunity-management",
    type: "features",
    eyebrow: "Client and Opportunity Management",
    title: "Manage Leads, Clients and Consulting Opportunities",
    description:
      "Client acquisition is an important part of consulting business development. Consulting firms need to manage prospective clients, understand their requirements and track opportunities through the sales process.",
    items: [
      {
        title: "Lead Management",
        description:
          "The Leads object provides a dedicated place for maintaining prospective client enquiries. The Lead stage in the pipeline helps consulting firms track new business opportunities from the beginning of the sales process.",
      },
      {
        title: "Client Management",
        description:
          "The Clients object provides a structured place for maintaining client-related records. This helps firms organise client information alongside proposals, contracts and project engagements.",
      },
      {
        title: "Opportunity Management",
        description:
          "The Opportunities object provides a dedicated place for tracking potential consulting engagements. The Discovery, Proposal and Negotiation stages help firms monitor how opportunities progress towards a signed engagement.",
      },
    ],
  },
  {
    id: "proposal-management",
    type: "features",
    eyebrow: "Proposal Management and AI-assisted Drafting",
    title: "Prepare and Track Consulting Proposals",
    description:
      "Proposals are central to consulting sales because they communicate the services a firm intends to provide to a prospective client. A proposal may describe the engagement scope, expected work, commercial terms and other relevant details.",
    items: [
      {
        title: "Proposal Records",
        description:
          "DigiCRM AI includes Proposals as a dedicated workspace object and Proposal as a separate pipeline stage. This provides a structured way to maintain proposal-related records and track their progress.",
      },
      {
        title: "Proposal Drafting Agent",
        description:
          "The Proposal Drafting Agent is one of the two AI agents included in the Consulting industry pack. It supports proposal drafting workflows and can assist consulting teams with preparing proposal-related content within their CRM environment.",
      },
    ],
    paragraphs: [
      "The exact source information, proposal templates, drafting inputs, approval requirements and output format depend on the configured implementation.",
      "The agent should not automatically be interpreted as independently validating technical scope, guaranteeing commercial accuracy or sending legally binding proposals without the required review and permissions.",
    ],
  },
  {
    id: "negotiation-contract-management",
    type: "features",
    eyebrow: "Negotiation and Contract Management",
    title: "Organise Commercial Discussions and Contract Records",
    description:
      "After a proposal is prepared, consulting firms may enter negotiations with prospective clients. Negotiations can involve discussions about scope, pricing, timelines and contractual terms.",
    items: [
      {
        title: "Negotiation Tracking",
        description:
          "DigiCRM AI includes Negotiation as a separate pipeline stage. This allows consulting teams to track commercial discussions before an engagement reaches the signed stage.",
      },
      {
        title: "Contract Management",
        description:
          "The Contracts object provides a dedicated place for maintaining contract-related records.",
      },
      {
        title: "Signed Engagement Milestone",
        description:
          "The Signed stage marks a milestone in the engagement lifecycle and helps teams identify opportunities that have progressed to a signed engagement.",
      },
    ],
    paragraphs: [
      "This helps consulting teams organise commercial discussions and contract records alongside their opportunities and projects.",
      "The presence of a Contracts object does not by itself establish automated legal review, contract generation, electronic signatures or legal compliance validation.",
    ],
  },
  {
    id: "project-management",
    type: "text",
    eyebrow: "Project and Engagement Management",
    title: "Organise Consulting Projects and Track Delivery",
    description:
      "Once an engagement reaches the signed stage, consulting firms need to coordinate the work required to deliver the agreed services.",
    paragraphs: [
      "DigiCRM AI includes Projects as a dedicated workspace object and Delivery as a pipeline stage. This provides a structured environment for maintaining project-related records and tracking engagement progress.",
      "Project records can be organised alongside clients, consultants, contracts and timesheets.",
      "The Consulting industry pack is positioned around managing engagements through the CRM, including consultant staffing, time recording and billing.",
      "It should not automatically be interpreted as a complete project scheduling, resource planning or professional services automation system with every advanced project management feature.",
    ],
  },
  {
    id: "consultant-staffing",
    type: "features",
    eyebrow: "Consultant Management and Staffing",
    title: "Organise Consultant Records and Staffing Activities",
    description:
      "Consulting businesses depend on their consultants to deliver client engagements. Firms need to organise consultant information and coordinate staffing activities as projects move into delivery.",
    items: [
      {
        title: "Consultant Management",
        description:
          "DigiCRM AI includes Consultants as a dedicated workspace object for maintaining consultant-related information alongside projects, clients and timesheets.",
      },
      {
        title: "Staffing Agent",
        description:
          "The Staffing Agent is one of the two AI agents included in the Consulting industry pack. It supports consultant staffing-related workflows and is relevant to firms that need to coordinate people across multiple client engagements.",
      },
    ],
    paragraphs: [
      "The exact staffing criteria, consultant availability inputs, skill matching rules, allocation approvals and resource planning logic depend on the configured implementation.",
      "The agent should not automatically be interpreted as providing a complete workforce scheduling system or independently guaranteeing that a consultant is available and suitable for a particular engagement.",
    ],
  },
  {
    id: "timesheet-management",
    type: "features",
    eyebrow: "Timesheet Management",
    title: "Record Consultant Working Hours",
    description:
      "Timesheets are important for consulting businesses that track the time consultants spend working on client engagements. They provide a structured record of working hours and can support billing and engagement administration.",
    items: [
      {
        title: "Timesheet Records",
        description:
          "DigiCRM AI includes Timesheets as a dedicated workspace object. This allows consulting firms to organise time records alongside projects, consultants, clients and billing information.",
      },
      {
        title: "Timesheet Approval",
        description:
          "Approved timesheets form the input to the platform's timesheet-to-invoice workflow. The approval process connects time recording with subsequent billing activities.",
      },
      {
        title: "Timesheet-to-Invoice Automation",
        description:
          "A key capability of the Consulting industry pack is its connection between approved timesheets and invoicing. Approved timesheets roll into invoices automatically. This connects recorded consultant working hours with the invoicing workflow.",
      },
    ],
    paragraphs: [
      "Instead of treating timesheets and invoices as completely separate records, the platform provides a workflow in which approved time records feed into invoice preparation.",
      "This can help reduce repetitive administrative work between time recording and billing.",
      "The exact billing rates, invoice calculations, tax treatment, billing periods and approval rules depend on the configured implementation.",
    ],
  },
  {
    id: "billing-invoicing",
    type: "features",
    eyebrow: "Billing and Invoice Management",
    title: "Connect Approved Timesheets with Invoicing",
    description:
      "Consulting firms need to maintain billing records for the services delivered to clients. DigiCRM AI connects consultant time records with billing activities through its approved-timesheet-to-invoice workflow.",
    items: [
      {
        title: "Billing Management",
        description:
          "DigiCRM AI includes Billing as a dedicated workspace object and Invoiced as a pipeline stage. This provides a structured place for maintaining billing-related information and tracking invoicing progress.",
      },
      {
        title: "Automatic Timesheet Roll-up",
        description:
          "Approved timesheets automatically roll into invoices. This connects consultant working-hour records with invoice preparation and reduces the need to treat time records and billing as disconnected activities.",
      },
      {
        title: "Days to Invoice",
        description:
          "Days to Invoice is one of the four dashboard KPIs in the Consulting industry pack. It measures the time associated with moving work or engagement activity towards invoicing. This provides visibility into billing turnaround and can help firms monitor delays between delivery-related activities and invoice preparation.",
      },
    ],
    paragraphs: [
      "The exact starting point, end point and calculation methodology for Days to Invoice depend on the configured dashboard.",
    ],
  },
  {
    id: "dashboard-kpis",
    type: "features",
    eyebrow: "Consulting Analytics",
    title: "Consulting CRM Dashboard and KPIs",
    description:
      "DigiCRM AI includes four industry-specific dashboard KPIs for consulting firms.",
    items: [
      {
        title: "Win Rate",
        description:
          "Measures the conversion of business opportunities into successful engagements. It helps consulting firms understand how effectively their business development activities convert opportunities into successful engagements and provides visibility into progression from Lead and Discovery through Proposal, Negotiation and Signed.",
      },
      {
        title: "Utilisation",
        description:
          "Provides visibility into how effectively consulting resources are being used. It is relevant to firms that need to monitor consultant time and engagement allocation. The exact calculation depends on configured working hours, available capacity and recorded time data.",
      },
      {
        title: "Realised Rate",
        description:
          "Tracks the realised rate associated with consulting work. It helps firms review the commercial performance of their engagements in relation to recorded work and billing. The exact calculation and treatment of discounts, write-offs, billing rates and approved timesheets depend on the configured reporting setup.",
      },
      {
        title: "Days to Invoice",
        description:
          "Measures the time associated with invoicing. It helps consulting firms monitor how long it takes to move towards invoicing, provides visibility into the billing process and can help finance teams identify delays.",
      },
    ],
  },
  {
    id: "client-portal",
    type: "features",
    eyebrow: "Client Portal",
    title: "Client Portal for Consulting Firms",
    description:
      "The wider DigiCRM AI platform includes a client portal that brings document, approval, invoice and payment-related interactions into one place.",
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
      "For consulting firms, these capabilities can support client interactions involving engagement documents, approvals, invoices and payments.",
      "The exact portal access, document requirements, approval steps and payment-related functionality depend on the organisation's configuration.",
    ],
  },
  {
    id: "platform-products",
    type: "features",
    eyebrow: "Connected Platform",
    title: "How the Full DigiCRM AI Platform Supports Consulting Firms",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. Consulting firms can therefore use the wider product ecosystem alongside their industry-specific workspace.",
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
      "Together, these products provide a broader environment for managing business development, client relationships, consulting delivery, service, AI assistance and workflow automation.",
      "The specific capabilities available depend on the products, integrations and workflows configured for the consulting firm.",
    ],
  },
  {
    id: "user-groups",
    type: "features",
    eyebrow: "Who Can Use It",
    title: "Who Can Use a Consulting CRM?",
    description:
      "DigiCRM AI's Consulting industry pack identifies three primary user groups.",
    items: [
      {
        title: "Partners",
        description:
          "Partners need visibility into client acquisition, business opportunities, proposals, signed engagements and commercial performance. The Consulting CRM provides a configured pipeline and dedicated objects for leads, clients, opportunities, proposals and contracts. Win Rate also provides a dashboard metric for reviewing business development performance.",
      },
      {
        title: "Engagement Managers",
        description:
          "Engagement managers coordinate project delivery and consultant staffing. The Projects and Consultants objects provide a structured environment for maintaining engagement and consultant records. The Staffing Agent supports configured staffing workflows, while Timesheets provides a dedicated place for recording consultant working hours.",
      },
      {
        title: "Finance Teams",
        description:
          "Finance teams manage billing-related activities and monitor invoicing timelines. The Billing and Timesheets objects support the consulting billing workflow, while approved timesheets automatically roll into invoices. The Days to Invoice KPI provides additional visibility into billing turnaround.",
      },
    ],
  },
  {
    id: "business-types",
    type: "features",
    eyebrow: "Business Types",
    title: "Types of Consulting Businesses That Can Benefit from CRM Software",
    description:
      "A dedicated Consulting CRM can support professional services businesses that manage client opportunities, proposals, contracts, consultants, projects, timesheets and billing.",
    items: [
      {
        title: "Management Consulting Firms",
        description:
          "Management consulting firms advise businesses on strategy, operations, organisational performance and business transformation. A Consulting CRM helps organise prospective clients, proposals, engagements, consultants and billing activities.",
      },
      {
        title: "Business Consulting Firms",
        description:
          "Business consulting companies work with clients on operational and commercial challenges. They can use a CRM to manage opportunities, discovery activities, proposals, contracts and project delivery records.",
      },
      {
        title: "IT Consulting Firms",
        description:
          "IT consulting firms provide technology-related advice and professional services. A dedicated CRM can help manage client relationships, consulting proposals, contracts, project records, consultant staffing and timesheets.",
      },
      {
        title: "Strategy Consulting Firms",
        description:
          "Strategy consulting businesses manage client engagements involving business planning, market analysis and organisational strategy. A Consulting CRM provides a structured way to track opportunities, proposals, signed engagements and project delivery.",
      },
      {
        title: "Financial Consulting Firms",
        description:
          "Financial consulting firms provide professional services involving financial planning, business finance and related advisory work. A CRM helps organise clients, proposals, contracts, consultants and billing-related information.",
      },
      {
        title: "HR and Organisational Consulting Firms",
        description:
          "HR and organisational consulting businesses manage client engagements involving workforce strategy, organisational development and related advisory services. A Consulting CRM can help coordinate client opportunities, consultant staffing, project records and timesheets.",
      },
      {
        title: "Independent Consulting Practices",
        description:
          "Independent consultants and smaller consulting teams need to manage leads, client relationships, proposals, contracts, working hours and invoices. A Consulting CRM provides a structured workspace for organising these activities without relying on disconnected records.",
      },
    ],
  },
  {
    id: "benefits",
    type: "benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Consulting Firms",
    description:
      "Connect client acquisition, proposals, contracts, project delivery, consultant staffing, timesheets and billing.",
    items: [
      {
        title: "Centralised lead management",
        description: "Organise prospective client enquiries within one workspace.",
      },
      {
        title: "Client management",
        description: "Maintain client-related records alongside opportunities and engagements.",
      },
      {
        title: "Opportunity tracking",
        description: "Monitor consulting opportunities through a dedicated pipeline.",
      },
      {
        title: "Discovery management",
        description: "Track client requirement discussions and discovery activities.",
      },
      {
        title: "Proposal management",
        description: "Maintain proposal records and track proposal progress.",
      },
      {
        title: "AI-assisted proposal drafting",
        description: "Use the Proposal Drafting Agent for configured drafting workflows.",
      },
      {
        title: "Negotiation tracking",
        description: "Monitor commercial discussions before an engagement is signed.",
      },
      {
        title: "Contract management",
        description: "Maintain contract-related records.",
      },
      {
        title: "Project management records",
        description: "Organise consulting projects within the CRM.",
      },
      {
        title: "Consultant management",
        description: "Maintain consultant-related information.",
      },
      {
        title: "Staffing support",
        description: "Use the Staffing Agent for configured consultant staffing workflows.",
      },
      {
        title: "Timesheet management",
        description: "Maintain consultant working-hour records.",
      },
      {
        title: "Timesheet-to-invoice automation",
        description: "Automatically roll approved timesheets into invoices.",
      },
      {
        title: "Billing management",
        description: "Organise billing-related information.",
      },
      {
        title: "Utilisation monitoring",
        description: "Review consultant utilisation through the dashboard.",
      },
      {
        title: "Realised rate reporting",
        description: "Monitor realised rates associated with consulting work.",
      },
      {
        title: "Win rate reporting",
        description: "Review the conversion of opportunities into successful engagements.",
      },
      {
        title: "Invoice turnaround monitoring",
        description: "Track Days to Invoice.",
      },
      {
        title: "Document management",
        description: "Maintain engagement-related documents.",
      },
      {
        title: "Client portal access",
        description: "Support document, approval, invoice and payment-related interactions.",
      },
      {
        title: "Configurable pipeline",
        description: "Rename, reorder or add stages according to business requirements.",
      },
      {
        title: "Connected platform capabilities",
        description: "Use the wider DigiCRM AI product suite alongside the Consulting workspace.",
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
        question: "What is a Consulting CRM?",
        answer:
          "A Consulting CRM is software that helps consulting firms manage leads, clients, opportunities, proposals, contracts, projects, consultants, timesheets and billing.",
      },
      {
        question: "What is DigiCRM AI's Consulting CRM?",
        answer:
          "DigiCRM AI's Consulting CRM is an industry-specific workspace designed to manage the consulting engagement lifecycle, from lead generation and proposal preparation to project delivery, consultant staffing, timesheets and invoicing.",
      },
      {
        question: "Which stages are included in DigiCRM AI's Consulting pipeline?",
        answer:
          "The configured pipeline includes Lead, Discovery, Proposal, Negotiation, Signed, Delivery, Invoiced and Closed.",
      },
      {
        question: "Can consulting firms customise their CRM pipeline?",
        answer:
          "Yes. The Consulting pipeline is editable per workspace. Firms can rename stages, reorder them or add their own stages through settings.",
      },
      {
        question: "Which workspace objects are available in the Consulting industry pack?",
        answer:
          "The ten workspace objects are Leads, Clients, Opportunities, Projects, Consultants, Proposals, Contracts, Timesheets, Billing and Documents.",
      },
      {
        question: "Does DigiCRM AI support consulting proposal management?",
        answer:
          "Yes. Proposals is included as a dedicated workspace object, and Proposal is a separate stage in the Consulting pipeline.",
      },
      {
        question: "What is the Proposal Drafting Agent?",
        answer:
          "The Proposal Drafting Agent is an AI agent included in the Consulting industry pack. It supports proposal drafting workflows, with exact templates, inputs and approval requirements depending on configuration.",
      },
      {
        question: "Can consulting firms manage contracts through DigiCRM AI?",
        answer:
          "Yes. Contracts is included as a dedicated workspace object, while Signed is a separate stage in the configured pipeline.",
      },
      {
        question: "Does DigiCRM AI support project management for consulting firms?",
        answer:
          "Yes. Projects is included as a dedicated workspace object, and Delivery is a separate stage in the Consulting pipeline for tracking engagement delivery.",
      },
      {
        question: "What is the Staffing Agent?",
        answer:
          "The Staffing Agent is an AI agent included in the Consulting industry pack. It supports consultant staffing-related workflows, with allocation criteria and availability rules depending on configuration.",
      },
      {
        question: "Can consulting firms maintain consultant records?",
        answer:
          "Yes. Consultants is included as a dedicated workspace object for maintaining consultant-related information.",
      },
      {
        question: "Does DigiCRM AI support timesheet management?",
        answer:
          "Yes. Timesheets is included as a dedicated workspace object for maintaining consultant working-hour records.",
      },
      {
        question: "Do approved timesheets automatically roll into invoices?",
        answer:
          "Yes. The Consulting industry pack explicitly confirms that approved timesheets roll into invoices automatically.",
      },
      {
        question: "Does DigiCRM AI support billing management?",
        answer:
          "Yes. Billing is included as a dedicated workspace object, and Invoiced is a separate stage in the Consulting pipeline.",
      },
      {
        question: "Which KPIs are available in the Consulting dashboard?",
        answer:
          "The four listed KPIs are Win Rate, Utilisation, Realised Rate and Days to Invoice.",
      },
      {
        question: "What does Utilisation measure in a Consulting CRM?",
        answer:
          "Utilisation provides visibility into how effectively consulting resources are being used. Its calculation depends on configured capacity and time-recording inputs.",
      },
      {
        question: "What is Realised Rate?",
        answer:
          "Realised Rate tracks the rate realised from consulting work and helps firms review engagement economics. Its calculation depends on configured billing and reporting inputs.",
      },
      {
        question: "What does Days to Invoice measure?",
        answer:
          "Days to Invoice measures the time associated with invoicing and helps consulting firms monitor billing turnaround.",
      },
      {
        question: "Who is DigiCRM AI's Consulting CRM designed for?",
        answer:
          "The Consulting industry pack is built for Partners, Engagement Managers and Finance teams.",
      },
      {
        question: "Does the Consulting industry pack include the full DigiCRM AI platform?",
        answer:
          "Yes. Every industry pack inherits the full platform, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function ConsultingContent() {
  return <ProductContentRenderer sections={sections} />;
}
