
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "what-is-digiservice",
    eyebrow: "Customer Support · SLA Management · Omnichannel Ticketing",
    title: "What Is DigiService?",
    description:
      "DigiService is a customer support and service management product within the DigiCRM-AI ecosystem. It focuses on ticket management, service-level agreements, escalations and customer self-service.",
    paragraphs: [
      "Customer support is an ongoing operational responsibility. Businesses need to receive customer enquiries, organise support requests, assign responsibility, respond within expected timelines and maintain consistency across service interactions.",
      "As customer volumes increase, managing these activities through disconnected communication channels can make it difficult to track open requests, identify delays and maintain visibility into service performance.",
      "DigiService brings together omnichannel ticketing, SLA policies, escalations, macros, a knowledge base, a customer portal and WhatsApp support.",
      "The platform is designed to help businesses organise support operations around defined service processes. It provides a central environment for managing customer requests, maintaining service expectations and giving customers access to self-service resources.",
      "DigiService adapts to the selected industry pack, inheriting its terminology, fields, stages and KPIs. This allows support teams to work with a service management structure aligned with their business environment.",
    ],
  },

  {
    type: "features",
    id: "digiservice-core-features",
    eyebrow: "Explore the Core Features",
    title: "Seven Core Customer Support Capabilities",
    description:
      "DigiService brings important service activities into one workspace, helping businesses establish a more organised approach to customer support.",
    items: [
      {
        title: "Ticket Management",
        description:
          "Organise customer support requests involving product questions, service issues, account enquiries, technical problems, complaints or requests for assistance. Maintain organised records, bring support issues into a dedicated ticketing environment and connect ticket management with SLA policies and escalation processes.",
      },
      {
        title: "SLA Management",
        description:
          "Define service-level policies and manage response commitments. SLA policies establish service expectations, provide a framework for managing response or resolution timelines and help teams organise support work around defined commitments.",
      },
      {
        title: "Escalation Management",
        description:
          "Structure the handling of support requests that require additional attention. Escalations complement ticket management and SLA policies by providing a process for requests that need further review or intervention.",
      },
      {
        title: "Macros",
        description:
          "Use predefined responses and actions to support consistent service interactions. Macros help teams handle recurring enquiries, reduce repetitive manual response preparation and establish a more standardised approach to routine support.",
      },
      {
        title: "Knowledge Base",
        description:
          "Maintain organised information that can help customers and support teams find relevant answers. A knowledge base provides a reference for approved guidance, frequently required information and other content relevant to customer support.",
      },
      {
        title: "Customer Portal",
        description:
          "Provide customers with a dedicated self-service environment. The Customer Portal adds a customer-facing component to the internal ticketing and service management environment. Exact portal functions depend on the implemented configuration.",
      },
      {
        title: "WhatsApp Support",
        description:
          "Include WhatsApp as part of the customer support channel mix. The current WhatsApp workflow uses click-to-send links. It should not be interpreted as full WhatsApp Business API automation or an automatically operating messaging system.",
      },
    ],
  },

  {
    type: "text",
    id: "omnichannel-ticketing",
    eyebrow: "Connected Customer Support",
    title: "Omnichannel Ticketing: Bring Customer Support into a Structured Environment",
    description:
      "Customers may approach a business through different communication channels. Support teams need a way to organise these interactions and maintain continuity in the handling of customer requests.",
    paragraphs: [
      "DigiService positions omnichannel ticketing as a central part of its customer support offering.",
      "An omnichannel approach focuses on organising support interactions across supported channels rather than treating each communication method as an entirely separate service process.",
      "The ticketing environment provides a structured foundation for managing these requests.",
      "This approach is relevant when customers use different channels to seek assistance, support teams need a common environment for handling requests, service commitments need to be considered alongside incoming tickets, common enquiries require consistent responses, and customers need access to self-service resources.",
      "The channels and workflows available depend on the product's implemented configuration and the required setup.",
    ],
  },

  {
    type: "steps",
    id: "customer-support-journey",
    eyebrow: "How DigiService Works",
    title: "The Seven-Step Customer Support Journey",
    description:
      "The seven core capabilities work together to address different parts of the customer service process.",
    items: [
      {
        title: "Receive and Organise Support Requests",
        description:
          "Customer enquiries and issues need to be organised before teams can manage them effectively. The Tickets module provides the central structure for managing support requests.",
      },
      {
        title: "Apply Service-Level Expectations",
        description:
          "SLA policies establish service commitments associated with customer support. They provide a framework for organising response expectations and managing service timelines.",
      },
      {
        title: "Escalate Requests That Need Additional Attention",
        description:
          "Some requests may require further review or intervention. Escalations provide a dedicated capability for organising these situations within the support environment.",
      },
      {
        title: "Use Macros for Common Interactions",
        description:
          "Support teams may encounter recurring enquiry types. Macros provide a way to support consistent handling of common support interactions.",
      },
      {
        title: "Refer to the Knowledge Base",
        description:
          "The Knowledge Base provides an organised reference for support-related information. Relevant information can help support teams respond to customer enquiries and maintain consistency.",
      },
      {
        title: "Provide a Customer Self-Service Environment",
        description:
          "The Customer Portal adds a customer-facing self-service component to the wider support experience.",
      },
      {
        title: "Include WhatsApp in the Support Channel Mix",
        description:
          "WhatsApp Support provides another communication option within DigiService's omnichannel support positioning, subject to the available click-to-send workflow and required setup.",
      },
    ],
  },

  {
    type: "features",
    id: "support-teams",
    eyebrow: "Built Around Support Operations",
    title: "DigiService for Different Support Teams",
    description:
      "Customer support responsibilities vary depending on the size of the organisation, its service model and the types of customers it serves.",
    items: [
      {
        title: "Customer Support Representatives",
        description:
          "Support representatives handle customer questions, service requests and issues. Ticket management provides a structured environment for organising these requests, while macros and knowledge resources can support consistent responses.",
      },
      {
        title: "Support Managers",
        description:
          "Support managers need visibility into service operations and the commitments associated with customer requests. SLA policies and escalations provide dedicated areas for organising service expectations and requests requiring additional attention.",
      },
      {
        title: "Technical Support Teams",
        description:
          "Technical support teams handle issues that may require investigation or further intervention. Ticket management and escalation processes provide a structured environment for organising these requests.",
      },
      {
        title: "Customer Experience Teams",
        description:
          "Customer experience teams focus on the quality and consistency of interactions across the customer journey. Ticketing, knowledge resources, customer self-service and messaging support provide relevant capabilities for organising customer service interactions.",
      },
      {
        title: "Service Administrators",
        description:
          "Service administrators need to maintain policies, information and processes that support customer service operations. The Knowledge Base and configurable workspace settings provide a foundation for organising service-related information and access.",
      },
    ],
  },

  {
    type: "text",
    id: "industry-adaptation",
    eyebrow: "Industry-Aligned Support",
    title: "DigiService Across Different Industries",
    description:
      "Customer support requirements differ across industries. A healthcare organisation may manage different service enquiries from a financial services business, while an educational institution may need a different support structure from a logistics or manufacturing company.",
    paragraphs: [
      "DigiService inherits terminology, fields, stages and KPIs from the selected industry pack. This allows the support environment to reflect the relevant business context.",
    ],
  },

  {
    type: "features",
    id: "industry-coverage",
    eyebrow: "Industry Coverage",
    title: "Customer Support Across Business Sectors",
    description:
      "The platform's industry coverage provides the business context for aligning the DigiService support environment.",
    items: [
      {
        title: "Financial Services",
        description:
          "Financial services businesses handle customer enquiries relating to financial products, accounts and services. Coverage includes fintech, lending and NBFCs, banking, insurance, wealth and investment, broking and payments.",
      },
      {
        title: "Property and Real Estate",
        description:
          "Real estate businesses may handle enquiries from buyers, tenants, property owners and other stakeholders. Coverage includes real estate, construction and property management.",
      },
      {
        title: "Commerce",
        description:
          "Retail, e-commerce and consumer goods businesses handle customer questions and service requests relating to products and commercial interactions. Coverage includes retail, e-commerce, consumer goods and distribution.",
      },
      {
        title: "Mobility and Supply Chain",
        description:
          "Logistics, transportation, automotive and travel and hospitality businesses may need to manage customer enquiries across different service interactions.",
      },
      {
        title: "Healthcare",
        description:
          "Hospitals, clinics, diagnostics businesses and HealthTech organisations handle different types of service enquiries and customer interactions.",
      },
      {
        title: "Education",
        description:
          "Educational institutions and education businesses may receive enquiries from students, parents and other stakeholders. Coverage includes higher education, EdTech, coaching, career and training.",
      },
      {
        title: "Industrial Businesses",
        description:
          "Manufacturing, energy, engineering and B2B service organisations may manage customer service requests relating to their products, services and business relationships.",
      },
      {
        title: "Professional Services",
        description:
          "Consulting firms, agencies, legal service providers, IT services companies and staffing businesses manage client enquiries and service-related interactions.",
      },
      {
        title: "Creators and Influencers",
        description:
          "Creator businesses and influencer agencies may manage enquiries and service interactions associated with their commercial relationships. Coverage includes creator brand deals and influencer agencies.",
      },
      {
        title: "Distribution and Channel Sales",
        description:
          "Distribution businesses may handle service enquiries from dealers, partners and other channel participants. Coverage includes FMCG Distribution OS, Pharma Distribution OS and Building Materials OS.",
      },
    ],
  },

  {
    type: "text",
    id: "product-ecosystem",
    eyebrow: "The Wider Product Suite",
    title: "DigiService and the DigiCRM-AI Product Ecosystem",
    description:
      "DigiService focuses on customer support and service management. It complements other products in the DigiCRM-AI ecosystem that address customer acquisition, sales execution, finance and business workflows.",
    paragraphs: [
      "DigiCRM — Core Sales CRM: Provides the foundational sales CRM environment for managing leads, contacts, companies, deals, pipelines, tasks, meetings, calendar and activities.",
      "DigiMarketing — Campaigns and Customer Journeys: Focuses on campaigns, email, WhatsApp, SMS, landing pages, lead capture, segmentation, customer journeys and attribution.",
      "DigiSales — Field and Inside-Sales Execution: Focuses on lead distribution, calling, field sales, GPS check-ins, visit management, targets, incentives and performance.",
      "DigiAI — AI Agents for Business Activities: Focuses on AI agents designed to support business activities within the wider product ecosystem.",
      "DigiFlow — No-Code AI Workflow Builder: Is positioned around no-code AI workflow building, providing a dedicated product for organising workflow automation.",
      "DigiVerify — Verification and KYC: Focuses on verification and KYC as part of business workflows.",
      "DigiPortal — Customer, Partner and Dealer Portals: Provides portals for customers, partners and dealers, supporting external-facing interactions within the broader product suite.",
      "Together, these products address different areas of business operations, with DigiService concentrating on customer support, SLA management and service delivery.",
    ],
  },

  {
    type: "benefits",
    id: "why-choose-digiservice",
    eyebrow: "Why Choose DigiService",
    title: "A Structured Approach to Customer Support Management",
    description:
      "A structured customer service environment needs to address more than incoming enquiries. Businesses also need to manage service commitments, organise escalations, maintain useful information and provide customers with appropriate self-service options.",
    items: [
      {
        title: "Omnichannel Ticketing",
        description:
          "Organise customer support requests through a structured ticketing environment.",
      },
      {
        title: "SLA Policies",
        description:
          "Establish service-level expectations for managing support requests.",
      },
      {
        title: "Escalations",
        description:
          "Provide a dedicated process for requests that need additional attention.",
      },
      {
        title: "Macros",
        description:
          "Support consistent handling of common customer enquiries.",
      },
      {
        title: "Knowledge Base",
        description:
          "Maintain organised information for customer support activities.",
      },
      {
        title: "Customer Portal",
        description:
          "Provide customers with a dedicated self-service environment.",
      },
      {
        title: "WhatsApp Support",
        description:
          "Include WhatsApp within the support channel mix through the available communication workflow.",
      },
      {
        title: "Industry-Aligned Configuration",
        description:
          "Inherit terminology, fields, stages and KPIs from the selected industry pack.",
      },
    ],
  },

  {
    type: "text",
    id: "knowledge-base-guidance",
    eyebrow: "Knowledge Base Considerations",
    title: "Maintain Accurate and Approved Support Information",
    description:
      "The usefulness of a knowledge base depends on the quality, accuracy and maintenance of the information it contains.",
    paragraphs: [
      "A knowledge base helps businesses organise useful information in a structured environment. This can include approved guidance, frequently required information and other content relevant to customer support.",
      "Support teams can refer to organised knowledge when responding to customer enquiries. Maintaining relevant information in one place provides a foundation for more consistent service communication.",
      "Knowledge resources can also support customer self-service by making relevant information accessible through the wider support experience.",
      "Where AI-assisted policy answers are used, the relevant knowledge must be published and approved. Businesses should not treat unpublished or unapproved information as an authoritative basis for policy responses.",
    ],
  },

  {
    type: "text",
    id: "whatsapp-support-considerations",
    eyebrow: "Communication Channel Considerations",
    title: "WhatsApp Support and Messaging Setup",
    description:
      "DigiService lists WhatsApp Support as one of its core capabilities and includes WhatsApp in its broader omnichannel support positioning.",
    paragraphs: [
      "The current WhatsApp workflow uses click-to-send links. This should not be interpreted as full WhatsApp Business API automation or an automatically operating messaging system.",
      "Messaging and external integrations require the relevant setup. Businesses should account for the available communication workflow when planning their support operations.",
      "The channels and workflows available depend on the product's implemented configuration and the required setup.",
    ],
  },

  {
    type: "faq",
    id: "digiservice-faq",
    eyebrow: "Frequently Asked Questions",
    title: "Frequently Asked Questions About DigiService",
    items: [
      {
        question: "What is DigiService?",
        answer:
          "DigiService is a customer support and service management product within the DigiCRM-AI ecosystem. It focuses on omnichannel ticketing, SLA policies, escalations, macros, a knowledge base, a customer portal and WhatsApp support.",
      },
      {
        question: "What are the main features of DigiService?",
        answer:
          "DigiService includes seven core capabilities: Tickets, SLA, Escalations, Macros, Knowledge Base, Customer Portal and WhatsApp Support.",
      },
      {
        question: "Does DigiService support omnichannel ticketing?",
        answer:
          "Yes. Omnichannel ticketing is a central part of DigiService's positioning. It provides a structured environment for organising customer support requests across supported communication channels.",
      },
      {
        question: "What is ticket management in DigiService?",
        answer:
          "Ticket management provides a dedicated environment for organising customer support requests, helping teams maintain structured records of enquiries and service issues.",
      },
      {
        question: "What is SLA management in customer support?",
        answer:
          "Service-Level Agreement management involves defining and managing service expectations, such as response or resolution timelines. DigiService includes SLA policies as a core capability.",
      },
      {
        question: "Does DigiService support SLA policies?",
        answer:
          "Yes. SLA policies are one of the main features of DigiService and provide a framework for organising service commitments.",
      },
      {
        question: "What is escalation management in DigiService?",
        answer:
          "Escalation management provides a structured approach to handling support requests that require additional attention or intervention.",
      },
      {
        question: "What are macros in customer support software?",
        answer:
          "Macros are predefined responses or actions that help support teams handle recurring enquiries more consistently. DigiService includes Macros as one of its core capabilities.",
      },
      {
        question: "Does DigiService include a knowledge base?",
        answer:
          "Yes. DigiService includes a Knowledge Base for organising information relevant to customer support and self-service activities.",
      },
      {
        question: "What is the purpose of the DigiService Customer Portal?",
        answer:
          "The Customer Portal provides a dedicated self-service environment for customers as part of the wider support experience.",
      },
      {
        question: "Does DigiService support WhatsApp?",
        answer:
          "Yes. WhatsApp Support is listed as one of DigiService's core capabilities. The current WhatsApp workflow uses click-to-send links rather than full WhatsApp Business API automation.",
      },
      {
        question: "Can businesses use DigiService for different types of customer enquiries?",
        answer:
          "DigiService provides a general ticketing and service management environment that can be adapted through the selected industry pack's terminology, fields, stages and KPIs.",
      },
      {
        question: "Which industries can use DigiService?",
        answer:
          "The wider DigiCRM-AI industry coverage includes financial services, property, commerce, mobility and supply chain, healthcare, education, industrial businesses, professional services, creators and influencers, and distribution and channel sales.",
      },
      {
        question: "Does DigiService adapt to different industries?",
        answer:
          "Yes. DigiService inherits terminology, fields, stages and KPIs from the selected industry pack, allowing businesses to align the support environment with their industry.",
      },
      {
        question: "Can DigiService support technical support teams?",
        answer:
          "Its ticketing and escalation capabilities are relevant to teams managing technical enquiries and issues. The exact workflows depend on the business's configuration.",
      },
      {
        question: "How does the Knowledge Base support customer service?",
        answer:
          "The Knowledge Base provides an organised reference for information that support teams and customers may need. Maintaining accurate and approved content helps support consistent customer communication.",
      },
    ],
  },

  {
    type: "cta",
    id: "digiservice-final-cta",
    eyebrow: "DigiService",
    title: "Bring Customer Support into a Structured Workspace",
    description:
      "DigiService brings together omnichannel ticketing, SLA policies, escalations, macros, a knowledge base, a customer portal and WhatsApp support. Its industry-aligned configuration helps businesses organise support operations around the terminology, fields, stages and KPIs relevant to their business environment.",
  },
];

export default function DigiServiceContent() {
  return <ProductContentRenderer sections={sections} />;
}
