import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "digiportal-introduction",
    eyebrow: "DigiPortal: Customer, Partner and Dealer Portal Software",
    title: "One Branded Portal for Customers, Partners and Dealers",
    description:
      "Businesses regularly interact with people outside their internal teams. Customers need updates on applications and service requests, partners need access to relevant documents and tasks, and dealers need a convenient way to manage business-related activities.",
    paragraphs: [
      "When these interactions are spread across calls, emails and separate communication channels, keeping everyone informed can become difficult.",
      "DigiPortal is the customer, partner and dealer portal product within the DigiCRM-AI ecosystem. It provides external users with access to a branded, magic-link portal where they can check status, upload documents, raise tickets and make payments.",
      "The portal brings several external-facing activities into one environment, including Applications, Documents, Tickets, Payments, Status, Communication and Tasks.",
      "DigiPortal is designed to give customers, partners and dealers a dedicated interface for interacting with a business without requiring every update or request to be handled through direct communication with an internal team.",
      "The product is listed as live and inherits terminology, fields, stages and KPIs from the selected industry pack.",
    ],
  },

  {
    type: "text",
    id: "what-is-digiportal",
    eyebrow: "DigiPortal Overview",
    title: "What Is DigiPortal?",
    description:
      "DigiPortal is a business portal solution that allows organisations to provide customers, partners and dealers with a branded digital space for relevant business interactions.",
    paragraphs: [
      "The portal uses magic links to give external users access to their portal experience. Through this environment, users can check the status of applications, upload documents, raise support tickets, make payments and access other configured portal activities.",
      "Its seven core components cover different aspects of external business interaction:",
      "Applications: Access application-related information and activities.",
      "Documents: Upload and manage documents through the portal.",
      "Tickets: Raise support tickets.",
      "Payments: Access payment-related functionality.",
      "Status: Check the status of relevant processes.",
      "Communication: Access communication-related functionality.",
      "Tasks: Manage tasks made available through the portal.",
      "These capabilities make DigiPortal relevant to businesses that need a structured way to interact with external stakeholders.",
    ],
  },

  {
    type: "features",
    id: "digiportal-core-features",
    eyebrow: "Explore the Core Features of DigiPortal",
    title: "Seven Core Portal Components",
    description:
      "DigiPortal brings applications, documents, tickets, payments, status, communication and tasks into one external-facing portal environment.",
    items: [
      {
        title: "Applications: Give External Users Access to Application Activities",
        label: "1. Applications",
        description:
          "Businesses often manage applications that require information, documents and communication from external users. Customers, partners or dealers may need to submit information, check progress or respond to requests during an application process. DigiPortal includes Applications as one of its core portal components. Application Access Through a Dedicated Portal: Applications provide an application-related area within the external portal environment. Instead of relying entirely on direct communication for every application-related interaction, businesses can provide users with a dedicated portal through which relevant activities can be accessed. Connect Applications with Other Portal Features: Application-related activities may involve supporting documents, status updates, communication and tasks. DigiPortal brings these areas together within the same portal experience. Why Applications Matter: Application processes often involve multiple interactions between a business and an external user. A dedicated application area provides a structured environment for managing these interactions.",
      },
      {
        title: "Documents: Allow Users to Upload Documents",
        label: "2. Documents",
        description:
          "Document collection is a recurring requirement in customer onboarding, business applications, verification and partner management. Businesses may need customers or partners to submit identity documents, registration records, application paperwork or other supporting information. DigiPortal includes Documents as one of its core features. Document Upload Through the Portal: External users can upload documents through their branded portal. This provides a dedicated route for document submission rather than requiring every document to be collected through separate communication channels. Support Document-Based Processes: Document uploads may form part of application processing, customer onboarding, partner registration or other business activities. DigiPortal places document functionality alongside applications, status, communication and tasks. Why Document Upload Matters: Collecting documents is often one of the most important stages of an external business process. Providing a dedicated upload facility helps organise document submission within the wider portal experience.",
      },
      {
        title: "Tickets: Let Customers and External Users Raise Support Requests",
        label: "3. Tickets",
        description:
          "Customers and partners may need assistance after an application has been submitted or a business relationship has been established. Without a structured way to raise requests, support-related communication can become scattered across emails, calls and messages. DigiPortal includes Tickets as one of its core components. Raise Tickets Through the Portal: External users can raise tickets through their portal. This gives customers, partners and dealers a dedicated way to submit support requests to the business. Connect Tickets with Service Management: DigiService provides the wider customer support environment within DigiCRM-AI. Its capabilities include tickets, SLA policies, escalations, macros, a knowledge base and a customer portal. DigiPortal complements this environment by providing an external-facing portal through which users can raise tickets. Why Ticket Access Matters: A portal-based ticket submission facility provides a structured channel for external users to communicate support requirements. It also connects the portal experience with the wider service management environment.",
      },
      {
        title: "Payments: Provide Payment-Related Functionality Through the Portal",
        label: "4. Payments",
        description:
          "Payment-related activities are an important part of many customer and business relationships. Customers may need to complete payments associated with an application, service or commercial transaction. DigiPortal includes Payments as one of its seven core components. Payment Access Within the Portal: The Payments feature provides payment-related functionality within the external portal environment. This places payment activity alongside applications, documents, tickets and status information. Payments Within Business Processes: Payment-related activities may be associated with application processing, customer transactions or other configured business processes. DigiPortal provides a dedicated portal area for these activities. Important Payment Processing Distinction: The wider DigiCRM-AI finance environment records payments and payouts manually with a reference. This should not be interpreted as automatic payment processing, direct bank integration or automatic bank reconciliation. The exact payment functionality available through DigiPortal depends on the configured implementation. Why Payments Matter: Providing payment-related functionality within a portal can make it easier for external users to access the relevant payment process from their dedicated business interface.",
      },
      {
        title: "Status: Let Users Check Progress",
        label: "5. Status",
        description:
          "Customers and partners often want to know what is happening with an application, request or other business activity. When status information is available only through direct communication, internal teams may spend time responding to repeated progress enquiries. DigiPortal includes Status as one of its core components. Status Visibility for External Users: Users can check status through their branded portal. This provides an external-facing way to access relevant progress information without requiring every update to be requested through a separate communication channel. Connect Status with Applications and Tasks: Status information is closely related to applications, documents, tickets and tasks. DigiPortal brings these components together so that external users have a dedicated environment for accessing relevant business activities. Why Status Matters: Visibility into process status is an important part of the customer experience. It helps external users understand the progress of relevant activities and reduces dependence on repeated manual enquiries.",
      },
      {
        title: "Communication: Bring Business Communication into the Portal",
        label: "6. Communication",
        description:
          "Communication is essential when businesses interact with customers, partners and dealers. External users may need updates, responses or other information during application processing, service requests and ongoing business relationships. DigiPortal includes Communication as one of its core components. Communication Within a Dedicated Portal: The Communication feature provides a communication-related area within the portal experience. This places communication alongside applications, documents, tickets, payments, status and tasks. Support External Stakeholder Interactions: Customers, partners and dealers may all require different types of communication from a business. DigiPortal provides a common branded portal environment for these external stakeholder groups. Why Communication Matters: A dedicated communication area can help bring external interactions into a more organised business environment. The specific communication channels and functions available depend on the product configuration. The presence of this feature should not be interpreted as confirmation of every messaging integration or fully automated communication channel.",
      },
      {
        title: "Tasks: Give External Users Access to Relevant Tasks",
        label: "7. Tasks",
        description:
          "Some business processes require external users to complete specific activities before the next stage can proceed. These may involve submitting information, providing documents or completing other requested steps. DigiPortal includes Tasks as one of its core components. Task Access Through the Portal: The Tasks feature provides an area for tasks made available to external users. This gives customers, partners and dealers a dedicated place to access relevant task-related activities. Connect Tasks with the Wider Process: Tasks may be associated with applications, document submissions, communication or other business activities. DigiPortal brings these components into one portal environment. Why Tasks Matter: A structured task area helps external users understand which activities are available or required within their portal experience. It also gives businesses a way to organise external participation in their processes.",
      },
    ],
  },

  {
    type: "steps",
    id: "how-digiportal-works",
    eyebrow: "How DigiPortal Works",
    title: "How DigiPortal Works",
    description:
      "DigiPortal provides external users with a branded, magic-link portal through which they can access relevant business activities. The portal brings together applications, documents, tickets, payments, status, communication and tasks.",
    items: [
      {
        title: "Step 1: Provide External Users with Portal Access",
        description:
          "A business provides its customers, partners or dealers with access to a branded portal through a magic link.",
      },
      {
        title: "Step 2: Access the Relevant Portal Areas",
        description:
          "Once inside the portal, users can access the areas made available to them, such as applications, documents, tickets and tasks.",
      },
      {
        title: "Step 3: Complete Relevant Activities",
        description:
          "Users can upload documents, raise tickets, make payments and interact with other available portal functions.",
      },
      {
        title: "Step 4: Check Status and Communication",
        description:
          "External users can use the portal to check relevant status information and access communication-related functionality.",
      },
    ],
  },
  {
    type: "text",
    id: "portal-permissions-note",
    title: "Portal Configuration and Permissions",
    description:
      "The specific information and actions available depend on the user's portal configuration and permissions.",
  },

  {
    type: "features",
    id: "external-stakeholders",
    eyebrow: "DigiPortal for Different External Stakeholders",
    title: "A Dedicated Portal for Customers, Partners and Dealers",
    description:
      "DigiPortal is designed for three primary external stakeholder groups: customers, partners and dealers. Each group may interact with a business differently, but all can benefit from having a dedicated portal environment.",
    items: [
      {
        title: "Customer Portal",
        description:
          "Customers may need access to application information, document uploads, support requests, payment-related activities and progress updates. DigiPortal brings these capabilities together in a branded customer-facing environment. A customer portal can be particularly relevant when a business manages applications, service requests or ongoing customer interactions.",
      },
      {
        title: "Partner Portal",
        description:
          "Partners often interact with businesses through onboarding, documentation, communication and other operational processes. DigiPortal provides a dedicated portal environment for partner-related interactions. Its applications, documents, status, communication and tasks components are relevant to these activities.",
      },
      {
        title: "Dealer Portal",
        description:
          "Dealers may need to interact with businesses through commercial and operational processes. DigiPortal provides a branded portal for dealer interactions, with access to relevant documents, tasks, communication and other configured functions. The specific dealer workflows depend on the selected industry configuration.",
      },
    ],
  },

  {
    type: "industries",
    id: "digiportal-industries",
    eyebrow: "DigiPortal Across Different Industries",
    title: "Industry-Aligned External Portal Experiences",
    description:
      "DigiPortal inherits the terminology, fields, stages and KPIs of the selected industry pack. This allows the portal environment to reflect the language and operational structure of different business sectors. The wider DigiCRM-AI platform covers the following industries.",
    items: [
      "Financial Services — Includes fintech, lending and NBFCs, banking, insurance, wealth and investment, broking and payments. Financial services businesses may interact with customers and partners through application processes, document submissions, payment-related activities and status updates. DigiPortal provides a branded external environment for these interactions.",
      "Property — Includes real estate, construction and property management. Property businesses work with customers, channel partners, dealers and other external stakeholders. DigiPortal's applications, documents, communication, tasks and status components can support configured property-related portal processes.",
      "Commerce — Includes retail, e-commerce, consumer goods and distribution. Commerce businesses may need dedicated portal access for customers, distributors, dealers and other partners. DigiPortal provides an environment for relevant external interactions through its core portal features.",
      "Mobility and Supply Chain — Includes logistics, transportation, automotive and travel and hospitality. These industries involve interactions with customers, dealers, service partners and other external stakeholders. DigiPortal provides a branded portal environment that can be configured around the selected industry's terminology, fields, stages and KPIs.",
      "Healthcare — Includes hospitals, clinics, diagnostics and HealthTech. Healthcare organisations may need to provide customers, partners or other external users with access to documents, applications, tickets and communication. DigiPortal provides a dedicated portal environment for configured external interactions.",
      "Education — Includes higher education, EdTech, coaching, career and training. Education businesses may manage applications, document submissions, communication and tasks involving students, customers and partners. DigiPortal can provide a dedicated portal environment for these interactions.",
      "Industrial — Includes manufacturing, energy, engineering and B2B services. Industrial businesses often work with suppliers, dealers, distributors, customers and other business partners. DigiPortal provides a branded portal environment for external stakeholder interactions.",
      "Professional Services — Includes consulting, agencies, legal services, IT services and staffing. Professional service businesses may need to share information, collect documents, manage requests and coordinate tasks with clients and partners. DigiPortal brings these activities into a dedicated portal environment.",
      "Creators and Influencers — Includes creator brand deals and influencer agencies. Businesses in these categories may work with creators, brands, agencies and commercial partners. DigiPortal can provide a branded environment for configured applications, document submissions, communication and task-related activities.",
      "Distribution and Channel Sales — Includes FMCG Distribution OS, Pharma Distribution OS and Building Materials OS. These businesses work with dealers, distributors, channel partners and other external stakeholders. DigiPortal is particularly relevant to this category because it is designed to provide portal access for dealers and partners as well as customers.",
    ],
  },

  {
    type: "text",
    id: "digiportal-ecosystem",
    eyebrow: "DigiPortal and the Wider DigiCRM-AI Ecosystem",
    title: "DigiPortal Within the DigiCRM-AI Product Ecosystem",
    description:
      "DigiPortal is the external-facing portal product within the DigiCRM-AI platform. It complements the other products that manage internal business operations, customer relationships, verification and service activities.",
    paragraphs: [
      "DigiCRM — Core sales CRM, leads, contacts, companies, deals and pipelines.",
      "DigiMarketing — Campaigns, journeys and attribution.",
      "DigiSales — Field and inside-sales execution.",
      "DigiService — Customer support and SLA management.",
      "DigiAI — AI Assistant and specialised AI agents.",
      "DigiFlow — No-code AI workflow builder.",
      "DigiVerify — Verification and KYC as a workflow step.",
      "DigiPortal — Branded portals for customers, partners and dealers.",
      "DigiPortal and DigiCRM: DigiCRM manages the core customer and sales environment, including leads, contacts, companies, deals and pipelines. DigiPortal provides an external-facing environment through which customers, partners and dealers can interact with the business.",
      "DigiPortal and DigiService: DigiService manages customer support through tickets, SLA policies, escalations, macros, a knowledge base and a customer portal. DigiPortal provides external users with the ability to raise tickets through their branded portal.",
      "DigiPortal and DigiVerify: DigiVerify provides PAN, Aadhaar, GST, bank account, Udyam, DL / RC, KYC / KYB, document OCR and bureau-related capabilities. DigiPortal provides document upload functionality and an external portal environment. The specific relationship between portal document submission and verification depends on the configured workflow.",
      "DigiPortal and DigiFlow: DigiFlow is the no-code AI workflow builder, with triggers, conditions, AI decisions, actions, human approvals, branching and run history. DigiPortal provides the external-facing interface for customers, partners and dealers, while DigiFlow provides the wider workflow-building environment.",
    ],
  },

  {
    type: "benefits",
    id: "why-choose-digiportal",
    eyebrow: "Why Choose DigiPortal for Customer, Partner and Dealer Management?",
    title: "A Structured Portal for External Business Interactions",
    description:
      "Businesses need a structured way to interact with external stakeholders, particularly when those interactions involve applications, documents, payments, support requests and progress updates. DigiPortal brings these activities into a branded portal environment.",
    items: [
      {
        title: "Branded external access",
        description:
          "Provides customers, partners and dealers with a branded portal accessed through magic links.",
      },
      {
        title: "Application access",
        description:
          "Includes an Applications area for application-related activities.",
      },
      {
        title: "Document uploads",
        description:
          "Allows external users to upload documents through the portal.",
      },
      {
        title: "Ticket submission",
        description:
          "Lets customers and other external users raise support tickets.",
      },
      {
        title: "Payment functionality",
        description:
          "Includes a dedicated Payments component within the portal.",
      },
      {
        title: "Status visibility",
        description:
          "Allows users to check relevant status information.",
      },
      {
        title: "Communication",
        description:
          "Includes communication-related functionality within the portal environment.",
      },
      {
        title: "Task access",
        description:
          "Provides a dedicated area for tasks made available to external users.",
      },
      {
        title: "Industry-specific configuration",
        description:
          "Inherits terminology, fields, stages and KPIs from the selected industry pack.",
      },
      {
        title: "Connected business ecosystem",
        description:
          "Works alongside CRM, AI, workflow automation, verification and customer service products within DigiCRM-AI.",
      },
    ],
  },

  {
    type: "faq",
    id: "digiportal-faq",
    eyebrow: "Frequently Asked Questions About DigiPortal",
    title: "Frequently Asked Questions About DigiPortal",
    items: [
      {
        question: "What is DigiPortal?",
        answer:
          "DigiPortal is the customer, partner and dealer portal product within DigiCRM-AI. It provides external users with a branded, magic-link portal to check status, upload documents, raise tickets and make payments.",
      },
      {
        question: "Who can use DigiPortal?",
        answer:
          "DigiPortal is designed for three primary external stakeholder groups: customers, partners and dealers.",
      },
      {
        question: "What are the main features of DigiPortal?",
        answer:
          "DigiPortal includes seven main components: Applications, Documents, Tickets, Payments, Status, Communication and Tasks.",
      },
      {
        question: "How do users access DigiPortal?",
        answer:
          "DigiPortal provides external users with access through branded magic links. The specific access process depends on the portal configuration.",
      },
      {
        question: "Does DigiPortal support document uploads?",
        answer:
          "Yes. Documents is one of its core features, and external users can upload documents through the portal.",
      },
      {
        question: "Can customers raise support tickets through DigiPortal?",
        answer:
          "Yes. DigiPortal allows external users to raise tickets through their branded portal.",
      },
      {
        question: "Does DigiPortal support payments?",
        answer:
          "Yes. Payments is one of the listed portal components. The exact payment functionality depends on the configured implementation.",
      },
      {
        question: "Can users check application status through DigiPortal?",
        answer:
          "Yes. Status is one of DigiPortal's core features, allowing external users to check relevant progress information.",
      },
      {
        question: "Does DigiPortal include communication features?",
        answer:
          "Yes. Communication is included among its seven core components. The exact communication channels and functions depend on the product configuration.",
      },
      {
        question: "Does DigiPortal provide task management for external users?",
        answer:
          "DigiPortal includes Tasks as a core component, providing an area for tasks made available to external users.",
      },
      {
        question: "Is DigiPortal a customer portal or a partner portal?",
        answer:
          "It supports both customer and partner portal use cases. It is also designed for dealers, allowing businesses to provide a branded portal environment to all three stakeholder groups.",
      },
      {
        question: "What is a magic-link portal?",
        answer:
          "A magic-link portal provides access through a dedicated link rather than requiring users to navigate through a conventional account login process. DigiPortal uses branded magic-link access for its external portal experience. The exact authentication and security controls should be confirmed from the configured implementation.",
      },
      {
        question: "Can DigiPortal be used for dealer management?",
        answer:
          "DigiPortal is specifically positioned for customers, partners and dealers. It provides a branded environment for dealer-related interactions through its available portal components.",
      },
      {
        question: "Can DigiPortal support application processing?",
        answer:
          "DigiPortal includes Applications, Documents, Status, Communication and Tasks. These components can support configured application-related interactions between a business and its external users.",
      },
      {
        question: "Is DigiPortal connected to DigiService?",
        answer:
          "DigiPortal and DigiService are part of the same DigiCRM-AI ecosystem. DigiPortal allows external users to raise tickets, while DigiService provides the wider customer support and SLA management environment.",
      },
      {
        question: "Can DigiPortal be used across different industries?",
        answer:
          "Yes. DigiPortal inherits terminology, fields, stages and KPIs from the selected industry pack. The wider platform covers financial services, property, commerce, mobility and supply chain, healthcare, education, industrial businesses, professional services, creators and influencers, and distribution and channel sales.",
      },
      {
        question: "Is DigiPortal suitable for financial services businesses?",
        answer:
          "DigiPortal can provide a branded external environment for financial services businesses that need application access, document uploads, payment-related functionality, tickets and status visibility.",
      },
      {
        question: "Does DigiPortal automatically process payments?",
        answer:
          "The product page lists Payments as a portal feature, but this does not establish automatic payment processing or bank reconciliation. The wider DigiCRM-AI finance environment records payments and payouts manually with a reference. Specific payment processing capabilities should be confirmed for the intended implementation.",
      },
      {
        question: "Is DigiPortal a live product?",
        answer:
          "Yes. DigiPortal is listed as live on its product page.",
      },
      {
        question: "Who should use DigiPortal?",
        answer:
          "DigiPortal is relevant to businesses that interact regularly with customers, partners or dealers and need a branded portal for applications, document uploads, ticket submission, payments, status, communication and tasks.",
      },
    ],
  },

  {
    type: "cta",
    id: "digiportal-final-cta",
    eyebrow: "DigiPortal",
    title: "Provide a Better External Experience with DigiPortal",
    description:
      "Customers, partners and dealers are an important part of business operations. They need convenient access to relevant information and a structured way to complete activities without depending entirely on direct communication with internal teams. DigiPortal brings these interactions into a branded, magic-link portal. Its seven core components cover applications, documents, tickets, payments, status, communication and tasks. With industry-specific terminology, fields, stages and KPIs, DigiPortal is designed to align the portal experience with the selected business context. As part of the DigiCRM-AI ecosystem, it complements CRM, customer service, verification and workflow automation capabilities. DigiPortal gives customers, partners and dealers a dedicated digital space to interact with your business.",
  },
];

export default function DigiPortalContent() {
  return <ProductContentRenderer sections={sections} />;
}
