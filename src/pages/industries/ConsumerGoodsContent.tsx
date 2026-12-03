
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    id: "overview",
    type: "text",
    eyebrow: "Consumer Goods CRM",
    title: "Manage Distributors, Dealers, Retailers, Orders and Field Sales",
    description:
      "A centralised CRM for managing channel partners, SKU-level ordering, trade promotions and field sales activities.",
    paragraphs: [
      "A Consumer Goods CRM (Customer Relationship Management) helps manufacturers and consumer goods companies manage distributors, dealers, retailers, products, orders, promotions and field sales activities through a centralised platform. It connects channel partner management with SKU-level ordering, trade promotions and field representative activities, helping businesses improve visibility across their distribution networks.",
      "DigiCRM AI provides an industry-specific Consumer Goods CRM designed to manage distributor and retailer coverage. The workspace brings distributors, dealers, retailers, products, SKUs, orders, schemes, promotions, field visits and sales representatives into one operational environment.",
      "The platform includes a configured partner lifecycle pipeline, field visit tracking, SKU-level ordering, scheme and promotion management, and AI agents for beat planning and order nudges.",
      "Its dashboards provide visibility into coverage percentage, order frequency, scheme ROI and representative productivity. Field visits can also sync when connectivity returns, supporting representatives who work in areas with inconsistent internet access.",
    ],
  },
  {
    id: "what-is-consumer-goods-crm",
    type: "text",
    eyebrow: "Consumer Goods CRM Basics",
    title: "What Is a Consumer Goods CRM?",
    description:
      "Understand how CRM software helps manufacturers and distributors manage channel relationships and distribution operations.",
    paragraphs: [
      "A Consumer Goods CRM is software that helps manufacturers, distributors and consumer goods businesses manage their relationships with distributors, dealers, retailers and other channel partners.",
      "Consumer goods companies often operate through extensive distribution networks. Products move through distributors and dealers before reaching retail outlets and customers. Managing these networks requires visibility into partner onboarding, product availability, orders, schemes, promotions and field representative activities.",
      "A dedicated Consumer Goods CRM connects these activities in a common workspace.",
    ],
    items: [
      "Distributor and dealer management",
      "Retailer relationship management",
      "Channel partner onboarding",
      "Product and SKU management",
      "SKU-level ordering",
      "Order frequency tracking",
      "Trade scheme management",
      "Promotional campaign management",
      "Field representative management",
      "Field visit tracking",
      "Beat-plan management",
      "Distributor and retailer coverage monitoring",
      "Sales representative productivity reporting",
      "Scheme ROI measurement",
      "Order follow-up workflows",
    ],
  },
  {
    id: "why-consumer-goods-needs-crm",
    type: "features",
    eyebrow: "Why Consumer Goods Businesses Need a CRM",
    title: "Bring Distribution and Field Sales Activities Together",
    description:
      "A dedicated Consumer Goods CRM helps bring important distribution activities together and improve visibility across territories and channel partners.",
    items: [
      {
        title: "Manage Distributors, Dealers and Retailers",
        description:
          "Distributors, dealers and retailers are important participants in the consumer goods distribution network. Businesses need to maintain partner information and track their progression from initial prospecting to active commercial relationships. DigiCRM AI includes dedicated workspace objects for Distributors, Dealers and Retailers. Its configured pipeline tracks partners through Prospect, Onboarded, First Order, Repeat, Scheme Active and Growth stages.",
      },
      {
        title: "Manage Products and SKU-Level Orders",
        description:
          "Consumer goods businesses often manage large product catalogues with multiple SKUs. Tracking orders at the SKU level helps organise purchasing activity around individual product units rather than relying only on broad product categories. DigiCRM AI includes Products and SKUs as dedicated workspace objects and specifically highlights SKU-level ordering.",
      },
      {
        title: "Organise Schemes and Promotions",
        description:
          "Trade schemes and promotions are important parts of consumer goods distribution. DigiCRM AI includes Schemes and Promotions as dedicated workspace objects. Its configured partner pipeline also includes a Scheme Active stage, allowing businesses to track progression into scheme-related participation.",
      },
      {
        title: "Track Field Representative Visits",
        description:
          "Field representatives interact with distributors, dealers and retailers across assigned territories. DigiCRM AI includes Field Visits and Sales Reps as dedicated workspace objects and supports field-rep visit tracking. Field visits sync when connectivity returns, supporting representatives working in locations with limited or inconsistent internet access.",
      },
      {
        title: "Improve Beat Planning and Order Follow-ups",
        description:
          "Field sales teams need to organise their activities and maintain communication with channel partners. Beat planning helps structure representative coverage, while order follow-ups help maintain attention on purchasing activity. DigiCRM AI includes the Beat-plan Agent and the Order Nudge Agent to support configured workflows related to field planning and order follow-ups.",
      },
      {
        title: "Monitor Distributor Coverage and Sales Performance",
        description:
          "Management teams need measurable indicators to understand how effectively the distribution network is operating. DigiCRM AI provides dashboards covering Coverage %, Order Frequency, Scheme ROI and Rep Productivity. These KPIs help businesses review distribution coverage, purchasing patterns, promotion performance and field team activity.",
      },
    ],
  },
  {
    id: "partner-pipeline",
    type: "steps",
    eyebrow: "Consumer Goods Industry Pipeline",
    title: "Track the Channel Partner Lifecycle",
    description:
      "The Consumer Goods industry pack includes a configured pipeline for tracking distributor, dealer and retailer development. The pipeline is editable at the workspace level: businesses can rename stages, reorder them or add new stages through settings.",
    items: [
      {
        title: "Prospect",
        description:
          "Records a prospective distributor, dealer or retailer.",
      },
      {
        title: "Onboarded",
        description: "Tracks partners who have completed onboarding.",
      },
      {
        title: "First Order",
        description: "Identifies partners who have placed their first order.",
      },
      {
        title: "Repeat",
        description: "Tracks partners progressing to repeat ordering.",
      },
      {
        title: "Scheme Active",
        description:
          "Identifies partners who have reached the scheme-active stage.",
      },
      {
        title: "Growth",
        description: "Tracks partners who have progressed to the growth stage.",
      },
    ],
  },
  {
    id: "workspace-objects",
    type: "features",
    eyebrow: "Consumer Goods Workspace",
    title: "Ten Dedicated Workspace Objects",
    description:
      "The Consumer Goods industry pack includes ten workspace objects for managing distribution, product and field sales information.",
    items: [
      {
        title: "Distributors",
        description: "Maintain distributor-related records.",
      },
      {
        title: "Dealers",
        description: "Organise dealer information.",
      },
      {
        title: "Retailers",
        description: "Maintain retailer-related records.",
      },
      {
        title: "Products",
        description: "Organise product information.",
      },
      {
        title: "SKUs",
        description: "Maintain SKU-level product records.",
      },
      {
        title: "Orders",
        description: "Manage order-related records.",
      },
      {
        title: "Schemes",
        description: "Organise trade scheme information.",
      },
      {
        title: "Promotions",
        description: "Maintain promotional activity records.",
      },
      {
        title: "Field Visits",
        description: "Track field representative visits.",
      },
      {
        title: "Sales Reps",
        description: "Maintain sales representative records.",
      },
    ],
  },
  {
    id: "sku-ordering",
    type: "text",
    eyebrow: "Distribution Management",
    title: "SKU-Level Ordering for Consumer Goods Distribution",
    description:
      "Organise purchasing activity around individual products and SKUs across distribution networks.",
    paragraphs: [
      "SKU-level ordering is an important requirement for businesses managing multiple products and product variants across distribution networks.",
      "DigiCRM AI specifically highlights SKU-level ordering as part of its Consumer Goods CRM offering.",
      "The workspace includes Products, SKUs and Orders as dedicated objects. This creates a structure for organising product and order information within the same distribution environment.",
      "For consumer goods manufacturers and distributors, SKU-level visibility can support more organised order records across channel partners.",
    ],
  },
  {
    id: "schemes-promotions",
    type: "text",
    eyebrow: "Trade Marketing",
    title: "Scheme and Promotion Management",
    description:
      "Organise trade schemes and promotional information alongside channel partner and order records.",
    paragraphs: [
      "Consumer goods companies frequently use trade schemes and promotions as part of their channel sales strategy.",
      "DigiCRM AI includes dedicated Schemes and Promotions workspace objects. The configured industry pipeline also contains a Scheme Active stage.",
      "This allows businesses to organise scheme-related information alongside distributor, dealer, retailer and order records.",
      "The dashboard includes Scheme ROI as a KPI, providing visibility into scheme-related performance.",
      "The exact scheme eligibility rules, calculation methods, approval processes and promotional execution depend on the organisation's configuration.",
    ],
  },
  {
    id: "field-sales",
    type: "features",
    eyebrow: "Field Sales Management",
    title: "Field Sales and Visit Tracking",
    description:
      "Organise field representative activities and maintain visibility into partner visits and field execution.",
    items: [
      {
        title: "Field Representative Tracking",
        description:
          "DigiCRM AI provides dedicated Field Visits and Sales Reps workspace objects, alongside field-rep visit tracking.",
      },
      {
        title: "Beat Planning",
        description:
          "Beat planning helps field sales teams organise their coverage activities. The Consumer Goods industry pack includes a Beat-plan Agent to support beat-plan-related workflows. Its exact planning logic, territory rules and actions depend on the configured setup.",
      },
      {
        title: "Offline Field Visit Synchronisation",
        description:
          "Field representatives may work in areas where internet connectivity is inconsistent. DigiCRM AI specifically confirms that field visits sync when connectivity returns. Representatives can continue working during connectivity interruptions, with field visit information synchronising once a connection becomes available.",
      },
      {
        title: "Representative Productivity",
        description:
          "Rep Productivity is one of the dashboard KPIs in the Consumer Goods industry pack. Combined with Field Visits and Sales Reps records, this supports management review of field sales activities.",
      },
    ],
  },
  {
    id: "ai-agents",
    type: "features",
    eyebrow: "AI for Consumer Goods",
    title: "AI Agents for Consumer Goods Businesses",
    description:
      "DigiCRM AI includes two AI agents specifically listed in its Consumer Goods industry pack. These agents support field sales planning and order follow-up workflows.",
    items: [
      {
        title: "Beat-plan Agent",
        description:
          "The Beat-plan Agent supports beat-plan-related activities for field sales teams. Consumer goods businesses often need to organise representative coverage across distributors, dealers and retailers. The agent is included to support these planning workflows within the Consumer Goods workspace. Its exact territory logic, scheduling rules and actions depend on the configured workflow.",
      },
      {
        title: "Order Nudge Agent",
        description:
          "The Order Nudge Agent supports order-related follow-up activities. In distribution networks, maintaining regular ordering activity across channel partners is important. The agent provides AI-assisted support for configured order nudges and related follow-up workflows. Its communication channels, triggers and actions depend on the organisation's configuration.",
      },
    ],
    paragraphs: [
      "The wider DigiCRM AI platform includes agents that answer using approved organisational policies and update records within configured permissions. This provides a framework for using AI assistance within defined operational boundaries. The information available to agents and the records they can update depend on the approved knowledge base, workflow configuration and permissions.",
    ],
  },
  {
    id: "dashboard-kpis",
    type: "features",
    eyebrow: "Consumer Goods Analytics",
    title: "Consumer Goods Dashboard and KPIs",
    description:
      "DigiCRM AI includes four industry-specific dashboard KPIs for reviewing distribution coverage, order patterns, promotional performance and field representative productivity.",
    items: [
      {
        title: "Coverage %",
        description:
          "Measures distribution or channel coverage according to the configured reporting definition. It helps businesses understand the extent of their distributor, dealer or retailer network coverage and identify areas where additional channel coverage may be required.",
      },
      {
        title: "Order Frequency",
        description:
          "Tracks how frequently channel partners place orders. It can help businesses review purchasing patterns across distributors, dealers and retailers.",
      },
      {
        title: "Scheme ROI",
        description:
          "Measures the return associated with schemes according to the configured calculation. This KPI helps businesses review scheme performance. Its calculation depends on the organisation's configured definition of investment, return and reporting period.",
      },
      {
        title: "Rep Productivity",
        description:
          "Provides visibility into field representative productivity. Together with Sales Reps and Field Visits records, this KPI supports the review of representative activity and field execution.",
      },
    ],
  },
  {
    id: "client-portal",
    type: "features",
    eyebrow: "Partner Portal",
    title: "Client Portal for Consumer Goods Businesses",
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
    title: "How the Full DigiCRM AI Platform Supports Consumer Goods Operations",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. Consumer goods businesses can therefore use the wider product ecosystem alongside their industry-specific CRM workspace.",
    items: [
      {
        title: "DigiCRM",
        description:
          "Core sales CRM for distributor, dealer, retailer and sales relationship management.",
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
      "Together, these products provide a broader environment for managing channel relationships, marketing, field sales, customer support, AI assistance and workflow automation. The exact capabilities available depend on the products and workflows configured for the organisation.",
    ],
  },
  {
    id: "user-groups",
    type: "features",
    eyebrow: "Who Can Use It",
    title: "Who Can Use a Consumer Goods CRM?",
    description:
      "DigiCRM AI's Consumer Goods industry pack identifies three primary user groups.",
    items: [
      {
        title: "Sales Heads",
        description:
          "Sales heads oversee distributor and retailer coverage, order frequency, scheme performance and field team productivity. The Consumer Goods workspace provides dashboards for Coverage %, Order Frequency, Scheme ROI and Rep Productivity, helping management review these areas.",
      },
      {
        title: "Field Representatives",
        description:
          "Field representatives manage interactions with distributors, dealers and retailers across their assigned coverage areas. The workspace includes Sales Reps and Field Visits objects, field visit tracking and a Beat-plan Agent. Offline field visits sync when connectivity returns.",
      },
      {
        title: "Trade Marketing Teams",
        description:
          "Trade marketing teams manage schemes and promotional activities across distribution networks. The Consumer Goods workspace includes Schemes and Promotions objects, along with Scheme ROI reporting and a Scheme Active pipeline stage.",
      },
    ],
  },
  {
    id: "business-types",
    type: "features",
    eyebrow: "Business Types",
    title: "Types of Consumer Goods Businesses That Can Benefit from CRM Software",
    description:
      "A Consumer Goods CRM can support manufacturers and distributors that sell products through distributor, dealer and retailer networks.",
    items: [
      {
        title: "FMCG Manufacturers",
        description:
          "Fast-moving consumer goods manufacturers can use a CRM to manage distributor relationships, retailer coverage, SKU-level orders and field sales activities.",
      },
      {
        title: "Food and Beverage Companies",
        description:
          "Food and beverage businesses can organise distributor and retailer records, products, orders, schemes and promotional activities through a common workspace.",
      },
      {
        title: "Personal Care and Cosmetics Brands",
        description:
          "Personal care and cosmetics manufacturers can use a consumer goods CRM to manage channel partners, product SKUs, trade schemes and retailer relationships.",
      },
      {
        title: "Home Care and Household Product Manufacturers",
        description:
          "Businesses selling cleaning products and household goods through distributors and retail outlets can use a CRM to organise partner onboarding, ordering and field visits.",
      },
      {
        title: "Consumer Durables Brands",
        description:
          "Consumer durables manufacturers can maintain distributor and dealer relationships, organise product and order records, and monitor field sales productivity.",
      },
      {
        title: "Packaged Goods Distributors",
        description:
          "Distributors managing multiple brands and product SKUs can use a structured CRM to organise retailer relationships, ordering activity and promotional records.",
      },
    ],
  },
  {
    id: "benefits",
    type: "benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Consumer Goods Businesses",
    description:
      "A dedicated Consumer Goods CRM helps manufacturers and distributors organise channel partner relationships and improve visibility into distribution operations.",
    items: [
      {
        title: "Distributor management",
        description: "Maintain distributor records within a common workspace.",
      },
      {
        title: "Dealer management",
        description: "Organise dealer information and track partner progression.",
      },
      {
        title: "Retailer management",
        description: "Maintain retailer relationships and coverage records.",
      },
      {
        title: "Structured partner onboarding",
        description: "Track partners through Prospect and Onboarded stages.",
      },
      {
        title: "First-order tracking",
        description: "Identify when partners progress to their first order.",
      },
      {
        title: "Repeat-order visibility",
        description: "Track partners progressing through the Repeat stage.",
      },
      {
        title: "SKU-level ordering",
        description: "Organise order-related activities around products and SKUs.",
      },
      {
        title: "Scheme management",
        description: "Maintain trade scheme-related records.",
      },
      {
        title: "Promotion management",
        description: "Organise promotional activity information.",
      },
      {
        title: "Field visit tracking",
        description: "Maintain records of field representative visits.",
      },
      {
        title: "Offline visit synchronisation",
        description: "Sync field visits when connectivity returns.",
      },
      {
        title: "Beat-plan support",
        description: "Use the Beat-plan Agent for configured field planning workflows.",
      },
      {
        title: "Order follow-up support",
        description: "Use the Order Nudge Agent for configured order-related follow-ups.",
      },
      {
        title: "Distribution coverage monitoring",
        description: "Review Coverage % through the dashboard.",
      },
      {
        title: "Order frequency monitoring",
        description: "Track how frequently channel partners place orders.",
      },
      {
        title: "Scheme performance visibility",
        description: "Monitor Scheme ROI through dashboard reporting.",
      },
      {
        title: "Field team performance monitoring",
        description: "Review Rep Productivity.",
      },
      {
        title: "Configurable partner pipeline",
        description:
          "Rename, reorder or add stages according to business requirements.",
      },
      {
        title: "Connected platform capabilities",
        description:
          "Use the wider DigiCRM AI product suite alongside the Consumer Goods workspace.",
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
        question: "What is a Consumer Goods CRM?",
        answer:
          "A Consumer Goods CRM is software that helps manufacturers and distributors manage distributors, dealers, retailers, products, SKUs, orders, schemes, promotions and field sales activities. It provides a centralised environment for managing channel relationships and distribution operations.",
      },
      {
        question: "What is DigiCRM AI's Consumer Goods CRM?",
        answer:
          "DigiCRM AI's Consumer Goods CRM is an industry-specific workspace designed to manage distributor, dealer and retailer coverage through SKU-level ordering, schemes, promotions and field-representative visit tracking.",
      },
      {
        question: "Which stages are included in the Consumer Goods pipeline?",
        answer:
          "The configured pipeline includes Prospect, Onboarded, First Order, Repeat, Scheme Active and Growth.",
      },
      {
        question: "Can businesses customise the Consumer Goods pipeline?",
        answer:
          "Yes. The pipeline is editable at the workspace level. Businesses can rename existing stages, reorder them or add new stages through settings.",
      },
      {
        question: "Which workspace objects are included in the Consumer Goods industry pack?",
        answer:
          "The ten workspace objects are Distributors, Dealers, Retailers, Products, SKUs, Orders, Schemes, Promotions, Field Visits and Sales Reps.",
      },
      {
        question: "Does DigiCRM AI support distributor and retailer management?",
        answer:
          "Yes. Distributors, Dealers and Retailers are included as dedicated workspace objects. The configured pipeline also tracks partner progression from Prospect to Growth.",
      },
      {
        question: "Does DigiCRM AI support SKU-level ordering?",
        answer:
          "Yes. SKU-level ordering is specifically highlighted as a capability of the Consumer Goods industry pack. Products, SKUs and Orders are included as dedicated workspace objects.",
      },
      {
        question: "Can businesses manage schemes and promotions through the CRM?",
        answer:
          "Yes. Schemes and Promotions are both included as dedicated workspace objects. The pipeline also includes a Scheme Active stage.",
      },
      {
        question: "Does DigiCRM AI support field representative visit tracking?",
        answer:
          "Yes. Field-rep visit tracking is part of the Consumer Goods CRM offering. Field Visits and Sales Reps are also included as dedicated workspace objects.",
      },
      {
        question: "Can field representatives record visits without internet connectivity?",
        answer:
          "The platform specifically confirms that field visits sync when connectivity returns. This supports field representatives working in locations with inconsistent internet access.",
      },
      {
        question: "What is the Beat-plan Agent?",
        answer:
          "The Beat-plan Agent is an AI agent included in the Consumer Goods industry pack. It supports beat-plan-related workflows, with its exact planning logic and actions depending on configuration.",
      },
      {
        question: "What does the Order Nudge Agent do?",
        answer:
          "The Order Nudge Agent supports configured order-related follow-up workflows. Its exact triggers, communication channels and actions depend on the organisation's setup.",
      },
      {
        question: "Which KPIs are available in the Consumer Goods dashboard?",
        answer:
          "The four listed KPIs are Coverage %, Order Frequency, Scheme ROI and Rep Productivity.",
      },
      {
        question: "Can DigiCRM AI track distributor and retailer coverage?",
        answer:
          "Yes. Coverage % is a dedicated dashboard KPI that provides visibility into distribution and channel coverage according to the configured reporting definition.",
      },
      {
        question: "Can businesses monitor order frequency?",
        answer:
          "Yes. Order Frequency is one of the four dashboard KPIs in the Consumer Goods industry pack. It helps businesses review how frequently channel partners place orders.",
      },
      {
        question: "Does DigiCRM AI provide scheme ROI reporting?",
        answer:
          "Yes. Scheme ROI is included as a dedicated dashboard KPI. The exact calculation depends on the organisation's configured reporting definition.",
      },
      {
        question: "Who is DigiCRM AI's Consumer Goods CRM designed for?",
        answer:
          "The industry pack is built for Sales Heads, Field Reps and Trade Marketing teams.",
      },
      {
        question: "Can the CRM help businesses monitor field representative productivity?",
        answer:
          "Yes. Rep Productivity is a dedicated dashboard KPI. The workspace also includes Sales Reps and Field Visits objects for organising field sales information.",
      },
      {
        question: "Does DigiCRM AI include a client portal for distributors and dealers?",
        answer:
          "The wider platform includes a client portal with Documents, Approvals, Invoices and Payments capabilities. Its configuration depends on the organisation's requirements.",
      },
      {
        question: "Does the Consumer Goods industry pack include the full DigiCRM AI platform?",
        answer:
          "Yes. Every industry pack inherits the full platform, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function ConsumerGoodsContent() {
  return <ProductContentRenderer sections={sections} />;
}
