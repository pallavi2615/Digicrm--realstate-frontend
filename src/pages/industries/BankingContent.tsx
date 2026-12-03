
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  // -------------------------------------------------------------------------
  // 1. BANKING OVERVIEW
  // PDF pages 31–32
  // -------------------------------------------------------------------------
  {
    type: "text",
    id: "banking-overview",
    eyebrow: "Financial Services | Banking",
    title:
      "Banking CRM Software: Branch Management, Relationship Manager Tracking and Product Cross-Selling",
    description:
      "DigiCRM AI for Banking is an industry-configured CRM workspace designed for branch operations, relationship management, lead routing, service requests and product cross-selling.",
    paragraphs: [
      "Banks manage customer relationships across branches, relationship managers, products and service teams. A single customer may interact with different banking departments for account opening, documentation, product enquiries, service requests and additional financial products.",
      "Managing these interactions across disconnected systems can make it difficult to maintain a consistent customer view and coordinate activities between teams.",
      "DigiCRM AI for Banking is an industry-configured CRM workspace designed to bring branch operations, relationship management, lead routing, service requests and product cross-selling into one environment.",
      "The banking workspace provides a configured pipeline that tracks customer prospects through Lead, Contacted, Branch Assigned, KYC, Account Opened, Funded and Cross-sell stages. These stages can be renamed, reordered or expanded according to each workspace's operating requirements.",
      "The platform includes dedicated workspace objects for Leads, Customers, Branches, Relationship Managers, Products, Service Requests and Campaigns. These records provide a structured foundation for managing customer information and banking-related activities.",
      "DigiCRM AI also includes banking-specific AI agents for cross-selling and service triage. Its dashboard tracks accounts opened, branch productivity, cross-sell ratio and service SLA.",
      "An important part of the banking configuration is branch-level data access. The platform's banking page specifies that territories and branch-level roles isolate data automatically, supporting data organisation across branches and teams.",
    ],
  },

  // -------------------------------------------------------------------------
  // 2. BANKING AT A GLANCE
  // PDF page 31
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "banking-at-a-glance",
    eyebrow: "Banking Workspace",
    title: "Banking CRM at a Glance",
    description:
      "An overview of the banking workspace, its operating focus, pipeline, objects and capabilities.",
    items: [
      {
        title: "Industry",
        description: "Banking and Financial Services.",
      },
      {
        title: "Solution",
        description: "DigiCRM AI Banking CRM.",
      },
      {
        title: "Primary Focus",
        description:
          "Branch operations, relationship management and product cross-selling.",
      },
      {
        title: "Core Capabilities",
        description:
          "Lead routing, customer management, service requests and cross-sell campaigns.",
      },
      {
        title: "Pipeline Stages",
        description:
          "Lead, Contacted, Branch Assigned, KYC, Account Opened, Funded and Cross-sell.",
      },
      {
        title: "Workspace Objects",
        description:
          "Leads, Customers, Branches, Relationship Managers, Products, Service Requests and Campaigns.",
      },
      {
        title: "Dashboard KPIs",
        description:
          "Accounts Opened, Branch Productivity, Cross-sell Ratio and Service SLA.",
      },
      {
        title: "AI Agents",
        description:
          "Cross-sell Agent and Service Triage Agent.",
      },
      {
        title: "Client Portal",
        description:
          "Documents, approvals, invoices and payments.",
      },
      {
        title: "Data Management",
        description:
          "Branch-level roles and territory-based data access.",
      },
      {
        title: "Primary Users",
        description:
          "Branch Managers, Relationship Managers (RMs) and Product Heads.",
      },
      {
        title: "Platform Components",
        description:
          "DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 3. WHY BANKING TEAMS CHOOSE DIGICRM AI
  // PDF pages 32–34
  // -------------------------------------------------------------------------
  {
    type: "benefits",
    id: "banking-why-choose",
    eyebrow: "Why DigiCRM AI for Banking",
    title: "Why Banking Teams Choose DigiCRM AI",
    description:
      "The banking workspace brings customer relationships, branch coordination, cross-selling and service management into a shared operating environment.",
    items: [
      {
        title: "A Single Customer View for Branches and Relationship Managers",
        description:
          "The banking workspace is designed to give branches and relationship managers a single view of the customer. Customer records can be organised alongside leads, products, service requests and campaign-related information. This provides teams with a common workspace for customer relationship activities. A shared customer view is particularly relevant when customers interact with multiple banking teams or require assistance across different stages of their banking relationship.",
      },
      {
        title: "Banking-Specific Lead Routing",
        description:
          "The banking solution includes lead routing as a core capability. Leads can move through the configured pipeline, including the Branch Assigned stage. The workspace also includes dedicated Branches and Relationship Managers objects. Together, these provide a structure for organising leads and customer relationships around branch and relationship management operations. The exact routing rules, assignment criteria and escalation procedures depend on workspace configuration.",
      },
      {
        title: "Branch-Level Data Management",
        description:
          "Banks often organise operations across multiple branches and territories. Access to customer and operational records may need to reflect these organisational boundaries. DigiCRM AI supports territory-based and branch-level roles for data isolation. Its banking configuration specifies that these roles isolate data automatically. This allows businesses to organise access according to their branch structure and assigned responsibilities.",
      },
      {
        title: "Product Cross-Selling Campaigns",
        description:
          "Product cross-selling is one of the main focus areas of DigiCRM AI Banking. The platform includes Products and Campaigns as workspace objects, while the configured pipeline includes a dedicated Cross-sell stage. A Cross-sell Agent is also included in the banking industry pack. These capabilities support the organisation of cross-selling activities and customer engagement around banking products.",
      },
      {
        title: "Service Request Management",
        description:
          "The banking workspace includes Service Requests as a dedicated object. This provides a structured place for managing customer service-related records. The Service Triage Agent supports service triage activities, while the Service SLA dashboard KPI provides visibility into service performance. The wider DigiCRM AI suite also includes DigiService for customer support, ticket management, escalations and SLA management.",
      },
      {
        title: "Banking-Specific Reports and Dashboards",
        description:
          "The banking workspace includes four dashboard KPIs: Accounts Opened, Branch Productivity, Cross-sell Ratio and Service SLA. These indicators cover account opening, branch performance, product cross-selling and customer service. They provide banking managers and product teams with visibility into important operational and customer relationship activities.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4. BANKING PIPELINE
  // PDF pages 34–35
  // -------------------------------------------------------------------------
  {
    type: "steps",
    id: "banking-pipeline",
    eyebrow: "Customer and Branch Workflow",
    title: "The Banking Pipeline",
    description:
      "DigiCRM AI provides a configured banking pipeline that follows customer progression from an initial lead to account opening, funding and cross-selling.",
    items: [
      {
        title: "Lead",
        description:
          "Records a prospective banking customer or incoming enquiry.",
      },
      {
        title: "Contacted",
        description:
          "Tracks leads that have entered the initial communication stage.",
      },
      {
        title: "Branch Assigned",
        description:
          "Organises leads or customers assigned to a branch.",
      },
      {
        title: "KYC",
        description:
          "Represents the Know Your Customer stage in the banking process.",
      },
      {
        title: "Account Opened",
        description:
          "Tracks customers who have reached the account-opening stage.",
      },
      {
        title: "Funded",
        description:
          "Represents the funding stage in the configured banking journey.",
      },
      {
        title: "Cross-sell",
        description:
          "Organises customer opportunities involving additional banking products.",
      },
    ],
  },
  {
    type: "text",
    id: "banking-pipeline-customisation",
    eyebrow: "Configurable Pipeline",
    title: "Customising the Banking Pipeline",
    description:
      "The banking stages can be adapted to different branch structures, customer acquisition processes and banking product journeys.",
    paragraphs: [
      "The banking stages are configured when the industry workspace is set up. Businesses can rename, reorder or add stages through workspace settings.",
      "This makes it possible to adapt the pipeline to different branch structures, customer acquisition processes and banking product journeys.",
    ],
  },

  // -------------------------------------------------------------------------
  // 5. BANKING WORKSPACE OBJECTS
  // PDF pages 34–35
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "banking-workspace-objects",
    eyebrow: "Workspace Structure",
    title: "Banking Workspace Objects",
    description:
      "The banking workspace includes seven dedicated objects for managing customer relationships and branch operations.",
    items: [
      {
        title: "Leads",
        description:
          "Organises prospective customers and incoming banking enquiries.",
      },
      {
        title: "Customers",
        description:
          "Maintains customer-related records and information.",
      },
      {
        title: "Branches",
        description:
          "Organises branch-related information and operations.",
      },
      {
        title: "Relationship Managers",
        description:
          "Maintains records associated with relationship management teams.",
      },
      {
        title: "Products",
        description:
          "Organises banking product records.",
      },
      {
        title: "Service Requests",
        description:
          "Tracks customer service-related requests.",
      },
      {
        title: "Campaigns",
        description:
          "Organises campaign-related activities, including product cross-selling initiatives.",
      },
    ],
  },
  {
    type: "text",
    id: "banking-workspace-structure",
    eyebrow: "Connected Records",
    title: "A Common Structure for Banking Operations",
    description:
      "These objects provide a common structure for customer management, branch coordination, relationship management and campaign activities.",
    paragraphs: [
      "Leads and Customers provide separate records for prospective and existing customers.",
      "Branches and Relationship Managers organise branch-related information and the teams responsible for customer relationships.",
      "Products organise banking product records, while Campaigns support customer engagement and cross-selling activities.",
      "Service Requests provide a dedicated place to organise customer service-related records within the banking workspace.",
    ],
  },

  // -------------------------------------------------------------------------
  // 6. BRANCH MANAGEMENT AND RELATIONSHIP MANAGER OPERATIONS
  // PDF pages 35–36
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "banking-branch-rm-management",
    eyebrow: "Branch Operations",
    title: "Branch Management and Relationship Manager Operations",
    description:
      "Branches and relationship managers are central to the DigiCRM AI banking configuration. The platform is designed to provide branches and RMs with a single customer view while supporting lead routing and service request management.",
    items: [
      {
        title: "Branch Records",
        description:
          "The Branches object provides a dedicated place for organising branch-related information.",
      },
      {
        title: "Relationship Manager Records",
        description:
          "The Relationship Managers object helps organise information associated with banking relationship managers.",
      },
      {
        title: "Branch Assignment",
        description:
          "The Branch Assigned stage forms part of the banking pipeline. It provides a distinct stage for tracking branch assignment within the customer journey.",
      },
      {
        title: "Territory and Branch-Level Access",
        description:
          "DigiCRM AI supports territories and branch-level roles for data isolation. The banking page specifies that these roles isolate data automatically. This is relevant for banking organisations that need to organise access across branches and assigned teams. The exact role structure and access permissions should be configured according to the organisation's operating model.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 7. CUSTOMER MANAGEMENT AND ACCOUNT OPENING
  // PDF page 36
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "banking-customer-account-opening",
    eyebrow: "Customer Onboarding",
    title: "Customer Management and Account Opening",
    description:
      "Customer management is one of the main functions of the banking workspace. Leads and Customers provide separate records for prospective and existing customers.",
    items: [
      {
        title: "Lead Management",
        description:
          "Incoming banking enquiries can be organised through the Leads object and moved through the configured pipeline.",
      },
      {
        title: "KYC Stage Tracking",
        description:
          "The KYC stage provides a distinct point in the banking journey for tracking KYC-related progress. The wider DigiCRM AI suite includes DigiVerify, which provides verification and KYC capabilities that can be used as workflow steps or associated with records. The exact verification checks and provider connections depend on configuration.",
      },
      {
        title: "Account Opening",
        description:
          "The Account Opened stage identifies customers who have progressed to account opening. The corresponding dashboard KPI, Accounts Opened, provides visibility into account-opening activity.",
      },
      {
        title: "Funding",
        description:
          "The Funded stage represents the funding stage in the configured banking pipeline. It provides a separate status for tracking customer progression beyond account opening.",
      },
    ],
  },
  {
    type: "text",
    id: "banking-customer-journey",
    eyebrow: "Customer Progression",
    title: "From Banking Enquiry to Account Opening",
    description:
      "The configured pipeline tracks customer progress through contact, branch assignment, KYC, account opening and funding.",
    paragraphs: [
      "The Leads and Customers objects provide separate records for prospective and existing customers.",
      "Incoming banking enquiries can be organised through the Leads object and moved through the configured pipeline.",
      "The KYC stage provides a distinct point in the banking journey for tracking KYC-related progress.",
      "The Account Opened stage identifies customers who have progressed to account opening, while the Funded stage represents the next configured stage in the banking journey.",
    ],
  },

  // -------------------------------------------------------------------------
  // 8. PRODUCT CROSS-SELLING IN BANKING
  // PDF pages 36–37
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "banking-cross-selling",
    eyebrow: "Product Cross-Selling",
    title: "Product Cross-Selling in Banking",
    description:
      "Banks offer multiple products and services to customers over the course of their relationship. Cross-selling involves identifying opportunities to introduce additional relevant products to existing customers.",
    items: [
      {
        title: "Products Object",
        description:
          "The Products object provides a structured place for banking product records.",
      },
      {
        title: "Campaigns Object",
        description:
          "The Campaigns object supports the organisation of customer engagement and campaign-related activities.",
      },
      {
        title: "Cross-sell Pipeline Stage",
        description:
          "The Cross-sell stage provides a dedicated point in the banking pipeline for tracking cross-selling activities.",
      },
      {
        title: "Cross-sell Agent",
        description:
          "The banking industry pack includes a Cross-sell Agent designed to support cross-selling workflows. Its instructions, available knowledge, tools and permissions depend on configuration. The specific product recommendation criteria and actions should be defined by the banking organisation.",
      },
      {
        title: "Cross-sell Ratio",
        description:
          "The Cross-sell Ratio dashboard KPI provides visibility into cross-selling performance.",
      },
    ],
  },
  {
    type: "text",
    id: "banking-cross-selling-workflow",
    eyebrow: "Customer Engagement",
    title: "A Structured Environment for Product-Related Engagement",
    description:
      "The banking workspace combines product records, campaign activities, a dedicated pipeline stage and a specialised agent for configured cross-selling workflows.",
    paragraphs: [
      "The Products object provides a structured place for banking product records, while Campaigns supports customer engagement and campaign-related activities.",
      "The Cross-sell stage provides a dedicated point in the banking pipeline for tracking cross-selling activities.",
      "The Cross-sell Agent supports configured cross-selling workflows. Its instructions, available knowledge, tools and permissions determine how it participates.",
      "The Cross-sell Ratio dashboard KPI provides visibility into cross-selling performance.",
    ],
  },

  // -------------------------------------------------------------------------
  // 9. SERVICE REQUEST MANAGEMENT FOR BANKS
  // PDF pages 37–38
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "banking-service-requests",
    eyebrow: "Customer Service",
    title: "Service Request Management for Banks",
    description:
      "Customer service is an important part of banking operations. Customers may need assistance with account-related queries, service issues, product information and other banking requests.",
    items: [
      {
        title: "Service Requests",
        description:
          "The Service Requests object provides a place to organise customer service-related records within the banking workspace.",
      },
      {
        title: "Service Triage Agent",
        description:
          "The banking industry pack includes a Service Triage Agent designed to support service triage activities. Its instructions, knowledge sources, tools and permitted actions depend on the configured setup.",
      },
      {
        title: "Service SLA",
        description:
          "Service SLA is one of the four banking dashboard KPIs. It provides visibility into service-level performance.",
      },
      {
        title: "DigiService Integration Within the Product Suite",
        description:
          "DigiService is the wider platform's customer support product. It includes capabilities such as support tickets, SLA policies, escalations, macros, a knowledge base and customer portals. The banking industry pack inherits the full platform, allowing banking businesses to use the wider support capabilities according to their configured requirements.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 10. AI AGENTS FOR BANKING
  // PDF pages 38–39
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "banking-ai-agents",
    eyebrow: "DigiAI",
    title: "AI Agents for Banking",
    description:
      "DigiCRM AI includes two banking-specific AI agents designed around product cross-selling and service triage activities.",
    items: [
      {
        title: "Cross-sell Agent",
        description:
          "The Cross-sell Agent is designed to support product cross-selling activities. It operates within the banking workspace, where Products and Campaigns are available as dedicated objects and Cross-sell is included as a pipeline stage. The agent's instructions, approved knowledge, tools and permissions determine how it participates in cross-selling workflows.",
      },
      {
        title: "Service Triage Agent",
        description:
          "The Service Triage Agent supports service triage activities within the banking environment. It is relevant to the Service Requests object and the wider customer support process. Its exact classification rules, actions and handoff procedures depend on the configuration established by the banking organisation.",
      },
    ],
  },
  {
    type: "text",
    id: "banking-ai-agent-governance",
    eyebrow: "AI Answers and Record Updates",
    title: "AI Agents Within Configured Banking Permissions",
    description:
      "The banking industry page describes agents that answer from approved policy and update records.",
    paragraphs: [
      "AI agents can use published, approved business knowledge when responding to policy-related questions.",
      "Record updates must operate within their configured permissions.",
      "AI agents should not be assumed to have unrestricted access to banking records or authority to make decisions beyond their assigned responsibilities.",
      "The Cross-sell Agent's instructions, approved knowledge, tools and permissions determine how it participates in cross-selling workflows.",
      "The Service Triage Agent's exact classification rules, actions and handoff procedures depend on the configuration established by the banking organisation.",
    ],
  },

  // -------------------------------------------------------------------------
  // 11. CLIENT PORTAL FOR BANKING CUSTOMERS
  // PDF pages 39–40
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "banking-client-portal",
    eyebrow: "DigiPortal",
    title: "Client Portal for Banking Customers",
    description:
      "The banking workspace includes a client portal with four listed areas, providing a designated interface for external users alongside the internal banking CRM workspace.",
    items: [
      {
        title: "Documents",
        description:
          "The portal supports document-related activities, providing a customer-facing place for document interaction.",
      },
      {
        title: "Approvals",
        description:
          "Approval-related activities are included in the portal experience. The exact approval processes and permissions depend on the configured workflow.",
      },
      {
        title: "Invoices",
        description:
          "The portal includes invoice-related functionality for customer-facing invoice interactions.",
      },
      {
        title: "Payments",
        description:
          "Payments are also listed as a portal capability. This should not be interpreted as automatic payment processing or bank reconciliation. The exact payment workflow and external connections depend on configuration.",
      },
    ],
  },
  {
    type: "text",
    id: "banking-client-portal-context",
    eyebrow: "Customer Experience",
    title: "A Designated Interface for External Users",
    description:
      "The client portal provides customer-facing access alongside the internal banking CRM workspace.",
    paragraphs: [
      "The banking client portal supports document-related activities, approval-related activities, invoice interactions and payments.",
      "The exact approval processes and permissions depend on the configured workflow.",
      "The listed payments capability should not be interpreted as automatic payment processing or bank reconciliation. The exact payment workflow and external connections depend on configuration.",
    ],
  },

  // -------------------------------------------------------------------------
  // 12. REPORTS AND DASHBOARDS FOR BANKING TEAMS
  // PDF pages 39–40
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "banking-dashboard-kpis",
    eyebrow: "Reports and Analytics",
    title: "Reports and Dashboards for Banking Teams",
    description:
      "DigiCRM AI includes four banking-specific dashboard KPIs covering account opening, branch performance, cross-selling and customer service.",
    items: [
      {
        title: "Accounts Opened",
        label: "Account-opening activity",
        description:
          "Measures account-opening activity. Helps track customer account acquisition and account-opening progress. Banking teams can use this KPI to review progress through the account-opening stage.",
      },
      {
        title: "Branch Productivity",
        label: "Branch performance",
        description:
          "Measures productivity across branches. Helps managers review branch-level performance. It is relevant to branch managers overseeing customer acquisition and service activities.",
      },
      {
        title: "Cross-sell Ratio",
        label: "Cross-selling performance",
        description:
          "Measures cross-selling performance. Helps evaluate activity related to additional banking products and review product cross-selling performance across the configured banking workspace.",
      },
      {
        title: "Service SLA",
        label: "Service-level performance",
        description:
          "Measures service-level performance. Helps monitor customer service against applicable service-level expectations and provides visibility into service activities.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 13. HOW DIGICRM AI SUPPORTS BANKING TEAMS
  // PDF pages 40–41
  // -------------------------------------------------------------------------
  {
    type: "benefits",
    id: "banking-teams",
    eyebrow: "Teams and Operations",
    title: "How DigiCRM AI Supports Banking Teams",
    description:
      "The banking workspace is designed around branch managers, relationship managers and product heads.",
    items: [
      {
        title: "Branch Managers",
        description:
          "Branch managers can use the banking workspace to organise leads, customers, branch records and service requests. The Branch Assigned pipeline stage and Branch Productivity KPI provide additional visibility into branch-related operations. Branch-level roles and territories support data isolation according to the configured organisational structure.",
      },
      {
        title: "Relationship Managers",
        description:
          "Relationship managers can work with customer records, leads, products and cross-selling activities within a shared workspace. The Cross-sell Agent and Cross-sell Ratio KPI support the organisation and monitoring of product-related customer engagement.",
      },
      {
        title: "Product Heads",
        description:
          "Product heads can use the Products and Campaigns objects to organise product-related records and campaign activities. The Cross-sell stage and Cross-sell Ratio KPI provide additional visibility into cross-selling activity.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 14. HOW THE PRODUCT SUITE SUPPORTS BANKING
  // PDF pages 41–42
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "banking-product-suite",
    eyebrow: "DigiCRM AI Product Ecosystem",
    title: "How the DigiCRM AI Product Suite Supports Banking",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. The banking workspace brings the wider product suite into a banking-oriented operating environment.",
    items: [
      {
        title: "DigiCRM",
        label: "Core CRM",
        description:
          "Core CRM for managing leads, customers, products and customer pipelines.",
      },
      {
        title: "DigiMarketing",
        label: "Marketing",
        description:
          "Supports campaigns, customer journeys, segmentation, lead capture and attribution.",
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
    id: "banking-product-suite-context",
    eyebrow: "Industry-Specific Configuration",
    title: "A Common Platform for Banking Workflows",
    description:
      "The banking industry pack inherits the platform's terminology, fields, stages and KPIs.",
    paragraphs: [
      "The banking workspace brings the wider DigiCRM AI product suite into a banking-oriented operating environment.",
      "The industry pack inherits the platform's terminology, fields, stages and KPIs. This provides a common foundation for banking-specific customer and operational workflows.",
    ],
  },

  // -------------------------------------------------------------------------
  // 15. BANKING USE CASES
  // PDF pages 42–43
  // -------------------------------------------------------------------------
  {
    type: "benefits",
    id: "banking-use-cases",
    eyebrow: "Practical Applications",
    title: "Banking Use Cases",
    description:
      "DigiCRM AI supports branch-level lead management, relationship manager coordination, customer onboarding, cross-selling and service operations.",
    items: [
      {
        title: "Branch-Level Lead Management",
        description:
          "Banks can organise incoming leads through the Leads object and track their progression through contact and branch assignment stages.",
      },
      {
        title: "Relationship Manager Coordination",
        description:
          "The Relationship Managers object and shared customer view provide a structured environment for organising customer relationships and RM-related activities.",
      },
      {
        title: "Customer Onboarding and Account Opening",
        description:
          "The banking pipeline tracks customers through Lead, Contacted, Branch Assigned, KYC and Account Opened stages.",
      },
      {
        title: "Product Cross-Selling",
        description:
          "Banks can organise products and campaigns, track cross-selling through the dedicated pipeline stage and use the Cross-sell Agent to support configured activities.",
      },
      {
        title: "Customer Service Triage",
        description:
          "Service Requests and the Service Triage Agent support the organisation of customer service-related activities.",
      },
      {
        title: "Branch Performance Monitoring",
        description:
          "The Branch Productivity KPI provides visibility into branch performance within the banking workspace.",
      },
      {
        title: "Service-Level Monitoring",
        description:
          "The Service SLA KPI helps banking teams review service-level performance.",
      },
      {
        title: "Branch-Based Data Access",
        description:
          "Territories and branch-level roles support automatic data isolation, helping organisations organise access across their branch structure.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 16. BENEFITS OF AN INDUSTRY-SPECIFIC BANKING CRM
  // PDF pages 43–44
  // -------------------------------------------------------------------------
  {
    type: "benefits",
    id: "banking-benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of an Industry-Specific Banking CRM",
    description:
      "A banking-specific workspace provides a common environment for customer management, branch operations, relationship coordination, cross-selling and service requests.",
    items: [
      {
        title: "Unified Customer View",
        description:
          "The banking workspace brings customer, lead, branch, relationship manager, product and service request records into one environment.",
      },
      {
        title: "Structured Branch Operations",
        description:
          "Dedicated branch records, branch assignment stages and branch-level roles support the organisation of banking activities across locations.",
      },
      {
        title: "Relationship Manager Coordination",
        description:
          "The shared customer view and Relationship Managers object provide a common structure for managing customer relationships.",
      },
      {
        title: "Product Cross-Selling",
        description:
          "The Products and Campaigns objects, Cross-sell stage and Cross-sell Agent support organised product cross-selling activities.",
      },
      {
        title: "Service Request Visibility",
        description:
          "The Service Requests object, Service Triage Agent and Service SLA KPI provide a structured approach to customer service management.",
      },
      {
        title: "Banking-Specific Reporting",
        description:
          "Accounts Opened, Branch Productivity, Cross-sell Ratio and Service SLA provide visibility into key banking activities.",
      },
      {
        title: "Configurable Industry Workspace",
        description:
          "The banking pipeline can be renamed, reordered or expanded. The industry pack also inherits the wider platform's configurable terminology, fields, stages and KPIs.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 17. BANKING FAQs
  // PDF pages 43–46
  // Uses the same expandable FAQ UI as ProductContentRenderer.
  // -------------------------------------------------------------------------
  {
    type: "faq",
    id: "banking-faq",
    eyebrow: "Frequently Asked Questions",
    title: "Frequently Asked Questions About DigiCRM AI for Banking",
    description:
      "Find answers about branch management, relationship managers, customer onboarding, cross-selling, service requests, AI agents and banking dashboards.",
    items: [
      {
        question: "What is DigiCRM AI for Banking?",
        answer:
          "DigiCRM AI for Banking is an industry-configured CRM workspace designed for branch operations, relationship management, lead routing, customer service requests and product cross-selling.",
      },
      {
        question: "Who can use DigiCRM AI Banking CRM?",
        answer:
          "The banking workspace is designed primarily for branch managers, relationship managers and product heads.",
      },
      {
        question: "What are the main features of DigiCRM AI for banks?",
        answer:
          "Its main capabilities include a banking-specific customer pipeline, branch and relationship manager records, lead routing, service requests, product cross-selling, AI agents, a client portal and dashboards.",
      },
      {
        question: "Which stages are available in the banking pipeline?",
        answer:
          "The configured stages are Lead, Contacted, Branch Assigned, KYC, Account Opened, Funded and Cross-sell.",
      },
      {
        question: "Can banks customise the pipeline stages?",
        answer:
          "Yes. Banks can rename, reorder or add stages through workspace settings.",
      },
      {
        question: "Does DigiCRM AI support branch-level data access?",
        answer:
          "Yes. The banking workspace supports territories and branch-level roles that isolate data automatically.",
      },
      {
        question:
          "Can DigiCRM AI provide a single customer view to branches and relationship managers?",
        answer:
          "Yes. The banking solution is designed to give branches and relationship managers a single view of the customer, with lead routing, service requests and cross-sell campaigns.",
      },
      {
        question: "Which workspace objects are available in the banking CRM?",
        answer:
          "The banking workspace includes Leads, Customers, Branches, Relationship Managers, Products, Service Requests and Campaigns.",
      },
      {
        question: "Does DigiCRM AI support relationship manager management?",
        answer:
          "Yes. Relationship Managers is a dedicated workspace object, and the banking configuration is designed to support relationship managers working with a shared customer view.",
      },
      {
        question: "Does the banking CRM support product cross-selling?",
        answer:
          "Yes. Cross-selling is a central part of the banking workspace. It includes Products and Campaigns objects, a Cross-sell pipeline stage, a Cross-sell Agent and a Cross-sell Ratio KPI.",
      },
      {
        question: "Which AI agents are included in the banking workspace?",
        answer:
          "The banking industry pack includes a Cross-sell Agent and a Service Triage Agent.",
      },
      {
        question: "What does the Cross-sell Agent do?",
        answer:
          "The Cross-sell Agent supports product cross-selling activities. Its instructions, available knowledge and permitted actions depend on configuration.",
      },
      {
        question: "What is the Service Triage Agent?",
        answer:
          "The Service Triage Agent supports service triage activities within the banking workspace. Its exact classification rules and actions depend on the configured setup.",
      },
      {
        question: "Does DigiCRM AI include customer service management for banks?",
        answer:
          "Yes. The banking workspace includes Service Requests and the Service Triage Agent. The wider DigiCRM AI suite also includes DigiService for ticket management, escalations and SLA management.",
      },
      {
        question: "Which KPIs are available in the banking dashboard?",
        answer:
          "The four listed KPIs are Accounts Opened, Branch Productivity, Cross-sell Ratio and Service SLA.",
      },
      {
        question: "Can banks track branch productivity?",
        answer:
          "Yes. Branch Productivity is one of the banking dashboard KPIs.",
      },
      {
        question: "Does DigiCRM AI provide a client portal for banking customers?",
        answer:
          "Yes. The banking workspace includes a client portal with documents, approvals, invoices and payments.",
      },
      {
        question: "Does the platform support KYC workflows?",
        answer:
          "KYC is a dedicated stage in the banking pipeline. The wider DigiCRM AI suite also includes DigiVerify for verification and KYC capabilities that can be used within workflows and records.",
      },
      {
        question: "Can AI agents access banking policies and update records?",
        answer:
          "The banking page describes agents that answer from approved policy and update records. Their knowledge sources, record access and actions depend on configuration and permissions.",
      },
      {
        question: "Which other DigiCRM AI products are available to banks?",
        answer:
          "The banking industry pack inherits the full platform, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function BankingContent() {
  return <ProductContentRenderer sections={sections} />;
}
