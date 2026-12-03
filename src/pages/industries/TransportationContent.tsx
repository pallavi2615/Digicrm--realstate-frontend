
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    id: "overview",
    type: "text",
    eyebrow: "Transportation CRM",
    title: "Manage Fleet, Drivers, Trips, Fuel Costs and Maintenance",
    description:
      "A centralised workspace for transport companies to manage customer enquiries, bookings, vehicles, drivers, routes, trip assignments, maintenance schedules, fuel expenses and document compliance.",
    paragraphs: [
      "A Transportation CRM helps fleet owners and transport companies manage customer enquiries, bookings, vehicles, drivers, routes, trip assignments, maintenance schedules, fuel expenses and document compliance through a centralised workspace.",
      "Transportation businesses coordinate several activities to complete a trip successfully. These include receiving customer enquiries, preparing quotations, confirming bookings, assigning vehicles and drivers, monitoring trips, recording expenses, completing journeys and generating invoices.",
      "DigiCRM AI provides an industry-specific Transportation CRM designed around these operational and commercial requirements. Its Transportation industry pack includes a configured pipeline covering Enquiry, Quote, Confirmed, Assigned, In Trip, Completed and Invoiced.",
      "The workspace includes dedicated objects for Fleet, Drivers, Vehicles, Routes, Trips, Bookings, Customers, Maintenance, Fuel, Expenses and Documents. It also includes two AI agents: a Maintenance Reminder Agent and a Trip Assignment Agent.",
      "The Transportation dashboard provides four industry-specific KPIs: Fleet Utilisation, Cost per Km, Trip Margin and Compliance Expiry. The platform also supports document expiry alerts for permits, insurance and fitness certificates.",
    ],
  },
  {
    id: "what-is-transportation-crm",
    type: "text",
    eyebrow: "Transportation CRM Basics",
    title: "What Is a Transportation CRM?",
    description:
      "Transportation CRM software helps transport companies manage customer relationships, bookings, fleet information, trip operations, expenses, maintenance and invoicing.",
    paragraphs: [
      "Unlike a general-purpose CRM, transportation CRM software needs to accommodate both customer-facing activities and fleet-related operations.",
      "A dedicated Transportation CRM connects customer bookings with fleet and trip operations, helping businesses maintain visibility across their transportation activities.",
    ],
    items: [
      "Customer and enquiry management",
      "Transport quotation management",
      "Booking management",
      "Fleet management",
      "Vehicle records",
      "Driver management",
      "Route management",
      "Trip assignment",
      "Trip status tracking",
      "Vehicle maintenance scheduling",
      "Fuel tracking",
      "Expense management",
      "Document management",
      "Permit and insurance expiry alerts",
      "Fitness certificate expiry alerts",
      "Invoice management",
      "Fleet utilisation reporting",
      "Cost per kilometre monitoring",
      "Trip margin reporting",
      "Compliance expiry monitoring",
    ],
  },
  {
    id: "why-transportation-needs-crm",
    type: "features",
    eyebrow: "Why Transportation Businesses Need a CRM",
    title: "Coordinate Customers, Fleet, Trips and Operating Costs",
    description:
      "When customer, booking, vehicle, driver, route, trip and expense activities are managed through disconnected records, maintaining visibility into fleet availability, trip progress, operating costs and document validity can become difficult.",
    items: [
      {
        title: "Manage Customer Enquiries and Transport Requirements",
        description:
          "Transportation operations often begin when a customer enquires about moving goods or arranging transportation services. DigiCRM AI includes Enquiry as the first stage of its Transportation pipeline and Customers as a dedicated workspace object, helping companies organise customer information and track enquiries through the booking process.",
      },
      {
        title: "Prepare and Manage Transport Quotations",
        description:
          "After understanding a customer's requirement, transportation businesses need to prepare a quotation. The Quote stage in DigiCRM AI's configured pipeline provides a dedicated step for tracking quotation progress.",
      },
      {
        title: "Manage Confirmed Bookings",
        description:
          "Once a customer accepts the quotation, the opportunity can move to the Confirmed stage. DigiCRM AI includes Bookings as a dedicated workspace object, providing a structured way to maintain booking-related information alongside customer, fleet and trip records.",
      },
      {
        title: "Assign Vehicles and Drivers",
        description:
          "A confirmed transportation requirement needs to be coordinated with the available fleet and drivers. DigiCRM AI includes Fleet, Drivers and Vehicles as dedicated workspace objects. It also includes an Assigned stage in the Transportation pipeline and a Trip Assignment Agent.",
      },
      {
        title: "Monitor Trips",
        description:
          "After assignment, the trip progresses towards execution. DigiCRM AI includes Trips and Routes as dedicated workspace objects, while In Trip is a separate pipeline stage.",
      },
      {
        title: "Manage Vehicle Maintenance",
        description:
          "Fleet operations require regular attention to vehicle maintenance. DigiCRM AI includes Maintenance as a dedicated workspace object and provides a Maintenance Reminder Agent. Its Transportation positioning also includes maintenance schedules.",
      },
      {
        title: "Track Fuel and Transportation Expenses",
        description:
          "Fuel and other operating expenses contribute to the overall cost of transportation. DigiCRM AI includes Fuel and Expenses as dedicated workspace objects. The dashboard also includes Cost per Km and Trip Margin.",
      },
      {
        title: "Monitor Document Compliance",
        description:
          "Transportation businesses need to maintain valid vehicle and operational documents. DigiCRM AI supports document expiry alerts for permits, insurance and fitness certificates. Its Compliance Expiry dashboard KPI provides an additional view of document-related compliance timelines.",
      },
      {
        title: "Complete Trips and Manage Invoicing",
        description:
          "After a trip is completed, the business needs to maintain its completion and invoicing records. DigiCRM AI includes Completed and Invoiced as separate pipeline stages, with Documents and other operational records maintained in the workspace.",
      },
    ],
  },
  {
    id: "transportation-pipeline",
    type: "steps",
    eyebrow: "Transportation Pipeline",
    title: "Track Seven Stages from Enquiry to Invoicing",
    description:
      "The Transportation industry pack includes seven configured pipeline stages. The pipeline remains editable at the workspace level, allowing businesses to rename stages, reorder them or add their own stages through settings.",
    items: [
      {
        title: "Enquiry",
        description:
          "Records a new customer enquiry or transportation requirement.",
      },
      {
        title: "Quote",
        description: "Tracks quotation-related activities.",
      },
      {
        title: "Confirmed",
        description:
          "Identifies confirmed transportation requirements or bookings.",
      },
      {
        title: "Assigned",
        description:
          "Tracks the assignment stage for transportation operations.",
      },
      {
        title: "In Trip",
        description: "Tracks trips currently in progress.",
      },
      {
        title: "Completed",
        description: "Identifies trips that have reached completion.",
      },
      {
        title: "Invoiced",
        description: "Tracks the invoicing stage.",
      },
    ],
    paragraphs: [
      "This allows transport companies to adapt the pipeline to their operating processes and service requirements.",
    ],
  },
  {
    id: "workspace-objects",
    type: "features",
    eyebrow: "Transportation CRM Workspace",
    title: "Eleven Dedicated Workspace Objects",
    description:
      "These objects provide a common workspace for managing customer relationships, fleet information, trip execution, vehicle maintenance, fuel, expenses and documents.",
    items: [
      {
        title: "Fleet",
        description: "Organises fleet-related information.",
      },
      {
        title: "Drivers",
        description: "Maintains driver-related records.",
      },
      {
        title: "Vehicles",
        description: "Maintains vehicle information.",
      },
      {
        title: "Routes",
        description: "Organises route-related records.",
      },
      {
        title: "Trips",
        description: "Maintains trip-related information.",
      },
      {
        title: "Bookings",
        description: "Organises transportation booking records.",
      },
      {
        title: "Customers",
        description: "Maintains customer information.",
      },
      {
        title: "Maintenance",
        description: "Organises vehicle maintenance-related records.",
      },
      {
        title: "Fuel",
        description: "Maintains fuel-related information.",
      },
      {
        title: "Expenses",
        description: "Organises transportation expense records.",
      },
      {
        title: "Documents",
        description: "Maintains relevant document records.",
      },
    ],
  },
  {
    id: "fleet-vehicle-management",
    type: "features",
    eyebrow: "Fleet and Vehicle Management",
    title: "Organise Fleet and Vehicle Records",
    description:
      "Fleet management is a central requirement for transportation businesses. Companies need to maintain information about their vehicles and organise fleet-related activities alongside customer bookings and trips.",
    items: [
      {
        title: "Fleet Management",
        description:
          "The Fleet object provides a dedicated place for organising fleet-related records. Businesses can maintain fleet information within the Transportation workspace and review fleet-related performance through the Fleet Utilisation dashboard KPI.",
      },
      {
        title: "Vehicle Management",
        description:
          "The Vehicles object provides a dedicated place for maintaining vehicle-related information. Vehicle records can be organised alongside routes, drivers, bookings and trips, creating a connected view of transportation operations.",
      },
      {
        title: "Fleet Utilisation",
        description:
          "Fleet Utilisation is one of the four KPIs available in the Transportation dashboard. It helps businesses review how effectively their fleet is being used. The exact utilisation formula and reporting inputs depend on the configured workspace.",
      },
    ],
  },
  {
    id: "driver-trip-assignment",
    type: "text",
    eyebrow: "Driver and Trip Assignment Management",
    title: "Coordinate Drivers, Vehicles and Confirmed Bookings",
    description:
      "Transportation operations require coordination between vehicles, drivers and confirmed bookings.",
    paragraphs: [
      "DigiCRM AI includes Drivers as a dedicated workspace object and provides an Assigned stage in its Transportation pipeline. The platform also includes a Trip Assignment Agent.",
    ],
  },
  {
    id: "trip-assignment-agent",
    type: "text",
    eyebrow: "AI Agent",
    title: "Trip Assignment Agent",
    description:
      "Support trip assignment-related workflows for businesses coordinating multiple transportation activities.",
    paragraphs: [
      "The Trip Assignment Agent is one of the two AI agents included in the Transportation industry pack.",
      "It supports trip assignment-related workflows. This is relevant to businesses that coordinate multiple trips and need a structured process for managing assignments.",
      "The exact assignment criteria, availability information, vehicle selection rules, driver allocation logic and approval requirements depend on the configured implementation.",
      "The agent should not automatically be interpreted as a route optimiser or a system that independently verifies driver availability, vehicle capacity or regulatory eligibility unless those capabilities are specifically configured.",
    ],
  },
  {
    id: "route-trip-management",
    type: "features",
    eyebrow: "Route and Trip Management",
    title: "Organise Routes and Track Trip Progress",
    description:
      "Routes and Trips are two dedicated workspace objects in DigiCRM AI's Transportation industry pack.",
    items: [
      {
        title: "Route Management",
        description:
          "The Routes object provides a structured place for maintaining route-related information. Route records can be organised alongside vehicles, drivers and trips.",
      },
      {
        title: "Trip Management",
        description:
          "The Trips object provides a dedicated place for maintaining trip-related records.",
      },
      {
        title: "Assigned",
        description: "The transportation assignment stage.",
      },
      {
        title: "In Trip",
        description: "The trip is in progress.",
      },
      {
        title: "Completed",
        description: "The trip has reached completion.",
      },
    ],
    paragraphs: [
      "This helps businesses organise transportation activities from assignment through completion.",
    ],
  },
  {
    id: "maintenance",
    type: "text",
    eyebrow: "Vehicle Maintenance",
    title: "Vehicle Maintenance and Maintenance Reminders",
    description:
      "Vehicle maintenance is important for transportation businesses because fleet operations depend on maintaining vehicles in suitable operating condition.",
    paragraphs: [
      "DigiCRM AI includes Maintenance as a dedicated workspace object and provides a Maintenance Reminder Agent.",
      "The Maintenance Reminder Agent supports maintenance reminder-related workflows. It is designed to help transportation businesses organise maintenance activities and reminders within their Transportation workspace.",
      "The exact reminder schedule, triggering conditions, communication channels and maintenance rules depend on the configured implementation.",
      "The presence of this agent does not by itself establish automated vehicle diagnostics, predictive maintenance, workshop management or spare-parts inventory management.",
    ],
  },
  {
    id: "fuel-expenses",
    type: "features",
    eyebrow: "Fuel and Expense Tracking",
    title: "Monitor Fuel and Transportation Operating Costs",
    description:
      "Fuel and operating expenses contribute directly to transportation costs. A transport company needs visibility into these expenses to understand the cost of running its fleet and completing individual trips.",
    items: [
      {
        title: "Fuel",
        description: "Organises fuel-related records.",
      },
      {
        title: "Expenses",
        description: "Organises transportation expense records.",
      },
      {
        title: "Cost per Km",
        description:
          "Measures transportation costs in relation to the distance travelled. It helps businesses evaluate operating costs and review the cost efficiency of their transportation activities. The exact expenses included, distance data source and reporting methodology depend on the configured implementation.",
      },
      {
        title: "Trip Margin",
        description:
          "Provides visibility into the financial margin associated with transportation trips. It helps businesses review trip-level commercial performance rather than relying only on overall revenue. The exact revenue and expense components used depend on the configured reporting setup.",
      },
    ],
  },
  {
    id: "document-compliance",
    type: "features",
    eyebrow: "Document Management and Compliance",
    title: "Monitor Permit, Insurance and Fitness Certificate Expiry",
    description:
      "Transportation businesses need to maintain important documents associated with vehicles and operations. DigiCRM AI includes Documents as a dedicated workspace object and supports alerts when permits, insurance and fitness documents approach expiry.",
    items: [
      {
        title: "Permits",
        description: "Monitor permit validity and expiry timelines.",
      },
      {
        title: "Insurance",
        description: "Monitor insurance validity and renewal timelines.",
      },
      {
        title: "Fitness Certificates",
        description: "Monitor fitness certificate validity and expiry timelines.",
      },
      {
        title: "Compliance Expiry KPI",
        description:
          "Provides visibility into document expiry-related requirements. The platform specifically confirms that permits, insurance and fitness expiries trigger alerts.",
      },
    ],
    paragraphs: [
      "The exact alert timing, notification channels, renewal workflow and document verification process depend on the configured implementation.",
    ],
  },
  {
    id: "dashboard-kpis",
    type: "features",
    eyebrow: "Transportation Analytics",
    title: "Transportation CRM Dashboard and KPIs",
    description:
      "DigiCRM AI includes four industry-specific dashboard KPIs for transportation businesses.",
    items: [
      {
        title: "Fleet Utilisation",
        description:
          "Provides visibility into fleet usage and helps fleet owners and operations teams understand how effectively their available fleet is being used.",
      },
      {
        title: "Cost per Km",
        description:
          "Tracks transportation cost in relation to distance travelled and helps businesses evaluate the cost associated with transportation distance. It can support reviews of fuel and other configured operating expenses.",
      },
      {
        title: "Trip Margin",
        description:
          "Provides visibility into the financial margin associated with trips and helps businesses understand the relationship between trip revenue and the expenses included in the configured calculation.",
      },
      {
        title: "Compliance Expiry",
        description:
          "Tracks document expiry-related requirements. The platform supports expiry alerts for permits, insurance and fitness certificates, helping teams identify documents that require attention.",
      },
    ],
  },
  {
    id: "client-portal",
    type: "features",
    eyebrow: "Client Portal",
    title: "Client Portal for Transportation Businesses",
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
      "For transportation businesses, these capabilities can support customer interactions associated with bookings, transportation documents and invoices.",
      "The exact portal access, document requirements, approval steps and payment-related functionality depend on the organisation's configuration.",
    ],
  },
  {
    id: "platform-products",
    type: "features",
    eyebrow: "Connected Platform",
    title: "How the Full DigiCRM AI Platform Supports Transportation Businesses",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. Transportation businesses can therefore use the wider product ecosystem alongside their industry-specific workspace.",
    items: [
      {
        title: "DigiCRM",
        description: "Core sales CRM for leads, customers and sales pipelines.",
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
      "Together, these products provide a broader environment for managing customer relationships, sales, service, AI assistance and workflow automation.",
      "The specific capabilities available depend on the products, integrations and workflows configured for the transportation business.",
    ],
  },
  {
    id: "user-groups",
    type: "features",
    eyebrow: "Who Can Use It",
    title: "Who Can Use a Transportation CRM?",
    description:
      "DigiCRM AI's Transportation industry pack identifies three primary user groups.",
    items: [
      {
        title: "Fleet Owners",
        description:
          "Fleet owners need visibility into vehicles, drivers, trips, maintenance, fuel expenses and fleet performance. DigiCRM AI provides dedicated workspace objects for fleet, vehicles, drivers, routes, trips, maintenance, fuel and expenses. The Fleet Utilisation, Cost per Km and Trip Margin KPIs provide additional visibility into fleet and trip performance.",
      },
      {
        title: "Dispatchers",
        description:
          "Dispatchers coordinate bookings, assignments and trips. The Transportation pipeline provides stages for Confirmed, Assigned, In Trip and Completed, while the Trip Assignment Agent supports configured trip assignment workflows.",
      },
      {
        title: "Finance Teams",
        description:
          "Finance teams need to monitor transportation expenses, trip margins and invoicing activities. DigiCRM AI includes Fuel, Expenses and Invoices-related capabilities, alongside Cost per Km, Trip Margin and the Invoiced pipeline stage.",
      },
    ],
  },
  {
    id: "business-types",
    type: "features",
    eyebrow: "Business Types",
    title: "Types of Transportation Businesses That Can Benefit from CRM Software",
    description:
      "A dedicated Transportation CRM can support businesses that manage customer enquiries, bookings, fleet operations, drivers, trips, expenses and document compliance.",
    items: [
      {
        title: "Fleet Operators",
        description:
          "Fleet operators manage vehicles and drivers across multiple transportation activities. A Transportation CRM helps organise fleet records, trip assignments, maintenance activities, fuel information and operating expenses.",
      },
      {
        title: "Road Transport Companies",
        description:
          "Road transport companies coordinate customer bookings, vehicles, drivers and routes. A dedicated CRM provides a structured environment for managing enquiries, quotations, assignments, trips and invoicing.",
      },
      {
        title: "Commercial Vehicle Operators",
        description:
          "Businesses operating commercial vehicles need to maintain vehicle records, monitor maintenance schedules and track operating expenses. A Transportation CRM helps organise these activities alongside trip information.",
      },
      {
        title: "Corporate Transportation Providers",
        description:
          "Companies providing employee or corporate transportation services can use a CRM to manage customer enquiries, bookings, vehicles, drivers and trip progress.",
      },
      {
        title: "Passenger Transport Operators",
        description:
          "Passenger transport businesses can use transportation CRM software to organise bookings, routes, vehicles, drivers and trip-related records.",
      },
      {
        title: "Contract Transportation Businesses",
        description:
          "Businesses handling recurring transportation requirements for corporate customers can use a CRM to maintain customer relationships, quotations, bookings, trips and invoicing records.",
      },
    ],
  },
  {
    id: "benefits",
    type: "benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Transportation Businesses",
    description:
      "Connect customer management, quotations, bookings, fleet operations, trip assignments, maintenance, expenses and document compliance.",
    items: [
      {
        title: "Centralised customer management",
        description: "Maintain customer information and enquiries within one workspace.",
      },
      {
        title: "Quotation management",
        description: "Track transport quotations through a dedicated Quote stage.",
      },
      {
        title: "Booking management",
        description: "Organise confirmed transportation bookings.",
      },
      {
        title: "Fleet management",
        description: "Maintain fleet-related records through a dedicated workspace object.",
      },
      {
        title: "Vehicle management",
        description: "Organise vehicle information within the Transportation workspace.",
      },
      {
        title: "Driver management",
        description: "Maintain driver-related records.",
      },
      {
        title: "Trip assignment support",
        description: "Use the Trip Assignment Agent for configured assignment workflows.",
      },
      {
        title: "Route management",
        description: "Organise route-related information.",
      },
      {
        title: "Trip management",
        description: "Maintain trip records and track their progress.",
      },
      {
        title: "Maintenance management",
        description: "Organise vehicle maintenance-related information.",
      },
      {
        title: "Maintenance reminders",
        description: "Use the Maintenance Reminder Agent for configured reminder workflows.",
      },
      {
        title: "Fuel tracking",
        description: "Maintain fuel-related records.",
      },
      {
        title: "Expense tracking",
        description: "Organise transportation expenses.",
      },
      {
        title: "Cost monitoring",
        description: "Review Cost per Km through the dashboard.",
      },
      {
        title: "Trip profitability visibility",
        description: "Monitor Trip Margin.",
      },
      {
        title: "Fleet performance monitoring",
        description: "Review Fleet Utilisation.",
      },
      {
        title: "Document management",
        description: "Maintain transportation-related documents.",
      },
      {
        title: "Expiry alerts",
        description: "Receive alerts for permit, insurance and fitness document expiry.",
      },
      {
        title: "Invoicing workflow",
        description: "Track transportation activities through the Invoiced stage.",
      },
      {
        title: "Configurable pipeline",
        description: "Rename, reorder or add stages according to business requirements.",
      },
      {
        title: "Connected platform capabilities",
        description: "Use the wider DigiCRM AI product suite alongside the Transportation workspace.",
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
        question: "What is a Transportation CRM?",
        answer:
          "A Transportation CRM is software that helps transport companies manage customers, bookings, fleets, drivers, vehicles, routes, trips, maintenance, fuel, expenses, documents and invoicing.",
      },
      {
        question: "What is DigiCRM AI's Transportation CRM?",
        answer:
          "DigiCRM AI's Transportation CRM is an industry-specific workspace designed to manage fleet, drivers, trips and bookings alongside maintenance schedules, fuel and expense tracking and document compliance.",
      },
      {
        question: "Which stages are included in DigiCRM AI's Transportation pipeline?",
        answer:
          "The configured pipeline includes Enquiry, Quote, Confirmed, Assigned, In Trip, Completed and Invoiced.",
      },
      {
        question: "Can transportation companies customise their CRM pipeline?",
        answer:
          "Yes. The Transportation pipeline is editable per workspace. Businesses can rename stages, reorder them or add their own stages through settings.",
      },
      {
        question: "Which workspace objects are available in the Transportation industry pack?",
        answer:
          "The eleven workspace objects are Fleet, Drivers, Vehicles, Routes, Trips, Bookings, Customers, Maintenance, Fuel, Expenses and Documents.",
      },
      {
        question: "Does DigiCRM AI support fleet management?",
        answer:
          "Yes. Fleet is included as a dedicated workspace object, and Fleet Utilisation is one of the Transportation dashboard KPIs.",
      },
      {
        question: "Can businesses maintain vehicle and driver records?",
        answer:
          "Yes. Vehicles and Drivers are included as dedicated workspace objects in the Transportation industry pack.",
      },
      {
        question: "Does DigiCRM AI support trip assignment?",
        answer:
          "Yes. The Transportation industry pack includes a Trip Assignment Agent that supports configured trip assignment workflows.",
      },
      {
        question: "What is the Maintenance Reminder Agent?",
        answer:
          "The Maintenance Reminder Agent is an AI agent included in the Transportation industry pack. It supports maintenance reminder-related workflows.",
      },
      {
        question: "Can transportation businesses manage vehicle maintenance?",
        answer:
          "Yes. Maintenance is included as a dedicated workspace object, and the platform's Transportation positioning includes maintenance schedules.",
      },
      {
        question: "Does DigiCRM AI support fuel and expense tracking?",
        answer:
          "Yes. Fuel and Expenses are included as dedicated workspace objects in the Transportation industry pack.",
      },
      {
        question: "What is the Cost per Km KPI?",
        answer:
          "Cost per Km measures transportation cost in relation to distance travelled. It helps businesses monitor operating costs.",
      },
      {
        question: "What is Trip Margin?",
        answer:
          "Trip Margin provides visibility into the financial margin associated with transportation trips. Its calculation depends on the configured revenue and expense inputs.",
      },
      {
        question: "Does DigiCRM AI support route management?",
        answer:
          "Yes. Routes is included as a dedicated workspace object, allowing businesses to organise route-related records.",
      },
      {
        question: "Can businesses track trip progress?",
        answer:
          "Yes. The Transportation pipeline includes Assigned, In Trip and Completed stages, allowing businesses to organise trip progress.",
      },
      {
        question: "Does DigiCRM AI provide document expiry alerts?",
        answer:
          "Yes. Permits, insurance and fitness expiries trigger alerts in the Transportation industry pack.",
      },
      {
        question: "Which documents are covered by compliance expiry alerts?",
        answer:
          "The platform specifically identifies permits, insurance and fitness certificates as documents covered by expiry alerts.",
      },
      {
        question: "Which KPIs are available in the Transportation dashboard?",
        answer:
          "The four listed KPIs are Fleet Utilisation, Cost per Km, Trip Margin and Compliance Expiry.",
      },
      {
        question: "Who is DigiCRM AI's Transportation CRM designed for?",
        answer:
          "The Transportation industry pack is built for Fleet Owners, Dispatchers and Finance teams.",
      },
      {
        question: "Does the Transportation industry pack include the full DigiCRM AI platform?",
        answer:
          "Yes. Every industry pack inherits the full platform, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function TransportationContent() {
  return <ProductContentRenderer sections={sections} />;
}
