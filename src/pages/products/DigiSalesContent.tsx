
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  // -------------------------------------------------------------------------
  // 1. PRODUCT OVERVIEW
  // -------------------------------------------------------------------------
  {
    type: "text",
    id: "digisales-overview",
    eyebrow: "DigiCRM-AI Product Suite",
    title: "DigiSales: Field Sales and Inside Sales Management Platform",
    description:
      "Manage lead distribution, calling, field visits and sales performance in one workspace.",
    paragraphs: [
      "Sales execution involves more than generating leads and maintaining a pipeline. Businesses also need to distribute enquiries among sales representatives, coordinate calling activities, manage field visits, monitor targets and understand individual and team performance.",
      "For organisations with inside-sales and field-sales teams, these activities can become difficult to coordinate when lead allocation, representative activity and performance records are maintained separately.",
      "DigiSales is a field and inside-sales execution product within the DigiCRM-AI ecosystem. It brings together lead distribution, calling, field sales, GPS check-ins, visit management, targets, incentives and performance tracking in one sales-focused environment.",
      "The platform is designed to help businesses organise the activities that take place after leads enter the sales process. It provides a structured workspace for distributing leads, coordinating sales representatives and maintaining visibility into field and inside-sales execution.",
      "DigiSales also adapts to the selected industry pack, inheriting its terminology, fields, stages and KPIs. This allows sales teams to work with a structure aligned with their industry and operational requirements.",
    ],
  },

  // -------------------------------------------------------------------------
  // 2. CORE FEATURES
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "digisales-core-features",
    eyebrow: "Core Capabilities",
    title: "Explore the Core Features of DigiSales",
    description:
      "DigiSales brings together eight important capabilities for organising inside-sales and field-sales execution.",
    items: [
      {
        title: "Lead Distribution",
        label: "Lead Allocation",
        description:
          "Organise how incoming leads and enquiries are distributed across sales representatives. Maintain visibility into lead ownership and the relationship between allocation and subsequent sales activities.",
      },
      {
        title: "Calling",
        label: "Inside Sales",
        description:
          "Bring calling activities into a dedicated sales execution environment. Support the day-to-day work of representatives who communicate with prospective customers, understand requirements and progress business opportunities.",
      },
      {
        title: "Field Sales",
        label: "On-Ground Execution",
        description:
          "Organise on-ground sales activities carried out by representatives across customer locations, territories, dealer networks and business premises.",
      },
      {
        title: "GPS Check-in",
        label: "Location-Related Activity",
        description:
          "Include location-related check-in activities within field-sales operations. Maintain relevant check-in information according to configured permissions and organisational requirements.",
      },
      {
        title: "Visit Management",
        label: "Field Visits",
        description:
          "Organise customer and partner visits as part of field-sales activities. Bring visit-related activities into the wider sales workspace alongside field sales and GPS check-ins.",
      },
      {
        title: "Targets",
        label: "Sales Goals",
        description:
          "Establish a dedicated area for organising sales goals across individual representatives and teams. Align sales expectations with performance-related activities.",
      },
      {
        title: "Incentives",
        label: "Sales Incentives",
        description:
          "Bring incentive-related activities into the sales execution environment. Organise incentives alongside targets and performance as part of sales team operations.",
      },
      {
        title: "Performance",
        label: "Performance Visibility",
        description:
          "Maintain visibility into sales execution-related information, including representative activities, progress against targets and participation in field and inside-sales operations.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 3. SALES EXECUTION JOURNEY
  // -------------------------------------------------------------------------
  {
    type: "steps",
    id: "digisales-sales-journey",
    eyebrow: "Sales Execution Workflow",
    title: "How DigiSales Supports the Sales Execution Journey",
    description:
      "DigiSales brings together capabilities that address different stages of inside-sales and field-sales execution.",
    items: [
      {
        title: "Distribute Incoming Leads",
        description:
          "Leads need to reach the appropriate sales representatives so that the team can organise its follow-up activities. Lead Distribution provides a dedicated capability for managing this part of sales operations.",
      },
      {
        title: "Coordinate Inside-Sales Calling",
        description:
          "Inside-sales representatives use calling activities to engage with prospective customers and manage their sales conversations.",
      },
      {
        title: "Coordinate Field-Sales Activities",
        description:
          "Some sales processes require representatives to interact with customers or partners in person. Field Sales provides a dedicated focus on these on-ground activities.",
      },
      {
        title: "Organise Location-Related Check-ins",
        description:
          "GPS Check-in supports location-related check-in activities as part of field-sales operations.",
      },
      {
        title: "Manage Customer and Field Visits",
        description:
          "Visit Management provides a structured area for organising field and customer visits.",
      },
      {
        title: "Set and Organise Sales Targets",
        description:
          "Targets help businesses establish sales goals for their representatives and teams.",
      },
      {
        title: "Manage Sales Incentives",
        description:
          "Incentives provide a dedicated area for organising sales incentive-related activities.",
      },
      {
        title: "Review Sales Performance",
        description:
          "Performance brings the sales execution process into a dedicated area for maintaining visibility into representative and team activities.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4. SALES TEAM TYPES
  // -------------------------------------------------------------------------
  {
    type: "benefits",
    id: "digisales-team-types",
    eyebrow: "Built for Sales Teams",
    title: "DigiSales for Different Types of Sales Teams",
    description:
      "DigiSales is designed around two important areas of sales execution: inside sales and field sales. It also supports the coordination needs of sales managers and business owners.",
    items: [
      {
        title: "Inside-Sales Teams",
        description:
          "Inside-sales representatives typically work through calls and other customer communication activities. They may handle enquiries distributed across the team, communicate with prospective customers and manage their responsibilities against defined sales targets. DigiSales brings lead distribution, calling, targets, incentives and performance into one sales execution environment.",
      },
      {
        title: "Field-Sales Teams",
        description:
          "Field-sales representatives work across customer locations, territories, partner networks or business premises. Their activities may involve customer visits, on-ground business development and location-related check-ins. DigiSales includes Field Sales, GPS Check-in and Visit Management alongside targets, incentives and performance.",
      },
      {
        title: "Sales Managers",
        description:
          "Sales managers coordinate representatives and need visibility into how sales activities are organised. DigiSales provides dedicated areas for lead distribution, targets, incentives and performance, supporting the management of sales execution activities.",
      },
      {
        title: "Business Owners",
        description:
          "Business owners need an organised approach to managing the work of their sales teams. By bringing inside-sales and field-sales capabilities together, DigiSales provides a central environment for organising important parts of sales execution.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 5. INDUSTRY COVERAGE
  // -------------------------------------------------------------------------
  {
    type: "industries",
    id: "digisales-industry-coverage",
    eyebrow: "Industry-Aligned Sales Execution",
    title: "DigiSales Across Different Industries",
    description:
      "Sales execution requirements vary depending on the industry, customer type, business model and sales process. DigiSales adapts to the selected industry pack, inheriting its terminology, fields, stages and KPIs.",
    items: [
      "Fintech",
      "Lending and NBFCs",
      "Banking",
      "Insurance",
      "Wealth and Investment",
      "Broking",
      "Payments",
      "Real Estate",
      "Construction",
      "Property Management",
      "Retail",
      "E-commerce",
      "Consumer Goods",
      "Distribution",
      "Logistics",
      "Transportation",
      "Automotive",
      "Travel and Hospitality",
      "Hospitals",
      "Clinics",
      "Diagnostics",
      "HealthTech",
      "Higher Education",
      "EdTech",
      "Coaching",
      "Career and Training",
      "Manufacturing",
      "Energy",
      "Engineering",
      "B2B Services",
      "Consulting",
      "Agencies",
      "Legal",
      "IT Services",
      "Staffing",
      "Creators and Influencer Businesses",
      "FMCG Distribution OS",
      "Pharma Distribution OS",
      "Building Materials OS",
    ],
  },

  // -------------------------------------------------------------------------
  // 6. INDUSTRY ADAPTABILITY
  // -------------------------------------------------------------------------
  {
    type: "text",
    id: "digisales-industry-adaptability",
    eyebrow: "Industry-Specific Configuration",
    title: "Sales Execution That Adapts to Your Industry",
    description:
      "Different industries have different sales processes, customer relationships and field activities.",
    paragraphs: [
      "A lending business may have different representative activities from a real estate company. A distributor may manage field visits differently from an education business or an insurance organisation.",
      "DigiSales adapts to the selected industry pack, inheriting its terminology, fields, stages and KPIs. This helps the sales execution environment reflect the business context in which it is used.",
      "Financial services businesses may operate through inside-sales representatives, field teams, partner networks and customer-facing sales activities. Property and real estate businesses may coordinate prospective buyer enquiries, customer communication and on-ground property-related activities.",
      "Commerce businesses may manage sales activities across retail, e-commerce, consumer goods and distribution. Mobility and supply chain businesses may operate through distributed sales teams and customer-facing representatives.",
      "Healthcare organisations may have sales and business development activities involving different customer and institutional relationships. Education businesses may manage admissions-related enquiries through inside-sales and counselling teams.",
      "Industrial and professional services organisations may manage sales through field representatives, business development teams and account relationships.",
      "Distribution businesses may coordinate representatives and partner networks through field visits, target management and activities across different locations.",
    ],
  },

  // -------------------------------------------------------------------------
  // 7. PRODUCT ECOSYSTEM
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "digisales-product-ecosystem",
    eyebrow: "Connected Product Suite",
    title: "DigiSales and the Wider DigiCRM-AI Product Ecosystem",
    description:
      "DigiSales focuses on field and inside-sales execution. It complements other products in the DigiCRM-AI ecosystem that address customer management, marketing, service, AI and business workflows.",
    items: [
      {
        title: "DigiCRM",
        label: "Core Sales CRM",
        description:
          "Provides the foundational CRM environment for leads, contacts, companies, deals, pipelines, tasks, meetings, calendar and activities. It focuses on organising customer relationships and sales opportunities.",
      },
      {
        title: "DigiMarketing",
        label: "Campaigns and Customer Journeys",
        description:
          "Focuses on campaigns, email, WhatsApp, SMS, landing pages, lead capture, segmentation, customer journeys and attribution.",
      },
      {
        title: "DigiService",
        label: "Customer Support and SLA Management",
        description:
          "Focuses on customer support and SLA-related processes, providing a dedicated product area for managing service operations.",
      },
      {
        title: "DigiAI",
        label: "AI Agents",
        description:
          "Focuses on AI agents designed to support business activities within the wider product ecosystem.",
      },
      {
        title: "DigiFlow",
        label: "No-Code AI Workflow Builder",
        description:
          "Provides a dedicated product for no-code AI workflow building and organising workflow automation.",
      },
      {
        title: "DigiVerify",
        label: "Verification and KYC",
        description:
          "Focuses on verification and KYC as part of business workflows.",
      },
      {
        title: "DigiPortal",
        label: "Customer, Partner and Dealer Portals",
        description:
          "Provides portals for customers, partners and dealers, supporting external-facing interactions within the broader product suite.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 8. WHY DIGISALES
  // -------------------------------------------------------------------------
  {
    type: "benefits",
    id: "digisales-why-choose",
    eyebrow: "Why DigiSales",
    title: "Why Choose DigiSales for Sales Execution?",
    description:
      "Managing a sales team requires visibility into more than customer records. Businesses also need to organise how leads are distributed, how representatives conduct sales activities and how performance is reviewed.",
    items: [
      {
        title: "Organised Lead Distribution",
        description:
          "Organise the distribution of incoming leads across sales representatives and maintain visibility into lead ownership.",
      },
      {
        title: "Inside-Sales Calling",
        description:
          "Maintain calling as a dedicated part of the sales execution environment for inside-sales teams.",
      },
      {
        title: "Field-Sales Management",
        description:
          "Bring on-ground sales activities into the wider sales workspace.",
      },
      {
        title: "GPS Check-ins",
        description:
          "Include location-related check-in activities in field-sales operations according to configured permissions and organisational requirements.",
      },
      {
        title: "Visit Management",
        description:
          "Organise customer and field visits as part of sales activities.",
      },
      {
        title: "Target Management",
        description:
          "Maintain a structured area for sales goals across representatives and teams.",
      },
      {
        title: "Incentive Management",
        description:
          "Organise incentive-related activities alongside targets and performance.",
      },
      {
        title: "Performance Visibility",
        description:
          "Maintain a dedicated area for reviewing sales execution information and representative activities.",
      },
      {
        title: "Industry-Aligned Configuration",
        description:
          "Inherit terminology, fields, stages and KPIs from the selected industry pack.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 9. PRODUCT AVAILABILITY
  // -------------------------------------------------------------------------
  {
    type: "text",
    id: "digisales-availability",
    eyebrow: "Product Availability",
    title: "DigiSales Is Currently in Beta",
    description:
      "DigiSales is currently marked as being in beta.",
    paragraphs: [
      "Businesses evaluating the product should consider its beta status when planning implementation and sales operations.",
      "The listed capabilities identify the product's core feature areas, but detailed behaviour, configuration options and availability should be assessed according to the implemented version.",
      "The platform's industry-specific configuration also depends on the selected industry pack.",
    ],
  },

  // -------------------------------------------------------------------------
  // 10. FREQUENTLY ASKED QUESTIONS
  // -------------------------------------------------------------------------
  {
    type: "faq",
    id: "digisales-faq",
    eyebrow: "Frequently Asked Questions",
    title: "Frequently Asked Questions About DigiSales",
    description:
      "Learn more about DigiSales, its sales execution capabilities, industry coverage and availability.",
    items: [
      {
        question: "What is DigiSales?",
        answer:
          "DigiSales is a field and inside-sales execution product within the DigiCRM-AI ecosystem. It focuses on lead distribution, calling, field sales, GPS check-ins, visit management, targets, incentives and performance.",
      },
      {
        question: "What are the main features of DigiSales?",
        answer:
          "DigiSales includes eight core capabilities: Lead Distribution, Calling, Field Sales, GPS Check-in, Visit Management, Targets, Incentives and Performance.",
      },
      {
        question: "Is DigiSales a field sales management platform?",
        answer:
          "Yes. Field Sales, GPS Check-in and Visit Management are among its core capabilities, providing a dedicated focus on on-ground sales execution.",
      },
      {
        question: "Does DigiSales support inside-sales teams?",
        answer:
          "Yes. DigiSales includes Calling and Lead Distribution, along with targets, incentives and performance, making it relevant to inside-sales operations.",
      },
      {
        question: "What is lead distribution in DigiSales?",
        answer:
          "Lead Distribution is a core capability for organising how incoming leads are allocated across a sales team.",
      },
      {
        question: "Does DigiSales include calling management?",
        answer:
          "Calling is listed as one of DigiSales' core capabilities. It supports the product's focus on inside-sales execution.",
      },
      {
        question: "What is GPS Check-in in DigiSales?",
        answer:
          "GPS Check-in is a location-related capability included in the field-sales environment. It supports check-in activities associated with on-ground sales operations.",
      },
      {
        question: "Can DigiSales help manage field visits?",
        answer:
          "Yes. Visit Management is one of its core capabilities and provides a dedicated area for organising visits as part of field-sales activities.",
      },
      {
        question: "Does DigiSales support sales targets?",
        answer:
          "Yes. Targets are included as a core feature, providing a dedicated area for organising sales goals.",
      },
      {
        question: "What is the purpose of incentives in DigiSales?",
        answer:
          "Incentives provide a dedicated area for organising sales incentive-related activities alongside targets and performance.",
      },
      {
        question: "Does DigiSales include sales performance management?",
        answer:
          "Yes. Performance is one of the product's eight core capabilities and provides a dedicated focus on sales execution-related information.",
      },
      {
        question:
          "Can DigiSales be used by businesses with field and inside-sales teams?",
        answer:
          "DigiSales is specifically positioned around field and inside-sales execution. Its features cover lead distribution, calling, field sales, GPS check-ins, visits, targets, incentives and performance.",
      },
      {
        question: "Which industries are supported by DigiSales?",
        answer:
          "DigiCRM-AI's industry coverage includes financial services, property, commerce, mobility and supply chain, healthcare, education, industrial businesses, professional services, creators and influencers, and distribution and channel sales.",
      },
      {
        question: "Does DigiSales adapt to different industries?",
        answer:
          "Yes. DigiSales inherits the selected industry pack's terminology, fields, stages and KPIs, allowing its sales execution structure to reflect the relevant business environment.",
      },
      {
        question: "Can financial services businesses use DigiSales?",
        answer:
          "Financial services is among the platform's industry categories. Its coverage includes fintech, lending and NBFCs, banking, insurance, wealth and investment, broking and payments.",
      },
      {
        question: "Is DigiSales relevant to real estate sales teams?",
        answer:
          "DigiSales includes field and inside-sales execution capabilities, while the platform's property industry coverage includes real estate, construction and property management.",
      },
      {
        question: "Can distribution businesses use DigiSales?",
        answer:
          "Distribution and channel sales are included in the platform's industry coverage, including FMCG Distribution OS, Pharma Distribution OS and Building Materials OS.",
      },
      {
        question: "How is DigiSales different from DigiCRM?",
        answer:
          "DigiCRM is the core sales CRM for managing leads, contacts, companies, deals and pipelines. DigiSales focuses on the execution activities of field and inside-sales teams, including lead distribution, calling, visits, targets and performance.",
      },
      {
        question: "Is DigiSales part of DigiCRM-AI?",
        answer:
          "Yes. DigiSales is one of the products within the wider DigiCRM-AI ecosystem.",
      },
      {
        question: "Is DigiSales currently available?",
        answer:
          "The DigiSales product page currently marks the product as being in beta. Businesses should consider this status when evaluating the product.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 11. FINAL CALL TO ACTION
  // -------------------------------------------------------------------------
  {
    type: "cta",
    id: "digisales-final-cta",
    eyebrow: "DigiSales | Sales Execution",
    title: "Organise Field and Inside-Sales Execution with DigiSales",
    description:
      "Sales performance depends not only on the opportunities a business generates but also on how its representatives manage those opportunities. DigiSales brings lead distribution, calling, field sales, GPS check-ins, visit management, targets, incentives and performance into one sales execution environment. Its industry-aligned structure inherits terminology, fields, stages and KPIs from the selected industry pack, allowing businesses to organise sales activities around their operational context. As part of the DigiCRM-AI ecosystem, DigiSales complements the core CRM by focusing on the day-to-day execution of inside-sales and field-sales operations.",
    primaryLabel: "Contact Us",
    primaryHref: "/contact",
  },
];

export default function DigiSalesContent() {
  return <ProductContentRenderer sections={sections} />;
}
