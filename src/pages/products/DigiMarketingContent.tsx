
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "what-is-digimarketing",
    eyebrow: "Campaigns · Journeys · Attribution",
    title: "What Is DigiMarketing?",
    description:
      "DigiMarketing is a marketing management product focused on campaigns, customer journeys and attribution. It supports the process of capturing demand and nurturing prospective customers through email, WhatsApp and SMS, alongside landing pages, segmentation and lead capture.",
    paragraphs: [
      "Rather than treating campaign execution and lead information as entirely separate activities, DigiMarketing brings these marketing functions into one product environment.",
      "Its core capabilities cover three connected areas:",
      "Campaign management: Organise marketing campaigns across supported communication channels.",
      "Lead capture and nurturing: Use landing pages, lead capture, segmentation and journeys to manage prospective customer interactions.",
      "Marketing attribution: Organise source attribution to understand where enquiries and leads originate.",
      "DigiMarketing also adapts to the selected industry pack, inheriting relevant terminology, fields, stages and KPIs. This allows its marketing structure to reflect the business environment in which it is used.",
    ],
  },

  {
    type: "features",
    id: "digimarketing-features",
    eyebrow: "Explore the Core Features",
    title: "Nine Key Marketing Capabilities",
    description:
      "DigiMarketing includes nine key marketing capabilities that support campaign organisation, audience engagement and lead management.",
    items: [
      {
        title: "Campaign Management",
        description:
          "Organise marketing initiatives for product launches, lead generation, promotions, customer engagement and other marketing objectives. Campaign management provides a foundation for coordinating marketing activities across the communication channels included in the product.",
      },
      {
        title: "Email Marketing",
        description:
          "Include email as part of a broader campaign strategy. Businesses can organise email-based communication alongside other marketing activities to introduce services, communicate relevant information and nurture prospective customers.",
      },
      {
        title: "WhatsApp Marketing",
        description:
          "Include WhatsApp in the marketing channel mix as another way to organise customer communication alongside email and SMS. The current WhatsApp workflow uses click-to-send links; it is not full WhatsApp Business API automation or an automatically running bulk messaging system.",
      },
      {
        title: "SMS Marketing",
        description:
          "Include text-based communication as part of wider campaign activities. SMS provides another communication channel for reaching customers, depending on the business objective and audience.",
      },
      {
        title: "Landing Pages",
        description:
          "Provide a focused destination for campaign-related information. Landing pages can present a product, service or business offering and complement lead capture by providing a structured point where interested visitors can share their information.",
      },
      {
        title: "Lead Capture",
        description:
          "Collect and organise prospective customer information as part of marketing activities. Lead capture connects demand generation with the wider CRM environment, where businesses can organise customer records and manage sales activities.",
      },
      {
        title: "Segmentation",
        description:
          "Organise audiences into relevant groups instead of treating every contact as one undifferentiated group. Segmentation supports broader campaign and journey planning according to the available configuration.",
      },
      {
        title: "Customer Journeys",
        description:
          "Organise customer nurturing activities across different stages of engagement. Journeys provide a framework for structuring marketing communication and complement campaigns, channels, lead capture and segmentation.",
      },
      {
        title: "Marketing Attribution",
        description:
          "Organise information about where incoming leads and enquiries originate, including campaigns, landing pages and other marketing sources. Specific attribution methods, reporting depth and measurement options depend on implemented capabilities and configuration.",
      },
    ],
  },

  {
    type: "steps",
    id: "marketing-journey",
    eyebrow: "Connected Marketing Process",
    title: "How DigiMarketing Supports the Marketing Journey",
    description:
      "Campaigns, communication channels, landing pages, lead capture, segmentation, journeys and attribution address different parts of the marketing process. Together, they establish the structure of DigiMarketing's campaign, lead nurturing and attribution environment.",
    items: [
      {
        title: "Organise a Marketing Campaign",
        description:
          "Begin by identifying the objective of the marketing activity. This may involve generating enquiries, introducing an offering or communicating with an existing audience. Campaigns provide the central structure for organising these activities.",
      },
      {
        title: "Reach Audiences Through Communication Channels",
        description:
          "DigiMarketing lists email, WhatsApp and SMS as marketing channels. Businesses can plan communication around relevant channels, taking into account available setup and channel-specific requirements.",
      },
      {
        title: "Direct Interested Visitors to Landing Pages",
        description:
          "Landing pages provide a destination for campaign-related visitors. They can present relevant information and support the lead capture process.",
      },
      {
        title: "Capture Prospective Customer Information",
        description:
          "Lead capture provides a structured way to organise information submitted by interested visitors and connect marketing activity with the wider customer management process.",
      },
      {
        title: "Organise Audiences Through Segmentation",
        description:
          "Segmentation provides a way to group audiences according to relevant business criteria and the available configuration.",
      },
      {
        title: "Manage Customer Journeys",
        description:
          "Journeys provide a framework for organising how prospective customers are nurtured through different stages of engagement. They complement campaign and channel activities.",
      },
      {
        title: "Maintain Source Attribution",
        description:
          "Attribution helps organise information about where incoming leads originate, providing additional context for reviewing marketing sources and understanding the origin of demand.",
      },
    ],
  },

  {
    type: "text",
    id: "industry-adaptation",
    eyebrow: "Industry-Aligned Marketing",
    title: "DigiMarketing Across Different Industries",
    description:
      "Marketing requirements differ across business sectors. The communication approach, audience characteristics, lead information and customer journey may vary depending on the products or services being offered.",
    paragraphs: [
      "DigiMarketing adapts to the selected industry pack by inheriting its terminology, fields, stages and KPIs.",
      "This allows the marketing environment to reflect the business context rather than relying on one universal structure.",
    ],
  },

  {
    type: "features",
    id: "industry-coverage",
    eyebrow: "Industry Coverage",
    title: "Marketing Across Business Sectors",
    description:
      "DigiCRM-AI's industry coverage provides the business context for organising marketing activities.",
    items: [
      {
        title: "Financial Services",
        description:
          "Fintech, lending and NBFCs, banking, insurance, wealth and investment, broking and payments. DigiMarketing's industry-aligned structure provides a foundation for organising marketing activities within these environments.",
      },
      {
        title: "Property and Real Estate",
        description:
          "Real estate businesses may run campaigns for property projects, developments and other offerings, capturing enquiries and organising prospective customer information across the property buying journey. Coverage includes real estate, construction and property management.",
      },
      {
        title: "Commerce",
        description:
          "Retail, e-commerce, consumer goods and distribution businesses may use different campaigns to communicate products and offerings to their audiences.",
      },
      {
        title: "Mobility and Supply Chain",
        description:
          "Logistics, transportation, automotive and travel and hospitality businesses may organise marketing communication around their services and customer segments.",
      },
      {
        title: "Healthcare",
        description:
          "Hospitals, clinics, diagnostics and HealthTech organisations may communicate services and offerings to different customer or patient audiences.",
      },
      {
        title: "Education",
        description:
          "Higher education, EdTech, coaching, career and training businesses may organise marketing activities around courses, programmes, admissions and training.",
      },
      {
        title: "Industrial Businesses",
        description:
          "Manufacturing, energy, engineering and B2B service organisations may have specialised audiences and longer customer engagement processes.",
      },
      {
        title: "Professional Services",
        description:
          "Consulting, agencies, legal services, IT services and staffing businesses may use marketing activities to attract prospective clients and communicate their services.",
      },
      {
        title: "Creators and Influencers",
        description:
          "Creator businesses and influencer agencies may organise marketing activities around brand partnerships, creator services and commercial relationships.",
      },
      {
        title: "Distribution and Channel Sales",
        description:
          "Distribution businesses may organise marketing communication around partners, products and channel-based business activities. Coverage includes FMCG Distribution OS, Pharma Distribution OS and Building Materials OS.",
      },
    ],
  },

  {
    type: "features",
    id: "who-can-benefit",
    eyebrow: "Who Can Benefit",
    title: "Who Can Benefit from DigiMarketing?",
    description:
      "DigiMarketing is relevant to businesses that need to organise campaigns, capture enquiries, manage audience groups and structure customer nurturing activities.",
    items: [
      {
        title: "Marketing Teams",
        description:
          "Use campaign, channel, landing page and segmentation capabilities to organise demand generation activities.",
      },
      {
        title: "Growth Teams",
        description:
          "Work with lead capture, customer journeys and attribution as part of an approach to understanding and nurturing incoming demand.",
      },
      {
        title: "Sales and Marketing Teams",
        description:
          "Maintain continuity between incoming enquiries and customer management. Lead capture and attribution complement the broader CRM environment and help connect marketing activities with customer records.",
      },
      {
        title: "Agencies and Service Providers",
        description:
          "Organise campaigns and customer communication across different client requirements using campaign, channel, landing page and journey capabilities.",
      },
      {
        title: "Businesses with Multiple Customer Segments",
        description:
          "Structure marketing communication around different audience groups using segmentation and customer journeys.",
      },
    ],
  },

  {
    type: "text",
    id: "product-ecosystem",
    eyebrow: "The Wider Product Suite",
    title: "DigiMarketing and the Wider DigiCRM-AI Product Ecosystem",
    description:
      "DigiMarketing is part of the wider DigiCRM-AI product suite. While it focuses on campaigns, customer journeys and attribution, other products address additional areas of business operations.",
    paragraphs: [
      "DigiCRM: Core Sales CRM. Provides the foundational sales management environment for leads, contacts, companies, deals, pipelines, tasks, meetings, calendar and activities.",
      "DigiSales: Field and Inside-Sales Execution. Focuses on field and inside-sales execution, supporting sales activities beyond the core CRM records and pipeline.",
      "DigiService: Customer Support and SLA Management. Positioned around customer support and SLA-related processes, providing a dedicated product area for service operations.",
      "DigiAI: AI Agents for Business Activities. Focuses on AI agents designed to support business activities within the wider product ecosystem.",
      "DigiFlow: No-Code AI Workflow Builder. Positioned around no-code AI workflow building, providing a dedicated product for organising workflow automation.",
      "DigiVerify: Verification and KYC. Focuses on verification and KYC as part of business workflows.",
      "DigiPortal: Customer, Partner and Dealer Portals. Provides portals for customers, partners and dealers, supporting external-facing interactions within the broader product suite.",
      "Together, these products address different business functions while DigiMarketing concentrates on marketing campaigns, lead nurturing and source attribution.",
    ],
  },

  {
    type: "text",
    id: "availability-and-channels",
    eyebrow: "Product Availability",
    title: "Current Product Availability and Channel Considerations",
    description:
      "DigiMarketing is currently marked as being in beta. Businesses evaluating the product should account for its beta status when planning their marketing operations.",
    paragraphs: [
      "The product lists email, WhatsApp and SMS as communication channels, alongside campaigns, landing pages, lead capture, segmentation, journeys and attribution.",
      "External integrations and messaging require the relevant setup.",
      "WhatsApp currently uses click-to-send links rather than full WhatsApp Business API automation.",
      "Channel availability and functionality should be assessed according to the implemented configuration.",
      "Attribution capabilities should be understood in terms of the measurement options actually available in the product.",
      "Marketing activities should be planned around the channels and workflows configured for the business.",
      "These considerations help businesses establish realistic expectations when evaluating DigiMarketing.",
    ],
  },

  {
    type: "faq",
    id: "digimarketing-faq",
    eyebrow: "Frequently Asked Questions",
    title: "Frequently Asked Questions About DigiMarketing",
    items: [
      {
        question: "What is DigiMarketing?",
        answer:
          "DigiMarketing is a marketing product within the DigiCRM-AI ecosystem. It focuses on campaigns, customer journeys and attribution, with capabilities for email, WhatsApp, SMS, landing pages, lead capture and segmentation.",
      },
      {
        question: "What are the main features of DigiMarketing?",
        answer:
          "DigiMarketing includes Campaigns, Email, WhatsApp, SMS, Landing Pages, Lead Capture, Segmentation, Journeys and Attribution.",
      },
      {
        question: "Is DigiMarketing a campaign management platform?",
        answer:
          "Yes. Campaign management is one of its core capabilities. It is designed to help businesses organise marketing activities alongside communication channels and customer nurturing processes.",
      },
      {
        question: "Does DigiMarketing support email marketing?",
        answer:
          "Email is listed as one of DigiMarketing's supported marketing channels. It forms part of the product's wider campaign and customer engagement environment.",
      },
      {
        question: "Does DigiMarketing support WhatsApp marketing?",
        answer:
          "WhatsApp is listed as a marketing channel. The current WhatsApp workflow uses click-to-send links and should not be treated as full WhatsApp Business API automation.",
      },
      {
        question: "Can businesses use SMS with DigiMarketing?",
        answer:
          "SMS is included among DigiMarketing's listed communication channels, allowing businesses to include text messaging in their marketing channel strategy.",
      },
      {
        question: "What are landing pages used for in DigiMarketing?",
        answer:
          "Landing pages provide a destination for visitors responding to marketing campaigns. They can support campaign communication and the lead capture process.",
      },
      {
        question: "What is lead capture in DigiMarketing?",
        answer:
          "Lead capture is the process of collecting and organising information from prospective customers who express interest in a business, product or service.",
      },
      {
        question: "Does DigiMarketing support audience segmentation?",
        answer:
          "Yes. Segmentation is one of its core features and provides a way to organise audiences into relevant groups for marketing activities.",
      },
      {
        question: "What are customer journeys in DigiMarketing?",
        answer:
          "Customer journeys provide a framework for organising how prospective customers are nurtured across different stages of engagement.",
      },
      {
        question: "What is marketing attribution?",
        answer:
          "Marketing attribution involves organising information about the sources from which leads and enquiries originate. DigiMarketing includes Attribution as one of its core capabilities.",
      },
      {
        question: "Can DigiMarketing help businesses understand where leads come from?",
        answer:
          "DigiMarketing includes source attribution, which provides a way to organise information about the origin of incoming leads. The specific measurement and reporting options depend on the implemented product capabilities.",
      },
      {
        question: "Which industries can use DigiMarketing?",
        answer:
          "The wider DigiCRM-AI industry coverage includes financial services, property, commerce, mobility and supply chain, healthcare, education, industrial businesses, professional services, creators and influencers, and distribution and channel sales.",
      },
      {
        question: "Does DigiMarketing adapt to different industries?",
        answer:
          "Yes. DigiMarketing inherits the selected industry pack's terminology, fields, stages and KPIs, allowing its marketing environment to reflect the relevant business context.",
      },
      {
        question: "Can DigiMarketing work alongside DigiCRM?",
        answer:
          "DigiMarketing is part of the DigiCRM-AI product ecosystem, while DigiCRM provides the core sales CRM environment for leads, contacts, companies, deals and pipelines. They address complementary parts of the customer acquisition and management process.",
      },
      {
        question: "Is DigiMarketing suitable for marketing agencies?",
        answer:
          "Its campaign, channel, landing page, lead capture and segmentation capabilities are relevant to organising marketing activities. Agencies are also included in the platform's professional services industry coverage.",
      },
      {
        question: "Is DigiMarketing available for general use?",
        answer:
          "The product page currently marks DigiMarketing as being in beta. Businesses should consider this status when evaluating its availability and capabilities.",
      },
      {
        question: "Does DigiMarketing provide full WhatsApp automation?",
        answer:
          "The current WhatsApp workflow uses click-to-send links. Full WhatsApp Business API automation should not be assumed.",
      },
      {
        question: "Does DigiMarketing include landing pages and lead capture?",
        answer:
          "Yes. Both Landing Pages and Lead Capture are listed as core features of DigiMarketing.",
      },
      {
        question: "Who should consider using DigiMarketing?",
        answer:
          "Businesses that need to organise campaigns, communicate through email, WhatsApp and SMS, capture leads, segment audiences, manage customer journeys and maintain source attribution can explore DigiMarketing.",
      },
    ],
  },

  {
    type: "cta",
    id: "digimarketing-final-cta",
    eyebrow: "DigiMarketing",
    title: "Organise Your Marketing Activities with DigiMarketing",
    description:
      "Marketing works best when campaigns, communication channels and customer information are managed as connected parts of the customer journey. DigiMarketing brings campaigns, email, WhatsApp, SMS, landing pages, lead capture, segmentation, journeys and attribution into one marketing-focused product environment. Its industry-aligned structure allows the product to inherit relevant terminology, fields, stages and KPIs from the selected industry pack, helping businesses organise marketing activities around their operating context.",
  },
];

export default function DigiMarketingContent() {
  return <ProductContentRenderer sections={sections} />;
}
