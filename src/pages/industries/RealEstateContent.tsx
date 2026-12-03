
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "real-estate-overview",
    eyebrow: "Property",
    title:
      "Real Estate CRM Software: Manage Property Leads, Inventory, Site Visits and Bookings",
    paragraphs: [
      "Real estate businesses manage multiple activities at the same time, including property enquiries, buyer requirements, project inventory, site visits, broker relationships, negotiations, bookings and registrations. When these activities are handled across disconnected spreadsheets, messages and manual records, sales teams can struggle to maintain visibility into buyer interest, property availability and deal progress.",
      "DigiCRM AI Real Estate CRM brings these activities into one workspace. It helps real estate agencies and property sales teams manage enquiries, match buyers with property inventory, coordinate site visits, track channel partners and monitor the progress of deals from the first enquiry to registration.",
      "The platform combines a configurable real estate sales pipeline with property and project records, AI agents, reporting dashboards and a client portal. Its workspace can be configured for different property types and sales processes, including rentals and resale.",
      "The default pipeline includes nine stages: New Lead, Contacted, Qualified, Site Visit, Interested, Negotiation, Booking, Agreement and Registered. These stages provide visibility into the progression of a property transaction from the initial enquiry through registration.",
      "The workspace includes ten record types: Leads, Properties, Projects, Inventory, Site Visits, Brokers, Channel Partners, Bookings, Payments and Commissions. Together, these records connect customer enquiries, property information, sales activity and transaction progress.",
      "The Real Estate industry pack includes two specialised AI agents: the Inventory Match Agent and Site-Visit Reminder Agent. These support configured activities associated with matching property inventory with buyer requirements and managing site-visit reminders.",
      "The dashboard tracks four industry-specific KPIs: Site Visits, Visit-to-Close, Average Ticket Size and GMV Closed. It also provides broader reporting on stage timing, revenue and team performance.",
      "The client portal includes Documents, Approvals, Invoices and Payments. This provides a shared environment for relevant client-facing activities connected with the configured property transaction workflow.",
      "The Real Estate workspace is identified as a live workspace in the industry source. It is designed for residential and commercial property businesses, rental businesses, resale and brokerage businesses, and real estate developers.",
    ],
  },
  {
    type: "features",
    id: "real-estate-at-a-glance",
    eyebrow: "Industry at a Glance",
    title: "Real Estate CRM at a Glance",
    items: [
      {
        title: "Product",
        description: "DigiCRM AI Real Estate CRM.",
      },
      {
        title: "Industry",
        description: "Real Estate.",
      },
      {
        title: "Workspace Status",
        description: "Live workspace.",
      },
      {
        title: "Primary Purpose",
        description:
          "Property enquiry, buyer matching, inventory and sales management.",
      },
      {
        title: "Core Activities",
        description:
          "Lead management, property matching, site visits, negotiations, bookings and registration tracking.",
      },
      {
        title: "Pipeline",
        description: "New Lead to Registered, across nine configured stages.",
      },
      {
        title: "Workspace Records",
        description:
          "Leads, Properties, Projects, Inventory, Site Visits, Brokers, Channel Partners, Bookings, Payments and Commissions.",
      },
      {
        title: "AI Agents",
        description: "Inventory Match Agent and Site-Visit Reminder Agent.",
      },
      {
        title: "Dashboard KPIs",
        description:
          "Site Visits, Visit-to-Close, Average Ticket Size and GMV Closed.",
      },
      {
        title: "Client Portal",
        description: "Documents, approvals, invoices and payments.",
      },
      {
        title: "Configurability",
        description: "Pipeline stages, property types and workspace settings.",
      },
      {
        title: "Supported Property Models",
        description:
          "Rentals and resale, alongside configurable property types.",
      },
      {
        title: "Primary Users",
        description:
          "Agency Owners, Sales Agents and Channel Partner Managers.",
      },
    ],
  },
  {
    type: "text",
    id: "what-is-real-estate-crm",
    eyebrow: "Industry Overview",
    title: "What Is DigiCRM AI Real Estate CRM?",
    paragraphs: [
      "DigiCRM AI Real Estate CRM is an industry-focused customer relationship management workspace designed around the property sales lifecycle. It brings property enquiries, buyer requirements, project information, inventory, site visits and booking progress into a connected system.",
      "The workspace is designed to help real estate businesses maintain a structured record of each prospective buyer and the properties or projects associated with their enquiry. Sales teams can follow leads through configurable pipeline stages, while managers can monitor site visits, conversion activity, deal values and team performance.",
      "The platform also includes records for brokers, channel partners, bookings, payments and commissions. This provides a shared workspace for tracking different participants and activities involved in real estate sales.",
      "Unlike a generic sales pipeline, the Real Estate workspace is organised around property-specific activities such as inventory matching, site visits and booking-to-registration progress.",
    ],
  },
  {
    type: "benefits",
    id: "why-real-estate-businesses-need-crm",
    eyebrow: "Why DigiCRM AI",
    title: "Why Real Estate Businesses Need a Dedicated CRM",
    items: [
      {
        title: "Centralised Property Enquiry Management",
        description:
          "Real estate teams receive enquiries from prospective buyers and renters who may have different property requirements and levels of purchase readiness. A structured CRM pipeline helps sales teams track each lead's progress, from the initial enquiry through contact, qualification, site visits and eventual booking.",
      },
      {
        title: "Buyer and Property Matching",
        description:
          "Matching buyers with suitable properties is an important part of real estate sales. Sales teams need visibility into property records and available inventory when handling enquiries. DigiCRM AI includes an Inventory Match Agent as part of its real estate workspace. Its role is centred on inventory matching, with the matching criteria and configuration determining how the process is implemented.",
      },
      {
        title: "Site-Visit Coordination",
        description:
          "Site visits are an important step in the property buying process. Teams need to track which prospects have reached the visit stage and monitor subsequent progress. The workspace includes Site Visits as a dedicated record type and provides a Site-Visit Reminder Agent to support visit-related follow-up activities.",
      },
      {
        title: "Channel Partner and Broker Management",
        description:
          "Real estate businesses frequently work with brokers and channel partners who contribute to property enquiries and sales. DigiCRM AI includes separate workspace records for Brokers and Channel Partners, allowing businesses to maintain these relationships alongside their property and lead records.",
      },
      {
        title: "Booking-to-Registration Tracking",
        description:
          "A property transaction involves several stages beyond initial buyer interest. The platform's pipeline includes Booking, Agreement and Registered stages, providing visibility into the progress of a deal through these milestones.",
      },
      {
        title: "Sales and Revenue Visibility",
        description:
          "Real estate managers need to understand how many site visits are taking place, how effectively visits convert into deals and what value the business is closing. DigiCRM AI provides dashboards covering site visits, visit-to-close conversion, average ticket size and gross merchandise value (GMV) closed.",
      },
    ],
  },
  {
    type: "features",
    id: "real-estate-lead-management",
    eyebrow: "Lead Management",
    title: "Property Lead Management",
    description:
      "Lead management is the starting point of the real estate sales workflow. The workspace allows teams to manage property enquiries through a dedicated pipeline rather than treating every prospect as an unstructured contact.",
    items: [
      {
        title: "New Property Enquiries",
        description:
          "Track new enquiries received from prospective buyers and renters.",
      },
      {
        title: "Lead Progression",
        description:
          "Maintain lead progress through the configured sales stages, from New Lead to Registered.",
      },
      {
        title: "Qualified Prospects",
        description:
          "Monitor prospects who have progressed through the qualification stage.",
      },
      {
        title: "Property Sales Activities",
        description:
          "Connect enquiries with property sales activities and the properties or projects being considered.",
      },
      {
        title: "Negotiations and Booking Progress",
        description:
          "Follow negotiations and booking progress as prospects move through the sales pipeline.",
      },
      {
        title: "Pipeline Review",
        description:
          "Review lead movement across the pipeline to understand where prospects are in the property sales journey.",
      },
    ],
  },
  {
    type: "features",
    id: "real-estate-property-project-management",
    eyebrow: "Property & Projects",
    title: "Property and Project Management",
    description:
      "The Real Estate workspace includes dedicated records for Properties and Projects. These records provide a property-oriented structure for managing information associated with real estate sales.",
    items: [
      {
        title: "Properties",
        description:
          "Property records provide a dedicated workspace area for individual properties managed by the business.",
      },
      {
        title: "Projects",
        description:
          "Project records organise information associated with real estate projects and developments.",
      },
      {
        title: "Connected Sales Records",
        description:
          "Property and project records can be used alongside leads and inventory to organise the relationship between prospective buyers and the properties or developments being considered.",
      },
      {
        title: "Multiple Projects and Categories",
        description:
          "This structure is relevant to businesses handling multiple projects, property categories or inventory records. The exact fields and configurations depend on business requirements.",
      },
    ],
  },
  {
    type: "features",
    id: "real-estate-inventory-buyer-matching",
    eyebrow: "Inventory & Matching",
    title: "Inventory Management and Buyer Matching",
    description:
      "Property inventory is central to real estate sales. Sales teams need to work with property information while responding to buyer enquiries and identifying suitable options.",
    items: [
      {
        title: "Inventory Records",
        description:
          "Inventory is a dedicated workspace object. It provides a structured area for maintaining property inventory within the workspace.",
      },
      {
        title: "Buyer Requirements",
        description:
          "The workspace connects prospective buyer enquiries with the inventory a business manages. This helps make property selection part of the structured sales workflow rather than a separate activity disconnected from lead records.",
      },
      {
        title: "Inventory Match Agent",
        description:
          "The Inventory Match Agent is designed to support the process of matching property inventory with buyer requirements. It is relevant to businesses managing multiple properties or projects.",
      },
      {
        title: "Configurable Matching Criteria",
        description:
          "The matching workflow can be configured around the business's property records and matching requirements. Exact matching fields, eligibility conditions and selection logic depend on workspace configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "real-estate-site-visits",
    eyebrow: "Site Visits",
    title: "Site-Visit Management",
    description:
      "Site visits allow prospective buyers to evaluate properties in person. DigiCRM AI includes Site Visits as a dedicated workspace object, allowing visit-related activity to be managed within the real estate sales environment.",
    items: [
      {
        title: "Site Visits Object",
        description:
          "The Site Visits object provides dedicated records associated with property visits.",
      },
      {
        title: "Site Visit Pipeline Stage",
        description:
          "The Site Visit stage identifies prospects who have reached the property visit milestone in the configured sales pipeline.",
      },
      {
        title: "Site-Visit Reminder Agent",
        description:
          "The Site-Visit Reminder Agent supports reminders associated with property visits. Its exact triggers, timing and communication channels depend on the configured implementation.",
      },
      {
        title: "Visit-to-Close Reporting",
        description:
          "The dashboard includes Site Visits and Visit-to-Close as key performance indicators, connecting visit activity with the wider sales process.",
      },
    ],
  },
  {
    type: "features",
    id: "real-estate-brokers-partners",
    eyebrow: "Partner Management",
    title: "Broker and Channel Partner Management",
    description:
      "Brokers and channel partners can play an important role in generating property enquiries and supporting sales. DigiCRM AI includes separate records for these business relationships.",
    items: [
      {
        title: "Brokers",
        description:
          "The Brokers object provides dedicated records for organising broker-related information.",
      },
      {
        title: "Channel Partners",
        description:
          "The Channel Partners object maintains records for business partners involved in sales.",
      },
      {
        title: "Connected Property Sales Activities",
        description:
          "These partner records can be maintained alongside leads, properties, inventory and bookings within the same workspace.",
      },
      {
        title: "Commission Records",
        description:
          "The platform also includes Commissions as a workspace object, providing a place to track commission-related records. Specific commission fields and tracking processes depend on workspace configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "real-estate-bookings-registration",
    eyebrow: "Transaction Management",
    title: "Booking, Agreement and Registration Tracking",
    description:
      "The real estate pipeline extends beyond buyer interest and negotiation. It includes dedicated stages for Booking, Agreement and Registered, providing a structured way to monitor transaction progress.",
    items: [
      {
        title: "Bookings Object",
        description:
          "The Bookings object provides dedicated records for booking-related transactions.",
      },
      {
        title: "Booking Stage",
        description:
          "The Booking stage identifies transactions that have progressed to booking.",
      },
      {
        title: "Agreement Stage",
        description:
          "The Agreement stage tracks the agreement milestone in the property transaction.",
      },
      {
        title: "Registered Stage",
        description:
          "The Registered stage marks the final registration milestone in the configured pipeline.",
      },
      {
        title: "Payments",
        description:
          "Payments are included as a separate workspace object for organising payment-related records.",
      },
      {
        title: "Commissions",
        description:
          "Commissions are included as a separate workspace object for organising commission-related records.",
      },
      {
        title: "Payment Workflow Scope",
        description:
          "Payments and commissions support tracking within the configured workflow. Their inclusion does not, by itself, establish automatic payment processing or bank reconciliation.",
      },
    ],
  },
  {
    type: "steps",
    id: "real-estate-pipeline",
    eyebrow: "Property Sales Lifecycle",
    title: "The Real Estate Sales Pipeline",
    description:
      "DigiCRM AI provides a configured nine-stage real estate pipeline that follows a property transaction from initial enquiry to registration.",
    items: [
      {
        title: "New Lead",
        description:
          "Records a newly received property enquiry.",
      },
      {
        title: "Contacted",
        description:
          "Tracks prospects who have been contacted by the sales team.",
      },
      {
        title: "Qualified",
        description:
          "Identifies leads that have progressed through the qualification stage.",
      },
      {
        title: "Site Visit",
        description:
          "Tracks prospects who have reached the property visit stage.",
      },
      {
        title: "Interested",
        description:
          "Records prospects who have shown interest after earlier sales interactions.",
      },
      {
        title: "Negotiation",
        description:
          "Tracks deals where discussions and negotiations are underway.",
      },
      {
        title: "Booking",
        description:
          "Identifies transactions that have progressed to booking.",
      },
      {
        title: "Agreement",
        description:
          "Tracks the agreement stage of the transaction.",
      },
      {
        title: "Registered",
        description:
          "Marks the final registration stage in the configured pipeline.",
      },
    ],
  },
  {
    type: "text",
    id: "real-estate-pipeline-customisation",
    eyebrow: "Workspace Configuration",
    title: "Customising the Real Estate Pipeline",
    paragraphs: [
      "Property businesses do not all follow the same sales process. A residential developer, resale brokerage and rental agency may use different stages and terminology.",
      "DigiCRM AI allows businesses to rename existing pipeline stages, reorder stages according to their sales process, add additional stages through workspace settings and configure property types and stages for different business models.",
      "This flexibility allows the workspace to accommodate rentals and resale together, as well as different property categories and sales processes.",
    ],
  },
  {
    type: "features",
    id: "real-estate-workspace-objects",
    eyebrow: "Workspace Structure",
    title: "Real Estate Workspace Objects",
    description:
      "The industry pack includes dedicated records for the main entities involved in property sales.",
    items: [
      {
        title: "Leads",
        description:
          "Prospective buyers, renters and property enquiries.",
      },
      {
        title: "Properties",
        description:
          "Individual properties managed by the business.",
      },
      {
        title: "Projects",
        description:
          "Real estate projects associated with property sales.",
      },
      {
        title: "Inventory",
        description:
          "Property inventory maintained within the workspace.",
      },
      {
        title: "Site Visits",
        description:
          "Records associated with property visits.",
      },
      {
        title: "Brokers",
        description: "Broker-related records.",
      },
      {
        title: "Channel Partners",
        description:
          "Records for business partners involved in sales.",
      },
      {
        title: "Bookings",
        description: "Booking-related transaction records.",
      },
      {
        title: "Payments",
        description: "Payment-related records.",
      },
      {
        title: "Commissions",
        description: "Commission-related records.",
      },
    ],
  },
  {
    type: "features",
    id: "real-estate-ai-agents",
    eyebrow: "DigiAI",
    title: "AI Agents in DigiCRM AI Real Estate CRM",
    description:
      "The Real Estate industry pack includes two AI agents designed around important property sales activities.",
    items: [
      {
        title: "Inventory Match Agent",
        description:
          "The Inventory Match Agent is designed to support the process of matching property inventory with buyer requirements. It is relevant to real estate businesses that manage multiple properties or projects and need to organise the relationship between customer enquiries and available inventory. Its matching behaviour depends on the property information, matching criteria and configuration available in the workspace. Specific matching fields and automated decision rules are not predefined by the industry page.",
      },
      {
        title: "Site-Visit Reminder Agent",
        description:
          "The Site-Visit Reminder Agent supports reminders associated with property visits. Site visits are an important milestone in the real estate sales pipeline. Reminder-related support can help sales teams manage this activity as prospects move through the buyer journey. The exact reminder triggers, timing and communication channels depend on the configured implementation.",
      },
      {
        title: "AI Agents and Approved Business Knowledge",
        description:
          "DigiCRM AI agents can answer from approved business policies and update records within their configured permissions. This is relevant for real estate businesses that want AI-supported workflows to follow their established processes. Agent responses should rely on published, approved knowledge rather than unverified or unpublished business information.",
      },
    ],
  },
  {
    type: "features",
    id: "real-estate-dashboard-kpis",
    eyebrow: "Reports & Dashboards",
    title: "Real Estate CRM Dashboard and KPIs",
    description:
      "The Real Estate workspace includes four industry-specific dashboard indicators.",
    items: [
      {
        title: "Site Visits",
        description:
          "Tracks site-visit activity recorded in the workspace. It helps sales managers understand how many prospects are progressing to property evaluations.",
      },
      {
        title: "Visit-to-Close",
        description:
          "Measures conversion from property visits to closed deals. It can help teams review how effectively site-visit activity translates into closed deals.",
      },
      {
        title: "Average Ticket Size",
        description:
          "Provides a view of the typical value of closed transactions and can support revenue analysis.",
      },
      {
        title: "GMV Closed",
        description:
          "GMV stands for Gross Merchandise Value. GMV Closed provides visibility into the gross value of transactions recorded as closed within the reporting setup.",
      },
      {
        title: "Additional Reporting",
        description:
          "The workspace also provides broader reporting on stage timing, revenue and team performance. The exact formulas, reporting periods and data conditions depend on workspace configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "real-estate-business-models",
    eyebrow: "Business Models",
    title: "How DigiCRM AI Supports Different Real Estate Business Models",
    description:
      "Real estate businesses operate across different property categories and transaction models. DigiCRM AI allows property types and pipeline stages to be configured for the business.",
    items: [
      {
        title: "Residential Real Estate",
        description:
          "Residential property businesses can use the workspace to organise buyer enquiries, property records, project information, site visits, negotiations and booking progress.",
      },
      {
        title: "Commercial Real Estate",
        description:
          "Commercial property teams can configure property types and sales stages around their leasing or transaction processes. The underlying workspace provides records for leads, properties, projects, inventory and site visits.",
      },
      {
        title: "Rental Businesses",
        description:
          "Rental businesses can configure property types and pipeline stages for rental enquiries and tenant-related sales workflows. Rentals and resale can be managed together through configurable property types and stages.",
      },
      {
        title: "Resale and Brokerage Businesses",
        description:
          "Resale agencies and broker-led businesses can use the lead pipeline, property and inventory records, site visits, broker records, channel partner records and booking stages to organise their sales activities.",
      },
      {
        title: "Real Estate Developers",
        description:
          "Developers managing multiple projects can organise project and property records alongside enquiries, inventory, site visits and booking-to-registration progress. The specific fields and stages required by each business model can be configured within the workspace.",
      },
    ],
  },
  {
    type: "features",
    id: "real-estate-client-portal",
    eyebrow: "DigiPortal",
    title: "Client Portal for Real Estate Transactions",
    description:
      "Property transactions involve the exchange of documents, approvals and financial information between businesses and clients. DigiCRM AI provides a client portal for these client-facing activities.",
    items: [
      {
        title: "Documents",
        description:
          "The portal includes document access and exchange as part of the configured client-facing workflow.",
      },
      {
        title: "Approvals",
        description:
          "The portal includes approvals for relevant steps in the configured business process.",
      },
      {
        title: "Invoices",
        description:
          "Invoices are included as a client portal capability.",
      },
      {
        title: "Payments",
        description:
          "Payments are included as a client portal capability.",
      },
      {
        title: "Configured Transaction Workflow",
        description:
          "The portal provides a shared environment for client-facing activities and can support document-related and approval-related steps within the business's configured transaction process. Its payment functionality is not confirmation of automatic payment processing or bank reconciliation.",
      },
    ],
  },
  {
    type: "features",
    id: "real-estate-users",
    eyebrow: "Who It's Built For",
    title: "Who Is DigiCRM AI Real Estate CRM Built For?",
    items: [
      {
        title: "Agency Owners",
        description:
          "Agency owners can use the workspace to maintain visibility into property enquiries, inventory, sales pipeline progress, site visits and revenue-related reporting.",
      },
      {
        title: "Sales Agents",
        description:
          "Sales agents can manage leads, follow prospects through the sales pipeline, coordinate property visits and track negotiations and bookings.",
      },
      {
        title: "Channel Partner Managers",
        description:
          "Channel partner managers can work with broker and channel partner records while monitoring the property sales activities associated with their business relationships.",
      },
      {
        title: "Shared Workspace",
        description:
          "The shared workspace brings these roles into a common operating environment, with access and permissions determined by the platform's configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "real-estate-product-suite",
    eyebrow: "DigiCRM AI Platform",
    title: "DigiCRM AI Platform Capabilities for Real Estate",
    description:
      "Every industry pack inherits the broader DigiCRM AI platform. The Real Estate workspace can therefore be used alongside the platform's product suite.",
    items: [
      {
        title: "DigiCRM",
        description:
          "Core sales CRM for managing leads and sales relationships.",
      },
      {
        title: "DigiMarketing",
        description:
          "Campaigns, customer journeys and attribution.",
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
    id: "real-estate-benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Real Estate Businesses",
    items: [
      {
        title: "A Property-Focused Sales Workflow",
        description:
          "The configured pipeline reflects the stages involved in real estate sales, including site visits, negotiations, bookings, agreements and registration.",
      },
      {
        title: "Better Visibility Into Property Inventory",
        description:
          "Dedicated Property, Project and Inventory records provide a structured way to manage information associated with properties and buyer enquiries.",
      },
      {
        title: "Organised Site-Visit Activity",
        description:
          "Site Visits are represented as a dedicated workspace object, while the Site-Visit Reminder Agent supports visit-related reminders.",
      },
      {
        title: "Structured Broker and Partner Records",
        description:
          "Separate Broker and Channel Partner objects help businesses maintain partner-related information alongside their sales records.",
      },
      {
        title: "Configurable Property Types and Stages",
        description:
          "Businesses can adjust pipeline stages and property types to support different transaction models, including rentals and resale.",
      },
      {
        title: "Sales Performance Reporting",
        description:
          "The dashboard includes site visits, visit-to-close conversion, average ticket size and GMV closed, giving managers industry-relevant indicators for reviewing sales performance.",
      },
      {
        title: "AI Support Within Configured Workflows",
        description:
          "The Inventory Match Agent and Site-Visit Reminder Agent provide AI-supported capabilities for selected property sales activities. Agents operate according to their configured scope and permissions.",
      },
    ],
  },
  {
    type: "faq",
    id: "real-estate-faqs",
    eyebrow: "FAQs",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What is DigiCRM AI Real Estate CRM?",
        answer:
          "DigiCRM AI Real Estate CRM is an industry-focused CRM workspace for managing property enquiries, buyer matching, inventory, site visits, brokers, channel partners, bookings and booking-to-registration progress.",
      },
      {
        question: "Is DigiCRM AI Real Estate CRM a live product?",
        answer:
          "Yes. The Real Estate industry page identifies the workspace as a live workspace.",
      },
      {
        question:
          "What types of real estate businesses can use DigiCRM AI?",
        answer:
          "The workspace is relevant to real estate agencies, property sales teams, brokers, developers and businesses managing rental or resale activities. Property types and pipeline stages can be configured according to the business model.",
      },
      {
        question:
          "Can DigiCRM AI manage rentals and resale together?",
        answer:
          "Yes. Property types and pipeline stages are configurable, allowing businesses to manage rental and resale workflows within the workspace.",
      },
      {
        question:
          "What stages are included in the real estate sales pipeline?",
        answer:
          "The default pipeline includes New Lead, Contacted, Qualified, Site Visit, Interested, Negotiation, Booking, Agreement and Registered.",
      },
      {
        question:
          "Can real estate businesses customise the sales pipeline?",
        answer:
          "Yes. Businesses can rename, reorder and add pipeline stages through workspace settings.",
      },
      {
        question:
          "Does DigiCRM AI include property inventory management?",
        answer:
          "Yes. Inventory is one of the dedicated workspace objects in the Real Estate industry pack. The workspace also includes Properties and Projects records.",
      },
      {
        question: "What is the Inventory Match Agent?",
        answer:
          "The Inventory Match Agent is an AI agent included in the Real Estate pack to support property inventory matching with buyer requirements. Its matching behaviour depends on the configured property information and criteria.",
      },
      {
        question:
          "Does DigiCRM AI support site-visit management?",
        answer:
          "Yes. Site Visits are included as a dedicated workspace object, and the real estate pipeline includes a Site Visit stage.",
      },
      {
        question:
          "What does the Site-Visit Reminder Agent do?",
        answer:
          "The Site-Visit Reminder Agent supports reminders associated with property visits. Its triggers, timing and communication method depend on the configured implementation.",
      },
      {
        question:
          "Can brokers and channel partners be managed in DigiCRM AI?",
        answer:
          "Yes. Brokers and Channel Partners are separate workspace objects, allowing real estate businesses to organise partner-related records within the CRM.",
      },
      {
        question: "Can DigiCRM AI track property bookings?",
        answer:
          "Yes. Bookings are included as a workspace object, and Booking is a dedicated stage in the real estate sales pipeline.",
      },
      {
        question:
          "Does the CRM track agreements and registrations?",
        answer:
          "The configured pipeline includes separate Agreement and Registered stages, allowing teams to monitor progress through these transaction milestones.",
      },
      {
        question: "What real estate KPIs are available?",
        answer:
          "The Real Estate dashboard includes Site Visits, Visit-to-Close, Average Ticket Size and GMV Closed. It also provides broader reporting on stage timing, revenue and team performance.",
      },
      {
        question: "Does DigiCRM AI provide a client portal?",
        answer:
          "Yes. The platform includes a client portal with documents, approvals, invoices and payments.",
      },
      {
        question:
          "Can real estate businesses track commissions?",
        answer:
          "Commissions are included as a dedicated workspace object. The specific commission fields and tracking process depend on workspace configuration.",
      },
      {
        question:
          "Can the CRM manage multiple real estate projects?",
        answer:
          "The workspace includes separate Projects, Properties and Inventory objects, providing a structure for managing property and project-related records. The exact configuration depends on the business's requirements.",
      },
      {
        question:
          "Who is the Real Estate CRM designed for?",
        answer:
          "The industry pack identifies Agency Owners, Sales Agents and Channel Partner Managers as its primary user groups.",
      },
      {
        question: "Can AI agents update CRM records?",
        answer:
          "DigiCRM AI agents can update records within their configured permissions. Their actions depend on the agent's setup and approved business knowledge.",
      },
      {
        question:
          "Is DigiCRM AI suitable for a real estate business with a customised sales process?",
        answer:
          "Yes. The real estate pipeline can be renamed, reordered and extended, while property types can also be configured to reflect the business's sales process.",
      },
    ],
  },
];

export default function RealEstateContent() {
  return <ProductContentRenderer sections={sections} />;
}
