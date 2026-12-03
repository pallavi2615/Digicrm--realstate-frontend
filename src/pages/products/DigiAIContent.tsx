
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "what-is-digiai",
    eyebrow: "AI Agents for Business Automation, Sales and Customer Support",
    title: "DigiAI: AI Agents That Work with Your Business Data",
    description:
      "DigiAI is an AI-powered product within the DigiCRM-AI ecosystem. It combines an AI assistant grounded in business data with specialised agents designed for different business functions.",
    paragraphs: [
      "Businesses handle a growing number of activities across sales, customer communication, lead qualification, proposal preparation and customer support. Managing these activities manually can create repetitive work and make it harder for teams to maintain consistent processes.",
      "DigiAI brings together an AI Assistant, Sales Agent, Voice Agent, WhatsApp Agent, Lead Qualification, Proposal Generator, Follow-up Agent and Support Agent. Each capability addresses a different part of the business interaction and execution process.",
      "Rather than positioning AI as a separate tool disconnected from business operations, DigiAI is designed to work alongside the wider CRM environment.",
      "Its industry-specific configuration inherits terminology, fields, stages and KPIs from the selected industry pack.",
      "DigiAI is listed as live and is intended for businesses looking to introduce AI assistance and specialised agents into their sales and service workflows.",
    ],
  },

  {
    type: "features",
    id: "digiai-core-features",
    eyebrow: "Explore the Core Features",
    title: "Eight Specialised AI Capabilities",
    description:
      "DigiAI combines a general AI Assistant with agents focused on specific business activities.",
    items: [
      {
        title: "AI Assistant",
        description:
          "Provides AI assistance grounded in the organisation's own data. It is designed to make business context central to the assistance experience, allowing teams to work with information relevant to their organisation rather than relying only on generic context. Its usefulness depends on the information available and the way business data is configured.",
      },
      {
        title: "Sales Agent",
        description:
          "Provides a specialised AI capability for sales-related activities. It sits alongside lead qualification, proposal generation and follow-up capabilities, addressing sales work within the wider business environment.",
      },
      {
        title: "Voice Agent",
        description:
          "Provides an AI agent capability for voice interactions. It extends the specialised agent environment into voice-based communication, which can be relevant to sales enquiries, customer communication and service-related conversations. Exact workflows and supported voice functions depend on product configuration.",
      },
      {
        title: "WhatsApp Agent",
        description:
          "Provides an AI agent capability focused on WhatsApp interactions. It is a dedicated messaging-focused agent within the wider CRM and AI environment. Businesses should verify the specific WhatsApp Agent configuration and supported functionality before assuming automated message delivery or complete conversational automation.",
      },
      {
        title: "Lead Qualification",
        description:
          "Supports the process of assessing incoming business opportunities. It provides a dedicated capability for understanding the relevance and potential of incoming enquiries and sits alongside the Sales Agent and Follow-up Agent within the wider sales-oriented AI environment.",
      },
      {
        title: "Proposal Generator",
        description:
          "Supports proposal preparation within the wider sales environment. Proposal preparation can involve gathering information, organising content and ensuring that the document reflects a prospect's requirements. The final proposal should be reviewed by the appropriate business representative before it is shared with a customer.",
      },
      {
        title: "Follow-up Agent",
        description:
          "Supports follow-up activities after an initial enquiry or sales interaction. These may involve checking whether a prospect has reviewed a proposal, responding to an earlier enquiry or continuing a sales conversation. It complements the Sales Agent and Lead Qualification capabilities.",
      },
      {
        title: "Support Agent",
        description:
          "Provides an AI capability focused on customer support activities. It complements DigiService, the customer service product within the wider DigiCRM-AI ecosystem. AI-assisted policy answers require published and approved knowledge, reviewed and authorised before being used for customer-facing answers.",
      },
    ],
  },

  {
    type: "features",
    id: "business-data-assistant",
    eyebrow: "Business-Contextual Assistance",
    title: "AI Assistance Grounded in Your Own Business Data",
    description:
      "Business teams often need assistance that reflects their own products, customers, processes and internal information rather than only broad, general information.",
    items: [
      {
        title: "Business-Contextual Assistance",
        description:
          "The AI Assistant is positioned around the organisation's own data. This makes business context central to the assistance experience and is intended to make AI-assisted interactions more relevant to the organisation.",
      },
      {
        title: "Work with Business Information",
        description:
          "Teams may need to work with information related to customer records, sales activities, products, services or internal processes. A business-data-grounded assistant is intended to bring relevant organisational context into AI-assisted activities.",
      },
      {
        title: "Support Across Business Activities",
        description:
          "The AI Assistant sits alongside specialised agents for sales, qualification, proposals, follow-ups and support, creating a broader AI environment for general assistance and specialised business tasks.",
      },
      {
        title: "Configured Business Context",
        description:
          "The usefulness of the assistant's responses depends on the information available to it and the way the business data is configured.",
      },
    ],
  },

  {
    type: "steps",
    id: "digiai-agent-groups",
    eyebrow: "One AI Environment",
    title: "How DigiAI Brings Specialised AI Agents Together",
    description:
      "The AI Assistant provides broader interaction grounded in business data. Specialised agents address individual functions such as sales, voice communication, WhatsApp, lead qualification, proposal preparation, follow-ups and customer support.",
    items: [
      {
        title: "Business Information and Assistance",
        description:
          "AI Assistant: Provides AI assistance grounded in the organisation's own data.",
      },
      {
        title: "Sales and Customer Acquisition",
        description:
          "Sales Agent: AI capability for sales-related activities. Lead Qualification: Dedicated capability for assessing incoming leads. Proposal Generator: Dedicated capability for proposal preparation. Follow-up Agent: Dedicated capability for follow-up activities.",
      },
      {
        title: "Business Communication",
        description:
          "Voice Agent: AI agent capability for voice interactions. WhatsApp Agent: AI agent capability for WhatsApp interactions.",
      },
      {
        title: "Customer Service",
        description:
          "Support Agent: AI capability for customer support activities.",
      },
    ],
  },

  {
    type: "features",
    id: "digiai-sales-and-communication",
    eyebrow: "Sales and Business Communication",
    title: "Specialised Assistance Across Sales and Communication",
    description:
      "DigiAI addresses different parts of the sales and communication process through dedicated agent capabilities.",
    items: [
      {
        title: "Support the Sales Process",
        description:
          "Sales teams manage enquiries, customer conversations, opportunities and ongoing sales activities. The Sales Agent provides a dedicated AI capability for sales-related work alongside lead qualification, proposal generation and follow-up.",
      },
      {
        title: "Work Alongside the CRM",
        description:
          "DigiCRM provides the wider sales CRM environment for leads, contacts, companies, deals, pipelines, tasks, meetings, calendar and activities. DigiAI complements this environment with specialised AI assistance for sales-related work.",
      },
      {
        title: "Voice as a Communication Mode",
        description:
          "The Voice Agent gives voice interactions a dedicated place within the broader AI agent environment. The exact workflows and supported voice functions depend on product configuration. Businesses should confirm the available setup before relying on specific calling or telephony capabilities.",
      },
      {
        title: "Messaging-Focused AI",
        description:
          "The WhatsApp Agent is specifically associated with WhatsApp interactions and complements the platform's other communication and business workflow capabilities. Its functionality must be understood in the context of the configured communication workflow.",
      },
      {
        title: "Setup and Communication Requirements",
        description:
          "The wider DigiCRM-AI environment currently uses click-to-send WhatsApp links for certain messaging workflows. This should not be interpreted as confirmation of full WhatsApp Business API automation across all products or workflows. Verify the specific WhatsApp Agent configuration before assuming automated message delivery or complete conversational automation.",
      },
    ],
  },

  {
    type: "features",
    id: "digiai-sales-workflow",
    eyebrow: "Sales and Customer Acquisition",
    title: "AI Support Across the Sales Process",
    description:
      "The sales-oriented capabilities address different stages and responsibilities within customer acquisition and sales communication.",
    items: [
      {
        title: "Lead Qualification",
        description:
          "Not every incoming lead represents the same level of business opportunity. Lead Qualification provides a dedicated capability for assessing incoming enquiries and understanding their relevance to the products or services a business offers.",
      },
      {
        title: "Connect Qualification with Sales Activities",
        description:
          "Lead Qualification sits alongside the Sales Agent and Follow-up Agent, placing qualification within a wider sales-oriented AI environment.",
      },
      {
        title: "Proposal Preparation",
        description:
          "The Proposal Generator supports the proposal creation stage. It sits alongside the Sales Agent, Lead Qualification and Follow-up Agent, connecting proposal-related work with other sales activities.",
      },
      {
        title: "Review Before Sharing",
        description:
          "The final proposal should be reviewed by the appropriate business representative before it is shared with a customer.",
      },
      {
        title: "Follow-up Activities",
        description:
          "The Follow-up Agent supports communication after an enquiry, conversation or proposal. It provides a specialised AI function for maintaining continuity across sales interactions.",
      },
    ],
  },

  {
    type: "features",
    id: "digiai-support-agent",
    eyebrow: "Customer Service",
    title: "AI Assistance for Customer Support",
    description:
      "The Support Agent provides a specialised AI capability for customer service, while DigiService provides the wider environment for organising support operations.",
    items: [
      {
        title: "Support-Focused AI Capability",
        description:
          "DigiAI includes a Support Agent designed for customer support activities. It provides a dedicated AI capability for service enquiries rather than treating support as an extension of general sales assistance.",
      },
      {
        title: "Connection with DigiService",
        description:
          "DigiService provides the wider service management environment, including Tickets, SLA policies, Escalations, Macros, Knowledge Base, Customer Portal and WhatsApp Support.",
      },
      {
        title: "Knowledge and Policy Considerations",
        description:
          "AI-assisted policy answers require published and approved knowledge. Businesses should ensure that policy information is reviewed and authorised before it is used as a basis for customer-facing answers.",
      },
    ],
  },

  {
    type: "features",
    id: "digiai-business-teams",
    eyebrow: "Built Around Business Functions",
    title: "DigiAI for Different Business Teams",
    description:
      "AI requirements differ across business functions. DigiAI's specialised agent structure addresses several of these functions.",
    items: [
      {
        title: "Founders and Business Owners",
        description:
          "Business owners need visibility across different activities without relying on separate tools for every operational requirement. DigiAI brings business-data-grounded assistance and specialised agents into one product environment.",
      },
      {
        title: "Sales Teams",
        description:
          "Sales teams can use the Sales Agent, Lead Qualification, Proposal Generator and Follow-up Agent. These agents address different stages and responsibilities within the sales process.",
      },
      {
        title: "Customer Support Teams",
        description:
          "Customer support teams can use the Support Agent for service-related AI assistance. DigiService complements this capability with ticket management, SLA policies, escalations, macros, a knowledge base and a customer portal.",
      },
      {
        title: "Marketing and Customer Acquisition Teams",
        description:
          "Teams involved in customer acquisition can benefit from the connection between lead qualification, follow-up and the wider marketing and CRM environment. DigiMarketing provides the broader campaign and customer journey product.",
      },
      {
        title: "Operations Teams",
        description:
          "Operations teams often need access to business information and coordination across different functions. The AI Assistant provides a business-data-grounded assistance capability, while specialised agents address individual business activities. Exact operational workflows depend on product configuration and available capabilities.",
      },
    ],
  },

  {
    type: "text",
    id: "industry-adaptation",
    eyebrow: "Industry-Aligned AI",
    title: "DigiAI Across Different Industries",
    description:
      "DigiAI inherits terminology, fields, stages and KPIs from the selected industry pack. This helps align its AI environment with the business context in which it is used.",
    paragraphs: [
      "The wider DigiCRM-AI industry coverage includes financial services, property, commerce, mobility and supply chain, healthcare, education, industrial businesses, professional services, creators and influencers, and distribution and channel sales.",
    ],
  },

  {
    type: "features",
    id: "digiai-industry-coverage",
    eyebrow: "Industry Coverage",
    title: "AI Assistance Across Business Sectors",
    description:
      "The selected industry pack provides the terminology, fields, stages and KPIs inherited by DigiAI.",
    items: [
      {
        title: "Financial Services",
        description:
          "Includes fintech, lending and NBFCs, banking, insurance, wealth and investment, broking and payments. AI assistance and specialised agents can be relevant to sales enquiries, lead qualification, proposal preparation, follow-ups and customer support.",
      },
      {
        title: "Property and Real Estate",
        description:
          "Includes real estate, construction and property management. DigiAI's sales and follow-up capabilities are relevant to businesses managing enquiries and customer communication in these sectors.",
      },
      {
        title: "Commerce",
        description:
          "Includes retail, e-commerce, consumer goods and distribution. Businesses in these categories can use the AI agent environment in conjunction with their wider customer and sales operations.",
      },
      {
        title: "Mobility and Supply Chain",
        description:
          "Includes logistics, transportation, automotive and travel and hospitality. The selected industry pack provides the terminology, fields, stages and KPIs inherited by DigiAI.",
      },
      {
        title: "Healthcare",
        description:
          "Includes hospitals, clinics, diagnostics and HealthTech. DigiAI provides a specialised AI agent environment that can be configured in line with the selected healthcare industry pack.",
      },
      {
        title: "Education",
        description:
          "Includes higher education, EdTech, coaching, career and training. Sales, lead qualification and support capabilities are relevant to businesses managing enquiries and customer interactions in the education sector.",
      },
      {
        title: "Industrial",
        description:
          "Includes manufacturing, energy, engineering and B2B services. DigiAI's business-data-grounded assistant and specialised agents can form part of the wider operational environment for these businesses.",
      },
      {
        title: "Professional Services",
        description:
          "Includes consulting, agencies, legal services, IT services and staffing. The AI Assistant and specialised sales and support agents address different activities within professional service operations.",
      },
      {
        title: "Creators and Influencers",
        description:
          "Includes creator brand deals and influencer agencies. DigiAI's sales and follow-up capabilities are relevant to businesses managing commercial enquiries and relationship-based interactions.",
      },
      {
        title: "Distribution and Channel Sales",
        description:
          "Includes FMCG Distribution OS, Pharma Distribution OS and Building Materials OS. Industry-specific terminology, fields, stages and KPIs help align the AI environment with the selected distribution context.",
      },
    ],
  },

  {
    type: "text",
    id: "product-ecosystem",
    eyebrow: "The Wider Product Suite",
    title: "DigiAI and the Wider DigiCRM-AI Product Ecosystem",
    description:
      "DigiAI is the AI-focused product within a broader ecosystem covering CRM, marketing, sales execution, customer service, workflow automation, verification and portals.",
    paragraphs: [
      "DigiCRM — Core Sales CRM: Provides the core environment for managing leads, contacts, companies, deals, pipelines, tasks, meetings, calendar and activities.",
      "DigiMarketing — Campaigns and Customer Journeys: Covers campaigns, email, WhatsApp, SMS, landing pages, lead capture, segmentation, journeys and attribution. It is listed as a beta product.",
      "DigiSales — Field and Inside-Sales Execution: Focuses on lead distribution, calling, field sales, GPS check-ins, visit management, targets, incentives and performance. It is listed as a beta product.",
      "DigiService — Customer Support and Service Management: Provides tickets, SLA policies, escalations, macros, a knowledge base, a customer portal and WhatsApp Support.",
      "DigiFlow — No-Code AI Workflow Builder: Is positioned as the no-code AI workflow builder within the product ecosystem.",
      "DigiVerify — Verification and KYC: Provides verification and KYC as a workflow step within the broader business environment.",
      "DigiPortal — Customer, Partner and Dealer Portals: Provides portals for customers, partners and dealers.",
      "Together, these products create a connected business software environment, with DigiAI providing the specialised AI agent capabilities.",
    ],
  },

  {
    type: "benefits",
    id: "why-choose-digiai",
    eyebrow: "Why Choose DigiAI",
    title: "Business AI Assistance Built Around Specialised Agents",
    description:
      "Businesses considering AI adoption need to identify where AI assistance can fit into their existing operations. DigiAI brings together a business-data-grounded AI Assistant and specialised agents for several important business functions.",
    items: [
      {
        title: "Business-Data-Grounded AI Assistance",
        description:
          "The AI Assistant is designed to work with the organisation's own data.",
      },
      {
        title: "Specialised Agents",
        description:
          "Dedicated capabilities address sales, voice, WhatsApp, lead qualification, proposals, follow-ups and customer support.",
      },
      {
        title: "Sales-Focused AI",
        description:
          "Sales Agent, Lead Qualification, Proposal Generator and Follow-up Agent address different sales-related activities.",
      },
      {
        title: "Communication-Focused Agents",
        description:
          "Voice Agent and WhatsApp Agent extend the specialised agent lineup into business communication.",
      },
      {
        title: "Customer Support Assistance",
        description:
          "The Support Agent provides an AI capability focused on customer service.",
      },
      {
        title: "Industry-Aligned Configuration",
        description:
          "DigiAI inherits terminology, fields, stages and KPIs from the selected industry pack.",
      },
      {
        title: "Connected Product Ecosystem",
        description:
          "DigiAI sits alongside CRM, marketing, sales execution, service management, workflow automation, verification and portal products.",
      },
    ],
  },

  {
    type: "text",
    id: "digiai-configuration",
    eyebrow: "Configuration and Knowledge",
    title: "Business Data, Knowledge and Agent Configuration",
    description:
      "DigiAI's AI Assistant is grounded in the organisation's own data, and its specialised agents address different business functions.",
    paragraphs: [
      "The information available to the assistant depends on the configured business data and knowledge.",
      "The AI Assistant's usefulness depends on the information available to it and the way the business data is configured.",
      "Businesses should configure the relevant data, knowledge and communication workflows for their intended use.",
      "AI-assisted policy answers require published and approved knowledge. Businesses should ensure that policy information is reviewed and authorised before using it for customer-facing answers.",
      "The exact workflows and supported voice functions depend on product configuration. WhatsApp Agent functionality should also be confirmed against the specific communication setup.",
    ],
  },

  {
    type: "faq",
    id: "digiai-faq",
    eyebrow: "Frequently Asked Questions",
    title: "Frequently Asked Questions About DigiAI",
    items: [
      {
        question: "What is DigiAI?",
        answer:
          "DigiAI is an AI agent product within the DigiCRM-AI ecosystem. It combines an AI Assistant grounded in business data with specialised agents for sales, voice, WhatsApp, lead qualification, proposal generation, follow-ups and customer support.",
      },
      {
        question: "What are the main features of DigiAI?",
        answer:
          "DigiAI includes eight listed capabilities: AI Assistant, Sales Agent, Voice Agent, WhatsApp Agent, Lead Qualification, Proposal Generator, Follow-up Agent and Support Agent.",
      },
      {
        question: "Is DigiAI a general-purpose AI chatbot?",
        answer:
          "DigiAI is positioned as more than a general-purpose chatbot. Its AI Assistant is grounded in business data, and the product includes specialised agents for specific business functions.",
      },
      {
        question: "What does the DigiAI Assistant do?",
        answer:
          "The AI Assistant provides AI assistance grounded in the organisation's own data. Its usefulness depends on the information available and the way the business environment is configured.",
      },
      {
        question: "What is the DigiAI Sales Agent?",
        answer:
          "The Sales Agent is a specialised AI capability focused on sales-related activities. It sits alongside lead qualification, proposal generation and follow-up capabilities.",
      },
      {
        question: "What is the DigiAI Voice Agent?",
        answer:
          "The Voice Agent is a specialised AI capability for voice interactions. The exact supported voice workflows depend on the product configuration.",
      },
      {
        question: "Does DigiAI include a WhatsApp Agent?",
        answer:
          "Yes. WhatsApp Agent is one of DigiAI's listed specialised capabilities. The specific communication workflow and setup should be confirmed before assuming full WhatsApp Business API automation.",
      },
      {
        question: "What is Lead Qualification in DigiAI?",
        answer:
          "Lead Qualification is a dedicated capability for the lead assessment stage of the sales process. It sits alongside the Sales Agent and Follow-up Agent.",
      },
      {
        question: "Does DigiAI generate sales proposals?",
        answer:
          "DigiAI includes a Proposal Generator as one of its specialised capabilities. It is designed to support proposal preparation within the wider sales environment. The final proposal should be reviewed by the appropriate business representative before it is shared with a customer.",
      },
      {
        question: "What does the DigiAI Follow-up Agent do?",
        answer:
          "The Follow-up Agent is focused on follow-up activities within business communication and sales processes.",
      },
      {
        question: "Does DigiAI have a customer support agent?",
        answer:
          "Yes. DigiAI includes a Support Agent for customer service activities. It complements DigiService, which provides the wider service management environment.",
      },
      {
        question: "How is DigiAI different from DigiCRM?",
        answer:
          "DigiCRM is the core sales CRM for managing leads, contacts, companies, deals, pipelines and sales activities. DigiAI focuses on business-data-grounded AI assistance and specialised agents for sales, communication, qualification, proposals, follow-ups and support.",
      },
      {
        question: "How is DigiAI different from DigiFlow?",
        answer:
          "DigiAI focuses on the AI Assistant and specialised business agents. DigiFlow is positioned separately as the no-code AI workflow builder within the DigiCRM-AI ecosystem.",
      },
      {
        question: "Can DigiAI be used by different industries?",
        answer:
          "Yes. DigiAI is designed to inherit terminology, fields, stages and KPIs from the selected industry pack. The wider platform covers financial services, property, commerce, mobility and supply chain, healthcare, education, industrial businesses, professional services, creators and influencers, and distribution and channel sales.",
      },
      {
        question: "Can DigiAI support sales and customer service teams?",
        answer:
          "Yes. Its specialised lineup includes Sales Agent, Lead Qualification, Proposal Generator and Follow-up Agent for sales-related activities, as well as Support Agent for customer service.",
      },
      {
        question: "Does DigiAI use a business knowledge base?",
        answer:
          "DigiAI's AI Assistant is described as being grounded in the organisation's own data. The wider DigiCRM-AI ecosystem also includes AI and knowledge capabilities. The information available to the assistant depends on the configured business data and knowledge.",
      },
      {
        question: "Can AI agents answer company policy questions?",
        answer:
          "AI-assisted policy answers require published and approved knowledge. Businesses should ensure that policy information is reviewed and authorised before using it for customer-facing answers.",
      },
      {
        question: "Is DigiAI live or in beta?",
        answer:
          "DigiAI is listed as live on its product page. This is distinct from products such as DigiMarketing and DigiSales, which are listed as being in beta.",
      },
      {
        question: "Does DigiAI require configuration?",
        answer:
          "The AI Assistant is grounded in business data, and DigiAI inherits configuration from the selected industry pack. Businesses should configure the relevant data, knowledge and communication workflows for their intended use.",
      },
      {
        question: "Who should use DigiAI?",
        answer:
          "DigiAI is relevant to businesses looking to introduce AI assistance into sales, lead qualification, proposal preparation, follow-ups, voice communication, WhatsApp interactions and customer support.",
      },
    ],
  },

  {
    type: "cta",
    id: "digiai-final-cta",
    eyebrow: "DigiAI",
    title: "Bring Business AI Agents into Your Operations with DigiAI",
    description:
      "AI becomes more relevant to business operations when it is connected to organisational information and designed around specific business activities. DigiAI combines an AI Assistant grounded in business data with specialised agents for sales, voice, WhatsApp, lead qualification, proposal generation, follow-ups and customer support. Its industry-aligned configuration and position within the wider DigiCRM-AI ecosystem make it part of a broader approach to connecting customer management, business communication and AI-assisted operations.",
  },
];

export default function DigiAIContent() {
  return <ProductContentRenderer sections={sections} />;
}
