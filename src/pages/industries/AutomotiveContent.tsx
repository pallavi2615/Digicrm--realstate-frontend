
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    id: "overview",
    type: "text",
    eyebrow: "Automotive CRM",
    title: "Manage Vehicle Enquiries, Test Drives, Bookings, Deliveries and Service Renewals",
    description:
      "An industry-specific CRM for automobile dealerships to manage customer enquiries, vehicle interests, test drives, negotiations, financing, insurance, bookings, deliveries and after-sales service.",
    paragraphs: [
      "An Automotive CRM (Customer Relationship Management) helps automobile dealerships manage customer enquiries, vehicle interests, test drives, negotiations, financing, insurance, bookings, deliveries and after-sales service through a centralised workspace.",
      "Automotive dealerships handle multiple activities between a customer's first enquiry and the eventual delivery of a vehicle. Sales teams need to understand customer preferences, recommend suitable models, arrange test drives, manage trade-ins, coordinate financing and insurance, confirm bookings and maintain relationships after delivery.",
      "DigiCRM AI provides an industry-specific Automotive CRM designed around this dealership lifecycle. Its Automotive industry pack includes a configured pipeline covering New Lead, Contacted, Qualified, Test Drive, Negotiation, Finance, Booking, Delivery and Service.",
      "The workspace includes dedicated objects for Vehicle Leads, Models, Inventory, Test Drives, Dealerships, Sales Executives, Trade-ins, Finance, Insurance, Bookings, Delivery, Service and Renewals.",
      "The industry pack also includes two AI agents: a Test-drive Booking Agent and a Service Renewal Agent. Its dashboard provides four industry-specific KPIs: Test-drive Conversion, Finance Attach, Delivery TAT and Service Retention.",
      "The platform supports both new and pre-owned vehicle inventory through the same inventory model.",
    ],
  },
  {
    id: "what-is-automotive-crm",
    type: "text",
    eyebrow: "Automotive CRM Basics",
    title: "What Is an Automotive CRM?",
    description:
      "Automotive CRM software helps automobile dealerships manage customer relationships, vehicle sales enquiries, test drives, quotations, negotiations, financing, insurance, bookings, deliveries and after-sales service.",
    paragraphs: [
      "Unlike a general-purpose sales CRM, automotive CRM software needs to accommodate dealership-specific activities and the different stages involved in selling and servicing vehicles.",
      "A dedicated Automotive CRM connects customer acquisition with vehicle sales and after-sales service, helping dealerships maintain visibility throughout the customer lifecycle.",
    ],
    items: [
      "Customer enquiry management",
      "Vehicle lead management",
      "Vehicle model management",
      "New and pre-owned inventory records",
      "Dealership management",
      "Sales executive management",
      "Test-drive booking",
      "Test-drive conversion tracking",
      "Trade-in management",
      "Sales negotiation tracking",
      "Vehicle financing coordination",
      "Insurance-related records",
      "Vehicle booking management",
      "Delivery tracking",
      "After-sales service management",
      "Service renewal tracking",
      "Customer retention reporting",
      "Dealership sales performance reporting",
    ],
  },
  {
    id: "why-dealerships-need-crm",
    type: "features",
    eyebrow: "Why Automotive Dealerships Need a CRM",
    title: "Manage the Complete Vehicle Sales and After-sales Lifecycle",
    description:
      "A prospective buyer may enquire about a model, compare vehicle options, schedule a test drive, discuss pricing, explore financing and insurance, confirm a booking and eventually take delivery. The relationship may continue through servicing and renewals.",
    items: [
      {
        title: "Manage Vehicle Enquiries and Customer Leads",
        description:
          "The vehicle purchase journey generally begins with an enquiry from a prospective customer. Customers may enquire about a specific model, vehicle variant or dealership offering. DigiCRM AI includes Vehicle Leads as a dedicated workspace object and New Lead as the first stage of its Automotive pipeline.",
      },
      {
        title: "Track Customer Contact and Qualification",
        description:
          "After receiving an enquiry, sales executives need to contact the prospective buyer and understand their requirements. The Contacted and Qualified stages provide separate steps for monitoring customer engagement and sales readiness. Models and Dealerships provide additional context for organising vehicle and dealership information.",
      },
      {
        title: "Manage Test Drives",
        description:
          "A test drive allows prospective buyers to experience a vehicle before making a purchase decision. DigiCRM AI includes Test Drives as a dedicated workspace object and Test Drive as a pipeline stage. The industry pack also includes a Test-drive Booking Agent to support test-drive booking workflows.",
      },
      {
        title: "Manage Negotiations and Trade-ins",
        description:
          "After a customer completes a test drive, the opportunity may progress towards pricing discussions and negotiations. Customers may also consider exchanging an existing vehicle as part of their purchase. DigiCRM AI includes Negotiation as a pipeline stage and Trade-ins as a dedicated workspace object.",
      },
      {
        title: "Coordinate Vehicle Financing and Insurance",
        description:
          "Dealership teams may need to coordinate finance discussions, maintain relevant records and track progress before confirming a booking. DigiCRM AI includes Finance and Insurance as dedicated workspace objects, while Finance is also a separate pipeline stage. The dashboard includes Finance Attach as an industry-specific KPI.",
      },
      {
        title: "Manage Vehicle Bookings",
        description:
          "Once the customer progresses through the sales process, the dealership needs to maintain booking-related information. DigiCRM AI includes Booking as a pipeline stage and Bookings as a dedicated workspace object.",
      },
      {
        title: "Track Vehicle Delivery",
        description:
          "Vehicle delivery is an important milestone in the dealership customer journey. DigiCRM AI includes Delivery as a pipeline stage and a dedicated Delivery workspace object. The Delivery TAT dashboard KPI provides visibility into delivery turnaround time.",
      },
      {
        title: "Manage After-sales Service and Renewals",
        description:
          "Customer engagement continues after the vehicle is delivered. Dealerships need to maintain service-related information and track customers approaching service renewal milestones. DigiCRM AI includes Service and Renewals as dedicated workspace objects. Service is also the final stage in the configured Automotive pipeline. The platform includes a Service Renewal Agent and a Service Retention dashboard KPI.",
      },
    ],
  },
  {
    id: "automotive-pipeline",
    type: "steps",
    eyebrow: "Automotive Sales Pipeline",
    title: "Track Nine Stages from New Lead to After-sales Service",
    description:
      "The Automotive industry pack includes nine configured pipeline stages. The pipeline is editable at the workspace level, allowing dealerships to rename stages, reorder them or add their own stages through settings.",
    items: [
      {
        title: "New Lead",
        description: "Records a new prospective vehicle buyer or customer enquiry.",
      },
      {
        title: "Contacted",
        description: "Tracks customers who have been contacted by the dealership.",
      },
      {
        title: "Qualified",
        description: "Identifies enquiries that have progressed through customer qualification.",
      },
      {
        title: "Test Drive",
        description: "Tracks the test-drive stage of the vehicle purchase journey.",
      },
      {
        title: "Negotiation",
        description: "Tracks pricing and purchase discussions.",
      },
      {
        title: "Finance",
        description: "Tracks finance-related activities.",
      },
      {
        title: "Booking",
        description: "Tracks vehicle booking progress.",
      },
      {
        title: "Delivery",
        description: "Tracks the vehicle delivery stage.",
      },
      {
        title: "Service",
        description: "Provides a stage for after-sales service-related progression.",
      },
    ],
    paragraphs: [
      "This allows dealerships to adapt the pipeline to their sales processes and operating requirements.",
    ],
  },
  {
    id: "workspace-objects",
    type: "features",
    eyebrow: "Automotive CRM Workspace",
    title: "Thirteen Dedicated Workspace Objects",
    description:
      "The Automotive industry pack includes thirteen dedicated objects for managing vehicle sales, dealership operations, financing, insurance, delivery and after-sales relationships.",
    items: [
      {
        title: "Vehicle Leads",
        description: "Organises prospective vehicle buyer enquiries.",
      },
      {
        title: "Models",
        description: "Maintains vehicle model-related records.",
      },
      {
        title: "Inventory",
        description: "Organises vehicle inventory records.",
      },
      {
        title: "Test Drives",
        description: "Maintains test-drive-related records.",
      },
      {
        title: "Dealerships",
        description: "Organises dealership information.",
      },
      {
        title: "Sales Executives",
        description: "Maintains sales executive records.",
      },
      {
        title: "Trade-ins",
        description: "Organises vehicle exchange-related records.",
      },
      {
        title: "Finance",
        description: "Maintains finance-related records.",
      },
      {
        title: "Insurance",
        description: "Organises insurance-related records.",
      },
      {
        title: "Bookings",
        description: "Maintains vehicle booking records.",
      },
      {
        title: "Delivery",
        description: "Organises vehicle delivery-related records.",
      },
      {
        title: "Service",
        description: "Maintains after-sales service records.",
      },
      {
        title: "Renewals",
        description: "Organises service renewal-related records.",
      },
    ],
  },
  {
    id: "vehicle-model-inventory",
    type: "features",
    eyebrow: "Vehicle Model and Inventory Management",
    title: "Manage New and Pre-owned Vehicles Through One Inventory Model",
    description:
      "Vehicle model and inventory information are important parts of dealership operations. Customers may enquire about different models, and sales executives need to organise these enquiries alongside available vehicle records.",
    items: [
      {
        title: "Vehicle Model Management",
        description:
          "The Models object provides a dedicated place for maintaining vehicle model-related information. Dealerships can organise model records alongside customer enquiries, test drives and negotiations.",
      },
      {
        title: "Vehicle Inventory Management",
        description:
          "The Inventory object provides a dedicated place for organising vehicle inventory records.",
      },
      {
        title: "New and Pre-owned Inventory",
        description:
          "DigiCRM AI explicitly supports both new and pre-owned vehicles through the same inventory model. Dealerships can maintain new and used vehicle records within the same inventory structure instead of requiring separate inventory models for each category.",
      },
    ],
    paragraphs: [
      "The shared inventory model does not by itself establish automated stock synchronisation, real-time vehicle availability, vehicle valuation, VIN decoding or integration with an external dealer management system.",
    ],
  },
  {
    id: "test-drive-management",
    type: "features",
    eyebrow: "Test-drive Management and Booking",
    title: "Organise Test Drives and Monitor Conversion",
    description:
      "Test drives allow prospective customers to evaluate a vehicle before making a buying decision. Dealerships need to coordinate requests and track whether interested customers progress towards a purchase.",
    items: [
      {
        title: "Test-drive Records",
        description:
          "Test Drives is a dedicated workspace object, while Test Drive is a separate stage in the Automotive pipeline. This allows dealerships to organise test-drive-related records alongside vehicle leads and sales opportunities.",
      },
      {
        title: "Test-drive Booking Agent",
        description:
          "The Test-drive Booking Agent is one of the two AI agents included in the Automotive industry pack. It supports test-drive booking workflows and helps dealerships organise test-drive requests and related booking activities within their CRM environment.",
      },
      {
        title: "Test-drive Conversion",
        description:
          "Test-drive Conversion is one of the four Automotive dashboard KPIs. It provides visibility into how effectively test-drive opportunities progress towards successful sales.",
      },
    ],
    paragraphs: [
      "The exact scheduling rules, vehicle availability checks, salesperson allocation, confirmation channels and calendar integrations depend on the configured implementation.",
      "The agent should not automatically be interpreted as having access to live vehicle availability or independently coordinating every dealership resource unless those capabilities are specifically configured.",
      "The exact conversion formula and reporting inputs depend on the configured dashboard.",
    ],
  },
  {
    id: "trade-in-management",
    type: "text",
    eyebrow: "Trade-in Management",
    title: "Organise Vehicle Exchange Records",
    description:
      "Trade-ins allow customers to exchange an existing vehicle as part of a new vehicle purchase. This activity may form part of the dealership's negotiation and booking process.",
    paragraphs: [
      "DigiCRM AI includes Trade-ins as a dedicated workspace object. This provides a structured place for maintaining trade-in-related records alongside vehicle leads, models, inventory and bookings.",
      "The presence of a Trade-ins object does not by itself establish automated vehicle valuation, inspection-based pricing, ownership verification or used-vehicle appraisal functionality.",
    ],
  },
  {
    id: "finance-insurance",
    type: "features",
    eyebrow: "Vehicle Finance and Insurance Management",
    title: "Coordinate Finance and Insurance Activities",
    description:
      "Financing and insurance are important parts of the automobile purchase journey. Customers may need to explore financing options or arrange insurance before completing a vehicle purchase.",
    items: [
      {
        title: "Finance Management",
        description:
          "The Finance object provides a dedicated place for maintaining finance-related records. Finance is also a separate stage in the Automotive pipeline, allowing dealership teams to organise financing activities alongside customer enquiries, negotiations and bookings.",
      },
      {
        title: "Finance Attach KPI",
        description:
          "Finance Attach provides visibility into the attachment of finance-related offerings to vehicle sales. It helps dealerships review how financing contributes to their sales process. Its exact calculation depends on the configured reporting setup.",
      },
      {
        title: "Insurance Management",
        description:
          "The Insurance object provides a dedicated place for organising insurance-related records within the Automotive workspace. It allows insurance information to be maintained alongside vehicle leads, finance activities, bookings and delivery records.",
      },
    ],
    paragraphs: [
      "The platform does not establish automatic loan approval, lender integrations, credit underwriting, insurance policy issuance or insurer-side claims processing unless these capabilities are separately configured.",
    ],
  },
  {
    id: "booking-delivery",
    type: "features",
    eyebrow: "Vehicle Booking and Delivery Management",
    title: "Track Vehicle Bookings and Delivery Turnaround",
    description:
      "Booking and delivery are important milestones in the vehicle sales lifecycle. After negotiations and finance-related activities, dealerships need to maintain booking information and coordinate vehicle delivery.",
    items: [
      {
        title: "Booking Management",
        description:
          "The Bookings object provides a structured place for maintaining vehicle booking records. It helps dealerships organise booking-related information alongside customers, vehicle models and inventory. Booking is also a separate stage in the configured pipeline.",
      },
      {
        title: "Delivery Management",
        description:
          "The Delivery object provides a dedicated place for organising delivery-related records. The Delivery stage in the pipeline helps sales and dealership teams track the progress of vehicle delivery.",
      },
      {
        title: "Delivery TAT",
        description:
          "Delivery TAT (Turnaround Time) measures delivery turnaround time and provides visibility into how long the delivery process takes. It can help dealership managers monitor delivery performance and identify delays in their configured workflow.",
      },
    ],
  },
  {
    id: "after-sales-service",
    type: "features",
    eyebrow: "After-sales Service and Renewal Management",
    title: "Maintain Customer Relationships After Vehicle Delivery",
    description:
      "After-sales service is an important part of the automotive customer lifecycle. Dealerships need to maintain customer relationships after vehicle delivery and organise service-related activities.",
    items: [
      {
        title: "Service Management",
        description:
          "The Service object provides a dedicated place for maintaining service-related records. This allows dealership teams to organise after-sales activities alongside customer, vehicle and delivery information. Service is also a stage in the Automotive pipeline.",
      },
      {
        title: "Service Renewal Agent",
        description:
          "The Service Renewal Agent is one of the two AI agents included in the Automotive industry pack. It supports service renewal workflows and is relevant to dealerships that need visibility into customers approaching service renewal milestones.",
      },
      {
        title: "Service Retention KPI",
        description:
          "Service Retention measures customer retention in the dealership's after-sales service relationship. It helps dealerships review how effectively they retain customers for service-related interactions after vehicle sales.",
      },
      {
        title: "Renewals",
        description:
          "The Renewals object provides a dedicated place for organising service renewal-related records.",
      },
    ],
    paragraphs: [
      "The exact renewal triggers, schedules, communication channels and follow-up actions depend on the configured implementation. The exact reporting period and calculation methodology for Service Retention depend on the configured dashboard.",
    ],
  },
  {
    id: "dashboard-kpis",
    type: "features",
    eyebrow: "Automotive Analytics",
    title: "Automotive CRM Dashboard and KPIs",
    description:
      "DigiCRM AI includes four industry-specific dashboard KPIs for automotive dealerships.",
    items: [
      {
        title: "Test-drive Conversion",
        description:
          "Tracks the conversion of test-drive opportunities into sales. It helps dealerships understand how effectively test-drive activities contribute to vehicle sales and provides visibility into the progression from customer interest to purchase decisions.",
      },
      {
        title: "Finance Attach",
        description:
          "Provides visibility into finance attachment across vehicle sales. It helps dealerships monitor the attachment of finance-related offerings to vehicle purchases.",
      },
      {
        title: "Delivery TAT",
        description:
          "Measures vehicle delivery turnaround time. It helps dealership managers monitor the time associated with completing vehicle deliveries and identify delays.",
      },
      {
        title: "Service Retention",
        description:
          "Tracks customer retention in after-sales service. It provides visibility into customer relationships beyond the initial vehicle purchase.",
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
    title: "Client Portal for Automotive Dealerships",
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
      "For automotive dealerships, these capabilities can support customer interactions involving vehicle purchase documentation, approvals, invoices and payment-related records.",
      "The exact portal access, document requirements, approval steps and payment-related functionality depend on the organisation's configuration.",
    ],
  },
  {
    id: "platform-products",
    type: "features",
    eyebrow: "Connected Platform",
    title: "How the Full DigiCRM AI Platform Supports Automotive Dealerships",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. Automotive dealerships can therefore use the wider product ecosystem alongside their industry-specific workspace.",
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
      "Together, these products provide a broader environment for managing dealership sales, customer engagement, service, AI assistance and workflow automation.",
      "The specific capabilities available depend on the products, integrations and workflows configured for the dealership.",
    ],
  },
  {
    id: "user-groups",
    type: "features",
    eyebrow: "Who Can Use It",
    title: "Who Can Use an Automotive CRM?",
    description:
      "DigiCRM AI's Automotive industry pack identifies three primary user groups.",
    items: [
      {
        title: "Showroom Managers",
        description:
          "Showroom managers need visibility into customer enquiries, test drives, negotiations, bookings and deliveries. The Automotive CRM provides a configured pipeline and dedicated objects for vehicle leads, models, inventory, test drives, dealerships and bookings. The dashboard also provides Test-drive Conversion and Delivery TAT metrics.",
      },
      {
        title: "Sales Advisors",
        description:
          "Sales advisors manage customer interactions throughout the vehicle purchase journey. They need to track customer requirements, vehicle interests, test drives, trade-ins, negotiations, financing and bookings. DigiCRM AI provides dedicated pipeline stages and workspace objects for these activities.",
      },
      {
        title: "Finance Desk",
        description:
          "The finance desk coordinates finance-related activities associated with vehicle purchases. The Finance object and Finance pipeline stage provide a dedicated structure for maintaining these records. Finance Attach also provides a dashboard metric for reviewing finance-related activity across vehicle sales.",
      },
    ],
  },
  {
    id: "business-types",
    type: "features",
    eyebrow: "Business Types",
    title: "Types of Automotive Businesses That Can Benefit from CRM Software",
    description:
      "A dedicated Automotive CRM can support businesses managing vehicle enquiries, test drives, trade-ins, financing, bookings, deliveries and service relationships.",
    items: [
      {
        title: "New Vehicle Dealerships",
        description:
          "New vehicle dealerships manage enquiries across multiple models and coordinate test drives, negotiations, financing, insurance and delivery. An Automotive CRM helps organise these activities within a structured sales pipeline.",
      },
      {
        title: "Pre-owned Vehicle Dealerships",
        description:
          "Used vehicle dealerships manage customer enquiries and inventory records for pre-owned vehicles. DigiCRM AI supports new and pre-owned inventory through the same inventory model, allowing both categories to be organised within one workspace.",
      },
      {
        title: "Multi-brand Dealerships",
        description:
          "Dealerships handling multiple vehicle models and brands need to organise customer interests, sales opportunities and inventory records. A dedicated CRM provides a common environment for managing these activities.",
      },
      {
        title: "Automobile Showrooms",
        description:
          "Automobile showrooms handle walk-in enquiries, customer follow-ups, test drives and purchase negotiations. An Automotive CRM helps sales advisors and showroom managers maintain visibility into these interactions.",
      },
      {
        title: "Dealership Groups",
        description:
          "Businesses operating multiple dealership locations need to maintain dealership-related information alongside sales executives, vehicle leads and bookings. DigiCRM AI includes Dealerships and Sales Executives as dedicated workspace objects.",
      },
      {
        title: "Automotive After-sales Service Businesses",
        description:
          "Businesses involved in dealership service operations need to maintain service records and manage customer renewal-related activities. The Service and Renewals objects, Service Renewal Agent and Service Retention KPI support these workflows.",
      },
    ],
  },
  {
    id: "benefits",
    type: "benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Automotive Dealerships",
    description:
      "Connect vehicle enquiries, customer qualification, test drives, negotiations, finance, bookings, deliveries and after-sales service.",
    items: [
      {
        title: "Centralised lead management",
        description: "Maintain vehicle enquiries and prospective buyer records within one workspace.",
      },
      {
        title: "Customer qualification",
        description: "Track customers through Contacted and Qualified pipeline stages.",
      },
      {
        title: "Vehicle model management",
        description: "Organise vehicle model-related information.",
      },
      {
        title: "Inventory management",
        description: "Maintain new and pre-owned inventory records through the same inventory model.",
      },
      {
        title: "Test-drive management",
        description: "Organise test-drive-related records through a dedicated workspace object.",
      },
      {
        title: "Test-drive booking support",
        description: "Use the Test-drive Booking Agent for configured booking workflows.",
      },
      {
        title: "Test-drive conversion monitoring",
        description: "Review Test-drive Conversion through the dashboard.",
      },
      {
        title: "Negotiation tracking",
        description: "Maintain visibility into vehicle purchase negotiations.",
      },
      {
        title: "Trade-in management",
        description: "Organise vehicle exchange-related records.",
      },
      {
        title: "Finance management",
        description: "Maintain finance-related information alongside vehicle sales.",
      },
      {
        title: "Finance attachment reporting",
        description: "Monitor Finance Attach.",
      },
      {
        title: "Insurance management",
        description: "Organise insurance-related records within the dealership workspace.",
      },
      {
        title: "Booking management",
        description: "Track vehicle bookings through a dedicated pipeline stage and workspace object.",
      },
      {
        title: "Delivery management",
        description: "Maintain delivery-related records and monitor Delivery TAT.",
      },
      {
        title: "After-sales service management",
        description: "Organise service-related customer records.",
      },
      {
        title: "Service renewal support",
        description: "Use the Service Renewal Agent for configured renewal workflows.",
      },
      {
        title: "Customer retention monitoring",
        description: "Review Service Retention.",
      },
      {
        title: "Dealership management",
        description: "Maintain dealership-related information.",
      },
      {
        title: "Sales executive management",
        description: "Organise sales executive records.",
      },
      {
        title: "Configurable pipeline",
        description: "Rename, reorder or add stages according to dealership requirements.",
      },
      {
        title: "Connected platform capabilities",
        description: "Use the wider DigiCRM AI product suite alongside the Automotive workspace.",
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
        question: "What is an Automotive CRM?",
        answer:
          "An Automotive CRM is software that helps automobile dealerships manage customer enquiries, vehicle leads, models, inventory, test drives, negotiations, trade-ins, finance, insurance, bookings, deliveries and after-sales service.",
      },
      {
        question: "What is DigiCRM AI's Automotive CRM?",
        answer:
          "DigiCRM AI's Automotive CRM is an industry-specific dealership workspace designed to manage model enquiries, test drives, trade-ins, finance and insurance attachment, vehicle delivery and service renewals.",
      },
      {
        question: "Which stages are included in DigiCRM AI's Automotive pipeline?",
        answer:
          "The configured pipeline includes New Lead, Contacted, Qualified, Test Drive, Negotiation, Finance, Booking, Delivery and Service.",
      },
      {
        question: "Can automobile dealerships customise their CRM pipeline?",
        answer:
          "Yes. The Automotive pipeline is editable per workspace. Dealerships can rename stages, reorder them or add their own stages through settings.",
      },
      {
        question: "Which workspace objects are available in the Automotive industry pack?",
        answer:
          "The thirteen workspace objects are Vehicle Leads, Models, Inventory, Test Drives, Dealerships, Sales Executives, Trade-ins, Finance, Insurance, Bookings, Delivery, Service and Renewals.",
      },
      {
        question: "Does DigiCRM AI support new and pre-owned vehicle inventory?",
        answer:
          "Yes. New and pre-owned vehicles share the same inventory model, allowing dealerships to organise both categories within the same inventory structure.",
      },
      {
        question: "Does DigiCRM AI support test-drive management?",
        answer:
          "Yes. Test Drives is a dedicated workspace object, and Test Drive is a separate stage in the Automotive pipeline.",
      },
      {
        question: "What is the Test-drive Booking Agent?",
        answer:
          "The Test-drive Booking Agent is an AI agent included in the Automotive industry pack. It supports test-drive booking workflows, with exact scheduling and availability rules depending on configuration.",
      },
      {
        question: "Can dealerships manage trade-ins through DigiCRM AI?",
        answer:
          "Yes. Trade-ins is included as a dedicated workspace object for organising vehicle exchange-related records.",
      },
      {
        question: "Does DigiCRM AI support vehicle finance management?",
        answer:
          "Yes. Finance is included as a dedicated workspace object and a separate stage in the Automotive pipeline.",
      },
      {
        question: "What is the Finance Attach KPI?",
        answer:
          "Finance Attach provides visibility into the attachment of finance-related offerings to vehicle sales. Its calculation depends on the configured reporting setup.",
      },
      {
        question: "Can dealerships manage insurance-related records?",
        answer:
          "Yes. Insurance is included as a dedicated workspace object in the Automotive industry pack.",
      },
      {
        question: "Does DigiCRM AI support vehicle booking management?",
        answer:
          "Yes. Bookings is included as a dedicated workspace object, and Booking is a separate stage in the configured pipeline.",
      },
      {
        question: "Can dealerships track vehicle delivery?",
        answer:
          "Yes. Delivery is included as a dedicated workspace object and a pipeline stage. The Delivery TAT KPI provides visibility into delivery turnaround time.",
      },
      {
        question: "Does DigiCRM AI support after-sales service management?",
        answer:
          "Yes. Service is included as a dedicated workspace object and a stage in the Automotive pipeline.",
      },
      {
        question: "What is the Service Renewal Agent?",
        answer:
          "The Service Renewal Agent is an AI agent included in the Automotive industry pack. It supports service renewal workflows, with exact triggers and follow-up actions depending on configuration.",
      },
      {
        question: "What does Service Retention measure?",
        answer:
          "Service Retention tracks customer retention in after-sales service relationships and helps dealerships review ongoing customer engagement after vehicle delivery.",
      },
      {
        question: "Which KPIs are available in the Automotive dashboard?",
        answer:
          "The four listed KPIs are Test-drive Conversion, Finance Attach, Delivery TAT and Service Retention.",
      },
      {
        question: "Who is DigiCRM AI's Automotive CRM designed for?",
        answer:
          "The Automotive industry pack is built for Showroom Managers, Sales Advisors and Finance Desk teams.",
      },
      {
        question: "Does the Automotive industry pack include the full DigiCRM AI platform?",
        answer:
          "Yes. Every industry pack inherits the full platform, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function AutomotiveContent() {
  return <ProductContentRenderer sections={sections} />;
}
