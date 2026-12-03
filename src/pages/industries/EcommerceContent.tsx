
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    id: "overview",
    type: "text",
    eyebrow: "E-commerce CRM",
    title: "Recover Abandoned Carts, Retain Customers and Increase Repeat Purchases",
    description:
      "A centralised CRM workspace for managing customer relationships, shopping activity, orders, returns and customer retention.",
    paragraphs: [
      "An E-commerce CRM (Customer Relationship Management) helps online businesses manage customer relationships, product interactions, shopping carts, orders, returns, refunds, coupons and marketing campaigns through a centralised platform. It connects customer data with shopping activity, helping businesses understand purchasing behaviour, recover abandoned carts and improve customer retention.",
      "DigiCRM AI provides an industry-specific E-commerce CRM designed to connect customer and order information, recover abandoned carts, organise customer segmentation and support shoppers through AI-powered assistance.",
      "The E-commerce industry pack brings customers, products, orders, carts, abandoned carts, returns, refunds, coupons, campaigns and support records into one workspace. It also includes AI agents for abandoned-cart recovery, product recommendations and shopping assistance.",
      "With dedicated dashboards for cart recovery rate, repeat purchases, customer lifetime value and refund rate, the platform provides visibility into important e-commerce performance indicators.",
    ],
  },
  {
    id: "what-is-ecommerce-crm",
    type: "text",
    eyebrow: "E-commerce CRM Basics",
    title: "What Is an E-commerce CRM?",
    description:
      "Understand how a CRM connects customer information with shopping activity and purchasing history.",
    paragraphs: [
      "An E-commerce CRM is software that helps online retailers manage customer information, shopping activity, purchase history, marketing interactions and customer support.",
      "Online businesses interact with customers across multiple stages. A visitor may browse products, register interest, add items to a cart, abandon the cart, complete an order and eventually return for another purchase.",
      "Tracking these activities separately can make it difficult to understand the complete customer journey. An e-commerce CRM connects customer and order records with shopping and engagement activities.",
    ],
    items: [
      "Customer and visitor management",
      "Product information management",
      "Shopping cart tracking",
      "Abandoned cart management",
      "Cart recovery workflows",
      "Order tracking",
      "Delivery-stage tracking",
      "Returns and refund management",
      "Coupon management",
      "Marketing campaign management",
      "Customer segmentation",
      "Churn prediction",
      "Product recommendations",
      "AI-powered shopping assistance",
      "Customer support management",
      "Repeat purchase tracking",
      "Customer lifetime value reporting",
    ],
  },
  {
    id: "why-ecommerce-needs-crm",
    type: "features",
    eyebrow: "Why E-commerce Businesses Need a CRM",
    title: "Manage the Entire Purchasing Journey",
    description:
      "A dedicated E-commerce CRM connects customer interactions and shopping activities, helping businesses identify opportunities to improve conversions and customer retention.",
    items: [
      {
        title: "Recover Abandoned Shopping Carts",
        description:
          "Cart abandonment is a major challenge for online retailers. Customers may add products to their carts but leave the website without completing the purchase. DigiCRM AI includes Cart and Abandoned Cart as dedicated workspace objects. Its configured e-commerce pipeline also tracks customers through Cart, Abandoned and Recovered stages. The Abandoned-cart Agent supports cart recovery workflows, helping businesses organise activities around customers who leave items in their carts.",
      },
      {
        title: "Maintain a Connected View of Customers and Orders",
        description:
          "Online businesses need visibility into customer information and purchasing activity. DigiCRM AI is designed to sync customers and orders. Its workspace includes dedicated Customers, Products and Orders objects, creating a common environment for managing customer and transaction-related records.",
      },
      {
        title: "Segment Customers Based on Purchasing Behaviour",
        description:
          "DigiCRM AI supports customer segmentation and RFM-based segments. RFM stands for Recency, Frequency and Monetary value, a method of grouping customers according to how recently they purchased, how frequently they purchase and how much they spend. These segments can feed churn journeys automatically, supporting more structured customer retention activities.",
      },
      {
        title: "Identify Customers at Risk of Churning",
        description:
          "Customer churn occurs when existing customers stop purchasing or engaging with a business. DigiCRM AI supports churn prediction through RFM-based segmentation. According to the platform's stated functionality, these segments feed churn journeys automatically. This allows businesses to organise retention activities around customer segments rather than treating every customer in the same way.",
      },
      {
        title: "Support Product Discovery and Recommendations",
        description:
          "Online shoppers may need assistance when choosing between products or finding items that match their interests. DigiCRM AI includes a Product Recommendation Agent and an AI Shopping Assistant. These capabilities support product discovery and customer assistance within the e-commerce environment. The exact recommendation criteria, product data sources and shopping assistant capabilities depend on the configured setup.",
      },
      {
        title: "Manage Returns and Refunds",
        description:
          "Returns and refunds are important parts of the e-commerce customer lifecycle. DigiCRM AI includes Returns and Refunds as dedicated workspace objects. Its dashboard also includes Refund Rate as an industry-specific KPI.",
      },
      {
        title: "Encourage Repeat Purchases",
        description:
          "Customer retention is important for long-term e-commerce growth. DigiCRM AI includes Repeat Purchase as a dedicated dashboard KPI, along with AI agents for cart recovery, product recommendations and shopping assistance. These capabilities provide a structured environment for managing customer relationships beyond the initial transaction.",
      },
    ],
  },
  {
    id: "customer-journey",
    type: "steps",
    eyebrow: "How DigiCRM AI Supports E-commerce",
    title: "E-commerce Customer Journey Pipeline",
    description:
      "The E-commerce industry pack includes a configured pipeline that follows the customer journey from the first visit to repeat purchasing. The stages remain editable at the workspace level: businesses can rename stages, reorder them or add new stages through settings.",
    items: [
      {
        title: "Visitor",
        description: "Represents an individual visiting the online store.",
      },
      {
        title: "Lead",
        description: "Tracks a visitor who has progressed into a lead.",
      },
      {
        title: "Cart",
        description: "Identifies customers who have added products to their shopping cart.",
      },
      {
        title: "Abandoned",
        description: "Tracks carts that have been abandoned before purchase completion.",
      },
      {
        title: "Recovered",
        description: "Tracks carts that have been recovered.",
      },
      {
        title: "Ordered",
        description: "Represents customers who have placed an order.",
      },
      {
        title: "Delivered",
        description: "Tracks orders that have reached the delivery stage.",
      },
      {
        title: "Repeat",
        description: "Identifies customers who have progressed to repeat purchasing.",
      },
    ],
  },
  {
    id: "workspace-objects",
    type: "features",
    eyebrow: "E-commerce Workspace",
    title: "Ten Dedicated Workspace Objects",
    description:
      "The E-commerce industry pack includes ten workspace objects for organising customer, product, shopping and support information.",
    items: [
      {
        title: "Customers",
        description: "Maintain customer-related records.",
      },
      {
        title: "Products",
        description: "Organise product-related information.",
      },
      {
        title: "Orders",
        description: "Maintain customer order records.",
      },
      {
        title: "Cart",
        description: "Organise shopping cart information.",
      },
      {
        title: "Abandoned Cart",
        description: "Track abandoned shopping carts.",
      },
      {
        title: "Returns",
        description: "Maintain return-related records.",
      },
      {
        title: "Refunds",
        description: "Organise refund-related records.",
      },
      {
        title: "Coupons",
        description: "Manage coupon-related information.",
      },
      {
        title: "Campaigns",
        description: "Organise marketing campaign records.",
      },
      {
        title: "Support",
        description: "Maintain customer support-related records.",
      },
    ],
  },
  {
    id: "cart-recovery",
    type: "text",
    eyebrow: "Cart Recovery",
    title: "Abandoned Cart Recovery with DigiCRM AI",
    description:
      "Organise activities around customers who have shown purchase intent but have not completed an order.",
    paragraphs: [
      "Abandoned cart recovery is one of the central capabilities of DigiCRM AI's E-commerce industry pack. A customer may add products to a cart but leave before completing checkout. Without a structured recovery process, businesses may lose visibility into these potential purchases.",
      "DigiCRM AI provides a configured customer journey with dedicated Cart, Abandoned and Recovered stages. The Abandoned-cart Agent supports recovery-related workflows, allowing businesses to organise activities around abandoned shopping carts.",
      "This helps e-commerce teams focus on customers who have shown purchase intent but have not completed an order.",
      "The exact recovery triggers, communication channels, timing and actions depend on workflow configuration.",
    ],
  },
  {
    id: "segmentation-churn",
    type: "features",
    eyebrow: "Customer Retention",
    title: "Customer Segmentation and Churn Prediction",
    description:
      "Organise customers according to purchasing behaviour using RFM-based segmentation.",
    items: [
      {
        title: "Recency",
        description: "How recently a customer made a purchase.",
      },
      {
        title: "Frequency",
        description: "How frequently a customer purchases.",
      },
      {
        title: "Monetary Value",
        description: "How much a customer spends.",
      },
    ],
    paragraphs: [
      "RFM-based segments can help businesses distinguish between frequent buyers, recent customers, high-value customers and customers whose purchasing activity has declined.",
      "The platform specifically confirms that RFM-based segments feed churn journeys automatically. This connects customer segmentation with retention workflows and helps businesses organise engagement activities around customer behaviour.",
    ],
  },
  {
    id: "ai-agents",
    type: "features",
    eyebrow: "AI for E-commerce",
    title: "AI Agents for E-commerce Businesses",
    description:
      "DigiCRM AI includes three AI agents specifically listed in its E-commerce industry pack. These agents support cart recovery, product discovery and shopper assistance.",
    items: [
      {
        title: "Abandoned-cart Agent",
        description:
          "Supports workflows related to customers who leave products in their shopping carts without completing an order. It works within the broader e-commerce environment, where Cart and Abandoned Cart are maintained as separate workspace objects and the pipeline includes Cart, Abandoned and Recovered stages. Its exact triggers, communication methods and recovery actions depend on the configured workflow.",
      },
      {
        title: "Product Recommendation Agent",
        description:
          "Supports product recommendation activities for online shoppers. Product discovery is an important part of the e-commerce experience, particularly for stores with multiple product categories and large catalogues. The agent provides AI-assisted support for product recommendations. Its recommendation logic, product data sources and personalisation criteria depend on the organisation's configuration.",
      },
      {
        title: "AI Shopping Assistant",
        description:
          "Designed to support shoppers during their online shopping journey. It provides an AI-assisted interaction layer within the e-commerce environment. Its specific capabilities depend on the product information, approved knowledge and permissions made available to it.",
      },
    ],
    paragraphs: [
      "The wider DigiCRM AI platform includes AI agents that answer questions using approved organisational policies and update records within configured permissions. This provides a framework for using AI assistance within defined operational boundaries. The information available to agents and the records they can update depend on the approved knowledge base, workflow configuration and permissions.",
    ],
  },
  {
    id: "dashboard-kpis",
    type: "features",
    eyebrow: "E-commerce Analytics",
    title: "E-commerce Dashboard and KPIs",
    description:
      "DigiCRM AI includes four industry-specific dashboard KPIs that provide visibility into cart recovery, customer retention, customer value and refunds.",
    items: [
      {
        title: "Cart Recovery Rate",
        description:
          "Measures the proportion of abandoned carts that are recovered, based on the configured reporting definition. It helps businesses understand how effectively they recover shopping carts that customers have abandoned and evaluate abandoned-cart workflows.",
      },
      {
        title: "Repeat Purchase",
        description:
          "Tracks repeat purchasing activity among customers. It helps businesses understand whether customers continue purchasing after their initial order. This KPI is particularly relevant to customer retention and lifecycle marketing.",
      },
      {
        title: "Customer Lifetime Value (LTV)",
        description:
          "Represents the value a customer contributes over the course of their relationship with a business. LTV helps e-commerce teams understand customer value beyond individual transactions and evaluate long-term customer relationships.",
      },
      {
        title: "Refund Rate",
        description:
          "Tracks refunds in relation to the configured order or sales reporting base. It provides visibility into refunds associated with customer orders and helps businesses monitor refund activity as part of their overall e-commerce operations.",
      },
    ],
    paragraphs: [
      "The exact formulas, filters and reporting periods for these KPIs depend on dashboard configuration.",
    ],
  },
  {
    id: "customer-support",
    type: "text",
    eyebrow: "Customer Experience",
    title: "Customer Support for E-commerce Businesses",
    description:
      "Organise customer support alongside e-commerce customer and order information.",
    paragraphs: [
      "Customer support is an important part of online shopping. Customers may need assistance with products, orders, delivery-related queries, returns or refunds.",
      "DigiCRM AI includes Support as a dedicated workspace object within its E-commerce industry pack.",
      "The wider platform also includes DigiService, which provides customer support workflows, ticket management, SLA policies, escalations, macros and customer portal capabilities.",
      "This creates a broader environment for organising customer support alongside e-commerce customer and order information. The exact support channels and integrations depend on the configured setup.",
    ],
  },
  {
    id: "client-portal",
    type: "features",
    eyebrow: "Customer Portal",
    title: "Client Portal for E-commerce Businesses",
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
      "These capabilities provide a structured environment for relevant customer and business interactions. Their availability and configuration depend on the organisation's portal setup.",
    ],
  },
  {
    id: "platform-products",
    type: "features",
    eyebrow: "Connected Platform",
    title: "How the Full DigiCRM AI Platform Supports E-commerce Operations",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. E-commerce businesses can therefore use the broader product ecosystem alongside their industry-specific CRM workspace.",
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
      "Together, these products provide a broader environment for managing customer relationships, marketing, sales, support, AI assistance and workflow automation. The exact capabilities available depend on the products and workflows configured for the business.",
    ],
  },
  {
    id: "user-groups",
    type: "features",
    eyebrow: "Who Can Use It",
    title: "Who Can Use an E-commerce CRM?",
    description:
      "DigiCRM AI's E-commerce industry pack identifies three primary user groups.",
    items: [
      {
        title: "Growth Managers",
        description:
          "Growth managers focus on customer acquisition, conversion and retention. They need visibility into cart recovery, customer segmentation, repeat purchases and customer lifetime value. The E-commerce workspace provides relevant customer journey stages and dashboard KPIs, alongside abandoned-cart and product recommendation agents.",
      },
      {
        title: "Customer Experience (CX) Leads",
        description:
          "CX leads oversee the customer experience across the shopping journey. They need visibility into customer interactions, support records, returns and refunds. DigiCRM AI includes Support, Returns and Refunds as dedicated workspace objects, supporting structured management of these activities.",
      },
      {
        title: "Operations Teams",
        description:
          "Operations teams manage important parts of the order and customer lifecycle. They need visibility into products, orders, carts, returns and refunds. The E-commerce workspace brings these records into a common environment and provides a configured customer journey from Visitor to Repeat.",
      },
    ],
  },
  {
    id: "business-types",
    type: "features",
    eyebrow: "Business Types",
    title: "Types of E-commerce Businesses That Can Benefit from CRM Software",
    description:
      "An E-commerce CRM can support businesses selling products online through their own stores or digital commerce channels.",
    items: [
      {
        title: "Direct-to-Consumer (D2C) Brands",
        description:
          "D2C brands manage customer relationships directly and often depend on repeat purchases and customer retention. An e-commerce CRM helps organise customer records, orders, campaigns and loyalty-related activities.",
      },
      {
        title: "Fashion and Apparel E-commerce",
        description:
          "Fashion retailers can use a CRM to manage customers, product information, shopping carts, orders, returns and repeat purchases.",
      },
      {
        title: "Electronics and Consumer Electronics Stores",
        description:
          "Online electronics retailers can maintain product and customer records while organising shopping activity, abandoned carts, orders and support-related information.",
      },
      {
        title: "Beauty and Personal Care Brands",
        description:
          "Beauty and personal care businesses can use customer segmentation, campaigns and repeat purchase tracking to organise customer engagement and retention activities.",
      },
      {
        title: "Home and Lifestyle E-commerce",
        description:
          "Home furnishing and lifestyle stores can manage product enquiries, shopping carts, orders, returns and customer relationships through a common workspace.",
      },
      {
        title: "Online Grocery and Consumer Goods Stores",
        description:
          "Online sellers of grocery and consumer products can use an e-commerce CRM to organise customers, orders, cart activity and repeat purchase records.",
      },
    ],
  },
  {
    id: "benefits",
    type: "benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for E-commerce Businesses",
    description:
      "A dedicated E-commerce CRM helps businesses organise the customer journey and improve visibility into important commercial activities.",
    items: [
      {
        title: "Connected customer and order information",
        description:
          "Sync customer and order data within a connected e-commerce environment.",
      },
      {
        title: "Abandoned cart management",
        description:
          "Maintain dedicated records and pipeline stages for abandoned carts.",
      },
      {
        title: "Cart recovery support",
        description:
          "Use the Abandoned-cart Agent for configured recovery workflows.",
      },
      {
        title: "Customer segmentation",
        description: "Organise customers using RFM-based segments.",
      },
      {
        title: "Churn prediction",
        description:
          "Use RFM-based segments to feed churn journeys automatically.",
      },
      {
        title: "Product recommendation support",
        description:
          "Use the Product Recommendation Agent for AI-assisted product discovery.",
      },
      {
        title: "AI shopping assistance",
        description:
          "Provide an AI-assisted interaction layer for shoppers.",
      },
      {
        title: "Order management",
        description:
          "Maintain customer order records within the E-commerce workspace.",
      },
      {
        title: "Returns management",
        description: "Organise return-related information.",
      },
      {
        title: "Refund tracking",
        description: "Maintain refund records and monitor Refund Rate.",
      },
      {
        title: "Coupon management",
        description: "Maintain coupon-related records.",
      },
      {
        title: "Campaign management",
        description: "Organise marketing campaign information.",
      },
      {
        title: "Repeat purchase monitoring",
        description:
          "Track repeat purchasing activity through a dedicated KPI.",
      },
      {
        title: "Customer lifetime value visibility",
        description:
          "Monitor LTV as an e-commerce performance indicator.",
      },
      {
        title: "Customer support organisation",
        description:
          "Maintain support-related records within the workspace.",
      },
      {
        title: "Configurable customer journey",
        description:
          "Rename, reorder or add pipeline stages according to business requirements.",
      },
      {
        title: "Connected platform capabilities",
        description:
          "Use the wider DigiCRM AI product suite alongside the E-commerce workspace.",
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
        question: "What is an E-commerce CRM?",
        answer:
          "An E-commerce CRM is software that helps online businesses manage customers, products, shopping carts, orders, abandoned carts, returns, refunds, coupons, campaigns and support activities. It connects customer information with shopping and purchasing activity.",
      },
      {
        question: "What is DigiCRM AI's E-commerce CRM?",
        answer:
          "DigiCRM AI's E-commerce CRM is an industry-specific workspace designed to sync customers and orders, recover abandoned carts, manage customer segmentation and support shoppers through AI assistance.",
      },
      {
        question: "What stages are included in the E-commerce pipeline?",
        answer:
          "The configured pipeline includes Visitor, Lead, Cart, Abandoned, Recovered, Ordered, Delivered and Repeat.",
      },
      {
        question: "Can businesses customise the E-commerce pipeline?",
        answer:
          "Yes. The E-commerce pipeline is editable at the workspace level. Businesses can rename existing stages, reorder them or add new stages through settings.",
      },
      {
        question: "Which workspace objects are included in the E-commerce industry pack?",
        answer:
          "The ten workspace objects are Customers, Products, Orders, Cart, Abandoned Cart, Returns, Refunds, Coupons, Campaigns and Support.",
      },
      {
        question: "Can DigiCRM AI help recover abandoned carts?",
        answer:
          "Yes. Abandoned cart recovery is a core part of the E-commerce industry pack. The workspace includes dedicated Cart and Abandoned Cart objects, configured pipeline stages and an Abandoned-cart Agent.",
      },
      {
        question: "What does the Abandoned-cart Agent do?",
        answer:
          "The Abandoned-cart Agent supports workflows related to abandoned shopping carts. Its exact triggers, communication channels and recovery actions depend on workflow configuration.",
      },
      {
        question: "Does DigiCRM AI support customer and order synchronisation?",
        answer:
          "Yes. The E-commerce industry pack specifically highlights synchronisation of customer and order information.",
      },
      {
        question: "Can DigiCRM AI predict customer churn?",
        answer:
          "Yes. The platform confirms that RFM-based customer segments feed churn journeys automatically.",
      },
      {
        question: "What is RFM-based customer segmentation?",
        answer:
          "RFM stands for Recency, Frequency and Monetary value. It groups customers according to how recently they purchased, how frequently they purchase and how much they spend.",
      },
      {
        question: "What does the Product Recommendation Agent do?",
        answer:
          "The Product Recommendation Agent supports AI-assisted product recommendations for online shoppers. Its recommendation criteria and product data sources depend on configuration.",
      },
      {
        question: "What is the AI Shopping Assistant?",
        answer:
          "The AI Shopping Assistant is an AI-powered capability designed to support shoppers during their online shopping journey. Its exact functionality depends on the information and permissions made available to it.",
      },
      {
        question: "Which AI agents are available in the E-commerce industry pack?",
        answer:
          "The three listed agents are the Abandoned-cart Agent, Product Recommendation Agent and AI Shopping Assistant.",
      },
      {
        question: "Which KPIs are available in the E-commerce dashboard?",
        answer:
          "The four listed KPIs are Cart Recovery Rate, Repeat Purchase, LTV and Refund Rate.",
      },
      {
        question: "Can DigiCRM AI track repeat purchases?",
        answer:
          "Yes. Repeat Purchase is a dedicated dashboard KPI in the E-commerce industry pack. The configured customer journey also includes a Repeat stage.",
      },
      {
        question: "Does DigiCRM AI support returns and refunds?",
        answer:
          "Yes. Returns and Refunds are both included as dedicated workspace objects. Refund Rate is also available as a dashboard KPI.",
      },
      {
        question: "Can e-commerce businesses manage coupons and campaigns?",
        answer:
          "Yes. Coupons and Campaigns are included as dedicated workspace objects, allowing businesses to organise these records within the E-commerce workspace.",
      },
      {
        question: "Who is DigiCRM AI's E-commerce CRM designed for?",
        answer:
          "The E-commerce industry pack is built for Growth Managers, CX Leads and Operations teams.",
      },
      {
        question: "Does DigiCRM AI include customer support capabilities for e-commerce businesses?",
        answer:
          "Yes. Support is included as a dedicated workspace object. The wider DigiCRM AI platform also includes DigiService for ticket management, SLA policies, escalations, macros and customer support workflows.",
      },
      {
        question: "Does the E-commerce industry pack include the full DigiCRM AI platform?",
        answer:
          "Yes. Every industry pack inherits the full platform, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function EcommerceContent() {
  return <ProductContentRenderer sections={sections} />;
}
