
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "retail-overview",
    eyebrow: "Commerce",
    title:
      "Retail CRM: Manage Store Walk-ins, Customer Loyalty, Sales and Repeat Purchases",
    paragraphs: [
      "A Retail CRM (Customer Relationship Management) helps retail businesses manage customer enquiries, store visits, product interest, orders, payments, returns and loyalty campaigns through a centralised system. It connects store-level sales activities with customer relationship management and marketing, helping businesses improve visibility across their retail operations.",
      "DigiCRM AI provides an industry-specific Retail CRM designed to manage the customer journey from initial store footfall to repeat purchase. The workspace brings customer records, store information, products, categories, orders, returns, loyalty programmes, campaigns and payments into one platform.",
      "The Retail industry pack includes a configurable sales pipeline, AI agents for repeat purchases and loyalty campaigns, and dashboards covering conversion rate, average basket value, repeat purchase rate and store performance.",
      "It also supports multi-store management through built-in store, cluster and regional hierarchies, making it relevant for retail businesses operating across multiple outlets.",
    ],
  },
  {
    type: "text",
    id: "what-is-retail-crm",
    eyebrow: "Industry Overview",
    title: "What Is a Retail CRM?",
    paragraphs: [
      "A Retail CRM is software that helps retail businesses manage customer relationships, sales enquiries, store interactions, purchases, loyalty programmes and marketing campaigns.",
      "Retail businesses interact with customers through multiple touchpoints, including physical stores, product enquiries, sales conversations, orders, payments and after-sales activities. Managing these interactions across individual stores can make it difficult to maintain a consistent view of customer activity.",
      "A retail CRM brings customer and store-related information into a common workspace. It helps businesses organise the customer journey, track sales pipeline stages, maintain order and return records, and manage loyalty campaigns.",
    ],
  },
  {
    type: "features",
    id: "retail-crm-functions",
    eyebrow: "Core Functions",
    title: "Common Retail CRM Functions",
    items: [
      {
        title: "Customer Database and Relationship Management",
        description:
          "Maintain customer information and organise customer relationships.",
      },
      {
        title: "Walk-in and Enquiry Capture",
        description:
          "Capture store walk-ins and customer enquiries.",
      },
      {
        title: "Store-Level Sales Pipelines",
        description:
          "Track customer interactions through store-level sales stages.",
      },
      {
        title: "Product Interest Tracking",
        description:
          "Organise customer interest in products.",
      },
      {
        title: "Quotations and Order Management",
        description:
          "Track quotations and maintain order-related records.",
      },
      {
        title: "Payment-Related Records",
        description:
          "Maintain payment-related information.",
      },
      {
        title: "Returns Management",
        description:
          "Organise return-related records.",
      },
      {
        title: "Customer Loyalty Programmes",
        description:
          "Manage loyalty-related information and activities.",
      },
      {
        title: "Marketing Campaign Management",
        description:
          "Organise marketing campaign records.",
      },
      {
        title: "Repeat Purchase Management",
        description:
          "Support repeat purchase-related activities.",
      },
      {
        title: "Store-Level Performance Reporting",
        description:
          "Review performance across individual retail outlets.",
      },
      {
        title: "Regional and Multi-Store Reporting",
        description:
          "Review retail performance across stores and regional structures.",
      },
    ],
  },
  {
    type: "benefits",
    id: "why-retail-needs-crm",
    eyebrow: "Why DigiCRM AI",
    title: "Why Retail Businesses Need a Dedicated CRM",
    description:
      "Retail operations involve more than processing purchases. Businesses also need to understand customer interests, manage enquiries, coordinate store-level sales activities and encourage repeat purchases. A dedicated Retail CRM helps connect these activities.",
    items: [
      {
        title: "Capture Store Walk-ins and Customer Enquiries",
        description:
          "Physical store visits can represent important sales opportunities. Customers may visit to explore products, compare options, request quotations or ask about availability before making a purchase. DigiCRM AI's Retail industry pack is designed to capture walk-ins and enquiries. These interactions can be organised through a store-level pipeline, giving teams a structured way to track customers from their first interaction.",
      },
      {
        title: "Manage the Customer Journey Across Sales Stages",
        description:
          "Retail customers may move through several stages before completing a purchase. A customer may initially enquire about a product, express interest, request a quotation and eventually place an order. A retail sales pipeline helps teams maintain visibility into these stages. DigiCRM AI provides a configured pipeline covering Lead, Contacted, Qualified, Product Interest, Quote, Order, Payment and Fulfilled.",
      },
      {
        title: "Organise Customer and Product Information",
        description:
          "Retail businesses need to maintain customer information alongside product and category records. The Retail workspace includes dedicated objects for Customers, Stores, Products and Categories. This creates a structured foundation for organising customer relationships and product-related information within the same environment.",
      },
      {
        title: "Encourage Repeat Purchases",
        description:
          "Repeat customers contribute to long-term retail business growth. Businesses use loyalty programmes and marketing campaigns to maintain customer engagement and encourage additional purchases. DigiCRM AI includes Loyalty and Campaigns as dedicated workspace objects. Its AI agents also include a Repeat Purchase Agent and Loyalty Campaign Agent. These capabilities support a structured approach to customer retention and loyalty-related activities.",
      },
      {
        title: "Monitor Returns and Payment Records",
        description:
          "Retail businesses need visibility into transactions beyond the initial order. Returns and payment-related records are important parts of the customer and sales lifecycle. DigiCRM AI includes Returns and Payments as dedicated workspace objects, allowing businesses to organise these records within the Retail workspace.",
      },
      {
        title: "Monitor Store and Regional Performance",
        description:
          "Retail management teams need to understand how individual stores and larger store groups perform. DigiCRM AI provides dashboards covering conversion rate, average basket value, repeat rate and store performance. Its built-in store, cluster and regional hierarchies also support multi-store reporting and rollups.",
      },
    ],
  },
  {
    type: "steps",
    id: "retail-sales-pipeline",
    eyebrow: "Customer Journey",
    title: "Retail Sales Pipeline",
    description:
      "The Retail industry pack includes a configured pipeline that follows the customer journey from an initial enquiry to order fulfilment.",
    items: [
      {
        title: "Lead",
        description:
          "Records a new customer lead or retail enquiry.",
      },
      {
        title: "Contacted",
        description:
          "Tracks customers who have been contacted by the retail team.",
      },
      {
        title: "Qualified",
        description:
          "Identifies enquiries that have progressed through qualification.",
      },
      {
        title: "Product Interest",
        description:
          "Records the customer's interest in a product.",
      },
      {
        title: "Quote",
        description: "Tracks the quotation stage.",
      },
      {
        title: "Order",
        description: "Tracks the order stage.",
      },
      {
        title: "Payment",
        description: "Tracks the payment stage.",
      },
      {
        title: "Fulfilled",
        description:
          "Identifies orders that have reached fulfilment.",
      },
    ],
  },
  {
    type: "text",
    id: "retail-pipeline-customisation",
    eyebrow: "Workspace Configuration",
    title: "Customising the Retail Sales Pipeline",
    paragraphs: [
      "The stages are configured for retail operations but can be customised within each workspace. Businesses can rename stages, reorder them or add new stages through settings.",
      "This allows retailers to adapt the pipeline to their store processes and customer journeys.",
    ],
  },
  {
    type: "features",
    id: "retail-workspace-objects",
    eyebrow: "Workspace Structure",
    title: "Retail CRM Workspace Objects",
    description:
      "The Retail industry pack includes nine workspace objects for managing customer, store and commercial information.",
    items: [
      {
        title: "Customers",
        description: "Maintain customer-related records.",
      },
      {
        title: "Stores",
        description: "Organise individual retail outlets.",
      },
      {
        title: "Products",
        description: "Maintain product-related records.",
      },
      {
        title: "Categories",
        description: "Organise product categories.",
      },
      {
        title: "Orders",
        description: "Maintain customer order records.",
      },
      {
        title: "Returns",
        description: "Organise return-related records.",
      },
      {
        title: "Loyalty",
        description: "Manage loyalty-related information.",
      },
      {
        title: "Campaigns",
        description: "Organise marketing campaign records.",
      },
      {
        title: "Payments",
        description: "Maintain payment-related records.",
      },
    ],
  },
  {
    type: "features",
    id: "retail-dashboard-kpis",
    eyebrow: "Reports & Analytics",
    title: "Retail Dashboard and KPIs",
    description:
      "Retail businesses need measurable indicators to understand how customers interact with stores and how effectively sales teams convert enquiries into purchases. DigiCRM AI includes four retail-specific dashboard KPIs.",
    items: [
      {
        title: "Conversion Rate",
        description:
          "Measures the conversion of customer interactions or opportunities into purchases, according to the configured reporting definition.",
      },
      {
        title: "Average Basket",
        description:
          "Tracks the average basket value of customer purchases.",
      },
      {
        title: "Repeat Rate",
        description:
          "Measures repeat purchasing activity among customers.",
      },
      {
        title: "Store Performance",
        description:
          "Provides visibility into performance across retail stores.",
      },
    ],
  },
  {
    type: "features",
    id: "retail-kpi-details",
    eyebrow: "Performance Measurement",
    title: "Understanding Retail Performance Metrics",
    items: [
      {
        title: "Conversion Rate",
        description:
          "Conversion rate helps retailers understand how effectively customer enquiries and interactions turn into purchases. It can be used to review the effectiveness of store-level sales processes.",
      },
      {
        title: "Average Basket",
        description:
          "Average basket value provides visibility into the value of customer purchases. Retail teams can use this KPI to monitor purchasing trends and review sales performance.",
      },
      {
        title: "Repeat Rate",
        description:
          "Repeat rate helps businesses understand customer retention and the frequency of repeat purchasing. It is particularly relevant to loyalty programmes and repeat purchase campaigns.",
      },
      {
        title: "Store Performance",
        description:
          "Store performance provides a way to review retail operations across individual outlets. Combined with store, cluster and regional hierarchies, it supports management visibility across a multi-store network.",
      },
    ],
  },
  {
    type: "text",
    id: "retail-kpi-configuration",
    eyebrow: "Reporting Configuration",
    title: "Retail Dashboard Configuration",
    paragraphs: [
      "The precise formulas, filters and reporting periods depend on dashboard configuration.",
    ],
  },
  {
    type: "features",
    id: "retail-ai-agents",
    eyebrow: "DigiAI",
    title: "AI Agents for Retail Businesses",
    description:
      "DigiCRM AI includes two AI agents specifically listed in its Retail industry pack: the Repeat Purchase Agent and the Loyalty Campaign Agent. These agents support customer retention and loyalty-related workflows within the retail environment.",
    items: [
      {
        title: "Repeat Purchase Agent",
        description:
          "The Repeat Purchase Agent is designed to support repeat purchase activities. Retail businesses often need to maintain customer engagement after an initial transaction. Repeat purchase workflows can help teams organise follow-up activities around existing customers and purchasing relationships. The agent is included as part of the Retail industry pack. Its exact triggers, actions, communication channels and operating permissions depend on the configured workflow.",
      },
      {
        title: "Loyalty Campaign Agent",
        description:
          "The Loyalty Campaign Agent supports loyalty campaign-related activities. Retail businesses use loyalty programmes and campaigns to encourage customer engagement and repeat purchases. The Retail workspace includes dedicated Loyalty and Campaigns objects, providing a structured environment for these activities. The agent's exact campaign actions, audience rules and execution scope depend on the organisation's configuration.",
      },
      {
        title: "AI Agents and Approved Business Knowledge",
        description:
          "The wider DigiCRM AI platform includes agents that answer questions using approved organisational policies and update records within configured permissions. This allows retail businesses to use AI assistance within defined operational boundaries. The information available to agents and the records they can update depend on the approved knowledge base, workflow configuration and permissions.",
      },
    ],
  },
  {
    type: "features",
    id: "retail-multistore-management",
    eyebrow: "Multi-Store Operations",
    title: "Multi-Store Retail Management",
    description:
      "Retail businesses with multiple outlets need a way to organise information at different operational levels. DigiCRM AI specifically confirms that store, cluster and region hierarchies are built in.",
    items: [
      {
        title: "Store",
        description: "Represents an individual retail outlet.",
      },
      {
        title: "Cluster",
        description: "Groups stores into a larger operational unit.",
      },
      {
        title: "Region",
        description:
          "Organises stores or clusters at the regional level.",
      },
      {
        title: "Multi-Store Rollups",
        description:
          "Multi-store rollups help management review retail operations across these organisational levels rather than treating every store as an isolated unit. This is particularly relevant for retail chains, franchise-style networks and businesses operating outlets across multiple cities or regions.",
      },
    ],
  },
  {
    type: "features",
    id: "retail-client-portal",
    eyebrow: "DigiPortal",
    title: "Client Portal for Retail Businesses",
    description:
      "The wider DigiCRM AI platform includes a client portal with four core capabilities. These capabilities provide a structured environment for relevant customer and business interactions. Their availability and configuration depend on the organisation's portal setup.",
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
  },
  {
    type: "features",
    id: "retail-platform-products",
    eyebrow: "DigiCRM AI Platform",
    title: "How the Full DigiCRM AI Platform Supports Retail Operations",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. Retail businesses can therefore use the broader product ecosystem alongside their industry-specific CRM workspace.",
    items: [
      {
        title: "DigiCRM",
        description:
          "Core sales CRM for customer relationships, leads and sales pipelines.",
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
        description:
          "Customer support and service workflows with SLA management.",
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
      {
        title: "Connected Platform Capabilities",
        description:
          "Together, these products provide a broader environment for customer management, marketing, sales execution, support and workflow automation. The exact capabilities available depend on the products and workflows configured for the business.",
      },
    ],
  },
  {
    type: "features",
    id: "retail-user-groups",
    eyebrow: "Who It's Built For",
    title: "Who Can Use a Retail CRM?",
    description:
      "DigiCRM AI's Retail industry pack identifies three primary user groups.",
    items: [
      {
        title: "Store Managers",
        description:
          "Store managers oversee individual retail outlets and need visibility into customer enquiries, sales pipelines and store performance. The Retail workspace provides customer, store, product, order and payment records, alongside store-level reporting.",
      },
      {
        title: "Regional Heads",
        description:
          "Regional heads manage performance across multiple retail outlets. They need to review results across stores and larger operational groups. DigiCRM AI's built-in store, cluster and regional hierarchies support multi-store organisation and rollups.",
      },
      {
        title: "Marketing Teams",
        description:
          "Marketing teams manage customer engagement, loyalty programmes and campaigns intended to encourage repeat purchases. The Retail workspace includes Loyalty and Campaigns objects, while the Repeat Purchase Agent and Loyalty Campaign Agent support related workflows.",
      },
    ],
  },
  {
    type: "features",
    id: "retail-business-types",
    eyebrow: "Industry Applications",
    title: "Types of Retail Businesses That Can Benefit from CRM Software",
    description:
      "A Retail CRM can support businesses that interact with customers through physical outlets and store-level sales processes.",
    items: [
      {
        title: "Fashion and Apparel Retailers",
        description:
          "Fashion and apparel businesses can use a retail CRM to organise customer enquiries, product interests, store interactions and repeat purchase activities.",
      },
      {
        title: "Electronics and Consumer Electronics Stores",
        description:
          "Electronics retailers can maintain customer and product records, manage enquiries, track quotations and organise orders through a centralised workspace.",
      },
      {
        title: "Furniture and Home Furnishing Retailers",
        description:
          "Furniture and home furnishing businesses often handle product enquiries and quotations before customers place orders. A retail pipeline helps organise these interactions through the sales journey.",
      },
      {
        title: "Jewellery Retailers",
        description:
          "Jewellery businesses can use a CRM to maintain customer relationships, manage product enquiries and organise loyalty and campaign-related information.",
      },
      {
        title: "Lifestyle and Department Stores",
        description:
          "Multi-category retailers can organise product categories, customer records, orders and returns while monitoring store-level performance.",
      },
      {
        title: "Multi-Outlet Retail Chains",
        description:
          "Retail chains operating across several stores can benefit from store, cluster and regional hierarchies. These structures help management review performance across the wider retail network.",
      },
    ],
  },
  {
    type: "benefits",
    id: "retail-benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Retail Businesses",
    description:
      "A dedicated Retail CRM helps businesses organise customer relationships, store-level sales activities and loyalty operations.",
    items: [
      {
        title: "Centralised Customer Management",
        description:
          "Maintain customer records within a common workspace.",
      },
      {
        title: "Walk-in and Enquiry Capture",
        description:
          "Organise store footfall and customer enquiries through a structured pipeline.",
      },
      {
        title: "Store-Level Sales Tracking",
        description:
          "Monitor customers as they progress through the retail sales journey.",
      },
      {
        title: "Product Interest Management",
        description:
          "Track product interest as a dedicated pipeline stage.",
      },
      {
        title: "Order Management",
        description:
          "Maintain order-related records within the Retail workspace.",
      },
      {
        title: "Returns Management",
        description:
          "Organise return-related records alongside customer and order information.",
      },
      {
        title: "Payment Records",
        description:
          "Maintain payment-related information within the workspace.",
      },
      {
        title: "Loyalty Programme Management",
        description:
          "Organise customer loyalty information and related activities.",
      },
      {
        title: "Campaign Management",
        description:
          "Maintain marketing campaign records within the retail environment.",
      },
      {
        title: "Repeat Purchase Support",
        description:
          "Use the Repeat Purchase Agent for configured customer retention workflows.",
      },
      {
        title: "Loyalty Campaign Support",
        description:
          "Use the Loyalty Campaign Agent for configured loyalty-related activities.",
      },
      {
        title: "Store Performance Monitoring",
        description:
          "Review store performance through retail dashboards.",
      },
      {
        title: "Multi-Store Visibility",
        description:
          "Organise stores through built-in store, cluster and regional hierarchies.",
      },
      {
        title: "Configurable Sales Pipeline",
        description:
          "Rename, reorder or add stages according to business requirements.",
      },
      {
        title: "Connected Platform Capabilities",
        description:
          "Use the wider DigiCRM AI product suite alongside the Retail workspace.",
      },
    ],
  },
  {
    type: "faq",
    id: "retail-faqs",
    eyebrow: "FAQs",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What is a Retail CRM?",
        answer:
          "A Retail CRM is software that helps retail businesses manage customers, store enquiries, product interests, orders, returns, payments, loyalty programmes and marketing campaigns. It provides a centralised system for managing customer relationships and retail sales activities.",
      },
      {
        question: "What is DigiCRM AI's Retail CRM?",
        answer:
          "DigiCRM AI's Retail CRM is an industry-specific workspace designed to manage store footfall, customer enquiries, store-level sales pipelines, loyalty programmes and campaigns. It includes customer and store records, products, categories, orders, returns, loyalty, campaigns and payments.",
      },
      {
        question:
          "What stages are included in the Retail CRM pipeline?",
        answer:
          "The configured Retail pipeline includes Lead, Contacted, Qualified, Product Interest, Quote, Order, Payment and Fulfilled.",
      },
      {
        question: "Can retailers customise the sales pipeline?",
        answer:
          "Yes. The Retail pipeline is editable at the workspace level. Businesses can rename stages, reorder them or add new stages through settings.",
      },
      {
        question:
          "Which workspace objects are available in DigiCRM AI's Retail industry pack?",
        answer:
          "The nine workspace objects are Customers, Stores, Products, Categories, Orders, Returns, Loyalty, Campaigns and Payments.",
      },
      {
        question:
          "Can the Retail CRM capture walk-ins and customer enquiries?",
        answer:
          "Yes. Capturing walk-ins and enquiries is a central part of the Retail industry pack. These interactions can be organised through store-level pipelines.",
      },
      {
        question:
          "Does DigiCRM AI support product interest tracking?",
        answer:
          "Yes. Product Interest is a dedicated stage in the configured Retail pipeline. It helps teams track customers who have expressed interest in products before progressing to quotations and orders.",
      },
      {
        question:
          "Can retailers manage orders and returns through the CRM?",
        answer:
          "Yes. Orders and Returns are both included as dedicated workspace objects. Retail businesses can maintain related records within the Retail workspace.",
      },
      {
        question:
          "Does DigiCRM AI support retail loyalty programmes?",
        answer:
          "Yes. Loyalty is included as a dedicated workspace object. The Retail industry pack also includes a Loyalty Campaign Agent to support configured loyalty-related workflows.",
      },
      {
        question:
          "Which AI agents are available in the Retail industry pack?",
        answer:
          "The two listed AI agents are the Repeat Purchase Agent and the Loyalty Campaign Agent.",
      },
      {
        question: "What does the Repeat Purchase Agent do?",
        answer:
          "The Repeat Purchase Agent supports repeat purchase-related workflows. Its exact triggers, actions and communication channels depend on the organisation's configuration.",
      },
      {
        question: "What does the Loyalty Campaign Agent do?",
        answer:
          "The Loyalty Campaign Agent supports loyalty campaign-related workflows. Its specific actions and campaign execution scope depend on the configured setup.",
      },
      {
        question: "Which KPIs are available in the Retail dashboard?",
        answer:
          "The Retail dashboard includes Conversion Rate, Average Basket, Repeat Rate and Store Performance.",
      },
      {
        question:
          "Can DigiCRM AI track repeat purchase rates?",
        answer:
          "Yes. Repeat Rate is one of the four KPIs listed in the Retail industry pack. It provides visibility into repeat purchasing activity.",
      },
      {
        question:
          "Does DigiCRM AI support multi-store retail management?",
        answer:
          "Yes. Store, cluster and region hierarchies are built into the Retail industry pack. These structures support multi-store organisation and rollups.",
      },
      {
        question:
          "Can regional heads monitor multiple stores?",
        answer:
          "Yes. The built-in store, cluster and regional hierarchies support multi-store rollups, helping regional management review operations across different levels of the retail network.",
      },
      {
        question: "Who is DigiCRM AI's Retail CRM designed for?",
        answer:
          "The Retail industry pack is built for Store Managers, Regional Heads and Marketing teams.",
      },
      {
        question:
          "Does the Retail CRM include campaign management?",
        answer:
          "Yes. Campaigns is one of the dedicated workspace objects. The wider DigiCRM AI platform also includes DigiMarketing for campaigns, marketing journeys and attribution.",
      },
      {
        question:
          "Does DigiCRM AI include a client portal for retail businesses?",
        answer:
          "Yes. The wider platform includes a client portal with Documents, Approvals, Invoices and Payments capabilities. The specific portal setup depends on the organisation's requirements.",
      },
      {
        question:
          "Does the Retail industry pack include the full DigiCRM AI platform?",
        answer:
          "Yes. Every industry pack inherits the full platform, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function RetailContent() {
  return <ProductContentRenderer sections={sections} />;
}
