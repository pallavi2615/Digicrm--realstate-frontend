
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    id: "overview",
    type: "text",
    eyebrow: "Manufacturing CRM",
    title: "Manage Dealers, RFQs, Technical Quotations, Production and Dispatch",
    description:
      "A centralised CRM for managing dealer networks, RFQ-driven sales, technical quotations, production handoffs, dispatch, warranties and collections.",
    paragraphs: [
      "A Manufacturing CRM (Customer Relationship Management) helps manufacturers manage dealers, distributors, sales enquiries, requests for quotations (RFQs), technical quotations, orders, production handoffs, dispatch, warranties and collections through a centralised platform. It connects sales activities with manufacturing-related workflows, giving businesses better visibility into the customer journey from the initial enquiry to order fulfilment and post-sales service.",
      "DigiCRM AI provides an industry-specific Manufacturing CRM designed for manufacturers managing dealer and distributor networks alongside RFQ-driven sales. The workspace connects enquiries, technical quotation activities, production handoffs, dispatch, warranty and collections within one operational environment.",
      "The Manufacturing industry pack includes a configured sales pipeline covering Enquiry, RFQ, Sample, Quote, Negotiation, PO, Production, Dispatched and Collected. It also includes dedicated workspace objects for leads, dealers, distributors, products, RFQs, quotations, orders, production, dispatch, service, warranty and collections.",
      "With AI agents for RFQ drafting and dealer coverage, the platform supports sales and channel management activities. Its dashboards provide visibility into quote win rate, dealer productivity, order-to-dispatch performance and receivable days.",
    ],
  },
  {
    id: "what-is-manufacturing-crm",
    type: "text",
    eyebrow: "Manufacturing CRM Basics",
    title: "What Is a Manufacturing CRM?",
    description:
      "Understand how manufacturing CRM software connects customer relationships, technical sales cycles, quotations, orders and post-sales activities.",
    paragraphs: [
      "A Manufacturing CRM is software that helps manufacturers manage customer relationships, dealer networks, sales enquiries, quotations, orders and post-sales interactions.",
      "Manufacturing sales often involve longer and more technical buying cycles than straightforward retail transactions. Customers may submit an RFQ, request product samples, review technical specifications, compare quotations, negotiate commercial terms and issue a purchase order before production begins.",
      "Manufacturers also need to coordinate sales activities with production handoffs, dispatch, warranty and collections.",
      "A dedicated Manufacturing CRM provides a structured environment for managing these stages.",
    ],
    items: [
      "Lead and enquiry management",
      "Dealer and distributor management",
      "Product information management",
      "Request for Quotation (RFQ) management",
      "Technical quotation management",
      "Sample-stage tracking",
      "Commercial negotiation tracking",
      "Purchase order management",
      "Production handoff tracking",
      "Dispatch management",
      "Service and warranty records",
      "Collections management",
      "Dealer performance monitoring",
      "Quotation conversion reporting",
      "Order-to-dispatch monitoring",
      "Receivable tracking",
      "ERP data exchange through configured integrations",
    ],
  },
  {
    id: "why-manufacturing-needs-crm",
    type: "features",
    eyebrow: "Why Manufacturing Businesses Need a CRM",
    title: "Connect Complex Sales Cycles with Manufacturing Workflows",
    description:
      "A dedicated Manufacturing CRM brings important commercial and operational records together.",
    items: [
      {
        title: "Manage Dealers and Distributors",
        description:
          "Many manufacturers depend on dealer and distributor networks to reach customers across different markets. Businesses need to maintain partner information, track sales performance and manage channel relationships. DigiCRM AI includes dedicated workspace objects for Leads, Dealers and Distributors. It also includes a Dealer Coverage Agent and Dealer Productivity reporting to support channel-related workflows and performance monitoring.",
      },
      {
        title: "Manage Requests for Quotations (RFQs)",
        description:
          "An RFQ is a formal request from a prospective customer or buyer seeking pricing and commercial details for specific products or requirements. Manufacturing sales teams often need to review customer requirements before preparing a quotation. DigiCRM AI includes RFQ as a dedicated workspace object and a configured RFQ stage in the manufacturing pipeline. The platform also provides an RFQ Drafting Agent to support RFQ-related drafting activities.",
      },
      {
        title: "Organise Technical Quotations",
        description:
          "Manufacturing quotations may involve product specifications, pricing, quantities and technical requirements. These details need to be organised before commercial negotiations progress. DigiCRM AI includes Quotations as a dedicated workspace object and Quote as a pipeline stage, allowing businesses to maintain quotation-related records alongside enquiries, RFQs and orders.",
      },
      {
        title: "Track Samples and Negotiations",
        description:
          "Customers may request samples before finalising an order. They may also negotiate pricing and other commercial terms after reviewing a quotation. The Manufacturing CRM pipeline includes dedicated Sample and Negotiation stages, helping sales teams maintain visibility into opportunities requiring sample-related activity or commercial discussion.",
      },
      {
        title: "Connect Sales with Production Handoffs",
        description:
          "After a customer issues a purchase order, the opportunity progresses towards production. DigiCRM AI includes Production as a dedicated workspace object and a Production stage in its configured pipeline. The platform also positions production handoff as part of its manufacturing workflow.",
      },
      {
        title: "Manage Dispatch and Collections",
        description:
          "Manufacturing operations do not end when production is completed. Businesses also need to manage dispatch and monitor payments associated with completed orders. DigiCRM AI includes Dispatch and Collections as dedicated workspace objects. Its pipeline includes Dispatched and Collected stages, providing visibility into these parts of the customer journey.",
      },
      {
        title: "Organise Service and Warranty Activities",
        description:
          "Post-sales service and warranty management are important for manufacturers selling equipment, machinery, industrial products and other goods that may require ongoing support. The Manufacturing industry pack includes Service and Warranty as dedicated workspace objects, allowing businesses to maintain related records alongside customer, product and order information.",
      },
    ],
  },
  {
    id: "manufacturing-pipeline",
    type: "steps",
    eyebrow: "Manufacturing Sales Pipeline",
    title: "Track the Customer Journey from Enquiry to Collection",
    description:
      "The Manufacturing industry pack includes a configured pipeline covering the customer journey from initial enquiry to collection. The pipeline is editable at the workspace level: businesses can rename stages, reorder them or add new stages through settings.",
    items: [
      {
        title: "Enquiry",
        description: "Records an initial customer enquiry or sales opportunity.",
      },
      {
        title: "RFQ",
        description: "Tracks the request for quotation stage.",
      },
      {
        title: "Sample",
        description: "Tracks opportunities involving sample-related activity.",
      },
      {
        title: "Quote",
        description: "Tracks the quotation stage.",
      },
      {
        title: "Negotiation",
        description:
          "Identifies opportunities progressing through commercial negotiations.",
      },
      {
        title: "PO",
        description: "Tracks the purchase order stage.",
      },
      {
        title: "Production",
        description:
          "Tracks the production stage after the purchase order.",
      },
      {
        title: "Dispatched",
        description: "Identifies orders that have reached dispatch.",
      },
      {
        title: "Collected",
        description: "Tracks the collection stage.",
      },
    ],
  },
  {
    id: "workspace-objects",
    type: "features",
    eyebrow: "Manufacturing Workspace",
    title: "Twelve Dedicated Workspace Objects",
    description:
      "The Manufacturing industry pack includes twelve workspace objects for managing customer relationships and manufacturing-related commercial activities.",
    items: [
      {
        title: "Leads",
        description: "Maintain lead and enquiry-related records.",
      },
      {
        title: "Dealers",
        description: "Organise dealer information.",
      },
      {
        title: "Distributors",
        description: "Maintain distributor-related records.",
      },
      {
        title: "Products",
        description: "Organise product information.",
      },
      {
        title: "RFQ",
        description: "Maintain request-for-quotation records.",
      },
      {
        title: "Quotations",
        description: "Organise quotation-related records.",
      },
      {
        title: "Orders",
        description: "Maintain customer order records.",
      },
      {
        title: "Production",
        description: "Organise production-related records.",
      },
      {
        title: "Dispatch",
        description: "Maintain dispatch-related records.",
      },
      {
        title: "Service",
        description: "Organise service-related records.",
      },
      {
        title: "Warranty",
        description: "Maintain warranty-related records.",
      },
      {
        title: "Collections",
        description: "Organise collection-related records.",
      },
    ],
  },
  {
    id: "rfq-quotations",
    type: "features",
    eyebrow: "RFQ and Quotation Management",
    title: "Manage RFQs and Technical Quotations",
    description:
      "RFQ-driven selling is a central part of DigiCRM AI's Manufacturing industry pack.",
    items: [
      {
        title: "RFQ Workspace Object",
        description:
          "Manufacturers can maintain request-for-quotation records in a dedicated workspace object.",
      },
      {
        title: "RFQ Pipeline Stage",
        description:
          "The configured manufacturing sales pipeline includes an RFQ stage for tracking quotation requests.",
      },
      {
        title: "Quotations Workspace Object",
        description:
          "Quotation-related records can be maintained alongside enquiries, RFQs and orders.",
      },
      {
        title: "Quote Pipeline Stage",
        description:
          "The Quote stage provides visibility into opportunities progressing through the quotation process.",
      },
      {
        title: "RFQ Drafting Agent",
        description:
          "The RFQ Drafting Agent supports RFQ-related drafting activities within the Manufacturing workspace. It is particularly relevant to manufacturers handling enquiry and quotation processes involving detailed customer requirements. The exact information used for drafting, document formats, review steps and approval permissions depend on the organisation's configuration.",
      },
    ],
    paragraphs: [
      "The RFQ Drafting Agent should be understood as a drafting support capability, not as an independent technical authority that verifies engineering specifications or guarantees quotation accuracy.",
      "These capabilities provide a structured environment for managing quotation-related activities.",
    ],
  },
  {
    id: "dealer-management",
    type: "features",
    eyebrow: "Dealer and Distributor Management",
    title: "Monitor Channel Coverage and Dealer Performance",
    description:
      "Manufacturers often rely on channel partners to expand their market reach and generate sales across different territories.",
    items: [
      {
        title: "Dealer Records",
        description:
          "Maintain dealer information through a dedicated Dealers workspace object.",
      },
      {
        title: "Distributor Records",
        description:
          "Organise distributor information alongside customer and order records.",
      },
      {
        title: "Dealer Coverage Agent",
        description:
          "Supports dealer coverage-related workflows within the Manufacturing industry pack. Its specific coverage criteria, triggers and actions depend on the configured workflow.",
      },
      {
        title: "Dealer Productivity",
        description:
          "Dealer Productivity is one of the four dashboard KPIs. It provides visibility into dealer performance according to the organisation's configured reporting definition.",
      },
    ],
    paragraphs: [
      "Together, dealer records, distributor records and dealer productivity reporting provide a structured foundation for channel management.",
    ],
  },
  {
    id: "production-dispatch",
    type: "text",
    eyebrow: "Production and Dispatch",
    title: "Connect Purchase Orders with Production Handoffs and Dispatch",
    description:
      "Maintain visibility into the transition from commercial agreement to production and dispatch-related records.",
    paragraphs: [
      "Manufacturing sales processes extend beyond quotation approval and purchase order receipt. Once a purchase order is received, the opportunity progresses into production and eventually dispatch.",
      "DigiCRM AI's configured manufacturing pipeline includes PO, Production and Dispatched stages.",
      "Production and Dispatch are also included as dedicated workspace objects. This connects commercial opportunity tracking with production and dispatch-related records.",
      "The exact production planning process, manufacturing execution functionality, inventory controls and dispatch operations depend on the organisation's wider systems and configuration.",
      "The Manufacturing CRM workspace should not automatically be treated as a replacement for a full ERP or manufacturing execution system.",
    ],
  },
  {
    id: "service-warranty",
    type: "text",
    eyebrow: "After-Sales Management",
    title: "Service and Warranty Management",
    description:
      "Organise post-sales service and warranty information alongside customer, product and order records.",
    paragraphs: [
      "Customer relationships continue after products are dispatched. Manufacturers may need to maintain service records and warranty-related information as part of their post-sales operations.",
      "DigiCRM AI includes Service and Warranty as dedicated workspace objects. These objects allow businesses to organise service- and warranty-related information within the manufacturing environment, alongside customers, products and orders.",
      "The wider DigiCRM AI platform also includes DigiService for customer support workflows, ticket management, SLA policies, escalations and macros.",
      "The exact warranty rules, claim validation process, repair workflows and service integrations depend on the organisation's configuration.",
    ],
  },
  {
    id: "collections-receivables",
    type: "features",
    eyebrow: "Collections and Receivables",
    title: "Monitor Collections and Receivable Days",
    description:
      "Maintain visibility into payment-related records and the time taken to collect receivables.",
    items: [
      {
        title: "Collections Workspace Object",
        description:
          "Maintain collection-related information within the Manufacturing workspace.",
      },
      {
        title: "Collected Pipeline Stage",
        description:
          "Track opportunities that have reached the collection stage.",
      },
      {
        title: "Receivable Days",
        description:
          "Receivable Days measures the time associated with collecting payments from customers, based on the configured reporting definition. It helps businesses review collection performance and monitor the time taken for receivables to be collected. The precise calculation and reporting period depend on dashboard configuration.",
      },
    ],
  },
  {
    id: "dashboard-kpis",
    type: "features",
    eyebrow: "Manufacturing Analytics",
    title: "Manufacturing Dashboard and KPIs",
    description:
      "DigiCRM AI includes four industry-specific dashboard KPIs for manufacturing businesses.",
    items: [
      {
        title: "Quote Win Rate",
        description:
          "Measures how effectively quotations convert into won business. It helps manufacturers understand quotation performance and sales conversion across the manufacturing pipeline.",
      },
      {
        title: "Dealer Productivity",
        description:
          "Provides visibility into dealer performance and helps manufacturers review the contribution of dealers within their distribution network.",
      },
      {
        title: "Order-to-Dispatch",
        description:
          "Tracks the time or progress between order and dispatch. It provides visibility into an important part of the manufacturing order lifecycle.",
      },
      {
        title: "Receivable Days",
        description:
          "Measures the time associated with collecting receivables. It helps manufacturers monitor collection timing and review how long outstanding receivables take to be collected.",
      },
    ],
    paragraphs: [
      "The exact formulas, filters and reporting periods for these KPIs depend on dashboard configuration.",
    ],
  },
  {
    id: "erp-integration",
    type: "text",
    eyebrow: "ERP Integration",
    title: "Connect Orders and Dispatch with ERP Systems",
    description:
      "Use configured webhook and CSV bridges to exchange order and dispatch information with an ERP.",
    paragraphs: [
      "Manufacturing businesses often use ERP systems to manage business operations and maintain information related to orders and dispatch.",
      "DigiCRM AI specifically addresses ERP integration through webhook and CSV bridges that sync orders and dispatch with an ERP.",
      "This provides a way to exchange relevant order and dispatch information between DigiCRM AI and an ERP system.",
      "The integration method is based on configured webhook and CSV bridges. The specific ERP compatibility, data fields, sync frequency, direction of synchronisation and error-handling process depend on the implementation.",
      "This capability should not be interpreted as a confirmed native integration with every ERP platform.",
    ],
  },
  {
    id: "ai-agents",
    type: "features",
    eyebrow: "AI for Manufacturing",
    title: "AI Agents for Manufacturing Businesses",
    description:
      "DigiCRM AI includes two AI agents specifically listed in its Manufacturing industry pack.",
    items: [
      {
        title: "RFQ Drafting Agent",
        description:
          "Supports the preparation of RFQ-related content. It is relevant to manufacturing teams that handle customer requirements and quotation requests. Its exact drafting inputs, output formats and review process depend on the configured setup.",
      },
      {
        title: "Dealer Coverage Agent",
        description:
          "Supports dealer coverage-related workflows. It is relevant to manufacturers managing dealer and distributor networks. Its exact operating logic, coverage criteria and actions depend on the organisation's configuration.",
      },
    ],
    paragraphs: [
      "The wider DigiCRM AI platform includes agents that answer using approved organisational policies and update records within configured permissions. This provides a framework for AI assistance within defined operational boundaries. The information available to agents and the records they can update depend on the approved knowledge base, workflow configuration and permissions.",
    ],
  },
  {
    id: "client-portal",
    type: "features",
    eyebrow: "Client Portal",
    title: "Client Portal for Manufacturing Businesses",
    description:
      "The wider DigiCRM AI platform includes a client portal with four core capabilities.",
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
      "For manufacturers, these capabilities provide a structured environment for relevant customer and business interactions around documents, approvals, invoices and payments. Their availability and configuration depend on the organisation's portal setup.",
    ],
  },
  {
    id: "platform-products",
    type: "features",
    eyebrow: "Connected Platform",
    title: "How the Full DigiCRM AI Platform Supports Manufacturing Operations",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. Manufacturing businesses can therefore use the wider product ecosystem alongside their industry-specific CRM workspace.",
    items: [
      {
        title: "DigiCRM",
        description:
          "Core sales CRM for leads, dealers, distributors and sales pipelines.",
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
      "Together, these products provide a broader environment for managing customer relationships, sales, service, AI assistance and workflow automation. The exact capabilities available depend on the products and workflows configured for the organisation.",
    ],
  },
  {
    id: "user-groups",
    type: "features",
    eyebrow: "Who Can Use It",
    title: "Who Can Use a Manufacturing CRM?",
    description:
      "DigiCRM AI's Manufacturing industry pack identifies three primary user groups.",
    items: [
      {
        title: "Business Development Managers",
        description:
          "Business development managers handle customer enquiries, sales opportunities, RFQs, quotations and commercial negotiations. The Manufacturing CRM provides a configured sales pipeline and dedicated workspace objects for leads, RFQs, quotations and orders.",
      },
      {
        title: "Application Engineers",
        description:
          "Application engineers may participate in customer requirement discussions, technical product evaluations and quotation-related activities. The RFQ and quotation stages provide a structured environment for managing these commercial interactions. The RFQ Drafting Agent also supports RFQ-related drafting workflows.",
      },
      {
        title: "Channel Heads",
        description:
          "Channel heads oversee dealer and distributor relationships. They need visibility into partner performance and channel coverage. DigiCRM AI includes dedicated dealer and distributor records, a Dealer Coverage Agent and Dealer Productivity reporting.",
      },
    ],
  },
  {
    id: "business-types",
    type: "features",
    eyebrow: "Business Types",
    title: "Types of Manufacturing Businesses That Can Benefit from CRM Software",
    description:
      "A Manufacturing CRM can support businesses that manage technical sales cycles, dealer networks, RFQs, quotations, orders and post-sales activities.",
    items: [
      {
        title: "Industrial Machinery Manufacturers",
        description:
          "Machinery manufacturers often manage technical enquiries, RFQs, product samples, quotations and purchase orders before production. A manufacturing CRM helps organise these sales stages.",
      },
      {
        title: "Automotive Component Manufacturers",
        description:
          "Automotive component suppliers can use a CRM to manage dealer and distributor relationships, customer enquiries, technical quotations, orders and dispatch-related records.",
      },
      {
        title: "Electrical Equipment Manufacturers",
        description:
          "Electrical equipment businesses can organise product enquiries, RFQs, quotations, commercial negotiations and production handoffs through a common workspace.",
      },
      {
        title: "Engineering Product Manufacturers",
        description:
          "Engineering product manufacturers can use a CRM to manage technical sales opportunities, quotations, orders, dealer relationships and warranty-related records.",
      },
      {
        title: "Building Equipment and Industrial Supplies Manufacturers",
        description:
          "Businesses manufacturing industrial supplies and building equipment can manage channel partners, orders, dispatch activities and collections within a structured CRM environment.",
      },
      {
        title: "B2B Manufacturing Companies",
        description:
          "Manufacturers selling directly to other businesses can use a CRM to manage longer sales cycles involving enquiries, samples, RFQs, quotations, negotiations and purchase orders.",
      },
    ],
  },
  {
    id: "benefits",
    type: "benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Manufacturing Businesses",
    description:
      "A dedicated Manufacturing CRM helps businesses connect customer relationships with sales and manufacturing-related workflows.",
    items: [
      {
        title: "Centralised lead management",
        description:
          "Maintain customer enquiries and sales opportunities within one workspace.",
      },
      {
        title: "Dealer management",
        description: "Organise dealer information and monitor dealer productivity.",
      },
      {
        title: "Distributor management",
        description:
          "Maintain distributor records alongside customer and order information.",
      },
      {
        title: "RFQ management",
        description:
          "Track requests for quotations through a dedicated workspace object and pipeline stage.",
      },
      {
        title: "RFQ drafting support",
        description:
          "Use the RFQ Drafting Agent for configured drafting workflows.",
      },
      {
        title: "Quotation management",
        description:
          "Maintain quotation-related records within the manufacturing workspace.",
      },
      {
        title: "Sample-stage tracking",
        description:
          "Monitor opportunities that require sample-related activity.",
      },
      {
        title: "Negotiation tracking",
        description:
          "Organise commercial opportunities through a dedicated negotiation stage.",
      },
      {
        title: "Purchase order tracking",
        description: "Track opportunities progressing to the PO stage.",
      },
      {
        title: "Production handoff visibility",
        description:
          "Maintain production-related records and pipeline progression.",
      },
      {
        title: "Dispatch tracking",
        description:
          "Organise dispatch records and monitor order-to-dispatch performance.",
      },
      {
        title: "Service management",
        description: "Maintain service-related information.",
      },
      {
        title: "Warranty management",
        description: "Organise warranty-related records.",
      },
      {
        title: "Collections management",
        description:
          "Maintain collection information and monitor receivable days.",
      },
      {
        title: "Dealer coverage support",
        description:
          "Use the Dealer Coverage Agent for configured coverage workflows.",
      },
      {
        title: "Sales performance monitoring",
        description:
          "Review Quote Win Rate and Dealer Productivity.",
      },
      {
        title: "ERP data exchange",
        description:
          "Use webhook and CSV bridges to sync orders and dispatch with an ERP.",
      },
      {
        title: "Configurable sales pipeline",
        description:
          "Rename, reorder or add stages according to business requirements.",
      },
      {
        title: "Connected platform capabilities",
        description:
          "Use the wider DigiCRM AI product suite alongside the Manufacturing workspace.",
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
        question: "What is a Manufacturing CRM?",
        answer:
          "A Manufacturing CRM is software that helps manufacturers manage leads, dealers, distributors, RFQs, quotations, orders, production handoffs, dispatch, service, warranty and collections. It provides a structured environment for managing customer relationships and manufacturing sales activities.",
      },
      {
        question: "What is DigiCRM AI's Manufacturing CRM?",
        answer:
          "DigiCRM AI's Manufacturing CRM is an industry-specific workspace designed for dealer and distributor management alongside RFQ-driven sales, technical quotations, production handoffs, dispatch, warranty and collections.",
      },
      {
        question: "Which stages are included in the Manufacturing pipeline?",
        answer:
          "The configured pipeline includes Enquiry, RFQ, Sample, Quote, Negotiation, PO, Production, Dispatched and Collected.",
      },
      {
        question: "Can manufacturers customise the sales pipeline?",
        answer:
          "Yes. The Manufacturing pipeline is editable at the workspace level. Businesses can rename stages, reorder them or add new stages through settings.",
      },
      {
        question: "Which workspace objects are included in the Manufacturing industry pack?",
        answer:
          "The twelve workspace objects are Leads, Dealers, Distributors, Products, RFQ, Quotations, Orders, Production, Dispatch, Service, Warranty and Collections.",
      },
      {
        question: "Does DigiCRM AI support RFQ management?",
        answer:
          "Yes. RFQ is included as a dedicated workspace object and as a stage in the manufacturing sales pipeline.",
      },
      {
        question: "What is the RFQ Drafting Agent?",
        answer:
          "The RFQ Drafting Agent is an AI agent included in the Manufacturing industry pack. It supports RFQ-related drafting activities, with its exact inputs, outputs and review process depending on configuration.",
      },
      {
        question: "Can manufacturers manage technical quotations through DigiCRM AI?",
        answer:
          "Yes. Quotations is included as a dedicated workspace object, and Quote is a stage in the configured manufacturing pipeline.",
      },
      {
        question: "Does DigiCRM AI support sample tracking?",
        answer:
          "Yes. Sample is included as a dedicated stage in the Manufacturing pipeline, allowing teams to track opportunities involving sample-related activity.",
      },
      {
        question: "Can manufacturers track purchase orders?",
        answer:
          "Yes. The configured manufacturing pipeline includes a PO stage. Orders is also included as a dedicated workspace object.",
      },
      {
        question: "Does DigiCRM AI support production handoff tracking?",
        answer:
          "Yes. Production is included as a dedicated workspace object and a pipeline stage. Production handoff is also specifically highlighted in the Manufacturing industry pack.",
      },
      {
        question: "Can businesses track dispatch activities?",
        answer:
          "Yes. Dispatch is included as a dedicated workspace object, and Dispatched is a stage in the manufacturing pipeline.",
      },
      {
        question: "Does DigiCRM AI support ERP integration?",
        answer:
          "Yes. The platform specifically confirms that webhook and CSV bridges can sync orders and dispatch with an ERP. The exact ERP compatibility and implementation depend on the integration setup.",
      },
      {
        question: "Which KPIs are available in the Manufacturing dashboard?",
        answer:
          "The four listed KPIs are Quote Win Rate, Dealer Productivity, Order-to-Dispatch and Receivable Days.",
      },
      {
        question: "Can DigiCRM AI monitor dealer performance?",
        answer:
          "Yes. Dealer Productivity is a dedicated dashboard KPI. The platform also includes Dealers as a workspace object and a Dealer Coverage Agent.",
      },
      {
        question: "What does the Dealer Coverage Agent do?",
        answer:
          "The Dealer Coverage Agent supports dealer coverage-related workflows. Its exact coverage criteria, triggers and actions depend on configuration.",
      },
      {
        question: "Does the Manufacturing CRM include service and warranty management?",
        answer:
          "Yes. Service and Warranty are included as dedicated workspace objects, allowing businesses to maintain related records within the manufacturing workspace.",
      },
      {
        question: "Can manufacturers manage collections through DigiCRM AI?",
        answer:
          "Yes. Collections is included as a dedicated workspace object, and Receivable Days is one of the manufacturing dashboard KPIs.",
      },
      {
        question: "Who is DigiCRM AI's Manufacturing CRM designed for?",
        answer:
          "The Manufacturing industry pack is built for Business Development Managers, Application Engineers and Channel Heads.",
      },
      {
        question: "Does the Manufacturing industry pack include the full DigiCRM AI platform?",
        answer:
          "Yes. Every industry pack inherits the full platform, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function ManufacturingContent() {
  return <ProductContentRenderer sections={sections} />;
}
