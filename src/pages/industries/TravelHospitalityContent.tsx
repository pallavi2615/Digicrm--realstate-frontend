
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    id: "overview",
    type: "text",
    eyebrow: "Travel & Hospitality CRM",
    title: "Manage Itineraries, Packages, Bookings, Payments and Traveller Documents",
    description:
      "An industry-specific CRM for travel agencies, tour operators and hospitality businesses to manage customer enquiries, travel requirements, holiday packages, quotations, bookings, payments, suppliers and traveller documents.",
    paragraphs: [
      "A Travel & Hospitality CRM (Customer Relationship Management) helps travel agencies, tour operators and hospitality businesses manage customer enquiries, travel requirements, holiday packages, quotations, negotiations, bookings, payments, supplier coordination and traveller documents through a centralised workspace.",
      "Travel businesses handle multiple activities between receiving an initial enquiry and completing a trip. Travel consultants need to understand customer preferences, prepare suitable itineraries, compare package requirements, coordinate hotels and flights, manage supplier bookings, collect deposits and organise visa and travel documents. Customer engagement may also continue after the trip through feedback and repeat bookings.",
      "DigiCRM AI provides an industry-specific Travel & Hospitality CRM designed around this customer and booking lifecycle. Its industry pack includes a configured pipeline covering Inquiry, Requirement, Package, Quote, Negotiation, Booking, Payment, Travel and Post-Trip.",
      "The workspace includes dedicated objects for Travellers, Leads, Destinations, Packages, Itineraries, Hotels, Flights, Activities, Quotations, Bookings, Suppliers, Payments and Visa/Documents.",
      "The industry pack also includes two AI agents: an Itinerary Drafting Agent and a Deposit Reminder Agent. Its dashboard provides four industry-specific KPIs: Quote Conversion, Average Trip Value, Deposit Collection and Repeat Travellers.",
      "The platform supports multi-currency quotations and supplier costs, making it relevant to travel businesses handling international trips and bookings involving suppliers in different countries.",
    ],
  },
  {
    id: "what-is-travel-crm",
    type: "text",
    eyebrow: "Travel CRM Basics",
    title: "What Is a Travel & Hospitality CRM?",
    description:
      "Travel CRM software helps travel agencies and hospitality businesses manage traveller relationships, enquiries, holiday packages, itineraries, quotations, bookings, supplier information, payments and post-trip engagement.",
    paragraphs: [
      "Unlike a general-purpose CRM, travel CRM software needs to accommodate the different stages of a travel booking, from understanding customer requirements to coordinating suppliers and managing traveller documentation.",
      "A dedicated Travel & Hospitality CRM connects customer enquiries with package preparation, supplier bookings, payment activities and post-trip engagement.",
    ],
    items: [
      "Traveller and customer management",
      "Travel lead management",
      "Destination management",
      "Travel requirement tracking",
      "Holiday package management",
      "Itinerary preparation",
      "Hotel information management",
      "Flight information management",
      "Activities and experiences management",
      "Travel quotation management",
      "Multi-currency quotations",
      "Supplier cost management",
      "Negotiation tracking",
      "Booking management",
      "Deposit collection tracking",
      "Payment management",
      "Visa and travel document management",
      "Travel progress tracking",
      "Post-trip follow-ups",
      "Repeat traveller management",
      "Travel revenue reporting",
    ],
  },
  {
    id: "why-travel-businesses-need-crm",
    type: "features",
    eyebrow: "Why Travel Businesses Need a CRM",
    title: "Manage the Complete Travel Sales and Booking Lifecycle",
    description:
      "Travel agencies manage connected activities before, during and after a customer's trip. A dedicated CRM provides a structured workspace for organising the complete travel sales and booking lifecycle.",
    items: [
      {
        title: "Manage Traveller Enquiries and Leads",
        description:
          "Travel bookings often begin with an enquiry about a destination, holiday package, travel dates, accommodation or activities. DigiCRM AI includes Travellers and Leads as dedicated workspace objects, with Inquiry as the first stage of its pipeline.",
      },
      {
        title: "Understand Travel Requirements",
        description:
          "Consultants need to understand customer destination preferences, trip expectations and package requirements. DigiCRM AI includes Requirement as a separate pipeline stage and Destinations as a dedicated workspace object.",
      },
      {
        title: "Prepare Travel Packages",
        description:
          "Once the travel requirement is understood, consultants can organise suitable package information. DigiCRM AI includes Packages as a dedicated workspace object and Package as a separate pipeline stage.",
      },
      {
        title: "Create Travel Itineraries",
        description:
          "An itinerary provides an organised outline of a trip, including destinations, accommodation, flights and activities. DigiCRM AI includes Itineraries as a dedicated workspace object and provides an Itinerary Drafting Agent.",
      },
      {
        title: "Prepare Quotations and Manage Negotiations",
        description:
          "After preparing a package and itinerary, travel consultants need to communicate pricing to customers. DigiCRM AI includes Quotations as a dedicated workspace object and Quote as a pipeline stage. Negotiation is a separate stage for tracking ongoing pricing and booking discussions.",
      },
      {
        title: "Coordinate Bookings and Suppliers",
        description:
          "Once a customer agrees to proceed, the travel agency needs to manage booking-related activities and coordinate with suppliers. DigiCRM AI includes Bookings and Suppliers as dedicated workspace objects.",
      },
      {
        title: "Manage Payments and Deposits",
        description:
          "Travel businesses frequently collect deposits before the trip takes place. DigiCRM AI includes Payments as a dedicated workspace object and Payment as a separate pipeline stage. It also provides a Deposit Reminder Agent and a Deposit Collection dashboard KPI.",
      },
      {
        title: "Organise Visa and Traveller Documents",
        description:
          "International travel may require passports, visas and other supporting documents. DigiCRM AI includes Visa/Documents as a dedicated workspace object for maintaining visa and traveller document-related records alongside bookings and itineraries.",
      },
      {
        title: "Manage Travel and Post-Trip Activities",
        description:
          "DigiCRM AI includes Travel and Post-Trip as separate pipeline stages, helping businesses organise progression from booking to travel and subsequent customer engagement.",
      },
    ],
  },
  {
    id: "travel-pipeline",
    type: "steps",
    eyebrow: "Travel & Hospitality Pipeline",
    title: "Nine Configured Stages from Inquiry to Post-Trip",
    description:
      "The industry pack includes nine configured pipeline stages. The pipeline is editable at the workspace level, allowing businesses to rename stages, reorder them or add their own stages through settings.",
    items: [
      {
        title: "Inquiry",
        description: "Records a new traveller enquiry or prospective booking.",
      },
      {
        title: "Requirement",
        description: "Tracks the traveller's requirements and trip preferences.",
      },
      {
        title: "Package",
        description: "Tracks package-related activities.",
      },
      {
        title: "Quote",
        description: "Tracks quotation preparation and progress.",
      },
      {
        title: "Negotiation",
        description: "Tracks pricing discussions and customer negotiations.",
      },
      {
        title: "Booking",
        description: "Tracks travel booking progress.",
      },
      {
        title: "Payment",
        description: "Tracks payment-related activities.",
      },
      {
        title: "Travel",
        description: "Identifies bookings that have progressed to the travel stage.",
      },
      {
        title: "Post-Trip",
        description: "Tracks activities after the trip.",
      },
    ],
    paragraphs: [
      "This allows travel agencies and tour operators to adapt the pipeline to their booking processes and service requirements.",
    ],
  },
  {
    id: "workspace-objects",
    type: "features",
    eyebrow: "Travel CRM Workspace",
    title: "Thirteen Dedicated Workspace Objects",
    description:
      "The industry pack includes thirteen dedicated workspace objects for managing traveller relationships, travel planning, accommodation, flights, activities, quotations, suppliers, bookings and payments.",
    items: [
      {
        title: "Travellers",
        description: "Maintains traveller and customer-related records.",
      },
      {
        title: "Leads",
        description: "Organises prospective customer enquiries.",
      },
      {
        title: "Destinations",
        description: "Maintains destination-related information.",
      },
      {
        title: "Packages",
        description: "Organises travel package records.",
      },
      {
        title: "Itineraries",
        description: "Maintains trip itinerary information.",
      },
      {
        title: "Hotels",
        description: "Organises hotel-related records.",
      },
      {
        title: "Flights",
        description: "Maintains flight-related information.",
      },
      {
        title: "Activities",
        description: "Organises activities and experience-related records.",
      },
      {
        title: "Quotations",
        description: "Maintains travel quotation records.",
      },
      {
        title: "Bookings",
        description: "Organises travel booking information.",
      },
      {
        title: "Suppliers",
        description: "Maintains supplier-related records.",
      },
      {
        title: "Payments",
        description: "Organises payment-related information.",
      },
      {
        title: "Visa/Documents",
        description: "Maintains visa and traveller document-related records.",
      },
    ],
  },
  {
    id: "traveller-destination-management",
    type: "text",
    eyebrow: "Traveller and Destination Management",
    title: "Organise Traveller Information and Destination Preferences",
    description:
      "Understanding the traveller and their destination preferences is an important part of travel sales. Agencies may handle enquiries for multiple destinations and different types of travel packages.",
    paragraphs: [
      "DigiCRM AI includes Travellers, Leads and Destinations as dedicated workspace objects, alongside Inquiry and Requirement as separate pipeline stages.",
      "This creates a structured environment for managing customer enquiries and travel requirements.",
    ],
  },
  {
    id: "packages-itineraries",
    type: "features",
    eyebrow: "Travel Planning",
    title: "Manage Travel Packages and Itineraries",
    description:
      "Travel packages and itineraries are central to the services offered by travel agencies and tour operators. A package brings together the travel offering, while an itinerary organises the planned trip.",
    items: [
      {
        title: "Package Management",
        description:
          "The Packages object provides a dedicated place for maintaining travel package records. The Package stage in the pipeline helps teams track package-related opportunities as they progress towards quotation and booking.",
      },
      {
        title: "Itinerary Management",
        description:
          "The Itineraries object provides a dedicated place for organising trip plans. Itinerary information can be maintained alongside destinations, hotels, flights and activities.",
      },
      {
        title: "Itinerary Drafting Agent",
        description:
          "The Itinerary Drafting Agent is one of the two AI agents included in the Travel & Hospitality industry pack. It supports itinerary drafting workflows for travel consultants preparing trip plans as part of the package and quotation process.",
      },
    ],
    paragraphs: [
      "The exact itinerary inputs, destination information, activity recommendations, supplier data and output format depend on the configured implementation.",
      "The agent should not automatically be interpreted as having access to live flight schedules, hotel availability, real-time travel restrictions or confirmed supplier inventory unless those data sources and integrations are specifically configured.",
    ],
  },
  {
    id: "hotel-flight-activities",
    type: "features",
    eyebrow: "Travel Components",
    title: "Manage Hotels, Flights and Activities",
    description:
      "Travel packages can involve several components, including accommodation, flights and activities. DigiCRM AI includes three dedicated workspace objects for organising these components.",
    items: [
      {
        title: "Hotel Management",
        description:
          "The Hotels object provides a dedicated place for maintaining hotel-related records. Travel businesses can organise hotel information alongside packages, itineraries, quotations and bookings.",
      },
      {
        title: "Flight Management",
        description:
          "The Flights object provides a dedicated place for maintaining flight-related information. Flight records can be organised alongside destinations, travellers and itineraries.",
      },
      {
        title: "Activities Management",
        description:
          "The Activities object provides a structured place for maintaining activity and experience-related records associated with a travel package or itinerary.",
      },
    ],
    paragraphs: [
      "These objects provide a structured environment for maintaining travel component information. They do not by themselves establish direct airline reservation system integrations, live hotel availability, automatic ticket issuance or real-time activity inventory.",
    ],
  },
  {
    id: "quotations-pricing",
    type: "features",
    eyebrow: "Travel Quotations and Pricing",
    title: "Prepare Multi-Currency Quotations and Organise Supplier Costs",
    description:
      "Quotation preparation is an important part of travel sales. Travel agencies need to communicate package pricing and account for supplier costs when preparing quotations for customers.",
    items: [
      {
        title: "Quotation Management",
        description:
          "DigiCRM AI includes Quotations as a dedicated workspace object and Quote as a pipeline stage.",
      },
      {
        title: "Multi-currency Quotations",
        description:
          "The platform explicitly confirms that quotations support multiple currencies and supplier costs. This is particularly relevant to travel agencies handling international bookings, overseas accommodation and suppliers operating in different currencies.",
      },
      {
        title: "Supplier Cost Management",
        description:
          "Supplier costs are supported within the quotation process, providing a way to account for supplier-related costs when organising travel quotations.",
      },
      {
        title: "Negotiation Management",
        description:
          "Negotiation is a separate stage in the Travel & Hospitality pipeline. This allows consultants to track quotations that have progressed into pricing discussions and customer negotiations.",
      },
    ],
    paragraphs: [
      "The exact exchange-rate source, currency conversion methodology, markup rules, taxes, commission calculations and supplier cost update process depend on the configured implementation.",
    ],
  },
  {
    id: "booking-supplier-management",
    type: "features",
    eyebrow: "Booking and Supplier Management",
    title: "Organise Travel Bookings and Supplier Records",
    description:
      "Once a customer agrees to a travel package, the agency needs to manage the booking and coordinate the relevant suppliers.",
    items: [
      {
        title: "Booking Management",
        description:
          "The Bookings object provides a structured place for maintaining travel booking records. The Booking stage in the configured pipeline helps businesses track opportunities that have progressed from quotation and negotiation towards confirmation.",
      },
      {
        title: "Supplier Management",
        description:
          "The Suppliers object provides a dedicated place for organising supplier-related records. This is relevant to travel agencies that coordinate services involving hotels, flights and other travel components.",
      },
    ],
    paragraphs: [
      "The platform supports supplier bookings as part of its Travel & Hospitality positioning. The exact supplier communication process, booking confirmation mechanism, reservation system integrations and availability synchronisation depend on the configured implementation.",
    ],
  },
  {
    id: "payments-deposits",
    type: "features",
    eyebrow: "Payment and Deposit Collection",
    title: "Track Travel Payments and Deposit Reminders",
    description:
      "Travel agencies often collect an advance deposit before a trip takes place. Deposit collection is important for managing booking commitments and monitoring outstanding customer payments.",
    items: [
      {
        title: "Payment Management",
        description:
          "DigiCRM AI includes Payments as a dedicated workspace object and Payment as a separate pipeline stage.",
      },
      {
        title: "Deposit Reminder Agent",
        description:
          "The Deposit Reminder Agent is one of the two AI agents included in the Travel & Hospitality industry pack. It supports deposit reminder workflows for follow-ups on deposits associated with customer bookings.",
      },
      {
        title: "Deposit Collection KPI",
        description:
          "Deposit Collection is one of the four dashboard KPIs. It provides visibility into deposit collection performance and helps travel business owners and operations teams monitor deposit-related activities across their bookings.",
      },
    ],
    paragraphs: [
      "The exact reminder schedule, triggering conditions, communication channels and follow-up actions depend on the configured implementation.",
      "The exact calculation, reporting period and treatment of partial or outstanding deposits depend on the configured dashboard.",
      "Payment records and deposit reminders should not be interpreted as automatic payment processing, bank reconciliation or guaranteed collection unless those capabilities are separately configured.",
    ],
  },
  {
    id: "visa-documents",
    type: "text",
    eyebrow: "Visa and Traveller Documents",
    title: "Organise Visa and Travel Document Records",
    description:
      "Travel businesses need to organise documents associated with travellers and their bookings. International travel may involve visa-related documentation and other supporting records.",
    paragraphs: [
      "DigiCRM AI includes Visa/Documents as a dedicated workspace object. This provides a structured place for maintaining visa and traveller document-related information alongside travel packages, itineraries and bookings.",
      "The exact supported document types, visa eligibility checks, application submission process, embassy integrations and document verification rules depend on the configured implementation.",
    ],
  },
  {
    id: "travel-post-trip",
    type: "features",
    eyebrow: "Travel and Post-Trip Management",
    title: "Track Travel Progress and Post-Trip Engagement",
    description:
      "The Travel & Hospitality pipeline includes separate Travel and Post-Trip stages. These stages help businesses maintain visibility into bookings that have progressed from payment towards travel and subsequent customer engagement.",
    items: [
      {
        title: "Travel Stage",
        description:
          "The Travel stage provides a dedicated point in the pipeline for tracking bookings that have progressed to the travel phase. It helps travel businesses distinguish bookings still being processed from those associated with ongoing travel.",
      },
      {
        title: "Post-Trip Stage",
        description:
          "The Post-Trip stage provides a structured step for activities after the trip. This is relevant to businesses that want to maintain customer relationships after travel and identify opportunities for repeat bookings.",
      },
      {
        title: "Repeat Travellers KPI",
        description:
          "Repeat Travellers is one of the four dashboard KPIs. It provides visibility into customers who return for additional travel bookings and helps travel agencies monitor customer retention and repeat business.",
      },
    ],
  },
  {
    id: "dashboard-kpis",
    type: "features",
    eyebrow: "Travel Analytics",
    title: "Travel & Hospitality CRM Dashboard and KPIs",
    description:
      "DigiCRM AI includes four industry-specific dashboard KPIs for travel and hospitality businesses.",
    items: [
      {
        title: "Quote Conversion",
        description:
          "Tracks the conversion of quotations into successful bookings. It helps travel agencies understand how effectively quotations turn into bookings and provides visibility into the progression from quotation and negotiation to confirmed travel business.",
      },
      {
        title: "Average Trip Value",
        description:
          "Measures the average value associated with trips. It helps businesses review the commercial value of their travel bookings.",
      },
      {
        title: "Deposit Collection",
        description:
          "Provides visibility into deposit-related collection performance and helps businesses monitor deposits associated with travel bookings.",
      },
      {
        title: "Repeat Travellers",
        description:
          "Tracks repeat customer activity. It helps travel businesses understand how effectively they retain customers and generate additional bookings.",
      },
    ],
    paragraphs: [
      "The exact calculations, reporting periods and data sources for these KPIs depend on dashboard configuration.",
    ],
  },
  {
    id: "client-portal",
    type: "features",
    eyebrow: "Client Portal",
    title: "Client Portal for Travel & Hospitality Businesses",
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
      "For travel businesses, these capabilities can support customer interactions involving traveller documents, booking approvals, invoices and payment-related records.",
      "This complements the Visa/Documents and Payments objects included in the Travel & Hospitality workspace.",
      "The exact portal access, document requirements, approval steps and payment-related functionality depend on the organisation's configuration.",
    ],
  },
  {
    id: "platform-products",
    type: "features",
    eyebrow: "Connected Platform",
    title: "How the Full DigiCRM AI Platform Supports Travel & Hospitality Businesses",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. Travel agencies and hospitality businesses can therefore use the wider product ecosystem alongside their industry-specific workspace.",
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
      "Together, these products provide a broader environment for managing customer relationships, travel sales, service, AI assistance and workflow automation.",
      "The specific capabilities available depend on the products, integrations and workflows configured for the travel business.",
    ],
  },
  {
    id: "user-groups",
    type: "features",
    eyebrow: "Who Can Use It",
    title: "Who Can Use a Travel & Hospitality CRM?",
    description:
      "DigiCRM AI's Travel & Hospitality industry pack identifies three primary user groups.",
    items: [
      {
        title: "Travel Consultants",
        description:
          "Travel consultants manage customer enquiries, understand travel requirements, prepare packages, draft itineraries, create quotations and coordinate bookings. The workspace provides dedicated objects for travellers, destinations, packages, itineraries, hotels, flights, activities and quotations. The Itinerary Drafting Agent also supports configured itinerary preparation workflows.",
      },
      {
        title: "Operations Teams",
        description:
          "Travel operations teams coordinate supplier bookings, travel documents, payments and trip-related activities. The workspace includes Suppliers, Bookings, Payments and Visa/Documents as dedicated objects, along with Booking, Payment, Travel and Post-Trip pipeline stages.",
      },
      {
        title: "Business Owners",
        description:
          "Travel business owners need visibility into quotation conversion, trip value, deposit collection and customer retention. The dashboard provides Quote Conversion, Average Trip Value, Deposit Collection and Repeat Travellers KPIs.",
      },
    ],
  },
  {
    id: "business-types",
    type: "features",
    eyebrow: "Business Types",
    title: "Types of Travel & Hospitality Businesses That Can Benefit from CRM Software",
    description:
      "A dedicated Travel & Hospitality CRM can support businesses that manage customer enquiries, holiday packages, itineraries, quotations, supplier bookings, payments and traveller documents.",
    items: [
      {
        title: "Travel Agencies",
        description:
          "Travel agencies handle enquiries for domestic and international trips, prepare packages and quotations, coordinate bookings and manage customer documents. A Travel & Hospitality CRM provides a structured workspace for organising these activities.",
      },
      {
        title: "Tour Operators",
        description:
          "Tour operators manage travel packages, itineraries, destinations, activities and supplier relationships. A dedicated CRM helps organise package information and track bookings through the travel lifecycle.",
      },
      {
        title: "Holiday Package Providers",
        description:
          "Businesses selling customised holiday packages need to manage customer requirements, itinerary preparation, quotations, negotiations and bookings. The Packages and Itineraries objects support these activities within one workspace.",
      },
      {
        title: "International Travel Consultants",
        description:
          "Businesses arranging international trips need to manage multi-currency quotations, supplier costs and traveller documents. DigiCRM AI supports multi-currency quotations and supplier costs, alongside a dedicated Visa/Documents object.",
      },
      {
        title: "Corporate Travel Management Companies",
        description:
          "Corporate travel providers coordinate travel requirements and bookings for business customers. A CRM can help organise traveller information, quotations, suppliers, payments and trip-related records.",
      },
      {
        title: "Group Travel Organisers",
        description:
          "Businesses managing group travel need to coordinate traveller information, destinations, packages, itineraries and bookings. A dedicated travel CRM provides a centralised environment for maintaining these records.",
      },
      {
        title: "Travel and Hospitality Service Providers",
        description:
          "Businesses offering travel-related services can use a CRM to manage customer enquiries, quotations, bookings, supplier records and post-trip engagement.",
      },
    ],
  },
  {
    id: "benefits",
    type: "benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Travel & Hospitality Businesses",
    description:
      "Connect traveller enquiries, requirements, packages, itineraries, quotations, supplier bookings, payments and post-trip engagement.",
    items: [
      {
        title: "Centralised traveller management",
        description: "Maintain traveller information and customer records within one workspace.",
      },
      {
        title: "Lead management",
        description: "Organise travel enquiries and prospective bookings.",
      },
      {
        title: "Requirement tracking",
        description: "Track customer travel requirements through a dedicated pipeline stage.",
      },
      {
        title: "Destination management",
        description: "Maintain destination-related information.",
      },
      {
        title: "Package management",
        description: "Organise travel packages through a dedicated workspace object.",
      },
      {
        title: "Itinerary management",
        description: "Maintain trip plans and itinerary records.",
      },
      {
        title: "AI-assisted itinerary drafting",
        description: "Use the Itinerary Drafting Agent for configured itinerary workflows.",
      },
      {
        title: "Hotel management",
        description: "Organise hotel-related records.",
      },
      {
        title: "Flight management",
        description: "Maintain flight-related information.",
      },
      {
        title: "Activity management",
        description: "Organise activities and experiences associated with travel.",
      },
      {
        title: "Quotation management",
        description: "Track travel quotations through a dedicated workspace object.",
      },
      {
        title: "Multi-currency quotations",
        description: "Prepare quotations that support multiple currencies and supplier costs.",
      },
      {
        title: "Supplier cost visibility",
        description: "Organise supplier costs as part of quotation activities.",
      },
      {
        title: "Negotiation tracking",
        description: "Monitor customer pricing discussions.",
      },
      {
        title: "Booking management",
        description: "Maintain travel booking records.",
      },
      {
        title: "Supplier management",
        description: "Organise supplier-related information.",
      },
      {
        title: "Deposit reminder support",
        description: "Use the Deposit Reminder Agent for configured deposit follow-ups.",
      },
      {
        title: "Deposit collection monitoring",
        description: "Review Deposit Collection through the dashboard.",
      },
      {
        title: "Visa and document management",
        description: "Maintain visa and traveller document-related records.",
      },
      {
        title: "Travel progress tracking",
        description: "Monitor the Travel stage in the configured pipeline.",
      },
      {
        title: "Post-trip management",
        description: "Organise post-trip activities and customer engagement.",
      },
      {
        title: "Repeat traveller monitoring",
        description: "Track repeat customer activity.",
      },
      {
        title: "Configurable pipeline",
        description: "Rename, reorder or add stages according to business requirements.",
      },
      {
        title: "Connected platform capabilities",
        description: "Use the wider DigiCRM AI product suite alongside the Travel & Hospitality workspace.",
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
        question: "What is a Travel & Hospitality CRM?",
        answer:
          "A Travel & Hospitality CRM is software that helps travel agencies and hospitality businesses manage travellers, enquiries, destinations, packages, itineraries, quotations, hotels, flights, activities, bookings, suppliers, payments and travel documents.",
      },
      {
        question: "What is DigiCRM AI's Travel & Hospitality CRM?",
        answer:
          "DigiCRM AI's Travel & Hospitality CRM is an industry-specific workspace designed to manage travel enquiries, packages, itineraries, multi-currency quotations, supplier bookings, deposits, traveller documents and post-trip activities.",
      },
      {
        question: "Which stages are included in DigiCRM AI's Travel & Hospitality pipeline?",
        answer:
          "The configured pipeline includes Inquiry, Requirement, Package, Quote, Negotiation, Booking, Payment, Travel and Post-Trip.",
      },
      {
        question: "Can travel agencies customise their CRM pipeline?",
        answer:
          "Yes. The Travel & Hospitality pipeline is editable per workspace. Businesses can rename stages, reorder them or add their own stages through settings.",
      },
      {
        question: "Which workspace objects are available in the Travel & Hospitality industry pack?",
        answer:
          "The thirteen workspace objects are Travellers, Leads, Destinations, Packages, Itineraries, Hotels, Flights, Activities, Quotations, Bookings, Suppliers, Payments and Visa/Documents.",
      },
      {
        question: "Does DigiCRM AI support travel package management?",
        answer:
          "Yes. Packages is included as a dedicated workspace object, and Package is a separate stage in the configured pipeline.",
      },
      {
        question: "Can travel consultants manage itineraries through DigiCRM AI?",
        answer:
          "Yes. Itineraries is included as a dedicated workspace object, and the platform provides an Itinerary Drafting Agent for itinerary drafting workflows.",
      },
      {
        question: "What is the Itinerary Drafting Agent?",
        answer:
          "The Itinerary Drafting Agent is an AI agent included in the Travel & Hospitality industry pack. It supports itinerary drafting, with exact inputs and data sources depending on configuration.",
      },
      {
        question: "Does DigiCRM AI support hotel and flight records?",
        answer:
          "Yes. Hotels and Flights are included as dedicated workspace objects for organising hotel-related and flight-related information.",
      },
      {
        question: "Can travel agencies manage activities and experiences?",
        answer:
          "Yes. Activities is included as a dedicated workspace object for maintaining activity and experience-related records.",
      },
      {
        question: "Does DigiCRM AI support multi-currency quotations?",
        answer:
          "Yes. The platform explicitly confirms that quotations support multiple currencies and supplier costs.",
      },
      {
        question: "Can travel agencies manage supplier costs?",
        answer:
          "Yes. Supplier costs are supported within the quotation process, allowing businesses to organise supplier-related costs alongside customer quotations.",
      },
      {
        question: "Does DigiCRM AI support supplier and booking management?",
        answer:
          "Yes. Suppliers and Bookings are included as dedicated workspace objects, while Booking is a separate stage in the Travel & Hospitality pipeline.",
      },
      {
        question: "What is the Deposit Reminder Agent?",
        answer:
          "The Deposit Reminder Agent is an AI agent included in the Travel & Hospitality industry pack. It supports deposit reminder workflows, with exact schedules and communication channels depending on configuration.",
      },
      {
        question: "Does DigiCRM AI support payment and deposit tracking?",
        answer:
          "Yes. Payments is included as a dedicated workspace object, Payment is a pipeline stage and Deposit Collection is one of the dashboard KPIs.",
      },
      {
        question: "Can travel businesses maintain visa and traveller documents?",
        answer:
          "Yes. Visa/Documents is included as a dedicated workspace object for maintaining visa and traveller document-related records.",
      },
      {
        question: "What happens during the Post-Trip stage?",
        answer:
          "The Post-Trip stage provides a structured place for managing activities after a trip, helping businesses maintain customer relationships and identify repeat booking opportunities.",
      },
      {
        question: "Which KPIs are available in the Travel & Hospitality dashboard?",
        answer:
          "The four listed KPIs are Quote Conversion, Average Trip Value, Deposit Collection and Repeat Travellers.",
      },
      {
        question: "Who is DigiCRM AI's Travel & Hospitality CRM designed for?",
        answer:
          "The industry pack is built for Travel Consultants, Operations teams and Business Owners.",
      },
      {
        question: "Does the Travel & Hospitality industry pack include the full DigiCRM AI platform?",
        answer:
          "Yes. Every industry pack inherits the full platform, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function TravelHospitalityContent() {
  return <ProductContentRenderer sections={sections} />;
}
