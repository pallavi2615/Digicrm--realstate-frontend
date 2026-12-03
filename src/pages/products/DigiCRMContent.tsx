
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "what-is-digicrm",
    eyebrow: "Core Sales CRM",
    title: "What Is DigiCRM?",
    description:
      "DigiCRM is a sales-focused customer relationship management platform designed to organise the core activities involved in managing leads and customer relationships.",
    paragraphs: [
      "It provides dedicated areas for maintaining lead records, contacts, company information and deals, while its pipeline helps teams organise opportunities across different stages.",
      "Tasks, meetings, calendar and activities provide additional structure for managing the work associated with sales relationships.",
      "DigiCRM also adapts to the industry pack selected by a business. It inherits the relevant terminology, fields, stages and KPIs from that industry pack, allowing teams to work with a CRM structure that reflects their business environment.",
      "This makes DigiCRM the foundational sales CRM across the wider DigiCRM-AI ecosystem.",
    ],
  },

  {
    type: "features",
    id: "core-features",
    eyebrow: "Explore the Core Features",
    title: "Nine Essential Sales Management Areas",
    description:
      "DigiCRM brings nine essential sales management areas into one workspace.",
    items: [
      {
        title: "Lead Management",
        description:
          "Organise prospective customer records, keep lead information accessible within the CRM, and establish a structured starting point for sales activities and the wider sales journey.",
      },
      {
        title: "Contact Management",
        description:
          "Maintain organised information about individuals, including prospective buyers, existing customers, decision-makers and business representatives. Keep customer-related records accessible and maintain context around relationships.",
      },
      {
        title: "Company Management",
        description:
          "Maintain company-related information separately from individual contact records. Organise organisational records and business relationships, particularly for B2B sales, corporate accounts, institutional relationships and professional services.",
      },
      {
        title: "Deal Management",
        description:
          "Organise potential and ongoing business opportunities. Maintain opportunity-related information within the CRM and connect deals with the wider pipeline, customer records and related activities.",
      },
      {
        title: "Sales Pipeline",
        description:
          "Organise sales opportunities across stages, understand the progression of deals, review ongoing sales activities and use stages and terminology relevant to the selected industry pack.",
      },
      {
        title: "Task Management",
        description:
          "Organise work associated with customer relationships and sales activities, including follow-ups, contacting prospective customers, reviewing opportunities and other sales responsibilities.",
      },
      {
        title: "Meeting Management",
        description:
          "Organise meeting-related information within the CRM workspace and keep conversations with prospective customers, existing clients, business partners and stakeholders connected with wider sales activities.",
      },
      {
        title: "Calendar",
        description:
          "Maintain visibility into meetings, appointments and other scheduled responsibilities within the CRM environment. The Calendar complements Tasks and Meetings.",
      },
      {
        title: "Activity Timeline",
        description:
          "Maintain a structured view of relevant activity associated with CRM records and preserve context around customer and sales-related interactions over time.",
      },
    ],
  },

  {
    type: "steps",
    id: "sales-management-process",
    eyebrow: "Connected Sales Process",
    title: "How DigiCRM Supports the Complete Sales Management Process",
    description:
      "The nine core modules work together to provide a connected environment for organising sales information and activities.",
    items: [
      {
        title: "Maintain Lead Information",
        description:
          "The process begins with prospective customer information. The Leads module provides a central place to organise these records.",
      },
      {
        title: "Organise Customer and Company Records",
        description:
          "The Contacts and Companies modules provide dedicated areas for individual and organisational information.",
      },
      {
        title: "Manage Sales Opportunities",
        description:
          "The Deals module provides a structured environment for organising business opportunities associated with prospective and existing customers.",
      },
      {
        title: "Track Progress Through the Pipeline",
        description:
          "The Pipeline module helps teams organise deals across the stages relevant to their sales process.",
      },
      {
        title: "Coordinate Tasks and Meetings",
        description:
          "Tasks and Meetings provide dedicated areas for organising the work and conversations associated with customer relationships and sales opportunities.",
      },
      {
        title: "Manage Scheduled Activities",
        description:
          "The Calendar provides a central area for maintaining visibility into scheduled activities.",
      },
      {
        title: "Maintain Activity Context",
        description:
          "Activities help keep relevant sales interactions organised within the CRM environment.",
      },
    ],
  },

  {
    type: "text",
    id: "industry-adaptation",
    eyebrow: "Industry-Aligned CRM",
    title: "DigiCRM Adapts to Your Industry",
    description:
      "Different industries do not manage sales relationships in exactly the same way.",
    paragraphs: [
      "A financial services business may organise customer and lending-related information differently from a real estate company. An educational organisation may follow a different sales or admissions journey from a manufacturing or distribution business.",
      "DigiCRM addresses these differences through its connection with industry packs.",
      "The CRM inherits the terminology, fields, stages and KPIs of the selected industry pack. This allows the foundational sales CRM to reflect the language and operating structure relevant to a particular business sector.",
    ],
  },

  {
    type: "features",
    id: "industry-coverage",
    eyebrow: "Industry Coverage",
    title: "One CRM Foundation Across Different Industries",
    description:
      "DigiCRM provides an industry-adapted CRM foundation for different business environments.",
    items: [
      {
        title: "Financial Services",
        description:
          "Fintech, lending and NBFCs, banking, insurance, wealth and investment, broking and payments.",
      },
      {
        title: "Property and Real Estate",
        description:
          "Real estate, construction and property management.",
      },
      {
        title: "Commerce",
        description:
          "Retail, e-commerce, consumer goods and distribution.",
      },
      {
        title: "Mobility and Supply Chain",
        description:
          "Logistics, transportation, automotive and travel and hospitality.",
      },
      {
        title: "Healthcare",
        description:
          "Hospitals, clinics, diagnostics and HealthTech.",
      },
      {
        title: "Education",
        description:
          "Higher education, EdTech, coaching, career and training.",
      },
      {
        title: "Industrial Businesses",
        description:
          "Manufacturing, energy, engineering and B2B services.",
      },
      {
        title: "Professional Services",
        description:
          "Consulting, agencies, legal services, IT services and staffing.",
      },
      {
        title: "Creators and Influencers",
        description:
          "Creator brand deals and influencer agencies.",
      },
      {
        title: "Distribution and Channel Sales",
        description:
          "FMCG Distribution OS, Pharma Distribution OS and Building Materials OS.",
      },
    ],
  },

  {
    type: "features",
    id: "sales-teams",
    eyebrow: "Built Around Sales Teams",
    title: "DigiCRM for Different Sales Teams",
    description:
      "A core sales CRM can support different types of teams because its modules address common customer and opportunity management requirements.",
    items: [
      {
        title: "Sales Representatives",
        description:
          "Organised access to prospective customers, contact information, companies and deals, alongside tasks, meetings and calendar activities for managing daily sales work.",
      },
      {
        title: "Sales Managers",
        description:
          "A structured view of sales opportunities and their progression through the sales process using the Deals and Pipeline modules.",
      },
      {
        title: "Business Development Teams",
        description:
          "Dedicated modules for leads, contacts, companies and deals to support the organisation of prospective customers, organisations and commercial opportunities.",
      },
      {
        title: "Founders and Business Owners",
        description:
          "A common workspace for organising customer information, opportunities and related activities.",
      },
      {
        title: "Industry-Specific Sales Teams",
        description:
          "An industry-pack structure that allows the core CRM to inherit relevant terminology, fields, stages and KPIs for specialised sales processes.",
      },
    ],
  },

  {
    type: "text",
    id: "product-ecosystem",
    eyebrow: "The Wider Product Suite",
    title: "DigiCRM as the Foundation of the DigiCRM-AI Product Suite",
    description:
      "DigiCRM is the core sales CRM within a broader product ecosystem designed to support different business functions.",
    paragraphs: [
      "DigiMarketing focuses on campaigns, customer journeys and attribution. It forms part of the wider product suite for businesses managing marketing-related activities.",
      "DigiSales is positioned around field and inside-sales execution, supporting sales activities beyond the foundational CRM records and pipeline.",
      "DigiService focuses on customer support with SLA-related processes, providing a dedicated product area for service operations.",
      "DigiAI provides AI agents designed to support business activities. It is positioned as the AI agent component of the wider product suite.",
      "DigiFlow is positioned around no-code AI workflow building, providing a dedicated product for organising workflow automation.",
      "DigiVerify focuses on verification and KYC as part of a business workflow. It is relevant to organisations that need verification activities within their operational processes.",
      "DigiPortal provides portals for customers, partners and dealers, supporting external-facing interactions within the broader product ecosystem.",
      "Together, these products extend the capabilities surrounding the core DigiCRM sales environment.",
    ],
  },

  {
    type: "benefits",
    id: "why-choose-digicrm",
    eyebrow: "Why Choose DigiCRM",
    title: "A Structured Foundation for Sales Management",
    description:
      "Choosing a CRM involves more than maintaining a database of customers. Businesses need a structured environment for managing sales opportunities, organising activities and maintaining customer information.",
    items: [
      {
        title: "A Connected Sales Workspace",
        description:
          "Leads, contacts, companies, deals and pipeline are available within the same CRM environment.",
      },
      {
        title: "Structured Sales Activities",
        description:
          "Tasks, meetings, calendar and activities provide dedicated areas for organising everyday sales work.",
      },
      {
        title: "Industry-Aligned Configuration",
        description:
          "DigiCRM inherits terminology, fields, stages and KPIs from the selected industry pack.",
      },
      {
        title: "A Foundation for Wider Business Operations",
        description:
          "DigiCRM sits within a product suite that includes marketing, sales execution, customer service, AI agents, workflow automation, verification and portals.",
      },
      {
        title: "A Configurable Business Environment",
        description:
          "The wider DigiCRM-AI platform supports configurable fields, permissions and workspace settings to align the CRM with business processes.",
      },
    ],
  },

  {
    type: "faq",
    id: "digicrm-faq",
    eyebrow: "Frequently Asked Questions",
    title: "Frequently Asked Questions About DigiCRM",
    items: [
      {
        question: "What is DigiCRM?",
        answer:
          "DigiCRM is the core sales CRM within the DigiCRM-AI product ecosystem. It provides modules for managing leads, contacts, companies, deals, pipelines, tasks, meetings, calendar and activities.",
      },
      {
        question: "What are the main features of DigiCRM?",
        answer:
          "DigiCRM includes nine core areas: Leads, Contacts, Companies, Deals, Pipeline, Tasks, Meetings, Calendar and Activities.",
      },
      {
        question: "Is DigiCRM a sales CRM?",
        answer:
          "Yes. DigiCRM is positioned as the core sales CRM, providing a structured environment for managing customer information, sales opportunities and related activities.",
      },
      {
        question: "Can DigiCRM manage leads and contacts?",
        answer:
          "Yes. DigiCRM includes dedicated Leads and Contacts modules for organising prospective customer information and individual customer records.",
      },
      {
        question: "Does DigiCRM support company management?",
        answer:
          "Yes. The Companies module provides a dedicated area for maintaining organisational records within the CRM.",
      },
      {
        question: "What is deal management in DigiCRM?",
        answer:
          "The Deals module provides a structured environment for organising sales opportunities and maintaining them as part of the sales management process.",
      },
      {
        question: "Does DigiCRM include a sales pipeline?",
        answer:
          "Yes. DigiCRM includes a Pipeline module that helps businesses organise opportunities across different sales stages.",
      },
      {
        question: "Can DigiCRM help manage sales tasks?",
        answer:
          "Yes. The Tasks module provides a dedicated area for organising activities associated with customer relationships and sales work.",
      },
      {
        question: "Does DigiCRM include meeting management?",
        answer:
          "Yes. DigiCRM includes a Meetings module for organising meeting-related information within the CRM workspace.",
      },
      {
        question: "Does DigiCRM have a calendar?",
        answer:
          "Yes. Calendar is one of the core modules, providing a dedicated area for organising scheduled activities.",
      },
      {
        question: "What is the Activities module in DigiCRM?",
        answer:
          "Activities is a core CRM area for maintaining information about relevant sales and customer-related interactions within the workspace.",
      },
      {
        question: "Can DigiCRM adapt to different industries?",
        answer:
          "Yes. DigiCRM inherits terminology, fields, stages and KPIs from the selected industry pack, allowing its structure to reflect the relevant business environment.",
      },
      {
        question: "Which industries are supported by DigiCRM?",
        answer:
          "The platform lists industry coverage across financial services, property, commerce, mobility and supply chain, healthcare, education, industrial businesses, professional services, creators and influencers, and distribution and channel sales.",
      },
      {
        question: "Is DigiCRM suitable for real estate businesses?",
        answer:
          "DigiCRM supports the platform's property industry coverage, which includes real estate, construction and property management. Its industry-pack structure adapts terminology, fields, stages and KPIs to the selected environment.",
      },
      {
        question: "Can fintech and lending businesses use DigiCRM?",
        answer:
          "The platform includes financial services industry coverage, including fintech, lending and NBFCs, banking, insurance, wealth and investment, broking and payments.",
      },
      {
        question: "Can DigiCRM be used by educational institutions?",
        answer:
          "Yes. Education is among the supported industry categories, covering higher education, EdTech, coaching, career and training.",
      },
      {
        question: "How is DigiCRM different from the other products in the suite?",
        answer:
          "DigiCRM is the core sales CRM for managing leads, contacts, companies, deals and pipeline. Other products address additional business functions, including marketing, field and inside sales, customer service, AI agents, workflow automation, verification and portals.",
      },
      {
        question: "Is DigiCRM connected to AI agents?",
        answer:
          "DigiCRM is part of the broader DigiCRM-AI product ecosystem, which includes DigiAI for AI agents and DigiFlow for no-code AI workflow building.",
      },
      {
        question: "Can DigiCRM support different sales processes?",
        answer:
          "DigiCRM inherits terminology, fields and stages from the selected industry pack. This allows the CRM structure to reflect the requirements of different business environments.",
      },
      {
        question: "Who should use DigiCRM?",
        answer:
          "DigiCRM is relevant to sales representatives, sales managers, business development teams, founders and organisations that need a central workspace for managing customer relationships and sales opportunities.",
      },
    ],
  },

  {
    type: "cta",
    id: "digicrm-final-cta",
    eyebrow: "DigiCRM",
    title: "Manage Your Sales Relationships with DigiCRM",
    description:
      "A well-organised sales process begins with reliable customer information and a clear view of business opportunities. DigiCRM brings leads, contacts, companies, deals and pipeline into one core sales CRM, supported by tasks, meetings, calendar and activities. Its industry-aligned structure allows the CRM to inherit the terminology, fields, stages and KPIs relevant to the selected business environment.",
  },
];

export default function DigiCRMContent() {
  return <ProductContentRenderer sections={sections} />;
}
