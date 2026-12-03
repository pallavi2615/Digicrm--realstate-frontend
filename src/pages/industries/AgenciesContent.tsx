
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    id: "overview",
    type: "text",
    eyebrow: "Agencies CRM",
    title: "Manage Retainers, Client Briefs, Campaigns and Deliverables",
    description:
      "An industry-specific CRM for creative and marketing agencies to manage new business, client briefs, pitches, proposals, retainers, campaign delivery, client approvals and invoicing through a centralised workspace.",
    paragraphs: [
      "An Agencies CRM helps creative and marketing agencies manage new business, client briefs, pitches, proposals, retainers, campaign delivery, client approvals and invoicing through a centralised workspace.",
      "Agency teams often manage multiple clients and campaigns simultaneously. Each engagement may involve a brief, a pitch, a proposal, ongoing retainer commitments, deliverables, client feedback, approvals and invoices. Keeping these activities organised is essential for maintaining visibility across client relationships and delivery workflows.",
      "DigiCRM AI provides an industry-specific Agencies CRM designed around the needs of creative and marketing agencies. Its configured pipeline tracks opportunities from Lead and Brief through Pitch, Proposal, Won, In Delivery, Approved and Invoiced.",
      "The workspace includes dedicated objects for Leads, Clients, Briefs, Retainers, Campaigns, Deliverables, Approvals and Invoices. It also includes two AI agents: a Pitch Deck Agent and a Client Update Agent.",
      "The dashboard focuses on four agency-specific KPIs: Pitch Win Rate, Retainer Value, Delivery On Time and Client NPS.",
      "DigiCRM AI also integrates client-facing workflows through DigiPortal, which collects client approvals and feedback and brings documents, approvals, invoices and payments together in one place.",
    ],
  },
  {
    id: "what-is-agencies-crm",
    type: "text",
    eyebrow: "Agencies CRM Basics",
    title: "What Is an Agencies CRM?",
    description:
      "An Agencies CRM helps creative agencies, digital marketing agencies and other client-service agencies manage prospecting, client relationships, briefs, proposals, retainers, campaign delivery, approvals and billing.",
    paragraphs: [
      "Unlike a sales-only CRM, an agency-focused CRM needs to support activities beyond winning a client. It must also help teams organise the work associated with client engagements and track progress towards delivery and invoicing.",
      "DigiCRM AI's Agencies industry pack brings these core agency activities into a configured workspace with a dedicated pipeline, specialised records, AI agents and reporting.",
    ],
    items: [
      "Lead and prospect management",
      "Client relationship management",
      "Creative and marketing briefs",
      "Pitch and proposal tracking",
      "Pitch deck preparation",
      "Retainer management",
      "Campaign records",
      "Deliverable tracking",
      "Client approvals and feedback",
      "Client communication workflows",
      "Invoice management",
      "Revenue reporting",
      "Pitch win rate tracking",
      "Retainer value monitoring",
      "On-time delivery reporting",
      "Client satisfaction measurement",
    ],
  },
  {
    id: "why-agencies-need-crm",
    type: "features",
    eyebrow: "Why Agencies Need a CRM",
    title: "Manage New Business Alongside Ongoing Client Work",
    description:
      "Creative and marketing agencies need to manage business development alongside ongoing client work. Winning a pitch is only one part of the engagement. Teams must also coordinate briefs, deliverables, approvals and billing.",
    items: [
      {
        title: "Manage New Business and Leads",
        description:
          "Agency growth begins with identifying potential clients and managing new business opportunities. The Leads object provides a dedicated place for organising lead records, while Lead is the first stage in the configured agency pipeline. This gives new-business teams a structured starting point for tracking opportunities before they progress to the brief and pitching stages.",
      },
      {
        title: "Organise Client Briefs",
        description:
          "A client brief establishes the requirements and expectations for an agency engagement. DigiCRM AI includes Briefs as a dedicated workspace object and Brief as a separate pipeline stage. This helps organise brief-related records alongside clients and opportunities.",
      },
      {
        title: "Manage Pitches and Proposals",
        description:
          "Agency teams need to prepare pitches and proposals that communicate their approach to a prospective client. DigiCRM AI includes Pitch and Proposal as separate pipeline stages and provides a dedicated Pitch Deck Agent. This creates a structured process for tracking pitching activities and proposal progress.",
      },
      {
        title: "Track Retainers and Campaigns",
        description:
          "Many agencies work with clients on ongoing retainers or campaign-based engagements. DigiCRM AI includes Retainers and Campaigns as dedicated workspace objects. This allows teams to maintain records for recurring client engagements and campaign-related work within the same environment used for new business and delivery.",
      },
      {
        title: "Coordinate Deliverables and Approvals",
        description:
          "Agency work often involves multiple deliverables that need to be reviewed and approved by clients. DigiCRM AI includes Deliverables and Approvals as dedicated workspace objects. Its client portal, DigiPortal, collects approvals and feedback from clients, providing a defined route for client review.",
      },
      {
        title: "Monitor Delivery and Invoicing",
        description:
          "Once an agency wins an engagement, teams need to track delivery progress and manage invoicing. The agency pipeline includes In Delivery, Approved and Invoiced as separate stages. Invoices are also included as a dedicated workspace object, connecting delivery-related tracking with the agency's billing workflow.",
      },
    ],
  },
  {
    id: "agency-pipeline",
    type: "steps",
    eyebrow: "Agency Pipeline",
    title: "Eight Configured Stages from Lead to Invoiced",
    description:
      "The configured pipeline contains eight stages. It is editable per workspace, allowing agencies to rename stages, reorder them or add their own stages through settings.",
    items: [
      {
        title: "Lead",
        description: "Tracks new business opportunities.",
      },
      {
        title: "Brief",
        description: "Organises the client brief stage.",
      },
      {
        title: "Pitch",
        description: "Tracks pitching activities.",
      },
      {
        title: "Proposal",
        description: "Tracks proposal progress.",
      },
      {
        title: "Won",
        description: "Marks opportunities that have been won.",
      },
      {
        title: "In Delivery",
        description: "Tracks the delivery stage of an engagement.",
      },
      {
        title: "Approved",
        description: "Tracks the approval stage.",
      },
      {
        title: "Invoiced",
        description: "Tracks the invoicing stage.",
      },
    ],
    paragraphs: [
      "This allows businesses to adapt the pipeline to their internal sales and campaign delivery processes.",
    ],
  },
  {
    id: "workspace-objects",
    type: "features",
    eyebrow: "Agencies CRM Workspace",
    title: "Eight Dedicated Workspace Objects",
    description:
      "The Agencies industry pack includes eight workspace objects for managing the client lifecycle, from initial opportunity through campaign delivery and invoicing.",
    items: [
      {
        title: "Leads",
        description: "Organises prospective client and new-business records.",
      },
      {
        title: "Clients",
        description: "Maintains client-related records.",
      },
      {
        title: "Briefs",
        description: "Organises client brief records.",
      },
      {
        title: "Retainers",
        description: "Maintains retainer-related records.",
      },
      {
        title: "Campaigns",
        description: "Organises campaign records.",
      },
      {
        title: "Deliverables",
        description: "Tracks deliverable-related records.",
      },
      {
        title: "Approvals",
        description: "Maintains approval-related records.",
      },
      {
        title: "Invoices",
        description: "Organises invoice records.",
      },
    ],
  },
  {
    id: "lead-client-management",
    type: "features",
    eyebrow: "Lead and Client Management",
    title: "Organise Prospects, New Business and Client Relationships",
    description:
      "New-business teams need to identify opportunities, track prospects and maintain client relationships. DigiCRM AI includes Leads and Clients as separate workspace objects, allowing agencies to organise prospect and client records within the same system.",
    items: [
      {
        title: "Lead Management",
        description:
          "The Leads object provides a dedicated place for maintaining prospective client records. The Lead stage establishes the starting point of the agency pipeline, helping teams organise new-business activity before progressing to a brief, pitch or proposal.",
      },
      {
        title: "Client Management",
        description:
          "The Clients object provides a dedicated place for client-related records. This supports the organisation of client relationships alongside briefs, retainers, campaigns, deliverables and invoices.",
      },
      {
        title: "Business Performance Visibility",
        description:
          "The wider DigiCRM AI platform also includes reports and dashboards covering stage timing, revenue and team performance.",
      },
    ],
  },
  {
    id: "brief-management",
    type: "text",
    eyebrow: "Brief Management",
    title: "Manage Creative and Marketing Client Briefs",
    description:
      "A client brief provides the foundation for understanding what an agency is expected to deliver. Briefs can be central to creative assignments, digital marketing campaigns and other client engagements.",
    paragraphs: [
      "DigiCRM AI includes Briefs as a dedicated workspace object and Brief as a pipeline stage.",
      "This allows agencies to maintain brief-related records within the same workspace used to manage leads, clients, pitches and proposals.",
      "The exact brief fields, templates, approval requirements and information capture process depend on the configured implementation.",
    ],
  },
  {
    id: "pitch-proposal-management",
    type: "features",
    eyebrow: "Pitch and Proposal Management",
    title: "Track Pitches, Prepare Proposals and Organise Pitch Decks",
    description:
      "Pitches and proposals help agencies communicate their ideas, approach and proposed services to prospective clients. DigiCRM AI separates Pitch and Proposal into distinct pipeline stages, allowing teams to track their progress independently.",
    items: [
      {
        title: "Pitch Tracking",
        description:
          "The Pitch stage provides a dedicated point in the pipeline for tracking pitching activities as opportunities progress towards proposals and successful outcomes.",
      },
      {
        title: "Proposal Tracking",
        description:
          "The Proposal stage allows teams to monitor proposal progress separately from pitching activities. This helps distinguish the preparation and progression of proposals from the broader pitch process.",
      },
      {
        title: "Pitch Deck Agent",
        description:
          "The Pitch Deck Agent is one of the two AI agents included in the Agencies industry pack. It supports pitch deck preparation workflows for agency teams.",
      },
      {
        title: "Pitch Win Rate",
        description:
          "Pitch Win Rate is one of the four dashboard KPIs included in the Agencies industry pack. It provides visibility into the conversion of pitches into successful opportunities and helps new-business teams review pitching performance.",
      },
    ],
    paragraphs: [
      "The exact source information, deck templates, content generation process, design output and review requirements for the Pitch Deck Agent depend on the configured implementation.",
      "The agent should not automatically be interpreted as independently validating campaign strategy, guaranteeing pitch success or sending final presentations to clients without the required review and permissions.",
      "The exact Pitch Win Rate calculation depends on the configured reporting definition, including which opportunities count as pitches and which outcomes qualify as wins.",
    ],
  },
  {
    id: "retainer-management",
    type: "features",
    eyebrow: "Retainer Management",
    title: "Organise Ongoing Client Engagements and Retainer Value",
    description:
      "Retainers are a common commercial arrangement for creative and marketing agencies that provide ongoing services to clients. Retainer-related records help agencies organise their ongoing client engagements and maintain visibility into retainer value.",
    items: [
      {
        title: "Retainer Records",
        description:
          "DigiCRM AI includes Retainers as a dedicated workspace object, providing a structured place for maintaining retainer-related records.",
      },
      {
        title: "Retainer Value KPI",
        description:
          "Retainer Value is one of the four KPIs in the Agencies dashboard. It provides visibility into the value associated with agency retainers and is relevant to agencies that manage ongoing client relationships and recurring service arrangements.",
      },
    ],
    paragraphs: [
      "The exact calculation, reporting period and treatment of contract changes or renewals depend on the configured reporting setup.",
      "The presence of a Retainers object does not by itself establish automatic recurring billing, renewal processing or payment collection.",
    ],
  },
  {
    id: "campaign-management",
    type: "features",
    eyebrow: "Campaign Management",
    title: "Organise Campaign Records and Track Delivery",
    description:
      "Creative and marketing agencies manage campaigns that require coordination between client requirements, deliverables and approval activities.",
    items: [
      {
        title: "Campaign Records",
        description:
          "DigiCRM AI includes Campaigns as a dedicated workspace object, allowing teams to organise campaign-related records alongside clients, briefs, retainers and deliverables.",
      },
      {
        title: "Delivery Tracking",
        description:
          "The In Delivery stage in the agency pipeline provides a dedicated point for tracking the delivery stage of an engagement.",
      },
      {
        title: "DigiMarketing",
        description:
          "The wider platform also includes DigiMarketing, which covers campaigns, marketing journeys and attribution.",
      },
    ],
    paragraphs: [
      "The specific campaign execution capabilities available depend on the products and workflows configured for the agency.",
      "A Campaigns object alone should not be interpreted as proof of automatic social media publishing, advertising account management or campaign performance tracking.",
    ],
  },
  {
    id: "deliverables-approvals",
    type: "features",
    eyebrow: "Deliverable Tracking and Client Approvals",
    title: "Coordinate Deliverables, Reviews and Client Feedback",
    description:
      "Agency deliverables may require client review before work is considered approved. DigiCRM AI includes Deliverables and Approvals as separate workspace objects.",
    items: [
      {
        title: "Deliverable Tracking",
        description:
          "The Deliverables object provides a dedicated place for maintaining deliverable-related records alongside client and campaign information.",
      },
      {
        title: "Approval Records",
        description:
          "The Approvals object provides a structured place for maintaining approval-related records.",
      },
      {
        title: "Approved Pipeline Stage",
        description:
          "The pipeline includes Approved as a distinct stage, allowing teams to track the approval milestone in the engagement lifecycle.",
      },
      {
        title: "Client Approval Through DigiPortal",
        description:
          "DigiPortal collects approvals and feedback from clients, providing agencies with a client-facing route for approval and feedback activities.",
      },
    ],
    paragraphs: [
      "The broader client portal brings the following functions together:",
      "Documents: document-related records and interactions. Approvals: client approval activities. Invoices: invoice-related information and access. Payments: payment-related information and interactions.",
      "The exact approval workflow, feedback format, notification process and permissions depend on the configured implementation.",
    ],
  },
  {
    id: "client-portal",
    type: "features",
    eyebrow: "DigiPortal for Agencies",
    title: "Collect Client Approvals and Feedback Through DigiPortal",
    description:
      "DigiCRM AI integrates client-facing workflows through DigiPortal, which collects client approvals and feedback and brings documents, approvals, invoices and payments together in one place.",
    items: [
      {
        title: "Documents",
        description: "Document-related records and interactions.",
      },
      {
        title: "Approvals",
        description: "Client approval activities.",
      },
      {
        title: "Invoices",
        description: "Invoice-related information and access.",
      },
      {
        title: "Payments",
        description: "Payment-related information and interactions.",
      },
    ],
    paragraphs: [
      "For agencies, DigiPortal provides a defined route for clients to review work, provide feedback and participate in approval-related activities.",
      "The exact approval process, portal access, notification behaviour and permissions depend on the configured implementation.",
    ],
  },
  {
    id: "dashboard-kpis",
    type: "features",
    eyebrow: "Agency Reporting and Analytics",
    title: "Four Agency-Specific Dashboard KPIs",
    description:
      "DigiCRM AI's Agencies industry pack includes four dashboard KPIs for reviewing new-business performance, retainer value, delivery timeliness and client satisfaction.",
    items: [
      {
        title: "Pitch Win Rate",
        description:
          "Provides visibility into the conversion of pitches into successful opportunities. It helps new-business teams review their pitching performance and understand how effectively opportunities progress through the pipeline. The exact calculation depends on the configured reporting definition, including which opportunities count as pitches and which outcomes qualify as wins.",
      },
      {
        title: "Retainer Value",
        description:
          "Provides visibility into the value associated with agency retainers. It is relevant to firms that manage ongoing client relationships alongside individual campaigns and projects. The exact calculation, reporting period and treatment of contract changes or renewals depend on the configured reporting setup.",
      },
      {
        title: "Delivery On Time",
        description:
          "Provides visibility into the timeliness of agency delivery. It helps teams review whether deliverables or engagements are completed according to the applicable schedule. The exact definition of on-time delivery depends on configured due dates, completion records and reporting rules.",
      },
      {
        title: "Client NPS",
        description:
          "Client NPS refers to Net Promoter Score, a measure used to assess customer willingness to recommend a business or service. It is one of the four dashboard KPIs included in the Agencies industry pack. The exact survey process, response collection method, scoring calculation and reporting frequency depend on the configured implementation.",
      },
    ],
  },
  {
    id: "client-update-agent",
    type: "features",
    eyebrow: "AI-powered Client Updates",
    title: "Client Update Agent for Agency Communication Workflows",
    description:
      "The Client Update Agent is the second AI agent included in the Agencies industry pack. It supports client update workflows.",
    items: [
      {
        title: "Client Update Workflows",
        description:
          "Client updates may form part of the ongoing coordination between agency teams and their clients, particularly when work moves through delivery and approval stages.",
      },
      {
        title: "Configured Information Sources",
        description:
          "The wider DigiCRM AI platform states that AI agents answer from approved policy and update records. Agent behaviour depends on the knowledge, permissions and workflows configured for the organisation.",
      },
    ],
    paragraphs: [
      "The exact update content, data sources, communication channels, triggers and approval requirements depend on the configured implementation.",
      "The agent should not automatically be interpreted as independently sending all client communications or making commitments about campaign delivery without configured permissions and review.",
    ],
  },
  {
    id: "user-groups",
    type: "features",
    eyebrow: "Who Can Use It",
    title: "Who Can Use an Agencies CRM?",
    description:
      "DigiCRM AI's Agencies industry pack identifies three primary user groups.",
    items: [
      {
        title: "New-Business Teams",
        description:
          "New-business teams focus on identifying prospective clients, managing briefs, preparing pitches and progressing proposals. The configured pipeline and Leads, Clients, Briefs and related records provide a structured environment for tracking these activities. Pitch Win Rate also provides a dashboard KPI for reviewing pitching performance.",
      },
      {
        title: "Account Directors",
        description:
          "Account directors oversee client relationships and coordinate ongoing engagements. The Clients, Retainers, Campaigns and Approvals objects help organise information associated with client accounts and agency work. The Client Update Agent supports configured client update workflows, while DigiPortal provides a channel for collecting client approvals and feedback.",
      },
      {
        title: "Delivery Teams",
        description:
          "Delivery teams coordinate campaign and deliverable progress. The Campaigns and Deliverables objects provide dedicated places for maintaining related records, while the In Delivery and Approved stages track key points in the engagement lifecycle. Delivery On Time provides visibility into delivery performance.",
      },
    ],
  },
  {
    id: "business-types",
    type: "features",
    eyebrow: "Business Types",
    title: "Types of Agencies That Can Benefit from CRM Software",
    description:
      "An Agencies CRM can support businesses that manage client acquisition, briefs, proposals, ongoing engagements, deliverables and approvals.",
    items: [
      {
        title: "Creative Agencies",
        description:
          "Creative agencies manage client relationships and creative assignments involving briefs, proposals, deliverables and approval cycles. An agency CRM provides a structured way to organise these records and track work through delivery and approval.",
      },
      {
        title: "Digital Marketing Agencies",
        description:
          "Digital marketing agencies manage client accounts, campaigns and ongoing service arrangements. DigiCRM AI includes Campaigns and Retainers as dedicated objects, alongside Leads, Clients, Briefs, Deliverables and Approvals.",
      },
      {
        title: "Advertising Agencies",
        description:
          "Advertising agencies need to coordinate new-business opportunities, client requirements, pitches, proposals and campaign delivery. A dedicated CRM helps maintain visibility into the engagement lifecycle and its commercial milestones.",
      },
      {
        title: "Branding Agencies",
        description:
          "Branding agencies manage client briefs, creative proposals, deliverables and review activities. The Briefs, Proposals, Deliverables and Approvals objects provide a structured environment for these activities.",
      },
      {
        title: "Social Media Marketing Agencies",
        description:
          "Social media agencies manage client relationships and campaign-related work. An agency CRM can help organise briefs, campaigns, deliverables, approvals and invoices. Automatic publishing and social media analytics should not be assumed unless separately configured and confirmed.",
      },
      {
        title: "Public Relations Agencies",
        description:
          "Public relations agencies coordinate client relationships, proposals, campaign work and deliverables. A CRM provides a centralised place for managing new business and client engagement records.",
      },
      {
        title: "Content Marketing Agencies",
        description:
          "Content marketing agencies manage client requirements and content-related deliverables. A dedicated CRM helps organise briefs, campaigns, deliverables, approvals and invoices alongside client records.",
      },
      {
        title: "Independent Marketing Consultants",
        description:
          "Independent marketing consultants and small teams need to manage leads, clients, proposals, retainers and deliverables. An agency CRM provides a structured workspace for these activities without requiring every workflow to be managed through disconnected records.",
      },
    ],
  },
  {
    id: "benefits",
    type: "benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Agencies",
    description:
      "Bring new-business opportunities, client briefs, retainers, campaigns, deliverables, approvals and invoicing into a configured agency workspace.",
    items: [
      {
        title: "Centralised lead management",
        description: "Organise new-business opportunities within a configured pipeline.",
      },
      {
        title: "Client management",
        description: "Maintain client-related records alongside briefs, campaigns and retainers.",
      },
      {
        title: "Brief management",
        description: "Organise client briefs as dedicated workspace records.",
      },
      {
        title: "Pitch tracking",
        description: "Monitor pitching activities through a separate pipeline stage.",
      },
      {
        title: "Proposal management",
        description: "Track proposal progress within the agency pipeline.",
      },
      {
        title: "AI-assisted pitch preparation",
        description: "Use the Pitch Deck Agent for configured pitch deck workflows.",
      },
      {
        title: "Retainer management",
        description: "Maintain records associated with ongoing client engagements.",
      },
      {
        title: "Campaign organisation",
        description: "Keep campaign records within the agency workspace.",
      },
      {
        title: "Deliverable tracking",
        description: "Maintain deliverable-related records alongside client and campaign information.",
      },
      {
        title: "Client approvals",
        description: "Organise approval records and collect client approvals and feedback through DigiPortal.",
      },
      {
        title: "Client update support",
        description: "Use the Client Update Agent for configured update workflows.",
      },
      {
        title: "Invoice management",
        description: "Maintain invoice records and track the invoicing stage.",
      },
      {
        title: "Pitch performance reporting",
        description: "Monitor Pitch Win Rate.",
      },
      {
        title: "Retainer reporting",
        description: "Track Retainer Value.",
      },
      {
        title: "Delivery reporting",
        description: "Review Delivery On Time.",
      },
      {
        title: "Client satisfaction measurement",
        description: "Monitor Client NPS.",
      },
      {
        title: "Configurable pipeline",
        description: "Rename, reorder or add stages to match agency workflows.",
      },
      {
        title: "Connected platform capabilities",
        description: "Use the wider DigiCRM AI product suite alongside the Agencies industry pack.",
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
        question: "What is an Agencies CRM?",
        answer:
          "An Agencies CRM is software that helps creative and marketing agencies manage leads, clients, briefs, pitches, proposals, retainers, campaigns, deliverables, approvals and invoices.",
      },
      {
        question: "What is DigiCRM AI's Agencies CRM?",
        answer:
          "DigiCRM AI's Agencies CRM is an industry-specific workspace designed for creative and marketing agencies to manage new business, client briefs, retainers, campaign delivery and client approvals through one pipeline.",
      },
      {
        question: "Which stages are included in DigiCRM AI's Agencies pipeline?",
        answer:
          "The configured pipeline includes Lead, Brief, Pitch, Proposal, Won, In Delivery, Approved and Invoiced.",
      },
      {
        question: "Can agencies customise the pipeline?",
        answer:
          "Yes. The pipeline is editable per workspace. Agencies can rename stages, reorder them or add their own stages through settings.",
      },
      {
        question: "Which workspace objects are included in the Agencies industry pack?",
        answer:
          "The eight objects are Leads, Clients, Briefs, Retainers, Campaigns, Deliverables, Approvals and Invoices.",
      },
      {
        question: "Does DigiCRM AI support client brief management?",
        answer:
          "Yes. Briefs is included as a dedicated workspace object, and Brief is a separate pipeline stage.",
      },
      {
        question: "What is the Pitch Deck Agent?",
        answer:
          "The Pitch Deck Agent is an AI agent included in the Agencies industry pack. It supports pitch deck preparation workflows, with the exact inputs, templates and review requirements depending on configuration.",
      },
      {
        question: "Can agencies manage retainers through DigiCRM AI?",
        answer:
          "Yes. Retainers is included as a dedicated workspace object, and Retainer Value is one of the dashboard KPIs.",
      },
      {
        question: "Does the Agencies industry pack support campaign management?",
        answer:
          "Yes. Campaigns is included as a dedicated workspace object. The specific campaign execution features depend on the configured products and workflows.",
      },
      {
        question: "Can agencies track deliverables and approvals?",
        answer:
          "Yes. Deliverables and Approvals are separate workspace objects, and Approved is a stage in the configured pipeline.",
      },
      {
        question: "How does DigiPortal support client approvals?",
        answer:
          "DigiPortal collects approvals and feedback from clients. Its broader portal brings documents, approvals, invoices and payments together in one place.",
      },
      {
        question: "What is the Client Update Agent?",
        answer:
          "The Client Update Agent is an AI agent included in the Agencies industry pack. It supports client update workflows, with the exact triggers, information sources and communication channels depending on configuration.",
      },
      {
        question: "Which KPIs are available in the Agencies dashboard?",
        answer:
          "The four KPIs are Pitch Win Rate, Retainer Value, Delivery On Time and Client NPS.",
      },
      {
        question: "What does Pitch Win Rate measure?",
        answer:
          "Pitch Win Rate provides visibility into the conversion of pitches into successful opportunities. Its exact calculation depends on the configured reporting definition.",
      },
      {
        question: "What does Retainer Value measure?",
        answer:
          "Retainer Value provides visibility into the value associated with agency retainer arrangements. The reporting period and calculation depend on configuration.",
      },
      {
        question: "What does Delivery On Time measure?",
        answer:
          "Delivery On Time provides visibility into whether delivery is completed on schedule. The exact calculation depends on configured due dates, completion records and reporting rules.",
      },
      {
        question: "What is Client NPS?",
        answer:
          "Client NPS stands for Net Promoter Score, a measure used to assess customers' willingness to recommend a business or service. Survey collection and reporting depend on configuration.",
      },
      {
        question: "Who is DigiCRM AI's Agencies CRM designed for?",
        answer:
          "The industry pack is built for New-Business teams, Account Directors and Delivery teams.",
      },
      {
        question: "Can clients submit approvals and feedback through DigiCRM AI?",
        answer:
          "Yes. DigiPortal collects approvals and feedback from clients. The exact approval process and access permissions depend on the configured implementation.",
      },
      {
        question: "Does the Agencies industry pack include the full DigiCRM AI platform?",
        answer:
          "Yes. Every industry pack inherits DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function AgenciesContent() {
  return <ProductContentRenderer sections={sections} />;
}
