
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    id: "overview",
    type: "text",
    eyebrow: "Distribution CRM",
    title: "Manage Dealers, Territories, Inventory, Credit and Collections",
    description:
      "A centralised CRM for managing channel partners, distribution operations, inventory, credit limits and collections.",
    paragraphs: [
      "A Distribution CRM (Customer Relationship Management) helps businesses manage dealers, distributors, retailers, territories, products, orders, inventory, credit limits and collections through a centralised platform. It connects channel partner management with distribution operations, giving businesses better visibility into secondary sales, outstanding payments, collection performance and territory growth.",
      "DigiCRM AI provides an industry-specific Distribution CRM designed to help businesses manage their distribution networks through territory mapping, inventory visibility, credit limits, collections and channel schemes.",
      "The Distribution industry pack brings dealers, distributors, retailers, territories, products, orders, inventory, schemes, credit and collections into one workspace. It also includes a configured distribution pipeline, AI agents for collections and territory coverage, and dashboards for monitoring secondary sales, outstanding amounts, collection days and territory growth.",
      "For businesses operating through multiple distributors and channel partners, the platform provides a structured environment for managing partner relationships and monitoring distribution performance.",
    ],
  },
  {
    id: "what-is-distribution-crm",
    type: "text",
    eyebrow: "Distribution CRM Basics",
    title: "What Is a Distribution CRM?",
    description:
      "Understand how distribution CRM software connects channel partners, territories, products, inventory and payment-related activities.",
    paragraphs: [
      "A Distribution CRM is software that helps manufacturers, wholesalers, suppliers and distribution businesses manage channel partners, territories, products, orders, inventory and payment-related activities.",
      "Distribution networks often involve several levels of commercial relationships. Manufacturers may appoint distributors, distributors may supply dealers, and dealers may serve retailers. Managing these relationships requires visibility into partner onboarding, territory coverage, stock availability, orders, credit arrangements and collections.",
      "A dedicated Distribution CRM connects these activities within a common workspace.",
    ],
    items: [
      "Dealer and distributor management",
      "Retailer relationship management",
      "Territory mapping",
      "Channel partner onboarding",
      "Product and inventory visibility",
      "Order management",
      "Secondary sales tracking",
      "Credit limit management",
      "Credit approval workflows",
      "Outstanding payment monitoring",
      "Collection tracking",
      "Collection performance reporting",
      "Channel scheme management",
      "Territory growth monitoring",
      "Distribution team performance reporting",
    ],
  },
  {
    id: "why-distribution-needs-crm",
    type: "features",
    eyebrow: "Why Distribution Businesses Need a CRM",
    title: "Bring Channel Relationships and Distribution Operations Together",
    description:
      "A dedicated Distribution CRM brings important distribution activities into one operational environment.",
    items: [
      {
        title: "Manage Dealers, Distributors and Retailers",
        description:
          "Dealers, distributors and retailers form the foundation of many distribution networks. Businesses need to maintain partner information and track the progression of channel relationships. DigiCRM AI includes dedicated workspace objects for Dealers, Distributors and Retailers. Its configured pipeline tracks the distribution partner journey from Lead and Appointed to Stocked, Ordering, Credit Active and Collected.",
      },
      {
        title: "Organise Territory Mapping",
        description:
          "Territory management helps businesses organise their distribution networks geographically or operationally. DigiCRM AI includes Territories as a dedicated workspace object. Territory mapping is also a central part of the Distribution industry pack's positioning. The Territory Coverage Agent supports territory-related workflows, with its exact coverage criteria and actions depending on configuration.",
      },
      {
        title: "Maintain Product and Inventory Visibility",
        description:
          "Distribution businesses need visibility into products and inventory across their operations. DigiCRM AI includes Products and Inventory as dedicated workspace objects. Inventory visibility is specifically highlighted as part of the Distribution CRM offering.",
      },
      {
        title: "Manage Orders Across the Distribution Network",
        description:
          "Orders connect channel partners with products and distribution activity. DigiCRM AI includes Orders as a dedicated workspace object. The configured pipeline also includes Stocked and Ordering stages, providing visibility into partner progression through distribution activities.",
      },
      {
        title: "Monitor Credit Limits and Approvals",
        description:
          "Credit management is important for distribution businesses that allow channel partners to purchase on credit. DigiCRM AI includes Credit as a dedicated workspace object and supports credit limits as part of its Distribution industry pack. The platform also confirms that orders exceeding a credit limit are routed to approval in DigiFlow.",
      },
      {
        title: "Track Outstanding Payments and Collections",
        description:
          "Distribution businesses need visibility into outstanding amounts and collection performance across their channel networks. DigiCRM AI includes Collections as a dedicated workspace object. Its dashboards also track Outstanding and Collection Days, while the Collections Agent supports configured collection-related workflows.",
      },
      {
        title: "Manage Channel Schemes",
        description:
          "Channel schemes are an important part of distributor and dealer engagement. DigiCRM AI includes Schemes as a dedicated workspace object, allowing scheme-related information to be maintained alongside partner, product and order records.",
      },
    ],
  },
  {
    id: "distribution-pipeline",
    type: "steps",
    eyebrow: "Distribution Industry Pipeline",
    title: "Track Channel Partner Progression",
    description:
      "The Distribution industry pack includes a configured pipeline for tracking channel partner progression. Businesses can rename stages, reorder them or add new stages through workspace settings.",
    items: [
      {
        title: "Lead",
        description:
          "Records a prospective dealer, distributor or channel partner.",
      },
      {
        title: "Appointed",
        description: "Tracks partners who have reached the appointment stage.",
      },
      {
        title: "Stocked",
        description: "Identifies partners who have reached the stocking stage.",
      },
      {
        title: "Ordering",
        description: "Tracks partners who have progressed to ordering activity.",
      },
      {
        title: "Credit Active",
        description: "Identifies partners with active credit status.",
      },
      {
        title: "Collected",
        description: "Tracks partners who have reached the collection stage.",
      },
    ],
  },
  {
    id: "workspace-objects",
    type: "features",
    eyebrow: "Distribution Workspace",
    title: "Ten Dedicated Workspace Objects",
    description:
      "The Distribution industry pack includes ten workspace objects for managing channel partners and commercial activities.",
    items: [
      {
        title: "Dealers",
        description: "Maintain dealer-related records.",
      },
      {
        title: "Distributors",
        description: "Organise distributor information.",
      },
      {
        title: "Retailers",
        description: "Maintain retailer-related records.",
      },
      {
        title: "Territories",
        description: "Organise distribution territory information.",
      },
      {
        title: "Products",
        description: "Maintain product-related records.",
      },
      {
        title: "Orders",
        description: "Manage order-related records.",
      },
      {
        title: "Inventory",
        description: "Organise inventory information.",
      },
      {
        title: "Schemes",
        description: "Maintain channel scheme-related records.",
      },
      {
        title: "Credit",
        description: "Organise credit-related information.",
      },
      {
        title: "Collections",
        description: "Maintain collection-related records.",
      },
    ],
  },
  {
    id: "territory-mapping",
    type: "text",
    eyebrow: "Territory Management",
    title: "Territory Mapping and Coverage Management",
    description:
      "Organise channel partners across territories and monitor how distribution networks develop.",
    paragraphs: [
      "Territory mapping is one of the defining capabilities of DigiCRM AI's Distribution industry pack.",
      "Distribution businesses need to organise channel partners across different territories and monitor how their networks develop. Territory information helps management understand distribution coverage and review growth across the network.",
      "DigiCRM AI includes Territories as a dedicated workspace object and Territory Growth as a dashboard KPI.",
      "The Territory Coverage Agent also supports territory-related workflows. Its exact operating logic, coverage criteria and actions depend on the organisation's configuration.",
    ],
  },
  {
    id: "inventory-orders",
    type: "text",
    eyebrow: "Inventory and Orders",
    title: "Inventory Visibility and Order Management",
    description:
      "Maintain product and inventory information alongside channel partner ordering activity.",
    paragraphs: [
      "Inventory and orders are closely connected in distribution operations. Businesses need to maintain product information and monitor inventory alongside channel partner ordering activity.",
      "DigiCRM AI includes three dedicated workspace objects relevant to these activities: Products, Inventory and Orders.",
      "The platform specifically highlights inventory visibility as part of the Distribution CRM offering.",
      "The configured pipeline also includes Stocked and Ordering stages, helping businesses track partner progression through stocking and ordering activities.",
      "The exact inventory update process, stock allocation rules and external inventory integrations depend on the organisation's configuration.",
    ],
  },
  {
    id: "credit-management",
    type: "text",
    eyebrow: "Credit Management",
    title: "Credit Limit Management and DigiFlow Approval Workflows",
    description:
      "Connect credit limit information with a structured approval path for orders that exceed applicable limits.",
    paragraphs: [
      "Credit limits are important for businesses that supply goods to dealers and distributors on credit. Orders that exceed an approved limit may require additional review before proceeding.",
      "DigiCRM AI specifically confirms that orders beyond the credit limit route to approval in DigiFlow.",
      "This connects credit management with the platform's no-code workflow automation product and provides a structured approval path for orders that exceed the applicable credit limit.",
      "The organisation can configure the relevant approval process and permissions. The presence of this workflow should not be interpreted as automatic credit underwriting or an independent financial risk assessment.",
    ],
  },
  {
    id: "collections",
    type: "features",
    eyebrow: "Collections Management",
    title: "Monitor Outstanding Payments and Collection Performance",
    description:
      "Maintain visibility into outstanding payments across the distribution network.",
    items: [
      {
        title: "Outstanding",
        description:
          "Provides visibility into amounts that remain unpaid according to the configured records and reporting definition. It helps management review payment-related exposure across the distribution network.",
      },
      {
        title: "Collection Days",
        description:
          "Tracks the time associated with collecting outstanding amounts. It provides a useful indicator for reviewing collection performance. The exact calculation and reporting period depend on dashboard configuration.",
      },
      {
        title: "Collections Agent",
        description:
          "Supports configured collection-related workflows. Its exact triggers, communication channels and actions depend on the organisation's setup and permissions.",
      },
    ],
    paragraphs: [
      "DigiCRM AI includes Collections as a dedicated workspace object and provides Outstanding and Collection Days as collection-related dashboard indicators.",
    ],
  },
  {
    id: "ai-agents",
    type: "features",
    eyebrow: "AI for Distribution",
    title: "AI Agents for Distribution Businesses",
    description:
      "DigiCRM AI includes two AI agents specifically listed in its Distribution industry pack.",
    items: [
      {
        title: "Collections Agent",
        description:
          "The Collections Agent supports workflows related to collections and outstanding payments. Distribution businesses can use the agent within their configured collection processes. Its exact actions, triggers and communication methods depend on the organisation's workflow setup.",
      },
      {
        title: "Territory Coverage Agent",
        description:
          "The Territory Coverage Agent supports territory-related workflows within the distribution environment. Territory mapping and coverage are important for businesses managing multiple dealers, distributors and retailers. Its specific coverage logic, territory rules and actions depend on configuration.",
      },
    ],
    paragraphs: [
      "The wider DigiCRM AI platform includes agents that answer using approved organisational policies and update records within configured permissions. The information available to agents and the records they can update depend on the approved knowledge base, workflow configuration and permissions.",
    ],
  },
  {
    id: "dashboard-kpis",
    type: "features",
    eyebrow: "Distribution Analytics",
    title: "Distribution Dashboard and KPIs",
    description:
      "DigiCRM AI includes four industry-specific dashboard KPIs for monitoring secondary sales, outstanding payments, collection efficiency and territory development.",
    items: [
      {
        title: "Secondary Sales",
        description:
          "Tracks secondary sales activity across the distribution network. Secondary sales represent sales activity further along the distribution network, such as sales from distributors to downstream channel partners.",
      },
      {
        title: "Outstanding",
        description:
          "Provides visibility into outstanding amounts and unpaid amounts associated with distribution operations. It helps management review the status of collections and payment-related records.",
      },
      {
        title: "Collection Days",
        description:
          "Tracks the time associated with collections and helps businesses monitor the time taken to collect outstanding amounts. It can be used to review collection performance across channel relationships.",
      },
      {
        title: "Territory Growth",
        description:
          "Measures growth across distribution territories and provides visibility into how distribution territories are developing. It helps management review expansion and performance across the distribution network.",
      },
    ],
    paragraphs: [
      "The precise formulas, filters and reporting periods for these KPIs depend on dashboard configuration.",
    ],
  },
  {
    id: "client-portal",
    type: "features",
    eyebrow: "Partner Portal",
    title: "Client Portal for Distribution Businesses",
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
      "These capabilities provide a structured environment for relevant customer and channel partner interactions. Their availability and configuration depend on the organisation's portal setup.",
    ],
  },
  {
    id: "platform-products",
    type: "features",
    eyebrow: "Connected Platform",
    title: "How the Full DigiCRM AI Platform Supports Distribution Operations",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. Distribution businesses can therefore use the wider product ecosystem alongside their industry-specific CRM workspace.",
    items: [
      {
        title: "DigiCRM",
        description:
          "Core sales CRM for dealer, distributor, retailer and channel partner relationship management.",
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
        description:
          "No-code AI workflow builder, including approval workflows for orders beyond credit limits.",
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
      "Together, these products provide a broader environment for managing channel relationships, sales, marketing, service, AI assistance and workflow automation. The exact capabilities available depend on the products and workflows configured for the organisation.",
    ],
  },
  {
    id: "user-groups",
    type: "features",
    eyebrow: "Who Can Use It",
    title: "Who Can Use a Distribution CRM?",
    description:
      "DigiCRM AI's Distribution industry pack identifies three primary user groups.",
    items: [
      {
        title: "Channel Heads",
        description:
          "Channel heads oversee dealer, distributor and retailer networks. They need visibility into territory growth, secondary sales, partner progression and channel schemes. The Distribution workspace provides dedicated partner and territory records alongside relevant performance dashboards.",
      },
      {
        title: "Credit Control Teams",
        description:
          "Credit control teams monitor credit arrangements, outstanding payments and collection activity. The platform includes Credit and Collections objects, Outstanding and Collection Days KPIs, and a DigiFlow approval workflow for orders that exceed credit limits.",
      },
      {
        title: "Area Sales Managers (ASMs)",
        description:
          "Area Sales Managers oversee sales and distribution activities across assigned areas. They need visibility into channel partner development, ordering activity and territory performance. The Distribution workspace provides a structured pipeline, territory records and Territory Coverage Agent to support these activities.",
      },
    ],
  },
  {
    id: "business-types",
    type: "features",
    eyebrow: "Business Types",
    title: "Types of Distribution Businesses That Can Benefit from CRM Software",
    description:
      "A Distribution CRM can support businesses that supply products through dealers, distributors, retailers and other channel partners.",
    items: [
      {
        title: "FMCG Distribution Businesses",
        description:
          "FMCG distributors can use a CRM to manage channel partners, territory coverage, products, orders, schemes and collections.",
      },
      {
        title: "Consumer Goods Distributors",
        description:
          "Consumer goods distributors can organise dealer and retailer relationships, monitor secondary sales and maintain visibility into outstanding payments.",
      },
      {
        title: "Pharmaceutical Distributors",
        description:
          "Pharmaceutical distributors can use a distribution CRM to manage channel partners, product information, orders, credit and collection records. Additional pharmaceutical-specific requirements depend on the configured system.",
      },
      {
        title: "Building Materials Distributors",
        description:
          "Building materials distributors can use a CRM to manage dealers, retailers, territories, products, orders and credit arrangements.",
      },
      {
        title: "Electrical and Hardware Distributors",
        description:
          "Businesses distributing electrical products, hardware and construction supplies can organise channel partners, product information, orders and collections.",
      },
      {
        title: "Industrial Product Distributors",
        description:
          "Industrial suppliers can use a Distribution CRM to manage dealer networks, territory coverage, inventory visibility and partner credit arrangements.",
      },
    ],
  },
  {
    id: "benefits",
    type: "benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Distribution Businesses",
    description:
      "A dedicated Distribution CRM helps businesses organise channel relationships and improve visibility into distribution and collection performance.",
    items: [
      {
        title: "Centralised channel partner management",
        description:
          "Maintain dealer, distributor and retailer records within a common workspace.",
      },
      {
        title: "Structured partner onboarding",
        description: "Track channel partners through Lead and Appointed stages.",
      },
      {
        title: "Territory mapping",
        description:
          "Organise distribution territory information through a dedicated workspace object.",
      },
      {
        title: "Inventory visibility",
        description:
          "Maintain inventory-related records alongside products and orders.",
      },
      {
        title: "Order management",
        description:
          "Organise order-related information across the distribution network.",
      },
      {
        title: "Credit limit management",
        description:
          "Maintain credit-related information within the distribution workspace.",
      },
      {
        title: "Credit approval workflows",
        description:
          "Route orders beyond credit limits to approval in DigiFlow.",
      },
      {
        title: "Collections management",
        description:
          "Maintain collection-related records and monitor collection performance.",
      },
      {
        title: "Outstanding visibility",
        description:
          "Review outstanding amounts through a dedicated dashboard KPI.",
      },
      {
        title: "Collection performance monitoring",
        description: "Track Collection Days.",
      },
      {
        title: "Secondary sales tracking",
        description:
          "Monitor secondary sales activity across the distribution network.",
      },
      {
        title: "Territory growth monitoring",
        description: "Review growth across distribution territories.",
      },
      {
        title: "Channel scheme management",
        description:
          "Maintain scheme-related information through a dedicated workspace object.",
      },
      {
        title: "AI-assisted collections",
        description:
          "Use the Collections Agent for configured collection workflows.",
      },
      {
        title: "AI-assisted territory coverage",
        description:
          "Use the Territory Coverage Agent for configured territory workflows.",
      },
      {
        title: "Configurable distribution pipeline",
        description:
          "Rename, reorder or add stages according to business requirements.",
      },
      {
        title: "Connected platform capabilities",
        description:
          "Use the wider DigiCRM AI product suite alongside the Distribution workspace.",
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
        question: "What is a Distribution CRM?",
        answer:
          "A Distribution CRM is software that helps businesses manage dealers, distributors, retailers, territories, products, orders, inventory, credit limits and collections. It provides a centralised environment for managing channel relationships and distribution operations.",
      },
      {
        question: "What is DigiCRM AI's Distribution CRM?",
        answer:
          "DigiCRM AI's Distribution CRM is an industry-specific workspace designed to manage distribution networks through territory mapping, inventory visibility, credit limits, collections and channel schemes.",
      },
      {
        question: "Which stages are included in the Distribution pipeline?",
        answer:
          "The configured Distribution pipeline includes Lead, Appointed, Stocked, Ordering, Credit Active and Collected.",
      },
      {
        question: "Can businesses customise the Distribution pipeline?",
        answer:
          "Yes. The pipeline is editable at the workspace level. Businesses can rename existing stages, reorder them or add new stages through settings.",
      },
      {
        question: "Which workspace objects are included in the Distribution industry pack?",
        answer:
          "The ten workspace objects are Dealers, Distributors, Retailers, Territories, Products, Orders, Inventory, Schemes, Credit and Collections.",
      },
      {
        question: "Can DigiCRM AI manage dealers and distributors?",
        answer:
          "Yes. Dealers and Distributors are included as dedicated workspace objects. The platform also includes Retailers for managing downstream channel relationships.",
      },
      {
        question: "Does DigiCRM AI support territory mapping?",
        answer:
          "Yes. Territory mapping is specifically highlighted in the Distribution industry pack. Territories is also included as a dedicated workspace object.",
      },
      {
        question: "Does the Distribution CRM provide inventory visibility?",
        answer:
          "Yes. Inventory visibility is one of the stated capabilities of the Distribution industry pack. Inventory is also included as a dedicated workspace object.",
      },
      {
        question: "Can DigiCRM AI manage orders across distribution networks?",
        answer:
          "Yes. Orders is included as a dedicated workspace object. The configured distribution pipeline also includes Stocked and Ordering stages.",
      },
      {
        question: "Can businesses enforce credit limits?",
        answer:
          "Yes. The platform specifically confirms that orders beyond the applicable credit limit route to approval in DigiFlow.",
      },
      {
        question: "How does DigiFlow support credit limit approvals?",
        answer:
          "DigiFlow provides the workflow automation layer for routing orders that exceed credit limits to an approval process. The approval workflow can be configured according to the organisation's requirements.",
      },
      {
        question: "Does DigiCRM AI support collections management?",
        answer:
          "Yes. Collections is included as a dedicated workspace object. The platform also includes a Collections Agent and dashboard indicators for Outstanding and Collection Days.",
      },
      {
        question: "Which AI agents are available in the Distribution industry pack?",
        answer:
          "The two listed AI agents are the Collections Agent and Territory Coverage Agent.",
      },
      {
        question: "What does the Collections Agent do?",
        answer:
          "The Collections Agent supports configured collection-related workflows. Its exact triggers, communication methods and actions depend on the organisation's setup.",
      },
      {
        question: "What does the Territory Coverage Agent do?",
        answer:
          "The Territory Coverage Agent supports territory-related workflows. Its exact coverage logic, rules and actions depend on configuration.",
      },
      {
        question: "Which KPIs are available in the Distribution dashboard?",
        answer:
          "The four listed KPIs are Secondary Sales, Outstanding, Collection Days and Territory Growth.",
      },
      {
        question: "Can DigiCRM AI track secondary sales?",
        answer:
          "Yes. Secondary Sales is a dedicated dashboard KPI in the Distribution industry pack, providing visibility into sales activity further along the distribution network.",
      },
      {
        question: "Can businesses monitor collection performance?",
        answer:
          "Yes. The dashboard includes Outstanding and Collection Days, providing visibility into unpaid amounts and collection timing.",
      },
      {
        question: "Who is DigiCRM AI's Distribution CRM designed for?",
        answer:
          "The Distribution industry pack is built for Channel Heads, Credit Control teams and Area Sales Managers (ASMs).",
      },
      {
        question: "Does the Distribution industry pack include the full DigiCRM AI platform?",
        answer:
          "Yes. Every industry pack inherits the full platform, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function DistributionContent() {
  return <ProductContentRenderer sections={sections} />;
}
