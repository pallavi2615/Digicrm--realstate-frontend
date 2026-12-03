
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    id: "overview",
    type: "text",
    eyebrow: "Logistics CRM",
    title: "Manage Freight Quotes, Shipments, Routes, Deliveries and Invoicing",
    description:
      "A centralised CRM for logistics companies to manage customer enquiries, freight requirements, rate quotations, shipment bookings, pickup coordination, transit updates, delivery confirmation and invoicing.",
    paragraphs: [
      "A Logistics CRM (Customer Relationship Management) helps logistics companies manage customer enquiries, freight requirements, rate quotations, shipment bookings, pickup coordination, transit updates, delivery confirmation and invoicing through a centralised platform.",
      "Logistics businesses handle multiple activities between receiving a customer requirement and completing a shipment. A typical shipment lifecycle may involve understanding cargo requirements, calculating freight rates, preparing quotations, confirming bookings, assigning routes and carriers, coordinating pickup, monitoring transit and confirming delivery.",
      "DigiCRM AI provides an industry-specific Logistics CRM designed around this operational and commercial lifecycle. Its Logistics industry pack includes a configured pipeline covering Lead, Requirement, Rate, Quote, Booking, Pickup, Transit, Delivered and Closed.",
      "The workspace includes dedicated objects for Customers, Shipments, Bookings, Routes, Vehicles, Drivers, Carriers, Warehouses, Tracking, Invoices and Tickets. It also includes two AI agents, a Rate Quoting Agent and a Delivery Status Agent, alongside dashboards for Quote Win Rate, On-Time Delivery, Revenue per Shipment and Days to Invoice.",
      "The platform also supports customer shipment tracking through DigiPortal, where customers can access live shipment status without requiring a separate login process for every interaction.",
    ],
  },
  {
    id: "what-is-logistics-crm",
    type: "text",
    eyebrow: "Logistics CRM Basics",
    title: "What Is a Logistics CRM?",
    description:
      "Logistics CRM software helps logistics and transportation businesses manage customer relationships, freight sales, shipment bookings, delivery coordination and related financial activities.",
    paragraphs: [
      "Unlike a general sales CRM, logistics CRM software needs to accommodate shipment-related information and operational stages alongside customer and commercial records.",
      "A dedicated Logistics CRM connects customer acquisition with shipment-related activities, helping sales, operations and finance teams work with a shared view of customer and shipment progress.",
    ],
    items: [
      "Customer and lead management",
      "Freight requirement management",
      "Rate and freight quotation management",
      "Booking management",
      "Shipment tracking",
      "Route management",
      "Vehicle and driver records",
      "Carrier management",
      "Warehouse information",
      "Pickup coordination",
      "Transit status monitoring",
      "Delivery confirmation",
      "Customer support tickets",
      "Invoice management",
      "Shipment performance reporting",
      "On-time delivery monitoring",
      "Revenue per shipment tracking",
      "Invoice turnaround monitoring",
    ],
  },
  {
    id: "why-logistics-needs-crm",
    type: "features",
    eyebrow: "Why Logistics Businesses Need a CRM",
    title: "Coordinate Commercial and Operational Activities Across the Shipment Lifecycle",
    description:
      "A customer may request a freight quote, confirm a booking and then expect regular updates until the shipment reaches its destination. A dedicated Logistics CRM provides a structured environment for managing these activities.",
    items: [
      {
        title: "Manage Customer Enquiries and Freight Requirements",
        description:
          "Logistics operations often begin with a customer enquiry about moving goods from one location to another. The business needs to understand the shipment requirement before preparing a suitable freight rate or quotation. DigiCRM AI includes Customers as a dedicated workspace object and Lead and Requirement as separate pipeline stages.",
      },
      {
        title: "Manage Freight Rates and Quotations",
        description:
          "Freight pricing is an important part of logistics sales. Businesses need to prepare rates based on shipment requirements before sending a quotation. DigiCRM AI includes Rate and Quote as separate pipeline stages and provides a Rate Quoting Agent.",
      },
      {
        title: "Convert Quotes into Shipment Bookings",
        description:
          "After a customer accepts a quotation, the opportunity can progress towards booking. DigiCRM AI includes Bookings as a dedicated workspace object and Booking as a pipeline stage, helping businesses organise confirmed freight opportunities and their associated booking records.",
      },
      {
        title: "Coordinate Routes, Vehicles and Drivers",
        description:
          "Once a booking is confirmed, logistics operations involve coordinating the movement of goods. This may require maintaining information about routes, vehicles, drivers and carriers. DigiCRM AI includes Routes, Vehicles, Drivers and Carriers as dedicated workspace objects.",
      },
      {
        title: "Monitor Pickup and Transit",
        description:
          "Pickup and transit are important stages in the shipment lifecycle. DigiCRM AI includes separate Pickup and Transit stages in its Logistics pipeline. It also includes Shipments and Tracking as dedicated workspace objects.",
      },
      {
        title: "Manage Delivery Confirmation",
        description:
          "Businesses need to know when a shipment has reached its destination and whether delivery has progressed to completion. DigiCRM AI includes Delivered as a pipeline stage and a Delivery Status Agent to support delivery-status-related workflows. Customers can also access live shipment status through DigiPortal.",
      },
      {
        title: "Manage Invoicing and Customer Support",
        description:
          "After a shipment progresses through delivery, logistics businesses need to manage invoicing and related customer queries. DigiCRM AI includes Invoices and Tickets as dedicated workspace objects. The Closed stage provides a final stage in the configured pipeline, while the dashboard includes Days to Invoice as a performance KPI.",
      },
    ],
  },
  {
    id: "logistics-pipeline",
    type: "steps",
    eyebrow: "Logistics Sales and Shipment Pipeline",
    title: "Track Nine Stages from Lead to Closure",
    description:
      "The Logistics industry pack includes a configured nine-stage pipeline. It remains editable at the workspace level, allowing businesses to rename stages, reorder them or add their own stages through settings.",
    items: [
      {
        title: "Lead",
        description:
          "Records a prospective logistics customer or business opportunity.",
      },
      {
        title: "Requirement",
        description:
          "Tracks the customer's freight or shipment requirement.",
      },
      {
        title: "Rate",
        description: "Tracks freight rate-related activities.",
      },
      {
        title: "Quote",
        description: "Tracks quotation preparation and progress.",
      },
      {
        title: "Booking",
        description: "Tracks confirmed booking-related opportunities.",
      },
      {
        title: "Pickup",
        description: "Tracks the pickup stage of a shipment.",
      },
      {
        title: "Transit",
        description: "Tracks shipments progressing through transit.",
      },
      {
        title: "Delivered",
        description: "Identifies shipments that have reached the delivery stage.",
      },
      {
        title: "Closed",
        description:
          "Tracks opportunities or shipment-related processes that have reached closure.",
      },
    ],
    paragraphs: [
      "This allows logistics companies to adapt the pipeline to their freight services, operating processes and customer requirements.",
    ],
  },
  {
    id: "workspace-objects",
    type: "features",
    eyebrow: "Logistics CRM Workspace",
    title: "Dedicated Objects for Logistics Operations",
    description:
      "The Logistics industry pack includes dedicated workspace objects that provide a common environment for managing customer relationships, freight bookings, transportation information, shipment tracking and financial records.",
    items: [
      {
        title: "Customers",
        description: "Maintain customer and client information.",
      },
      {
        title: "Shipments",
        description: "Organise shipment-related records.",
      },
      {
        title: "Bookings",
        description: "Maintain freight booking information.",
      },
      {
        title: "Routes",
        description: "Organise route-related records.",
      },
      {
        title: "Vehicles",
        description: "Maintain vehicle information.",
      },
      {
        title: "Drivers",
        description: "Organise driver-related records.",
      },
      {
        title: "Carriers",
        description: "Maintain carrier information.",
      },
      {
        title: "Warehouses",
        description: "Organise warehouse-related records.",
      },
      {
        title: "Tracking",
        description: "Maintain shipment tracking information.",
      },
      {
        title: "Invoices",
        description: "Organise invoice-related records.",
      },
      {
        title: "Tickets",
        description: "Maintain customer support and service requests.",
      },
    ],
  },
  {
    id: "freight-requirements",
    type: "features",
    eyebrow: "Freight Requirement and Rate Management",
    title: "Organise Freight Requirements and Rate Activities",
    description:
      "Before preparing a quotation, a logistics company needs to understand what the customer wants to transport and the relevant shipment requirements.",
    items: [
      {
        title: "Customers",
        description: "Maintain customer information through a dedicated workspace object.",
      },
      {
        title: "Requirement",
        description: "Track freight requirements through a pipeline stage.",
      },
      {
        title: "Rate",
        description: "Track rate-related activities through a pipeline stage.",
      },
      {
        title: "Shipments",
        description: "Maintain shipment-related records.",
      },
      {
        title: "Rate Quoting Agent",
        description:
          "Supports freight rate quotation-related workflows. It is relevant to logistics businesses that handle multiple customer enquiries and need to organise rate-related activities as part of their sales process.",
      },
    ],
    paragraphs: [
      "The exact pricing inputs, rate calculation methodology, carrier data, route information and quotation approval requirements depend on the configured implementation.",
      "The Rate Quoting Agent should not be interpreted as having access to live carrier prices or independently guaranteeing freight rates unless those data sources and capabilities are specifically configured.",
    ],
  },
  {
    id: "booking-shipment-management",
    type: "text",
    eyebrow: "Booking and Shipment Management",
    title: "Connect Customer Bookings with Shipment Records",
    description:
      "After a customer progresses from quotation to booking, logistics teams need to maintain records connecting the customer, booking and shipment.",
    paragraphs: [
      "DigiCRM AI includes Bookings and Shipments as dedicated workspace objects.",
      "The Booking stage in the configured pipeline provides visibility into opportunities that have progressed towards confirmed freight bookings.",
      "The Shipment object provides a dedicated place for maintaining shipment-related records.",
      "This creates a structured environment for connecting commercial activity with shipment operations.",
    ],
  },
  {
    id: "transportation-management",
    type: "features",
    eyebrow: "Transportation Coordination",
    title: "Organise Routes, Vehicles, Drivers and Carriers",
    description:
      "Transportation coordination involves several connected elements. Logistics businesses need information about routes, vehicles, drivers and carriers to organise shipment movement.",
    items: [
      {
        title: "Route Management",
        description:
          "The Routes object provides a dedicated place for maintaining route-related information. Route records can be organised alongside shipment and booking information.",
      },
      {
        title: "Vehicle Management",
        description:
          "The Vehicles object allows businesses to maintain vehicle-related records within the Logistics workspace.",
      },
      {
        title: "Driver Management",
        description:
          "The Drivers object provides a dedicated place for organising driver information.",
      },
      {
        title: "Carrier Management",
        description:
          "The Carriers object allows logistics businesses to maintain carrier-related information.",
      },
    ],
    paragraphs: [
      "Together, these objects provide a structured foundation for organising transportation-related records.",
      "The presence of these objects does not by itself establish automatic route optimisation, GPS-based vehicle tracking, driver assignment algorithms or real-time carrier integrations. Such functionality depends on the organisation's wider systems and configured integrations.",
    ],
  },
  {
    id: "shipment-tracking",
    type: "features",
    eyebrow: "Pickup, Transit and Delivery Tracking",
    title: "Maintain Visibility Across Shipment Progress",
    description:
      "Shipment movement is a central part of logistics operations. Businesses need to monitor progress from pickup through transit to delivery.",
    items: [
      {
        title: "Pickup",
        description:
          "A dedicated pipeline stage for tracking the pickup part of the shipment lifecycle.",
      },
      {
        title: "Transit",
        description:
          "A dedicated pipeline stage for shipments progressing through transit.",
      },
      {
        title: "Delivered",
        description:
          "A pipeline stage identifying shipments that have reached the delivery stage.",
      },
      {
        title: "Tracking",
        description:
          "A dedicated workspace object for organising shipment tracking records.",
      },
    ],
  },
  {
    id: "delivery-status-agent",
    type: "text",
    eyebrow: "AI Agent",
    title: "Delivery Status Agent",
    description:
      "Support delivery-status-related workflows for logistics teams managing shipment status information and delivery-related customer interactions.",
    paragraphs: [
      "The Delivery Status Agent is one of the two AI agents included in the Logistics industry pack.",
      "The exact status sources, update frequency, notification channels and actions depend on the configured implementation.",
      "The agent should not automatically be treated as a GPS tracking system or a source of independently verified live location data.",
    ],
  },
  {
    id: "customer-shipment-tracking",
    type: "text",
    eyebrow: "DigiPortal",
    title: "Customer Shipment Tracking Through DigiPortal",
    description:
      "Give customers access to shipment status without requiring a separate login process for every interaction.",
    paragraphs: [
      "Customer visibility is an important part of logistics service delivery. Customers often want to know whether a shipment has been booked, picked up, is in transit or has been delivered.",
      "DigiCRM AI supports customer shipment tracking through DigiPortal. The platform specifically confirms that DigiPortal exposes live shipment status without login sprawl.",
      "The exact tracking information displayed depends on the shipment records and status information available through the configured workspace.",
      "Live shipment status should not automatically be interpreted as continuous GPS tracking or guaranteed real-time vehicle coordinates.",
    ],
  },
  {
    id: "invoicing-support",
    type: "features",
    eyebrow: "Invoicing and Customer Support",
    title: "Manage Shipment Invoices and Customer Queries",
    description:
      "Logistics businesses need to manage invoices and customer queries associated with freight bookings and shipments.",
    items: [
      {
        title: "Invoice Management",
        description:
          "The Invoices object provides a dedicated place for organising invoice-related records. The Days to Invoice dashboard KPI also helps businesses monitor the time associated with invoicing.",
      },
      {
        title: "Invoice Configuration",
        description:
          "The exact invoice generation process, billing rules, tax calculations and accounting integrations depend on the organisation's configuration.",
      },
      {
        title: "Ticket Management",
        description:
          "The Tickets object provides a structured way to maintain customer support and service-related records. The wider DigiCRM AI platform includes DigiService, which supports ticket management, SLA policies, escalations, macros and customer support workflows.",
      },
    ],
  },
  {
    id: "dashboard-kpis",
    type: "features",
    eyebrow: "Logistics Analytics",
    title: "Logistics CRM Dashboard and KPIs",
    description:
      "DigiCRM AI includes four industry-specific dashboard KPIs for logistics businesses.",
    items: [
      {
        title: "Quote Win Rate",
        description:
          "Measures the conversion of freight quotations into successful business. It helps logistics companies understand how effectively their freight quotations convert into bookings or successful business, with visibility across Rate, Quote and Booking stages.",
      },
      {
        title: "On-Time Delivery",
        description:
          "Tracks delivery performance against expected delivery timelines. It measures the proportion or performance of shipments delivered within the expected delivery timeline, according to the configured reporting definition.",
      },
      {
        title: "Revenue per Shipment",
        description:
          "Measures revenue generated per shipment and provides visibility into commercial performance across shipment operations.",
      },
      {
        title: "Days to Invoice",
        description:
          "Tracks the time associated with generating or processing invoices after the relevant shipment or business milestone. It helps finance teams monitor invoicing timelines and identify delays.",
      },
    ],
    paragraphs: [
      "The exact calculation, reporting period and data sources for these KPIs depend on dashboard configuration.",
    ],
  },
  {
    id: "client-portal",
    type: "features",
    eyebrow: "Client Portal",
    title: "Client Portal for Logistics Businesses",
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
      "For logistics businesses, these capabilities can support customer interactions involving shipment documents, approvals, invoices and payments.",
      "DigiPortal also supports live shipment status access, allowing customers to check shipment progress without login sprawl.",
      "The exact portal access, document requirements, approval steps and payment-related functionality depend on the organisation's configuration.",
    ],
  },
  {
    id: "platform-products",
    type: "features",
    eyebrow: "Connected Platform",
    title: "How the Full DigiCRM AI Platform Supports Logistics Businesses",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. Logistics businesses can therefore use the wider product ecosystem alongside their industry-specific workspace.",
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
        description:
          "Portals for customers, partners and dealers, including shipment status access.",
      },
    ],
    paragraphs: [
      "Together, these products provide a broader environment for managing customer relationships, freight sales, service, AI assistance and workflow automation.",
      "The specific capabilities available depend on the products, integrations and workflows configured for the logistics business.",
    ],
  },
  {
    id: "user-groups",
    type: "features",
    eyebrow: "Who Can Use It",
    title: "Who Can Use a Logistics CRM?",
    description:
      "DigiCRM AI's Logistics industry pack identifies three primary user groups.",
    items: [
      {
        title: "Sales Teams",
        description:
          "Sales teams manage customer enquiries, freight requirements, rate discussions, quotations and bookings. The Logistics CRM provides a configured pipeline and dedicated workspace objects for customers, shipments and bookings, alongside the Rate Quoting Agent.",
      },
      {
        title: "Operations Controllers",
        description:
          "Operations controllers coordinate shipment-related activities and maintain visibility into transportation operations. The platform includes dedicated records for routes, vehicles, drivers, carriers, warehouses and tracking, along with Pickup, Transit and Delivered stages.",
      },
      {
        title: "Finance Teams",
        description:
          "Finance teams manage invoice-related information and monitor the financial performance of logistics operations. The Logistics workspace includes Invoices as a dedicated object, while the dashboard provides Revenue per Shipment and Days to Invoice KPIs.",
      },
    ],
  },
  {
    id: "business-types",
    type: "features",
    eyebrow: "Business Types",
    title: "Types of Logistics Businesses That Can Benefit from CRM Software",
    description:
      "A dedicated Logistics CRM can support businesses managing freight requirements, quotations, bookings, transportation coordination, shipment tracking and invoicing.",
    items: [
      {
        title: "Freight Forwarding Companies",
        description:
          "Freight forwarders manage customer freight requirements, quotations, bookings, carriers and shipment progress. A Logistics CRM helps organise these commercial and operational records.",
      },
      {
        title: "Third-Party Logistics Providers",
        description:
          "Third-party logistics providers manage transportation and other logistics services for business customers. A dedicated CRM provides visibility into customer accounts, shipments, routes, carriers and delivery progress.",
      },
      {
        title: "Road Transport Companies",
        description:
          "Road transport companies coordinate vehicles, drivers, routes and customer shipments. A Logistics CRM helps maintain these records and track pickup, transit and delivery stages.",
      },
      {
        title: "Courier and Cargo Businesses",
        description:
          "Courier and cargo companies handle customer bookings and shipment movement. They can use a CRM to manage customer enquiries, bookings, tracking information and delivery status.",
      },
      {
        title: "Warehouse and Distribution Logistics Providers",
        description:
          "Businesses operating warehouse and distribution services can use a CRM to organise customer, shipment, warehouse and delivery-related records.",
      },
      {
        title: "B2B Freight and Transportation Companies",
        description:
          "Businesses providing freight services to other organisations can manage customer relationships, freight rates, quotations, bookings, invoices and support tickets through a centralised workspace.",
      },
    ],
  },
  {
    id: "benefits",
    type: "benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Logistics Businesses",
    description:
      "Connect customer management, freight requirements, quotations, bookings, transportation coordination, shipment tracking and invoicing.",
    items: [
      {
        title: "Centralised customer management",
        description:
          "Maintain customer information and freight-related opportunities within one workspace.",
      },
      {
        title: "Freight requirement tracking",
        description:
          "Organise customer requirements through a dedicated pipeline stage.",
      },
      {
        title: "Rate management",
        description: "Track rate-related activities before quotation preparation.",
      },
      {
        title: "Rate quotation support",
        description:
          "Use the Rate Quoting Agent for configured freight quotation workflows.",
      },
      {
        title: "Quotation management",
        description: "Monitor quotation progress and review Quote Win Rate.",
      },
      {
        title: "Booking management",
        description:
          "Maintain booking-related records through a dedicated workspace object.",
      },
      {
        title: "Shipment management",
        description:
          "Organise shipment information within a centralised workspace.",
      },
      {
        title: "Route management",
        description: "Maintain route-related records.",
      },
      {
        title: "Vehicle management",
        description: "Organise vehicle information.",
      },
      {
        title: "Driver management",
        description: "Maintain driver-related records.",
      },
      {
        title: "Carrier management",
        description: "Organise carrier information.",
      },
      {
        title: "Warehouse records",
        description: "Maintain warehouse-related information.",
      },
      {
        title: "Pickup tracking",
        description: "Monitor the Pickup stage of the shipment lifecycle.",
      },
      {
        title: "Transit tracking",
        description: "Maintain visibility into shipments progressing through Transit.",
      },
      {
        title: "Delivery status support",
        description:
          "Use the Delivery Status Agent for configured delivery-status workflows.",
      },
      {
        title: "Customer shipment tracking",
        description:
          "Give customers access to live shipment status through DigiPortal.",
      },
      {
        title: "Delivery performance monitoring",
        description: "Review On-Time Delivery.",
      },
      {
        title: "Revenue reporting",
        description: "Monitor Revenue per Shipment.",
      },
      {
        title: "Invoice monitoring",
        description: "Track Days to Invoice through the dashboard.",
      },
      {
        title: "Customer support management",
        description:
          "Maintain shipment-related customer queries through Tickets.",
      },
      {
        title: "Client portal access",
        description:
          "Support document, approval, invoice and payment-related interactions.",
      },
      {
        title: "Configurable pipeline",
        description:
          "Rename, reorder or add stages according to business requirements.",
      },
      {
        title: "Connected platform capabilities",
        description:
          "Use the wider DigiCRM AI product suite alongside the Logistics workspace.",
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
        question: "What is a Logistics CRM?",
        answer:
          "A Logistics CRM is software that helps logistics companies manage customer relationships, freight requirements, rate quotations, bookings, shipments, routes, vehicles, drivers, carriers, tracking, deliveries and invoicing.",
      },
      {
        question: "What is DigiCRM AI's Logistics CRM?",
        answer:
          "DigiCRM AI's Logistics CRM is an industry-specific workspace designed to manage freight quotations, bookings, routes, carriers, shipments, customer updates, proof-of-delivery-related progress and invoicing.",
      },
      {
        question: "Which stages are included in DigiCRM AI's Logistics pipeline?",
        answer:
          "The configured pipeline includes Lead, Requirement, Rate, Quote, Booking, Pickup, Transit, Delivered and Closed.",
      },
      {
        question: "Can logistics companies customise their CRM pipeline?",
        answer:
          "Yes. The Logistics pipeline is editable at the workspace level. Businesses can rename stages, reorder them or add their own stages through settings.",
      },
      {
        question: "Which workspace objects are available in the Logistics industry pack?",
        answer:
          "The twelve workspace objects are Customers, Shipments, Bookings, Routes, Vehicles, Drivers, Carriers, Warehouses, Tracking, Invoices and Tickets.",
      },
      {
        question: "Does DigiCRM AI support freight rate quotation?",
        answer:
          "Yes. The platform includes a Rate stage in its pipeline and a Rate Quoting Agent for freight rate quotation-related workflows.",
      },
      {
        question: "What is the Rate Quoting Agent?",
        answer:
          "The Rate Quoting Agent is an AI agent included in the Logistics industry pack. It supports rate quotation-related workflows. Its pricing inputs, calculation methodology and data sources depend on configuration.",
      },
      {
        question: "Can logistics businesses manage shipment bookings?",
        answer:
          "Yes. Bookings is included as a dedicated workspace object, and Booking is a stage in the configured Logistics pipeline.",
      },
      {
        question: "Does DigiCRM AI include route and vehicle management records?",
        answer:
          "Yes. Routes and Vehicles are included as dedicated workspace objects, allowing businesses to organise related transportation information.",
      },
      {
        question: "Can businesses maintain driver and carrier information?",
        answer:
          "Yes. Drivers and Carriers are included as dedicated workspace objects in the Logistics industry pack.",
      },
      {
        question: "Does DigiCRM AI support shipment tracking?",
        answer:
          "Yes. Tracking is included as a dedicated workspace object. The platform also supports customer access to live shipment status through DigiPortal.",
      },
      {
        question: "Can customers track shipments without a separate login process?",
        answer:
          "Yes. DigiPortal exposes live shipment status without login sprawl, allowing customers to access shipment status without requiring a separate login process for every interaction.",
      },
      {
        question: "What is the Delivery Status Agent?",
        answer:
          "The Delivery Status Agent is an AI agent included in the Logistics industry pack. It supports delivery-status-related workflows, with its exact data sources and actions depending on configuration.",
      },
      {
        question: "Does DigiCRM AI support pickup and transit tracking?",
        answer:
          "Yes. Pickup and Transit are separate stages in the configured Logistics pipeline, allowing businesses to track these parts of the shipment lifecycle.",
      },
      {
        question: "Which KPIs are available in the Logistics dashboard?",
        answer:
          "The four listed KPIs are Quote Win Rate, On-Time Delivery, Revenue per Shipment and Days to Invoice.",
      },
      {
        question: "What does On-Time Delivery measure?",
        answer:
          "On-Time Delivery measures delivery performance against expected delivery timelines according to the configured reporting definition.",
      },
      {
        question: "Can logistics businesses manage invoices through DigiCRM AI?",
        answer:
          "Yes. Invoices is included as a dedicated workspace object, and Days to Invoice is one of the dashboard KPIs.",
      },
      {
        question: "Who is DigiCRM AI's Logistics CRM designed for?",
        answer:
          "The Logistics industry pack is built for Sales teams, Operations Controllers and Finance teams.",
      },
      {
        question: "Does the Logistics industry pack include a customer portal?",
        answer:
          "Yes. The wider DigiCRM AI platform includes DigiPortal, which supports documents, approvals, invoices, payments and live shipment status access.",
      },
      {
        question: "Does the Logistics industry pack include the full DigiCRM AI platform?",
        answer:
          "Yes. Every industry pack inherits the full platform, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function LogisticsContent() {
  return <ProductContentRenderer sections={sections} />;
}
