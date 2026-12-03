
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  // -------------------------------------------------------------------------
  // 1. INSURANCE OVERVIEW
  // PDF pages 47–48
  // -------------------------------------------------------------------------
  {
    type: "text",
    id: "insurance-overview",
    eyebrow: "Financial Services | Insurance",
    title:
      "Insurance CRM Software: Policy Management, Renewals, Claims and Multi-Carrier Quoting",
    description:
      "DigiCRM AI for Insurance is an industry-configured CRM workspace designed to bring insurance sales, policy administration, renewals, claims and commission tracking into one environment.",
    paragraphs: [
      "Insurance businesses manage several interconnected activities, from generating customer enquiries and comparing carrier quotations to issuing policies, tracking renewals and coordinating claims. Brokers and insurance teams also need visibility into carrier relationships, customer records and commissions earned across different insurance providers.",
      "Managing these activities through disconnected systems can make it difficult to track policy status, identify upcoming renewals and maintain an organised view of customer relationships.",
      "DigiCRM AI for Insurance is an industry-configured CRM workspace designed to bring insurance sales, policy administration, renewals, claims and commission tracking into one environment.",
      "The platform supports multi-carrier quoting, policy issuance, renewal automation and claims workflows. Its insurance-specific pipeline follows six stages: Quote, Proposal, Issued, Active, Renewal Due and Renewed. These stages can be renamed, reordered or expanded according to the requirements of each workspace.",
      "The insurance workspace includes dedicated records for Leads, Customers, Policies, Carriers, Quotes, Renewals, Claims and Commissions. These objects provide a structured foundation for managing customer enquiries, insurance proposals, issued policies, renewal activities and carrier-related commissions.",
      "DigiCRM AI also includes two insurance-specific AI agents: a Renewal Reminder Agent and a Quote Comparison Agent. Its reporting dashboard tracks Policies Issued, Renewal Rate, Claims TAT and Commission Earned.",
      "The insurance industry pack supports different lines of business, including Life, Motor, Health and Commercial insurance. Each line of business can have its own pipeline template, helping insurance organisations manage different policy categories through relevant workflows.",
    ],
  },

  // -------------------------------------------------------------------------
  // 2. INSURANCE AT A GLANCE
  // PDF page 47
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "insurance-at-a-glance",
    eyebrow: "Insurance Workspace",
    title: "Insurance CRM at a Glance",
    description:
      "An overview of the insurance workspace, its operating focus, pipeline, records and capabilities.",
    items: [
      {
        title: "Industry",
        description: "Insurance.",
      },
      {
        title: "Solution",
        description: "DigiCRM AI Insurance CRM.",
      },
      {
        title: "Primary Focus",
        description:
          "Policy management, renewals, claims and carrier coordination.",
      },
      {
        title: "Core Capabilities",
        description:
          "Multi-carrier quoting, policy issuance, renewal automation, claims workflows and commission tracking.",
      },
      {
        title: "Insurance Pipeline",
        description:
          "Quote, Proposal, Issued, Active, Renewal Due and Renewed.",
      },
      {
        title: "Workspace Objects",
        description:
          "Leads, Customers, Policies, Carriers, Quotes, Renewals, Claims and Commissions.",
      },
      {
        title: "Dashboard KPIs",
        description:
          "Policies Issued, Renewal Rate, Claims TAT and Commission Earned.",
      },
      {
        title: "AI Agents",
        description:
          "Renewal Reminder Agent and Quote Comparison Agent.",
      },
      {
        title: "Client Portal",
        description: "Documents, approvals, invoices and payments.",
      },
      {
        title: "Lines of Business",
        description: "Life, Motor, Health and Commercial.",
      },
      {
        title: "Primary Users",
        description: "Brokers, Renewal Desk and Claims Managers.",
      },
      {
        title: "Commission Management",
        description: "Commission ledger per carrier.",
      },
      {
        title: "Platform Components",
        description:
          "DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 3. WHY INSURANCE TEAMS CHOOSE DIGICRM AI
  // PDF pages 48–50
  // -------------------------------------------------------------------------
  {
    type: "benefits",
    id: "insurance-why-choose",
    eyebrow: "Why DigiCRM AI for Insurance",
    title: "Why Insurance Teams Choose DigiCRM AI",
    description:
      "The insurance workspace brings quoting, policy administration, renewals, claims and commission management into one configured environment.",
    items: [
      {
        title: "Multi-Carrier Quoting",
        description:
          "Insurance brokers and intermediaries may work with multiple insurance carriers to offer customers different policy options. DigiCRM AI includes multi-carrier quoting as a core capability. The workspace also provides dedicated Carriers and Quotes objects, allowing teams to organise carrier-related information and quotation records. A Quote Comparison Agent is included in the insurance industry pack to support quote comparison activities. The exact comparison criteria, data sources and available actions depend on the agent's configuration.",
      },
      {
        title: "Policy Issuance and Tracking",
        description:
          "The insurance pipeline provides a structured process for tracking policies from the initial quotation stage to issuance and activation. The configured stages include Quote, Proposal, Issued and Active. These stages help teams distinguish between enquiries, proposals, issued policies and active coverage records. The Policies object provides a dedicated place for maintaining policy-related information.",
      },
      {
        title: "Automated Renewal Management",
        description:
          "Renewals are a significant part of insurance operations. Teams need to monitor policies approaching their renewal dates and coordinate communication with customers. DigiCRM AI includes renewal automation and a dedicated Renewal Reminder Agent. Its pipeline also includes Renewal Due and Renewed stages, while the Renewals object provides a separate workspace record for renewal-related activities. The Renewal Rate KPI helps teams monitor renewal performance.",
      },
      {
        title: "Claims Workflow Management",
        description:
          "Claims management is another central part of the insurance workspace. DigiCRM AI includes claims workflows and a dedicated Claims object. The Claims TAT dashboard KPI provides visibility into claims turnaround time. This helps insurance teams organise claims-related records and monitor the time associated with claims processing. The specific claim stages, documentation requirements, approval rules and settlement procedures depend on the configured workflow.",
      },
      {
        title: "Commission Tracking Across Carriers",
        description:
          "Insurance brokers and intermediaries often earn commissions through policies placed with different carriers. DigiCRM AI includes a commission ledger per carrier. The workspace also provides a dedicated Commissions object and a Commission Earned dashboard KPI. This creates a structured environment for organising carrier-related commission records and monitoring commission earnings. Commission tracking should be distinguished from automatic commission settlement or bank reconciliation. The exact recording and payout processes depend on the configured setup.",
      },
      {
        title: "Client Portal for Insurance Customers",
        description:
          "The insurance workspace includes a client portal with documents, approvals, invoices and payments. This provides an external interface for customer-facing interactions associated with insurance processes. The portal can form part of the wider customer experience alongside policy, renewal and claims workflows. The exact customer actions, portal permissions and payment arrangements depend on configuration.",
      },
      {
        title: "Insurance-Specific AI Agents",
        description:
          "DigiCRM AI includes two AI agents designed around insurance activities: the Renewal Reminder Agent, which supports communication and follow-up activities associated with policy renewals, and the Quote Comparison Agent, which supports quotation comparison activities across insurance options. The agents can be configured with instructions, approved knowledge and available tools. Their exact actions and decision criteria depend on the implementation.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4. INSURANCE PIPELINE
  // PDF pages 50–51
  // -------------------------------------------------------------------------
  {
    type: "steps",
    id: "insurance-pipeline",
    eyebrow: "Policy and Customer Workflow",
    title: "The Insurance Pipeline",
    description:
      "DigiCRM AI provides a configured insurance pipeline that follows the customer journey from quotation to policy renewal.",
    items: [
      {
        title: "Quote",
        description:
          "Organises initial insurance quotation activities.",
      },
      {
        title: "Proposal",
        description:
          "Tracks proposals prepared or shared during the insurance sales process.",
      },
      {
        title: "Issued",
        description:
          "Represents policies that have reached the issuance stage.",
      },
      {
        title: "Active",
        description:
          "Tracks policies that are active.",
      },
      {
        title: "Renewal Due",
        description:
          "Identifies policies approaching or requiring renewal.",
      },
      {
        title: "Renewed",
        description:
          "Tracks policies that have completed the renewal stage.",
      },
    ],
  },
  {
    type: "text",
    id: "insurance-pipeline-customisation",
    eyebrow: "Configurable Pipeline",
    title: "Customising the Insurance Pipeline",
    description:
      "The six stages can be adapted to insurance sales procedures, carrier relationships and policy administration requirements.",
    paragraphs: [
      "The six stages are configured as part of the insurance industry pack. Businesses can rename, reorder or add stages through workspace settings.",
      "This allows insurance organisations to adapt the pipeline to their sales procedures, carrier relationships and policy administration requirements.",
    ],
  },

  // -------------------------------------------------------------------------
  // 5. INSURANCE WORKSPACE OBJECTS
  // PDF page 51
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "insurance-workspace-objects",
    eyebrow: "Workspace Structure",
    title: "Insurance Workspace Objects",
    description:
      "The insurance workspace includes eight dedicated objects for organising insurance-related records.",
    items: [
      {
        title: "Leads",
        description:
          "Organises prospective customers and incoming insurance enquiries.",
      },
      {
        title: "Customers",
        description:
          "Maintains customer-related records.",
      },
      {
        title: "Policies",
        description:
          "Organises insurance policy records and related information.",
      },
      {
        title: "Carriers",
        description:
          "Maintains records associated with insurance carriers.",
      },
      {
        title: "Quotes",
        description:
          "Organises quotation-related records.",
      },
      {
        title: "Renewals",
        description:
          "Tracks policy renewal-related records and activities.",
      },
      {
        title: "Claims",
        description:
          "Organises claims-related records and workflows.",
      },
      {
        title: "Commissions",
        description:
          "Maintains commission-related records across carriers.",
      },
    ],
  },
  {
    type: "text",
    id: "insurance-workspace-structure",
    eyebrow: "Connected Insurance Records",
    title: "A Common Structure for Insurance Operations",
    description:
      "The eight workspace objects connect customer enquiries, quotations, carriers, policies, renewals, claims and commissions.",
    paragraphs: [
      "Leads and Customers provide records for prospective and existing customers.",
      "Carriers and Quotes organise carrier-related information and quotation records.",
      "Policies provide a dedicated place for policy-related information, while Renewals tracks renewal-related records and activities.",
      "Claims and Commissions provide dedicated areas for claims-related workflows and carrier-wise commission records.",
    ],
  },

  // -------------------------------------------------------------------------
  // 6. MULTI-CARRIER QUOTING AND QUOTE COMPARISON
  // PDF pages 51–52
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "insurance-multi-carrier-quoting",
    eyebrow: "Carrier Coordination",
    title: "Multi-Carrier Quoting and Quote Comparison",
    description:
      "Insurance customers may need to evaluate different policy options before choosing coverage. Brokers and insurance intermediaries often coordinate quotations across multiple carriers. DigiCRM AI supports multi-carrier quoting through its insurance workspace.",
    items: [
      {
        title: "Carrier Management",
        description:
          "The Carriers object provides a dedicated place for organising carrier-related records.",
      },
      {
        title: "Quote Management",
        description:
          "The Quotes object allows teams to maintain quotation-related records within the insurance workspace.",
      },
      {
        title: "Multi-Carrier Quoting",
        description:
          "The platform identifies multi-carrier quoting as a core insurance capability. This supports workflows in which teams handle quotations associated with different carriers.",
      },
      {
        title: "Quote Comparison Agent",
        description:
          "The Quote Comparison Agent supports quotation comparison activities. Its comparison criteria, information sources and available actions depend on configuration. The agent should not be assumed to make final insurance recommendations or select policies independently. The criteria used to compare quotations should reflect the organisation's requirements and applicable product information.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 7. POLICY ISSUANCE AND POLICY MANAGEMENT
  // PDF pages 52–53
  // -------------------------------------------------------------------------
  {
    type: "steps",
    id: "insurance-policy-management",
    eyebrow: "Policy Administration",
    title: "Policy Issuance and Policy Management",
    description:
      "Policy issuance is a central stage in the insurance customer journey. DigiCRM AI provides a configured pipeline that separates quotation, proposal, issuance and active policy stages.",
    items: [
      {
        title: "Quote Stage",
        description:
          "The Quote stage organises initial quotation activity and provides a starting point for insurance opportunities.",
      },
      {
        title: "Proposal Stage",
        description:
          "The Proposal stage tracks progress after quotation activity and before policy issuance.",
      },
      {
        title: "Issued Stage",
        description:
          "The Issued stage identifies policies that have reached issuance.",
      },
      {
        title: "Active Stage",
        description:
          "The Active stage represents policies that are active within the configured insurance workflow.",
      },
    ],
  },
  {
    type: "text",
    id: "insurance-policies-object",
    eyebrow: "Policy Records",
    title: "The Policies Object",
    description:
      "The Policies object provides a dedicated workspace record for insurance policies.",
    paragraphs: [
      "The Policies object provides a dedicated workspace record for insurance policies. It complements the pipeline by organising policy-related information separately from leads and quotations.",
      "The configured pipeline helps teams distinguish between initial quotations, proposals, issued policies and active coverage records.",
    ],
  },

  // -------------------------------------------------------------------------
  // 8. INSURANCE RENEWAL AUTOMATION
  // PDF pages 53–54
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "insurance-renewal-automation",
    eyebrow: "Renewal Management",
    title: "Insurance Renewal Automation",
    description:
      "Policy renewals are an important part of maintaining customer relationships and managing recurring insurance business. DigiCRM AI includes renewal automation, a Renewals workspace object, two renewal-related pipeline stages and a dedicated AI agent.",
    items: [
      {
        title: "Renewal Due Stage",
        description:
          "The Renewal Due stage identifies policies that have reached the renewal part of the insurance pipeline.",
      },
      {
        title: "Renewed Stage",
        description:
          "The Renewed stage tracks policies that have progressed through the renewal process.",
      },
      {
        title: "Renewals Object",
        description:
          "The Renewals object provides a dedicated place for organising renewal-related records and activities.",
      },
      {
        title: "Renewal Reminder Agent",
        description:
          "The Renewal Reminder Agent supports reminders and follow-up activities associated with policy renewals. Its instructions, communication channels, timing and available actions depend on the configured setup.",
      },
      {
        title: "Renewal Rate Dashboard KPI",
        description:
          "The Renewal Rate KPI provides visibility into renewal performance. Insurance teams can use it to review how effectively their policies progress through the renewal process.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 9. CLAIMS MANAGEMENT
  // PDF page 54
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "insurance-claims-management",
    eyebrow: "Claims Operations",
    title: "Claims Management for Insurance Businesses",
    description:
      "Claims are a significant part of the insurance customer lifecycle. Insurance organisations need to coordinate claims-related records and monitor processing timelines.",
    items: [
      {
        title: "Claims Object",
        description:
          "The Claims object provides a structured place for maintaining claims-related records within the insurance workspace.",
      },
      {
        title: "Claims Workflows",
        description:
          "The platform identifies claims workflows as one of its core insurance capabilities. These workflows can be configured around the organisation's claims processes.",
      },
      {
        title: "Claims Turnaround Time",
        description:
          "Claims TAT is one of the four insurance dashboard KPIs. It provides visibility into claims turnaround time.",
      },
      {
        title: "Claims Coordination",
        description:
          "The Claims object and claims workflow capabilities provide a common environment for organising claims-related activities. The exact stages, required documents, approval procedures and settlement processes depend on the configured workflow.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 10. COMMISSION LEDGER AND CARRIER-WISE EARNINGS
  // PDF pages 54–55
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "insurance-commission-management",
    eyebrow: "Commission Management",
    title: "Commission Ledger and Carrier-Wise Earnings",
    description:
      "Commission management is particularly relevant for insurance brokers and intermediaries working with multiple carriers. DigiCRM AI includes a commission ledger per carrier, allowing commission-related records to be organised around carrier relationships.",
    items: [
      {
        title: "Commission Records",
        description:
          "The Commissions object provides a dedicated workspace area for commission-related information.",
      },
      {
        title: "Carrier-Wise Commission Ledger",
        description:
          "The commission ledger is organised per carrier. This is relevant for businesses that need to maintain commission records across multiple insurance providers.",
      },
      {
        title: "Commission Earned KPI",
        description:
          "The Commission Earned dashboard KPI provides visibility into commission earnings.",
      },
    ],
  },
  {
    type: "text",
    id: "insurance-commission-context",
    eyebrow: "Commission Visibility",
    title: "Organising Commission Records Across Carriers",
    description:
      "The commission ledger, Commissions object and dashboard KPI provide a structured environment for organising and monitoring insurance commission records.",
    paragraphs: [
      "The commission ledger is maintained per carrier, allowing commission-related records to be organised around different insurance providers.",
      "The Commissions object provides a dedicated workspace area for commission-related information.",
      "Commission Earned provides visibility into commission earnings and complements the carrier-wise commission ledger.",
      "Commission tracking should not be interpreted as automatic commission settlement or bank reconciliation. The exact recording and payout processes depend on the configured setup.",
    ],
  },

  // -------------------------------------------------------------------------
  // 11. MULTIPLE LINES OF INSURANCE BUSINESS
  // PDF pages 55–56
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "insurance-lines-of-business",
    eyebrow: "Insurance Categories",
    title: "Multiple Lines of Insurance Business",
    description:
      "DigiCRM AI supports different lines of insurance business through separate pipeline templates. The insurance industry pack specifically identifies Life, Motor, Health and Commercial insurance.",
    items: [
      {
        title: "Life Insurance",
        description:
          "Life coverage and related insurance products, with a separate pipeline template for organising the relevant sales and policy workflow.",
      },
      {
        title: "Motor Insurance",
        description:
          "Vehicle-related insurance, with a dedicated pipeline template for managing the corresponding insurance journey.",
      },
      {
        title: "Health Insurance",
        description:
          "Health coverage and related insurance products, with a separate pipeline template for organising quotations, policies and renewals.",
      },
      {
        title: "Commercial Insurance",
        description:
          "Business and commercial coverage, with a dedicated pipeline template for managing the relevant insurance workflow.",
      },
    ],
  },
  {
    type: "text",
    id: "insurance-separate-pipeline-templates",
    eyebrow: "Separate Pipeline Templates",
    title: "Dedicated Workflows for Different Insurance Categories",
    description:
      "Each line of business can have its own pipeline template, allowing insurance organisations to organise workflows separately rather than relying on one universal pipeline.",
    paragraphs: [
      "The insurance industry pack supports Life, Motor, Health and Commercial insurance.",
      "Each line of business can have its own pipeline template. This allows insurance organisations handling multiple categories to organise their workflows separately rather than relying on one universal pipeline for every policy type.",
      "The stages can also be renamed, reordered or expanded within the workspace.",
    ],
  },

  // -------------------------------------------------------------------------
  // 12. REPORTS AND DASHBOARDS
  // PDF pages 55–56
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "insurance-dashboard-kpis",
    eyebrow: "Reports and Analytics",
    title: "Reports and Dashboards for Insurance Teams",
    description:
      "DigiCRM AI provides four insurance-specific dashboard KPIs covering policy issuance, renewal performance, claims turnaround and commission earnings.",
    items: [
      {
        title: "Policies Issued",
        label: "Policy issuance activity",
        description:
          "Measures the number of policies reaching the issuance stage. Helps monitor policy issuance activity. Brokers and insurance teams can use this KPI to review the number of policies reaching issuance.",
      },
      {
        title: "Renewal Rate",
        label: "Renewal performance",
        description:
          "Measures renewal performance across policies. Helps evaluate policy retention and renewal activity. It is particularly relevant to renewal desks responsible for managing upcoming policy renewals.",
      },
      {
        title: "Claims TAT",
        label: "Claims turnaround time",
        description:
          "Measures claims turnaround time. Helps monitor claims processing timelines. Claims managers can use this indicator to monitor processing timelines.",
      },
      {
        title: "Commission Earned",
        label: "Commission earnings",
        description:
          "Measures commission earnings. Helps review commission performance across carrier relationships. It complements the commission ledger per carrier and the Commissions workspace object.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 13. HOW DIGICRM AI SUPPORTS INSURANCE TEAMS
  // PDF pages 56–57
  // -------------------------------------------------------------------------
  {
    type: "benefits",
    id: "insurance-teams",
    eyebrow: "Teams and Operations",
    title: "How DigiCRM AI Supports Insurance Teams",
    description:
      "The insurance workspace is designed primarily around insurance brokers, renewal desks and claims managers.",
    items: [
      {
        title: "Insurance Brokers",
        description:
          "Brokers can use the insurance workspace to organise leads, customers, carriers, quotes, policies and commissions. Multi-carrier quoting and the Quote Comparison Agent support quotation-related activities, while the commission ledger per carrier provides a structure for organising earnings.",
      },
      {
        title: "Renewal Desk",
        description:
          "Renewal desks can work with the Renewal Due and Renewed stages, the Renewals object and the Renewal Reminder Agent. The Renewal Rate KPI provides additional visibility into renewal performance.",
      },
      {
        title: "Claims Managers",
        description:
          "Claims managers can use the Claims object and claims workflows to organise claims-related records and activities. The Claims TAT KPI provides visibility into claims turnaround time.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 14. DIGICRM AI PRODUCT SUITE FOR INSURANCE
  // PDF pages 57–58
  // -------------------------------------------------------------------------
  {
    type: "features",
    id: "insurance-product-suite",
    eyebrow: "DigiCRM AI Product Ecosystem",
    title: "How the DigiCRM AI Product Suite Supports Insurance",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. The insurance workspace brings the wider product suite into an insurance-oriented operating environment.",
    items: [
      {
        title: "DigiCRM",
        label: "Core CRM",
        description:
          "Core CRM for managing leads, customers, policies and sales pipelines.",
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
    id: "insurance-product-suite-context",
    eyebrow: "Industry-Specific Configuration",
    title: "A Common Platform for Insurance Workflows",
    description:
      "The insurance industry pack inherits the platform's terminology, fields, stages and KPIs.",
    paragraphs: [
      "The insurance workspace brings the wider DigiCRM AI product suite into an insurance-oriented operating environment.",
      "The insurance industry pack inherits the platform's terminology, fields, stages and KPIs. This provides a common foundation for managing insurance-specific customer and operational workflows.",
    ],
  },

  // -------------------------------------------------------------------------
  // 15. INSURANCE USE CASES
  // PDF pages 57–58
  // -------------------------------------------------------------------------
  {
    type: "benefits",
    id: "insurance-use-cases",
    eyebrow: "Practical Applications",
    title: "Insurance Use Cases",
    description:
      "DigiCRM AI supports multi-carrier quote management, policy issuance, renewal management, claims coordination and carrier-wise commission tracking.",
    items: [
      {
        title: "Multi-Carrier Quote Management",
        description:
          "Insurance brokers can organise quotations across different carriers using the Carriers and Quotes objects. The Quote Comparison Agent supports configured comparison activities.",
      },
      {
        title: "Policy Issuance Tracking",
        description:
          "The Quote, Proposal, Issued and Active stages provide a structured view of policy progression.",
      },
      {
        title: "Policy Renewal Management",
        description:
          "The Renewal Due and Renewed stages, Renewals object and Renewal Reminder Agent support renewal-related workflows.",
      },
      {
        title: "Claims Workflow Coordination",
        description:
          "The Claims object and claims workflow capabilities provide a structured environment for managing claims-related records and activities.",
      },
      {
        title: "Carrier-Wise Commission Tracking",
        description:
          "The commission ledger per carrier, Commissions object and Commission Earned KPI support the organisation and monitoring of commission earnings.",
      },
      {
        title: "Life, Motor, Health and Commercial Insurance Management",
        description:
          "Separate pipeline templates for different lines of business allow insurance organisations to manage multiple insurance categories through distinct workflows.",
      },
      {
        title: "Renewal Performance Monitoring",
        description:
          "The Renewal Rate KPI provides visibility into policy renewal performance and supports the review of renewal activities.",
      },
      {
        title: "Claims Turnaround Monitoring",
        description:
          "Claims TAT helps claims managers monitor turnaround time and review claims processing performance.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 16. BENEFITS OF AN INDUSTRY-SPECIFIC INSURANCE CRM
  // PDF pages 58–59
  // -------------------------------------------------------------------------
  {
    type: "benefits",
    id: "insurance-benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of an Industry-Specific Insurance CRM",
    description:
      "An insurance-specific workspace provides a common environment for quoting, policy administration, renewals, claims and commission management.",
    items: [
      {
        title: "Insurance-Focused Pipeline",
        description:
          "The configured pipeline reflects the insurance journey from quotation and proposal to issuance, active coverage and renewal.",
      },
      {
        title: "Multi-Carrier Quoting",
        description:
          "Dedicated carrier and quote records support organisations that manage quotations across multiple insurance providers.",
      },
      {
        title: "Structured Policy Management",
        description:
          "The Policies object and issuance pipeline stages provide a common environment for organising policy-related information.",
      },
      {
        title: "Renewal Automation",
        description:
          "The Renewal Due and Renewed stages, Renewals object and Renewal Reminder Agent support renewal management activities.",
      },
      {
        title: "Claims Workflow Visibility",
        description:
          "The Claims object, claims workflows and Claims TAT KPI provide visibility into claims-related operations.",
      },
      {
        title: "Carrier-Wise Commission Management",
        description:
          "A commission ledger per carrier and a dedicated Commissions object support commission record management.",
      },
      {
        title: "Separate Lines of Business",
        description:
          "Life, Motor, Health and Commercial insurance can each have their own pipeline template.",
      },
      {
        title: "Configurable Industry Workspace",
        description:
          "Insurance teams can rename, reorder or add pipeline stages according to their operating requirements. The industry pack also inherits the wider platform's terminology, fields, stages and KPIs.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 17. INSURANCE FAQs
  // PDF pages 59–62
  // -------------------------------------------------------------------------
  {
    type: "faq",
    id: "insurance-faq",
    eyebrow: "Frequently Asked Questions",
    title: "Frequently Asked Questions About DigiCRM AI for Insurance",
    description:
      "Find answers about multi-carrier quoting, policy issuance, renewals, claims, commissions, insurance categories and AI agents.",
    items: [
      {
        question: "What is DigiCRM AI for Insurance?",
        answer:
          "DigiCRM AI for Insurance is an industry-configured CRM workspace designed for multi-carrier quoting, policy issuance, renewal automation, claims workflows and commission tracking.",
      },
      {
        question: "Who can use DigiCRM AI Insurance CRM?",
        answer:
          "The insurance workspace is designed primarily for insurance brokers, renewal desks and claims managers.",
      },
      {
        question:
          "What are the main features of DigiCRM AI for insurance businesses?",
        answer:
          "Its main capabilities include multi-carrier quoting, policy issuance, renewal automation, claims workflows, a commission ledger per carrier, AI agents, a client portal and insurance-specific dashboards.",
      },
      {
        question: "Which stages are available in the insurance pipeline?",
        answer:
          "The configured stages are Quote, Proposal, Issued, Active, Renewal Due and Renewed.",
      },
      {
        question: "Can insurance businesses customise their pipeline?",
        answer:
          "Yes. The pipeline stages can be renamed, reordered or expanded through workspace settings.",
      },
      {
        question: "Does DigiCRM AI support multiple insurance carriers?",
        answer:
          "Yes. Multi-carrier quoting is a core capability of the insurance workspace. The platform also includes a dedicated Carriers object and commission ledger per carrier.",
      },
      {
        question: "What is the Quote Comparison Agent?",
        answer:
          "The Quote Comparison Agent is an insurance-specific AI agent designed to support quotation comparison activities. Its criteria, information sources and actions depend on configuration.",
      },
      {
        question: "Does DigiCRM AI support policy issuance?",
        answer:
          "Yes. Policy issuance is a core capability, and the configured pipeline includes separate Issued and Active stages. The workspace also includes a Policies object.",
      },
      {
        question: "Does the insurance CRM support policy renewals?",
        answer:
          "Yes. DigiCRM AI includes renewal automation, a Renewals object, Renewal Due and Renewed pipeline stages, and a Renewal Reminder Agent.",
      },
      {
        question: "What does the Renewal Reminder Agent do?",
        answer:
          "The Renewal Reminder Agent supports reminders and follow-up activities associated with policy renewals. Its timing, instructions and communication permissions depend on configuration.",
      },
      {
        question: "Can DigiCRM AI manage insurance claims?",
        answer:
          "Yes. The insurance workspace includes claims workflows and a dedicated Claims object. The Claims TAT KPI provides visibility into claims turnaround time.",
      },
      {
        question: "What is Claims TAT?",
        answer:
          "Claims TAT refers to claims turnaround time. It is one of the four dashboard KPIs in the insurance industry pack.",
      },
      {
        question: "Does DigiCRM AI support insurance commission tracking?",
        answer:
          "Yes. The insurance workspace includes a commission ledger per carrier, a Commissions object and a Commission Earned KPI.",
      },
      {
        question: "Can commissions be tracked separately for each carrier?",
        answer:
          "The insurance page specifically identifies a commission ledger per carrier, supporting carrier-wise organisation of commission records.",
      },
      {
        question: "Which insurance lines of business are supported?",
        answer:
          "The insurance industry pack identifies Life, Motor, Health and Commercial insurance.",
      },
      {
        question: "Can different insurance categories have separate pipelines?",
        answer:
          "Yes. Life, Motor, Health and Commercial each get their own pipeline template.",
      },
      {
        question:
          "Which dashboard KPIs are available for insurance businesses?",
        answer:
          "The four listed KPIs are Policies Issued, Renewal Rate, Claims TAT and Commission Earned.",
      },
      {
        question:
          "Does DigiCRM AI provide a client portal for insurance customers?",
        answer:
          "Yes. The insurance workspace includes a client portal with documents, approvals, invoices and payments.",
      },
      {
        question:
          "Which AI agents are included in the insurance workspace?",
        answer:
          "The insurance industry pack includes a Renewal Reminder Agent and a Quote Comparison Agent.",
      },
      {
        question:
          "Which other DigiCRM AI products are available to insurance businesses?",
        answer:
          "The insurance industry pack inherits the full platform, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function InsuranceContent() {
  return <ProductContentRenderer sections={sections} />;
}
