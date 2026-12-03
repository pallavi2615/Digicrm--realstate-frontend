
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  // -------------------------------------------------------------------------
  // 1. LENDING / NBFC OVERVIEW
  // PDF pages 15–16
  // -------------------------------------------------------------------------
  {
    type: "text",
    id: "lending-nbfc-overview",
    eyebrow: "Financial Services | Lending & NBFC",
    title:
      "Lending and NBFC CRM Software: Loan Origination, Multi-Lender Management and DSA Payout Tracking",
    description:
      "DigiCRM AI Lending / NBFC CRM is designed for DSAs, NBFCs and loan brokers managing loan origination and lending operations.",
    paragraphs: [
      "Lending businesses manage multiple activities between receiving a customer enquiry and completing loan disbursement. These include lead management, borrower document collection, lender selection, application login, underwriting coordination, sanction tracking and disbursal follow-ups. Businesses working with multiple lenders also need to organise lender relationships, applications and DSA commission payouts.",
      "DigiCRM AI for Lending and NBFCs is an industry-configured CRM workspace designed to bring these activities into a structured loan origination workflow.",
      "The platform is designed for Direct Selling Agents (DSAs), NBFCs and loan brokers. It provides a lending-specific pipeline that tracks applications from the initial lead stage through document collection, login, review, sanction and disbursement.",
      "The workspace includes dedicated records for Leads, Applications, Lenders, Products, Documents, DSA Partners, Payouts and Tasks. These objects provide a structured environment for managing borrower enquiries, lender information, loan applications and payout-related activities.",
      "A key capability is multi-lender routing, which supports lending businesses that work with multiple financial institutions. The workflow also covers document collection, sanction tracking and commission payouts.",
      "DigiCRM AI includes three lending-specific AI agents: an Eligibility Agent, a Document Chase Agent and a Lender-Match Agent. The wider platform also provides a client portal, reporting dashboards and workflow capabilities.",
      "The lending workspace is configurable, allowing businesses to rename, reorder or add pipeline stages according to their operating requirements.",
    ],
  },

  // -------------------------------------------------------------------------
  // 2. LENDING / NBFC AT A GLANCE
  // PDF page 15
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "lending-nbfc-at-a-glance",
    eyebrow: "Lending Workspace",
    title: "Lending / NBFC CRM at a Glance",
    description:
      "An overview of the lending workspace, its operating focus, pipeline, records and capabilities.",
    items: [
      {
        title: "Industry",
        description:
          "Lending and Non-Banking Financial Companies (NBFCs).",
      },
      {
        title: "Solution",
        description:
          "DigiCRM AI Lending / NBFC CRM.",
      },
      {
        title: "Workspace Status",
        description:
          "Live workspace.",
      },
      {
        title: "Primary Focus",
        description:
          "Loan origination and lending operations.",
      },
      {
        title: "Target Businesses",
        description:
          "Direct Selling Agents (DSAs), NBFCs and loan brokers.",
      },
      {
        title: "Core Capabilities",
        description:
          "Multi-lender routing, document collection, sanction tracking and commission payouts.",
      },
      {
        title: "Pipeline Stages",
        description:
          "Lead, Docs Pending, Docs Collected, Login, Under Review, Sanctioned and Disbursed.",
      },
      {
        title: "Workspace Objects",
        description:
          "Leads, Applications, Lenders, Products, Documents, DSA Partners, Payouts and Tasks.",
      },
      {
        title: "Dashboard KPIs",
        description:
          "Sanction rate, disbursal rate, average turnaround and expected vs received payout.",
      },
      {
        title: "AI Agents",
        description:
          "Eligibility Agent, Document Chase Agent and Lender-Match Agent.",
      },
      {
        title: "Client Portal",
        description:
          "Documents, approvals, invoices and payments.",
      },
      {
        title: "Primary Users",
        description:
          "DSA owners, loan officers and credit operations teams.",
      },
      {
        title: "Supported Loan Products",
        description:
          "Personal, business, home, loan against property, auto, education and gold loans, configurable per lender.",
      },
      {
        title: "Platform Components",
        description:
          "DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 3. WHY LENDING / NBFC TEAMS CHOOSE DIGICRM AI
  // PDF pages 16–18
  // -------------------------------------------------------------------------
  {
    type: "benefits",
    id: "lending-nbfc-why-choose",
    eyebrow: "Why DigiCRM AI for Lending",
    title: "Why Lending and NBFC Teams Choose DigiCRM AI",
    description:
      "The lending workspace brings loan origination, lender coordination, document collection, sanction tracking and payout management into a structured operating environment.",
    items: [
      {
        title: "Loan Origination Workflow",
        description:
          "The lending workspace provides a pipeline structured around the loan application journey. It moves applications through seven configured stages: Lead, Docs Pending, Docs Collected, Login, Under Review, Sanctioned and Disbursed. This structure helps teams organise applications according to their current status and monitor progress across the loan origination process.",
      },
      {
        title: "Multi-Lender Routing",
        description:
          "DSAs, brokers and lending businesses may work with several lenders, each with different loan products and requirements. DigiCRM AI includes multi-lender routing as part of its lending workflow. The workspace also includes Lenders and Products as dedicated objects, providing a structured way to organise lender and loan-product information. The Lender-Match Agent supports lender-matching activities. Its matching criteria and available actions depend on configuration.",
      },
      {
        title: "Document Collection and Follow-ups",
        description:
          "Document collection is a major part of loan processing. Missing or pending documents can delay application progress and require repeated coordination with borrowers. The lending workspace distinguishes between Docs Pending and Docs Collected, making document status visible as applications progress. The Document Chase Agent supports document-related follow-up activities. Its communication instructions, timing and available actions depend on the configured agent and workflow.",
      },
      {
        title: "Sanction and Disbursal Tracking",
        description:
          "The configured pipeline includes separate stages for Sanctioned and Disbursed applications. This allows teams to distinguish applications that have received a sanction from those that have reached disbursement. The dashboard also includes sanction rate and disbursal rate as key performance indicators. Together, these features provide visibility into application outcomes at different stages of the lending process.",
      },
      {
        title: "DSA Partner and Commission Payout Management",
        description:
          "The workspace includes DSA Partners and Payouts as dedicated objects. Commission payouts are identified as part of the lending solution's core workflow. The expected vs received payout dashboard KPI helps businesses compare anticipated payout amounts with amounts received. This is particularly relevant for DSA owners and lending businesses managing partner commissions across multiple lenders and applications. Payout tracking should not be confused with automatic bank transfers or bank reconciliation. Exact payout recording and processing arrangements depend on the configured setup.",
      },
      {
        title: "AI Agents for Lending Operations",
        description:
          "DigiCRM AI includes three agents designed around lending activities: the Eligibility Agent, Document Chase Agent and Lender-Match Agent. They support eligibility-related activities, document collection and follow-ups, and lender-matching processes. The agents can be configured with instructions, approved knowledge and available tools. Their exact decision criteria and actions depend on the implementation. AI agents can answer from approved policy and update records within their configured permissions.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4. LENDING / NBFC PIPELINE
  // PDF pages 18–19
  // -------------------------------------------------------------------------
  {
    type: "steps",
    id: "lending-nbfc-pipeline",
    eyebrow: "Loan Origination Workflow",
    title: "The Lending / NBFC Loan Pipeline",
    description:
      "DigiCRM AI provides a configured lending pipeline that follows the progression of a loan application from the initial lead to disbursement.",
    items: [
      {
        title: "Lead",
        description:
          "Records a prospective borrower or incoming loan enquiry.",
      },
      {
        title: "Docs Pending",
        description:
          "Tracks applications where required documents are still pending.",
      },
      {
        title: "Docs Collected",
        description:
          "Identifies applications that have progressed through document collection.",
      },
      {
        title: "Login",
        description:
          "Represents the application login stage in the lending process.",
      },
      {
        title: "Under Review",
        description:
          "Tracks applications undergoing review.",
      },
      {
        title: "Sanctioned",
        description:
          "Organises applications that have reached the sanction stage.",
      },
      {
        title: "Disbursed",
        description:
          "Tracks applications that have reached disbursement.",
      },
    ],
  },
  {
    type: "text",
    id: "lending-nbfc-pipeline-customisation",
    eyebrow: "Configurable Pipeline",
    title: "Customising the Lending Pipeline",
    description:
      "The seven stages are configured when the lending workspace is set up, but businesses can adapt them to their own loan processing procedures.",
    paragraphs: [
      "Businesses can rename, reorder or add stages through workspace settings.",
      "This allows different DSAs, NBFCs and brokers to adapt the pipeline to their loan processing procedures.",
      "For example, a business may need additional internal stages for document scrutiny, lender coordination or post-sanction follow-ups. Such stages can be incorporated into the workspace configuration where required.",
    ],
  },

  // -------------------------------------------------------------------------
  // 5. LENDING WORKSPACE OBJECTS
  // PDF page 19
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "lending-nbfc-workspace-objects",
    eyebrow: "Workspace Structure",
    title: "Lending Workspace Objects",
    description:
      "The lending workspace includes eight core objects for organising loan origination and related operations.",
    items: [
      {
        title: "Leads",
        description:
          "Organises incoming borrower enquiries and prospective customers.",
      },
      {
        title: "Applications",
        description:
          "Tracks loan applications through the configured lending pipeline.",
      },
      {
        title: "Lenders",
        description:
          "Maintains lender-related records for multi-lender operations.",
      },
      {
        title: "Products",
        description:
          "Organises loan products offered or handled by the business.",
      },
      {
        title: "Documents",
        description:
          "Maintains document-related records associated with applications.",
      },
      {
        title: "DSA Partners",
        description:
          "Organises information about DSA partners.",
      },
      {
        title: "Payouts",
        description:
          "Tracks payout-related records, including expected and received payouts.",
      },
      {
        title: "Tasks",
        description:
          "Organises activities and follow-ups associated with lending operations.",
      },
    ],
  },
  {
    type: "text",
    id: "lending-nbfc-workspace-structure",
    eyebrow: "Connected Records",
    title: "A Structured Foundation for Lending Operations",
    description:
      "The lending workspace objects connect borrower enquiries, applications, lender information, documents, partner records and payout activities.",
    paragraphs: [
      "Leads and Applications provide separate records for prospective borrowers and their loan applications.",
      "Lenders and Products organise lender-related information and loan products handled by the business.",
      "Documents maintain records associated with the application process, while DSA Partners and Payouts organise partner and commission-related information.",
      "Tasks provide a place for activities and follow-ups associated with lending operations.",
    ],
  },

  // -------------------------------------------------------------------------
  // 6. MULTI-LENDER MANAGEMENT
  // PDF pages 19–20
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "lending-nbfc-multi-lender",
    eyebrow: "Lender Management",
    title: "Multi-Lender Management",
    description:
      "DSAs and loan brokers may work with different financial institutions to handle applications across loan products. DigiCRM AI provides dedicated workspace capabilities for organising these relationships.",
    items: [
      {
        title: "Lender Records",
        description:
          "The Lenders object provides a dedicated place for lender-related information within the workspace.",
      },
      {
        title: "Loan Product Records",
        description:
          "The Products object helps organise loan products associated with lending operations.",
      },
      {
        title: "Lender Routing",
        description:
          "Multi-lender routing is identified as a core capability of the lending solution. The Lender-Match Agent also supports lender-matching activities. The exact lender selection criteria, product rules and routing logic depend on the configuration established for the business.",
      },
      {
        title: "Application Tracking",
        description:
          "The Applications object and configured pipeline provide a way to track applications as they move through document collection, login, review, sanction and disbursement.",
      },
    ],
  },
  {
    type: "text",
    id: "lending-nbfc-multi-lender-workflow",
    eyebrow: "Lending Coordination",
    title: "Organising Applications Across Multiple Lenders",
    description:
      "A structured lender and product environment helps lending businesses coordinate application-related activities.",
    paragraphs: [
      "DSAs and loan brokers may work with several financial institutions to handle applications across different loan products.",
      "Maintaining lender details and application progress in an organised environment helps teams coordinate these relationships.",
      "The exact lender selection criteria, product rules and routing logic depend on the configuration established for the business.",
    ],
  },

  // -------------------------------------------------------------------------
  // 7. DOCUMENT COLLECTION AND APPLICATION MANAGEMENT
  // PDF pages 20–21
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "lending-nbfc-document-management",
    eyebrow: "Document Collection",
    title: "Document Collection and Application Management",
    description:
      "Loan processing involves collecting and organising documents associated with borrowers and their applications. DigiCRM AI includes document collection as part of its lending workflow.",
    items: [
      {
        title: "Pending Document Tracking",
        description:
          "The Docs Pending stage provides a distinct status for applications where document collection is incomplete. This helps teams identify applications that still require document-related attention.",
      },
      {
        title: "Collected Document Tracking",
        description:
          "The Docs Collected stage distinguishes applications that have progressed beyond the pending document stage.",
      },
      {
        title: "Document Chase Agent",
        description:
          "The Document Chase Agent is designed to support document follow-ups. It can form part of a configured process for managing pending documentation. Its exact communication channels, reminders, timing and actions depend on the available configuration.",
      },
      {
        title: "Document Records",
        description:
          "The Documents workspace object provides a dedicated area for document-related records. These records can be associated with the lending process according to the configured workspace structure.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 8. AI AGENTS FOR LENDING AND NBFC OPERATIONS
  // PDF pages 21–22
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "lending-nbfc-ai-agents",
    eyebrow: "DigiAI",
    title: "AI Agents for Lending and NBFC Operations",
    description:
      "The lending industry pack includes three specialised AI agents designed around common lending activities.",
    items: [
      {
        title: "Eligibility Agent",
        description:
          "The Eligibility Agent supports eligibility-related activities within the lending workflow. Eligibility processes may differ according to the loan product and lender. The agent's instructions, knowledge sources, criteria and available actions must therefore be configured according to the business's requirements. The agent should not be treated as an independent credit approval authority. Final eligibility and credit decisions remain subject to the lender's applicable policies and authorised review processes.",
      },
      {
        title: "Document Chase Agent",
        description:
          "The Document Chase Agent supports follow-ups associated with pending loan documents. It is relevant to the Docs Pending stage of the lending pipeline, where teams need to coordinate the collection of outstanding documentation. The agent's instructions and communication permissions determine how it participates in the follow-up process.",
      },
      {
        title: "Lender-Match Agent",
        description:
          "The Lender-Match Agent supports lender-matching activities in a multi-lender lending environment. It is designed for workflows where applications need to be considered in relation to available lenders. The exact matching logic, lender criteria and actions depend on the configuration.",
      },
    ],
  },
  {
    type: "text",
    id: "lending-nbfc-ai-agent-configuration",
    eyebrow: "Agent Configuration and Governance",
    title: "AI Agents Within Configured Lending Workflows",
    description:
      "The lending agents support specific operational activities while following the instructions, knowledge and permissions configured for the business.",
    paragraphs: [
      "The Eligibility Agent supports eligibility-related activities, but it is not an independent credit approval authority. Final eligibility and credit decisions remain subject to the lender's applicable policies and authorised review processes.",
      "The Document Chase Agent supports document follow-ups. Its communication instructions and permissions determine how it participates in the process.",
      "The Lender-Match Agent supports lender-matching activities. Its exact matching logic, lender criteria and actions depend on configuration.",
      "The agents can be configured with instructions, approved knowledge and available tools. Their exact decision criteria and actions depend on the implementation.",
      "AI agents can answer from approved policy and update records within their configured permissions.",
    ],
  },

  // -------------------------------------------------------------------------
  // 9. CLIENT PORTAL FOR LENDING BUSINESSES
  // PDF page 22
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "lending-nbfc-client-portal",
    eyebrow: "DigiPortal",
    title: "Client Portal for Lending Businesses",
    description:
      "DigiCRM AI includes a client portal as part of its lending workspace. The portal brings customer-facing activities into a designated interface.",
    items: [
      {
        title: "Documents",
        description:
          "Customers can interact with document-related activities through the client portal. This supports document collection as part of the loan application journey.",
      },
      {
        title: "Approvals",
        description:
          "Approval-related activities are included in the portal experience. The exact approval stages, actions and permissions depend on the configured process.",
      },
      {
        title: "Invoices",
        description:
          "The portal includes invoice-related functionality, providing a place for customers to interact with invoice information.",
      },
      {
        title: "Payments",
        description:
          "Payments are also listed as a client portal capability. This should not be interpreted as automatic payment processing or bank reconciliation. The specific payment workflow and any external payment connections depend on configuration.",
      },
    ],
  },
  {
    type: "text",
    id: "lending-nbfc-client-portal-context",
    eyebrow: "Customer Experience",
    title: "A Customer-Facing Layer for Loan Applications",
    description:
      "The client portal provides an additional customer-facing layer alongside the internal lending workspace.",
    paragraphs: [
      "The portal brings document-related activities, approvals, invoices and payments into a designated interface for customer interaction.",
      "It complements the internal lending workspace, where teams manage leads, applications, lender records, documents and other operational activities.",
      "The exact approval stages, actions, permissions and payment connections depend on the configured process.",
    ],
  },

  // -------------------------------------------------------------------------
  // 10. SUPPORTED LOAN PRODUCTS
  // PDF pages 22–23
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "lending-nbfc-loan-products",
    eyebrow: "Loan Product Coverage",
    title: "Loan Products Supported",
    description:
      "The lending industry page identifies seven loan product categories. Loan products are configurable per lender.",
    items: [
      {
        title: "Personal Loans",
        description:
          "Loans intended for individual borrowing requirements.",
      },
      {
        title: "Business Loans",
        description:
          "Financing products for business-related requirements.",
      },
      {
        title: "Home Loans",
        description:
          "Loans associated with residential property purchases or financing.",
      },
      {
        title: "Loan Against Property (LAP)",
        description:
          "Loans secured against eligible property.",
      },
      {
        title: "Auto Loans",
        description:
          "Financing for vehicle purchases.",
      },
      {
        title: "Education Loans",
        description:
          "Loans for education-related expenses.",
      },
      {
        title: "Gold Loans",
        description:
          "Loans secured against pledged gold.",
      },
    ],
  },
  {
    type: "text",
    id: "lending-nbfc-loan-product-configuration",
    eyebrow: "Lender-Specific Configuration",
    title: "Loan Products Configurable Per Lender",
    description:
      "The available loan products and their processing requirements depend on the lender and the business's configuration.",
    paragraphs: [
      "The lending industry page identifies personal, business, home, loan against property, auto, education and gold loans.",
      "Product availability is configurable per lender. The exact products, eligibility criteria, documentation requirements and processing procedures depend on the lender and the business's configuration.",
    ],
  },

  // -------------------------------------------------------------------------
  // 11. REPORTS AND DASHBOARDS
  // PDF pages 23–24
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "lending-nbfc-dashboard-kpis",
    eyebrow: "Reports and Analytics",
    title: "Reports and Dashboards for Lending Businesses",
    description:
      "DigiCRM AI provides four lending-specific dashboard KPIs to help teams monitor application outcomes, processing timelines and payout performance.",
    items: [
      {
        title: "Sanction Rate",
        label: "Application outcomes",
        description:
          "Measures the proportion of applications reaching the sanctioned stage. Helps assess application outcomes and lending pipeline performance. Lending businesses can use this KPI to examine application outcomes across their pipeline.",
      },
      {
        title: "Disbursal Rate",
        label: "Disbursement progress",
        description:
          "Measures the proportion of applications reaching disbursement. Helps monitor progression from application processing to disbursal. It provides a separate view of progress beyond sanction.",
      },
      {
        title: "Average Turnaround",
        label: "Processing timelines",
        description:
          "Measures the average time taken across the relevant lending process. Helps teams monitor processing timelines, understand the time involved in processing applications and identify areas that may require attention.",
      },
      {
        title: "Expected vs Received Payout",
        label: "Commission and payout tracking",
        description:
          "Compares expected payouts with received payouts. Helps track commission and payout performance, particularly for businesses managing DSA commissions and lender-related payouts.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 12. HOW DIGICRM AI SUPPORTS LENDING TEAMS
  // PDF pages 24–25
  // -------------------------------------------------------------------------
  {
    type: "benefits",
    id: "lending-nbfc-teams",
    eyebrow: "Teams and Operations",
    title: "How DigiCRM AI Supports Lending Teams",
    description:
      "The lending workspace identifies DSA owners, loan officers and credit operations teams as its primary users.",
    items: [
      {
        title: "DSA Owners",
        description:
          "DSA owners can use the lending workspace to organise leads, applications, lenders, DSA partners and payouts. The pipeline provides visibility into application progression, while the expected vs received payout KPI helps track payout-related performance.",
      },
      {
        title: "Loan Officers",
        description:
          "Loan officers can work with leads, applications, documents and tasks through the configured lending pipeline. The Docs Pending, Docs Collected, Login and Under Review stages provide a structured view of application progress.",
      },
      {
        title: "Credit Operations Teams",
        description:
          "Credit operations teams can use the application pipeline to organise applications moving through review and sanction stages. The Eligibility Agent and lender-related workspace capabilities provide additional support for configured lending workflows. Credit decisions and underwriting policies remain subject to the lender's authorised processes.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 13. HOW THE DIGICRM AI PRODUCT SUITE SUPPORTS LENDING
  // PDF pages 24–25
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "lending-nbfc-product-suite",
    eyebrow: "DigiCRM AI Product Ecosystem",
    title: "How the DigiCRM AI Product Suite Supports Lending Businesses",
    description:
      "Every industry pack inherits the wider DigiCRM AI platform. The lending workspace brings the product suite into a lending-oriented environment.",
    items: [
      {
        title: "DigiCRM",
        label: "Core CRM",
        description:
          "Core CRM for managing leads, customers, applications and sales pipelines.",
      },
      {
        title: "DigiMarketing",
        label: "Marketing",
        description:
          "Supports campaigns, lead capture, segmentation, customer journeys and attribution.",
      },
      {
        title: "DigiSales",
        label: "Sales execution",
        description:
          "Supports field and inside-sales execution.",
      },
      {
        title: "DigiService",
        label: "Customer support",
        description:
          "Supports customer support, tickets, escalations and SLA management.",
      },
      {
        title: "DigiAI",
        label: "AI assistants and agents",
        description:
          "Provides AI assistants and specialised agents.",
      },
      {
        title: "DigiFlow",
        label: "Workflow automation",
        description:
          "Provides no-code workflow building with triggers, conditions, AI decisions, actions and human approvals.",
      },
      {
        title: "DigiVerify",
        label: "Verification and KYC",
        description:
          "Provides verification and KYC capabilities that can be used within workflows and records.",
      },
      {
        title: "DigiPortal",
        label: "External portals",
        description:
          "Provides portals for customers, partners and dealers.",
      },
    ],
  },
  {
    type: "text",
    id: "lending-nbfc-product-suite-configuration",
    eyebrow: "Industry-Specific Configuration",
    title: "A Lending-Specific Workspace Across the Product Suite",
    description:
      "The lending industry pack inherits the platform's terminology, fields, stages and KPIs.",
    paragraphs: [
      "The lending workspace brings the wider DigiCRM AI product suite into a lending-oriented environment.",
      "The industry pack inherits the platform's terminology, fields, stages and KPIs. This allows the wider product suite to operate within a lending-specific workspace configuration.",
    ],
  },

  // -------------------------------------------------------------------------
  // 14. LENDING AND NBFC USE CASES
  // PDF pages 25–26
  // -------------------------------------------------------------------------
  {
    type: "benefits",
    id: "lending-nbfc-use-cases",
    eyebrow: "Practical Applications",
    title: "Lending and NBFC Use Cases",
    description:
      "DigiCRM AI supports common lending operations, from borrower enquiries and document collection to lender coordination, sanction, disbursement and payout tracking.",
    items: [
      {
        title: "DSA Lead and Loan Application Management",
        description:
          "DSAs can organise incoming leads and track applications through the configured pipeline. The Leads and Applications objects provide separate records for prospect and application management.",
      },
      {
        title: "Multi-Lender Application Routing",
        description:
          "Businesses working with several lenders can use the Lenders and Products objects alongside multi-lender routing capabilities to organise lender-related activities.",
      },
      {
        title: "Borrower Document Collection",
        description:
          "The Docs Pending and Docs Collected stages provide visibility into document progress. The Document Chase Agent supports follow-up activities associated with pending documents.",
      },
      {
        title: "Loan Eligibility Workflows",
        description:
          "The Eligibility Agent supports eligibility-related activities within configured lending processes. Criteria and decision permissions depend on the business and lender requirements.",
      },
      {
        title: "Loan Sanction Tracking",
        description:
          "The Sanctioned stage and sanction rate KPI help teams monitor applications that reach the sanction stage.",
      },
      {
        title: "Loan Disbursement Monitoring",
        description:
          "The Disbursed stage and disbursal rate KPI provide a view of applications reaching disbursement.",
      },
      {
        title: "DSA Commission and Payout Tracking",
        description:
          "The DSA Partners and Payouts objects support partner and payout record management. The expected vs received payout KPI provides visibility into payout status.",
      },
      {
        title: "Customer Document and Payment Interaction",
        description:
          "The client portal provides customer-facing access to documents, approvals, invoices and payments, according to the configured portal setup.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 15. BENEFITS OF AN INDUSTRY-SPECIFIC LENDING CRM
  // PDF pages 26–27
  // -------------------------------------------------------------------------
  {
    type: "benefits",
    id: "lending-nbfc-benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of an Industry-Specific Lending CRM",
    description:
      "A lending-specific workspace provides a structured environment for loan origination, multi-lender operations, document collection, application outcomes and partner payout records.",
    items: [
      {
        title: "Loan-Focused Pipeline",
        description:
          "The configured pipeline reflects the progression of lending applications from lead generation to disbursement. It provides a structured alternative to managing applications through an unrelated generic sales process.",
      },
      {
        title: "Multi-Lender Operations",
        description:
          "Multi-lender routing, Lender records and the Lender-Match Agent support businesses that coordinate applications across different lenders.",
      },
      {
        title: "Organised Document Collection",
        description:
          "Dedicated document stages and the Document Chase Agent support document-related activities throughout the loan origination process.",
      },
      {
        title: "Visibility Into Sanctions and Disbursals",
        description:
          "Separate sanction and disbursal stages, supported by corresponding dashboard KPIs, help teams monitor application outcomes.",
      },
      {
        title: "DSA Partner and Payout Records",
        description:
          "The DSA Partners and Payouts objects provide a structured environment for partner-related information and payout tracking.",
      },
      {
        title: "AI Support for Lending Activities",
        description:
          "The Eligibility Agent, Document Chase Agent and Lender-Match Agent are designed around specific lending workflows.",
      },
      {
        title: "Configurable Workspace",
        description:
          "Businesses can adapt the lending pipeline by renaming, reordering or adding stages. The industry pack also inherits the wider platform's configurable terminology, fields, stages and KPIs.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 16. LENDING / NBFC FAQs
  // PDF pages 27–29
  // Uses the same expandable FAQ UI as ProductContentRenderer.
  // -------------------------------------------------------------------------
  {
    type: "faq",
    id: "lending-nbfc-faq",
    eyebrow: "Frequently Asked Questions",
    title: "Frequently Asked Questions About DigiCRM AI for Lending and NBFCs",
    description:
      "Find answers about loan origination, multi-lender management, loan products, document collection, AI agents, sanction tracking and DSA payouts.",
    items: [
      {
        question: "What is DigiCRM AI for Lending and NBFCs?",
        answer:
          "DigiCRM AI for Lending and NBFCs is an industry-configured CRM workspace designed for loan origination operations. It supports lead and application management, multi-lender routing, document collection, sanction tracking, commission payouts, AI agents and dashboards.",
      },
      {
        question: "Who can use DigiCRM AI Lending CRM?",
        answer:
          "The lending workspace is designed for DSAs, NBFCs and loan brokers. Its primary users include DSA owners, loan officers and credit operations teams.",
      },
      {
        question:
          "What are the main features of DigiCRM AI for lending businesses?",
        answer:
          "The main capabilities include a loan origination pipeline, multi-lender routing, document collection, sanction tracking, commission payout management, a client portal, AI agents and lending-specific dashboards.",
      },
      {
        question: "Which stages are available in the lending pipeline?",
        answer:
          "The configured stages are Lead, Docs Pending, Docs Collected, Login, Under Review, Sanctioned and Disbursed.",
      },
      {
        question: "Can the lending pipeline be customised?",
        answer:
          "Yes. Businesses can rename, reorder or add pipeline stages through workspace settings.",
      },
      {
        question: "Does DigiCRM AI support multi-lender management?",
        answer:
          "Yes. Multi-lender routing is identified as a core capability of the lending workspace. The platform also includes Lenders and Products as dedicated workspace objects.",
      },
      {
        question: "Which loan products are supported?",
        answer:
          "The lending industry page identifies personal, business, home, loan against property (LAP), auto, education and gold loans. Product availability is configurable per lender.",
      },
      {
        question: "Does the platform support loan document collection?",
        answer:
          "Yes. Document collection is part of the loan origination workflow. The pipeline includes Docs Pending and Docs Collected stages, and the workspace includes a Documents object.",
      },
      {
        question: "What is the Document Chase Agent?",
        answer:
          "The Document Chase Agent is a lending-specific AI agent designed to support document follow-up activities during loan processing.",
      },
      {
        question: "What is the Eligibility Agent?",
        answer:
          "The Eligibility Agent supports eligibility-related activities in configured lending workflows. Its criteria, knowledge sources and actions depend on the business's setup.",
      },
      {
        question: "What is the Lender-Match Agent?",
        answer:
          "The Lender-Match Agent supports lender-matching activities for businesses working with multiple lenders. The matching logic and criteria depend on configuration.",
      },
      {
        question: "Does DigiCRM AI track loan sanctions?",
        answer:
          "Yes. The lending pipeline includes a Sanctioned stage, and the dashboard includes a sanction rate KPI.",
      },
      {
        question: "Can DigiCRM AI track loan disbursements?",
        answer:
          "Yes. The pipeline includes a Disbursed stage, and the dashboard includes a disbursal rate KPI.",
      },
      {
        question: "Does the lending workspace support DSA commission tracking?",
        answer:
          "The lending solution identifies commission payouts as part of its core workflow. It includes DSA Partners and Payouts workspace objects and an expected vs received payout KPI.",
      },
      {
        question: "Can the platform automatically transfer DSA commissions?",
        answer:
          "The lending page identifies commission payout management and payout tracking, but does not establish automatic bank transfers. Payment and payout processing arrangements depend on the configured setup.",
      },
      {
        question:
          "Which dashboard KPIs are available for lending businesses?",
        answer:
          "The four listed KPIs are sanction rate, disbursal rate, average turnaround and expected vs received payout.",
      },
      {
        question:
          "Does DigiCRM AI provide a client portal for loan applicants?",
        answer:
          "Yes. The lending workspace includes a client portal with documents, approvals, invoices and payments.",
      },
      {
        question: "Which teams can use the lending CRM?",
        answer:
          "The platform identifies DSA owners, loan officers and credit operations teams as its primary users.",
      },
      {
        question: "Can AI agents make final loan approval decisions?",
        answer:
          "The listed AI agents support eligibility, document follow-ups and lender matching. The product information does not establish autonomous final credit approval. Final lending decisions should follow the lender's authorised underwriting and approval processes.",
      },
      {
        question:
          "Which other DigiCRM AI products can lending businesses use?",
        answer:
          "The lending industry pack inherits the wider suite, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function LendingNBFCContent() {
  return <ProductContentRenderer sections={sections} />;
}
