
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "what-is-digiverify",
    eyebrow: "KYC and Business Verification",
    title: "DigiVerify: Simplify Identity, Document and Business Verification",
    description:
      "DigiVerify is the verification and KYC product within the DigiCRM-AI ecosystem. It brings multiple verification capabilities into the business workflow environment, allowing checks to be called from a workflow or record.",
    paragraphs: [
      "Verification is an important part of business operations, particularly when organisations onboard customers, assess businesses, process applications or manage transactions that require reliable information.",
      "Businesses may need to verify identity details, tax registrations, bank accounts, business registrations, vehicle information and other documents. Managing these checks across separate systems can make verification processes difficult to coordinate.",
      "The product covers PAN verification, Aadhaar verification, GST verification, bank account verification, Udyam verification, Driving Licence and Registration Certificate checks, KYC, KYB, document OCR and bureau pulls.",
      "Rather than positioning verification as an isolated activity, DigiVerify is designed to make it part of a broader business process. Its industry-specific configuration inherits terminology, fields, stages and KPIs from the selected industry pack.",
      "DigiVerify is listed as live and supports verification requirements across the wider DigiCRM-AI industry ecosystem.",
    ],
  },

  {
    type: "features",
    id: "verification-categories",
    eyebrow: "Explore the Core Features",
    title: "Nine Verification Categories in One Environment",
    description:
      "DigiVerify brings different identity, business, document and bureau-related verification capabilities into a common product environment.",
    items: [
      {
        title: "PAN Verification",
        description:
          "Permanent Account Number verification is an important requirement in many financial, business and customer onboarding processes. PAN is commonly used as an identity and tax-related reference in India. DigiVerify includes PAN as a dedicated verification capability that can form part of a broader customer onboarding or application workflow. It may be relevant to financial services and lending, customer onboarding, business and professional account registration, customer record verification and application processing.",
      },
      {
        title: "Aadhaar Verification",
        description:
          "Aadhaar is an important identity reference in India's digital and administrative ecosystem. Businesses may encounter Aadhaar-related verification requirements during customer onboarding and other identity-related processes. Aadhaar-related checks may form part of a wider Know Your Customer process, depending on applicable regulatory requirements and the verification method being used. The specific Aadhaar verification method, consent requirements and supported data fields should be confirmed before implementation.",
      },
      {
        title: "GST Verification",
        description:
          "Goods and Services Tax registration information is important when businesses work with registered suppliers, vendors, distributors and other commercial entities. GST-related checks can help organisations validate business registration information as part of onboarding and verification processes. Relevant applications include vendor onboarding, supplier verification, business customer registration, distributor and dealer onboarding, and business record validation.",
      },
      {
        title: "Bank Account Verification",
        description:
          "Bank account verification is relevant to businesses that need to validate account information before proceeding with certain financial or operational activities. Incorrect bank details can create problems during payment-related processes, vendor onboarding and beneficiary registration. Relevant applications include vendor and supplier onboarding, beneficiary registration, business account setup, financial services workflows, and partner and distributor records. The specific verification method and supported account validation fields should be confirmed during implementation.",
      },
      {
        title: "Udyam Verification",
        description:
          "Udyam registration is associated with India's Micro, Small and Medium Enterprises registration framework. Businesses may need Udyam-related information when onboarding MSME customers, suppliers, vendors or business partners. It may be relevant to MSME customer onboarding, supplier and vendor registration, business partner verification, lending and financial services applications, and business record management.",
      },
      {
        title: "Driving Licence and Registration Certificate (DL / RC)",
        description:
          "DigiVerify includes DL / RC checks covering two important vehicle and driver-related documents. A Driving Licence is associated with an individual's authorisation to drive, while a Registration Certificate is associated with the registration of a motor vehicle. These checks may be relevant to driver onboarding, fleet-related operations, transportation businesses, logistics service providers, automotive-related processes, and mobility and travel businesses.",
      },
      {
        title: "KYC and KYB Verification",
        description:
          "Know Your Customer and Know Your Business are important verification processes for organisations that establish relationships with individuals and businesses. KYC focuses on verifying individual customers. KYB focuses on verifying businesses and commercial entities. Depending on the organisation and applicable requirements, KYC may involve identity-related documents, information checks and other verification steps. KYB can be relevant when organisations onboard companies, suppliers, vendors, distributors and other commercial entities.",
      },
      {
        title: "Document OCR",
        description:
          "OCR stands for Optical Character Recognition. It is a technology used to recognise and extract text from images or scanned documents. Document OCR provides a way to process text contained in supported documents, including identity documents, registration records or other paperwork used in verification processes. Relevant applications include customer onboarding, application documentation, identity document processing, business registration records and document-based verification workflows. Supported document formats, extraction fields and validation capabilities should be confirmed for the intended implementation.",
      },
      {
        title: "Bureau Pulls",
        description:
          "Bureau-related information can be relevant to financial services and lending organisations that assess applications and evaluate credit-related information. DigiVerify includes Bureau as one of its listed verification categories. Bureau pulls can form part of a broader application or assessment process, particularly in financial services. Specific bureau sources, products, data fields and eligibility requirements should be confirmed before implementation.",
      },
    ],
  },

  {
    type: "steps",
    id: "digiverify-workflow",
    eyebrow: "Verification Within Business Processes",
    title: "How DigiVerify Works Within Business Workflows",
    description:
      "A key part of DigiVerify's positioning is that verification is not limited to a separate verification interface. Its checks are designed to be callable from a workflow or record, connecting verification with the wider sequence of business activities.",
    items: [
      {
        title: "Record Creation",
        description:
          "A customer or business record is created within the relevant business process.",
      },
      {
        title: "Verification Requirement",
        description:
          "The workflow reaches a stage where a verification check is required.",
      },
      {
        title: "Verification Call",
        description:
          "The relevant DigiVerify capability is called from the workflow or record.",
      },
      {
        title: "Information Processing",
        description:
          "The configured verification or document-processing capability is used.",
      },
      {
        title: "Next Workflow Step",
        description:
          "The wider process continues according to its configured logic.",
      },
    ],
  },

  {
    type: "text",
    id: "workflow-verification-importance",
    eyebrow: "Connect Checks to Operations",
    title: "Why Workflow-Based Verification Is Important",
    description:
      "Verification is often one part of a larger process rather than the final objective.",
    paragraphs: [
      "A business may need to verify information before proceeding with customer onboarding, vendor registration, application processing or another operational activity.",
      "By making verification callable from workflows or records, DigiVerify is designed to connect these checks with the wider business process.",
      "The actual sequence, supported checks and subsequent actions depend on the business configuration and available integrations.",
    ],
  },

  {
    type: "features",
    id: "business-functions",
    eyebrow: "Verification Across Business Functions",
    title: "DigiVerify for Different Business Requirements",
    description:
      "Verification requirements vary across industries and departments. Some organisations focus on customer identity, while others need to verify businesses, documents, bank accounts or vehicle information.",
    items: [
      {
        title: "Customer Onboarding",
        description:
          "Customer onboarding may require identity-related information and verification checks. PAN, Aadhaar and KYC capabilities are relevant to different aspects of this process, subject to applicable requirements and verification methods.",
      },
      {
        title: "Business and Vendor Onboarding",
        description:
          "Organisations onboarding suppliers, vendors and business partners may need to review business registration and account information. GST, Udyam, KYB and bank account verification can be relevant to these workflows.",
      },
      {
        title: "Lending and Financial Applications",
        description:
          "Financial services organisations may need identity, bank account and bureau-related checks during application processing. DigiVerify includes PAN, Aadhaar, bank account, KYC / KYB and bureau capabilities within its verification offering.",
      },
      {
        title: "Document Processing",
        description:
          "Businesses that receive supporting documents as part of applications or onboarding processes may need to extract information from them. Document OCR provides a document-processing capability within DigiVerify.",
      },
      {
        title: "Driver and Vehicle Verification",
        description:
          "Transportation, logistics and mobility businesses may need to work with driver and vehicle documents. DigiVerify includes DL / RC checks for these requirements.",
      },
    ],
  },

  {
    type: "features",
    id: "industry-coverage",
    eyebrow: "Industry-Aligned Verification",
    title: "DigiVerify Across Different Industries",
    description:
      "DigiVerify inherits terminology, fields, stages and KPIs from the selected industry pack. This allows the verification environment to align with the selected business sector and its operational terminology.",
    items: [
      {
        title: "Financial Services",
        description:
          "Includes fintech, lending and NBFCs, banking, insurance, wealth and investment, broking and payments. Financial services organisations may need to handle customer identity, business information, bank account and bureau-related checks. Relevant DigiVerify capabilities include PAN, Aadhaar, bank account, KYC / KYB and Bureau.",
      },
      {
        title: "Property",
        description:
          "Includes real estate, construction and property management. Property businesses may need verification processes for customers, vendors, partners and other business relationships. PAN, bank account, GST, KYC / KYB and document OCR may be relevant depending on the configured process.",
      },
      {
        title: "Commerce",
        description:
          "Includes retail, e-commerce, consumer goods and distribution. Commerce businesses may work with customers, vendors, suppliers and distributors. GST, Udyam, bank account, PAN and KYB checks may be relevant to different onboarding and business verification requirements.",
      },
      {
        title: "Mobility and Supply Chain",
        description:
          "Includes logistics, transportation, automotive and travel and hospitality. These sectors may have requirements involving drivers, vehicles, customers and commercial partners. Relevant capabilities include DL / RC, PAN, Aadhaar, bank account and document OCR.",
      },
      {
        title: "Healthcare",
        description:
          "Includes hospitals, clinics, diagnostics and HealthTech. Healthcare organisations may have verification requirements involving customers, vendors, suppliers and business records. DigiVerify provides several identity, business and document-related verification categories that may be relevant to configured processes.",
      },
      {
        title: "Education",
        description:
          "Includes higher education, EdTech, coaching, career and training. Education businesses may handle student, employee, vendor and partner information. Verification requirements depend on the process, but PAN, Aadhaar, bank account and document OCR are among the available categories.",
      },
      {
        title: "Industrial",
        description:
          "Includes manufacturing, energy, engineering and B2B services. Industrial organisations may need to verify suppliers, vendors, business partners and commercial records. GST, Udyam, KYB, PAN and bank account verification may be relevant to these processes.",
      },
      {
        title: "Professional Services",
        description:
          "Includes consulting, agencies, legal services, IT services and staffing. Professional service businesses may need to verify customers, employees, vendors and business partners. The relevant DigiVerify capabilities depend on the organisation's onboarding and verification requirements.",
      },
      {
        title: "Creators and Influencers",
        description:
          "Includes creator brand deals and influencer agencies. Businesses in this category may need to verify commercial partners, customers and payment-related records. PAN, bank account and business verification capabilities may be relevant depending on the configured workflow.",
      },
      {
        title: "Distribution and Channel Sales",
        description:
          "Includes FMCG Distribution OS, Pharma Distribution OS and Building Materials OS. Distribution businesses may need to verify dealers, distributors, vendors and other channel partners. GST, Udyam, bank account, PAN and KYB are among the verification categories that may be relevant to these business processes.",
      },
    ],
  },

  {
    type: "text",
    id: "product-ecosystem",
    eyebrow: "The Wider Product Suite",
    title: "DigiVerify and the DigiCRM-AI Ecosystem",
    description:
      "DigiVerify is the verification and KYC product within the DigiCRM-AI ecosystem. It complements the other products that manage different business functions.",
    paragraphs: [
      "DigiCRM — Core Sales CRM: Manages customer and business records, leads, contacts, companies and sales activities. DigiVerify complements this environment by providing verification capabilities that can be called from a record or workflow.",
      "DigiMarketing — Campaigns, Journeys and Attribution: Provides the wider marketing product environment within the DigiCRM-AI suite.",
      "DigiSales — Field and Inside-Sales Execution: Focuses on field and inside-sales execution.",
      "DigiService — Customer Support and SLA Management: Manages customer support and service processes.",
      "DigiAI — AI Assistant and Specialised AI Agents: Provides an AI Assistant grounded in business data and specialised agents for sales, voice, WhatsApp, lead qualification, proposals, follow-ups and support. DigiVerify focuses on identity, business, document and bureau-related verification.",
      "DigiFlow — No-Code AI Workflow Builder: Brings together triggers, conditions, AI decisions, actions, human approvals, branching and run history. DigiVerify provides verification and KYC capabilities that can be used as a workflow step.",
      "DigiPortal — Customer, Partner and Dealer Portals: Provides portals for customers, partners and dealers. The specific portal-based verification process depends on the available product configuration.",
      "DigiVerify brings verification capabilities into the wider business environment rather than treating them as an isolated activity.",
    ],
  },

  {
    type: "benefits",
    id: "why-choose-digiverify",
    eyebrow: "Why Choose DigiVerify",
    title: "Verification Capabilities Connected to Business Workflows",
    description:
      "Businesses need verification capabilities that can address different types of identity, business, financial and document-related requirements. DigiVerify brings these categories together within the DigiCRM-AI workflow environment.",
    items: [
      {
        title: "Multiple Verification Categories",
        description:
          "Includes PAN, Aadhaar, GST, bank account, Udyam, DL / RC, KYC / KYB, document OCR and Bureau.",
      },
      {
        title: "Workflow-Based Verification",
        description:
          "Verification capabilities can be called from workflows or records.",
      },
      {
        title: "Individual and Business Checks",
        description:
          "KYC and KYB address different verification requirements for individuals and businesses.",
      },
      {
        title: "Document Processing",
        description:
          "Document OCR provides a capability for recognising and extracting text from supported documents.",
      },
      {
        title: "Financial Verification Requirements",
        description:
          "PAN, bank account and bureau-related capabilities address different needs within financial services processes.",
      },
      {
        title: "Vehicle-Related Checks",
        description:
          "DL / RC capabilities are relevant to driver and vehicle documentation requirements.",
      },
      {
        title: "Industry-Specific Configuration",
        description:
          "DigiVerify inherits terminology, fields, stages and KPIs from the selected industry pack.",
      },
      {
        title: "Connected Business Platform",
        description:
          "DigiVerify is part of an ecosystem that includes CRM, AI agents, workflow automation, marketing, sales execution, service management and portals.",
      },
    ],
  },

  {
    type: "faq",
    id: "digiverify-faq",
    eyebrow: "Frequently Asked Questions",
    title: "Frequently Asked Questions About DigiVerify",
    items: [
      {
        question: "What is DigiVerify?",
        answer:
          "DigiVerify is the verification and KYC product within the DigiCRM-AI ecosystem. It provides PAN, Aadhaar, GST, bank account, Udyam, DL / RC, KYC / KYB, document OCR and bureau-related capabilities.",
      },
      {
        question: "Is DigiVerify a KYC verification platform?",
        answer:
          "DigiVerify includes KYC as one of its verification categories. It also covers KYB, identity-related checks, business verification, document OCR and other verification capabilities.",
      },
      {
        question: "What types of verification does DigiVerify support?",
        answer:
          "The product lists PAN, Aadhaar, GST, bank account, Udyam, Driving Licence, Registration Certificate, KYC / KYB, Document OCR and Bureau.",
      },
      {
        question: "Does DigiVerify support PAN verification?",
        answer:
          "Yes. PAN is one of DigiVerify's listed verification capabilities and can be used as part of a configured workflow or record-based process.",
      },
      {
        question: "Does DigiVerify support Aadhaar verification?",
        answer:
          "Yes. Aadhaar is included among DigiVerify's verification categories. The specific verification method and supported fields should be confirmed during implementation.",
      },
      {
        question: "Can DigiVerify verify GST details?",
        answer:
          "GST is one of the listed DigiVerify capabilities. It can be relevant to supplier, vendor, distributor and business onboarding processes.",
      },
      {
        question: "Does DigiVerify provide bank account verification?",
        answer:
          "Yes. Bank account verification is included in DigiVerify's product offering. The specific validation method and supported account checks depend on the configured implementation.",
      },
      {
        question: "What is Udyam verification in DigiVerify?",
        answer:
          "Udyam is one of DigiVerify's verification categories. It is relevant to processes involving MSME registration information, including certain business and supplier onboarding workflows.",
      },
      {
        question: "Does DigiVerify support Driving Licence and RC checks?",
        answer:
          "Yes. DigiVerify includes DL / RC checks, covering Driving Licence and Registration Certificate-related verification requirements.",
      },
      {
        question: "What is the difference between KYC and KYB?",
        answer:
          "KYC stands for Know Your Customer and focuses on individual customer verification. KYB stands for Know Your Business and focuses on verifying business entities.",
      },
      {
        question: "Does DigiVerify include document OCR?",
        answer:
          "Yes. Document OCR is one of DigiVerify's listed capabilities. OCR technology recognises and extracts text from supported document images or scans.",
      },
      {
        question: "What are bureau pulls in DigiVerify?",
        answer:
          "Bureau is included as a verification category within DigiVerify. It is relevant to certain financial services and lending-related assessment processes. Specific bureau sources and data fields should be confirmed with the product team.",
      },
      {
        question: "Can DigiVerify be called from a business workflow?",
        answer:
          "Yes. The product is specifically positioned to make its verification capabilities callable from any workflow or record.",
      },
      {
        question: "Can DigiVerify be used for customer onboarding?",
        answer:
          "DigiVerify includes capabilities such as PAN, Aadhaar, KYC, bank account verification and document OCR that may be relevant to configured customer onboarding processes.",
      },
      {
        question: "Can DigiVerify support business onboarding?",
        answer:
          "Yes. Its GST, Udyam, KYB, PAN and bank account verification categories may be relevant to business, vendor, supplier and partner onboarding workflows.",
      },
      {
        question: "Is DigiVerify suitable for lending and NBFC businesses?",
        answer:
          "DigiVerify includes PAN, Aadhaar, bank account, KYC / KYB and Bureau capabilities that may be relevant to lending and financial services workflows. The specific checks required depend on the organisation's processes and applicable regulations.",
      },
      {
        question: "Can DigiVerify be used across different industries?",
        answer:
          "Yes. DigiVerify inherits terminology, fields, stages and KPIs from the selected industry pack. The wider platform covers financial services, property, commerce, mobility and supply chain, healthcare, education, industrial businesses, professional services, creators and influencers, and distribution and channel sales.",
      },
      {
        question: "Is DigiVerify a live product?",
        answer:
          "Yes. DigiVerify is listed as live on its product page.",
      },
      {
        question: "Does DigiVerify automatically approve customers or businesses?",
        answer:
          "The listed product capabilities cover verification checks and document processing. They do not, by themselves, establish automatic customer approval or underwriting. Any approval process depends on the configured business workflow and applicable review requirements.",
      },
      {
        question: "Who should use DigiVerify?",
        answer:
          "DigiVerify is relevant to businesses that need identity verification, business verification, KYC / KYB, bank account checks, document OCR, vehicle-related checks or bureau-related capabilities as part of their operational workflows.",
      },
    ],
  },

  {
    type: "cta",
    id: "digiverify-final-cta",
    eyebrow: "DigiVerify",
    title: "Integrate Verification into Business Processes with DigiVerify",
    description:
      "Verification is an important part of customer onboarding, business relationships, financial services and document-based operations. DigiVerify brings multiple verification categories into one product environment, covering PAN, Aadhaar, GST, bank accounts, Udyam, DL / RC, KYC / KYB, document OCR and bureau pulls. Its workflow-based approach allows verification capabilities to be called from a workflow or record, connecting verification activities with the wider business process. As part of the DigiCRM-AI ecosystem, DigiVerify complements CRM, AI agents, workflow automation, customer service and other business products.",
  },
];

export default function DigiVerifyContent() {
  return <ProductContentRenderer sections={sections} />;
}
