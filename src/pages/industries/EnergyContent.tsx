
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    id: "overview",
    type: "text",
    eyebrow: "Energy CRM",
    title: "Manage Site Surveys, Solar Proposals, Installations, Commissioning and AMC Renewals",
    description:
      "A centralised CRM for solar and energy businesses to manage customer enquiries, site surveys, energy requirements, proposals, installation projects, commissioning and AMC renewals.",
    paragraphs: [
      "An Energy CRM (Customer Relationship Management) helps solar and energy businesses manage customer enquiries, site surveys, energy requirements, system proposals, installation projects, commissioning and Annual Maintenance Contract (AMC) renewals through a centralised platform.",
      "Energy businesses often manage a multi-stage customer journey. It can begin with a lead enquiry, followed by a site survey and load assessment. The team then prepares a system design and proposal, negotiates commercial terms, receives an order and coordinates installation. After commissioning, the relationship may continue through service and AMC renewals.",
      "DigiCRM AI provides an industry-specific Energy CRM designed around this journey. Its Energy industry pack includes a configured pipeline covering Lead, Survey, Design, Proposal, Negotiation, Order, Installation, Commissioned and AMC.",
      "The workspace includes dedicated records for leads, sites, energy requirements, site surveys, products, proposals, projects, installation, commissioning, AMC, service and payments. It also includes AI agents for savings estimates and AMC renewals, along with dashboards for survey-to-order conversion, average system size, installation turnaround time and AMC renewals.",
    ],
  },
  {
    id: "what-is-energy-crm",
    type: "text",
    eyebrow: "Energy CRM Basics",
    title: "What Is an Energy CRM?",
    description:
      "Understand how energy CRM software helps manage customer relationships, sales opportunities, project information and after-sales activities.",
    paragraphs: [
      "An Energy CRM is software that helps solar companies and other energy businesses manage customer relationships, sales opportunities, project-related information and after-sales activities.",
      "Unlike a general sales CRM, an energy-focused CRM needs to accommodate activities that happen between an initial enquiry and the commissioning of an energy system.",
      "A dedicated Energy CRM brings these activities into a common workspace, helping sales engineers, project managers and service teams maintain visibility across the customer lifecycle.",
    ],
    items: [
      "Customer lead management",
      "Site and location records",
      "Energy requirement tracking",
      "Site surveys",
      "Load assessment",
      "System design coordination",
      "Product and proposal management",
      "Commercial negotiations",
      "Order tracking",
      "Installation project management",
      "Commissioning records",
      "Service management",
      "Annual Maintenance Contract tracking",
      "AMC renewals",
      "Payment-related records",
      "Subsidy and net-metering document workflows",
    ],
  },
  {
    id: "why-energy-needs-crm",
    type: "features",
    eyebrow: "Why Solar and Energy Businesses Need a CRM",
    title: "Manage the Journey from Customer Enquiry to Commissioning",
    description:
      "Energy projects involve several connected stages. A dedicated Energy CRM provides a structured process for managing customer requirements, site evaluations, proposals, projects and ongoing relationships.",
    items: [
      {
        title: "Manage Customer Enquiries and Leads",
        description:
          "Every energy project begins with a potential customer or business enquiry. Sales teams need to record customer details, understand the initial requirement and track the opportunity as it progresses. DigiCRM AI includes Leads as a dedicated workspace object and Lead as the first stage of its Energy pipeline, providing a centralised starting point for managing customer opportunities.",
      },
      {
        title: "Organise Site Surveys",
        description:
          "A site survey helps an energy business understand the physical location and requirements of a proposed installation. DigiCRM AI includes Sites and Site Surveys as dedicated workspace objects. Survey is also a separate stage in the Energy pipeline, allowing teams to maintain site-related information and track opportunities that have progressed to the survey stage.",
      },
      {
        title: "Track Energy Requirements and System Design",
        description:
          "Before proposing an energy system, businesses need to understand the customer's energy requirements. These requirements may involve load assessment and determining the system configuration appropriate to the project. DigiCRM AI includes Energy Requirements as a dedicated workspace object and Design as a pipeline stage.",
      },
      {
        title: "Prepare and Manage Proposals",
        description:
          "After evaluating the site and energy requirements, the business progresses towards preparing a proposal for the customer. DigiCRM AI includes Proposals as a dedicated workspace object and Proposal as a stage in its Energy pipeline, allowing sales teams to organise proposal-related records alongside customer, site and project information.",
      },
      {
        title: "Track Commercial Negotiations and Orders",
        description:
          "Customers may negotiate the proposal before confirming their purchase. DigiCRM AI includes separate Negotiation and Order stages in its configured pipeline, helping teams distinguish between proposals under commercial discussion and opportunities that have moved forward to the order stage.",
      },
      {
        title: "Coordinate Installation Projects",
        description:
          "After an order is received, the energy business progresses towards installation. DigiCRM AI includes Projects and Installation as dedicated workspace objects. Installation is also a separate stage in the Energy pipeline, helping businesses maintain installation-related records alongside enquiries, surveys and proposals.",
      },
      {
        title: "Track Commissioning",
        description:
          "Commissioning marks an important milestone in an energy installation project. DigiCRM AI includes Commissioning as a dedicated workspace object and Commissioned as a pipeline stage, allowing teams to maintain visibility into projects that have reached commissioning.",
      },
      {
        title: "Manage AMC and Service Activities",
        description:
          "Customer relationships often continue after an energy system has been installed and commissioned. DigiCRM AI includes AMC and Service as dedicated workspace objects. AMC is also the final stage in its configured Energy pipeline. The platform includes an AMC Renewal Agent to support renewal-related workflows.",
      },
    ],
  },
  {
    id: "energy-pipeline",
    type: "steps",
    eyebrow: "Energy Sales and Project Pipeline",
    title: "Track Nine Stages from Lead to AMC",
    description:
      "The Energy industry pack includes a configured pipeline covering nine stages. It is editable at the workspace level: businesses can rename stages, reorder them or add their own stages through settings.",
    items: [
      {
        title: "Lead",
        description: "Records a potential customer or energy project enquiry.",
      },
      {
        title: "Survey",
        description: "Tracks the site survey stage.",
      },
      {
        title: "Design",
        description:
          "Tracks design-related progress based on the customer's energy requirements.",
      },
      {
        title: "Proposal",
        description: "Tracks the proposal stage.",
      },
      {
        title: "Negotiation",
        description:
          "Identifies opportunities undergoing commercial negotiations.",
      },
      {
        title: "Order",
        description: "Tracks opportunities that have progressed to an order.",
      },
      {
        title: "Installation",
        description: "Tracks installation-related progress.",
      },
      {
        title: "Commissioned",
        description: "Identifies projects that have reached commissioning.",
      },
      {
        title: "AMC",
        description: "Tracks the Annual Maintenance Contract stage.",
      },
    ],
  },
  {
    id: "workspace-objects",
    type: "features",
    eyebrow: "Energy CRM Workspace",
    title: "Dedicated Workspace Objects for Energy Businesses",
    description:
      "The Energy industry pack includes dedicated workspace objects for managing customer, site, sales and project information.",
    items: [
      {
        title: "Leads",
        description: "Maintain customer enquiries and sales opportunities.",
      },
      {
        title: "Sites",
        description: "Organise site-related records.",
      },
      {
        title: "Energy Requirements",
        description: "Maintain information about customer energy requirements.",
      },
      {
        title: "Site Surveys",
        description: "Organise site survey records.",
      },
      {
        title: "Products",
        description: "Maintain product-related records.",
      },
      {
        title: "Proposals",
        description: "Organise customer proposals.",
      },
      {
        title: "Projects",
        description: "Maintain project-related records.",
      },
      {
        title: "Installation",
        description: "Organise installation-related information.",
      },
      {
        title: "Commissioning",
        description: "Maintain commissioning records.",
      },
      {
        title: "AMC",
        description: "Organise Annual Maintenance Contract information.",
      },
      {
        title: "Service",
        description: "Maintain service-related records.",
      },
      {
        title: "Payments",
        description: "Organise payment-related records.",
      },
    ],
  },
  {
    id: "site-surveys",
    type: "features",
    eyebrow: "Site Survey Management",
    title: "Manage Sites, Surveys and Energy Requirements",
    description:
      "Site surveys and energy requirements are important parts of the energy sales process. A customer enquiry alone may not provide enough information to prepare a suitable system proposal.",
    items: [
      {
        title: "Sites",
        description: "Dedicated records for installation locations.",
      },
      {
        title: "Energy Requirements",
        description: "Dedicated records for customer energy requirements.",
      },
      {
        title: "Site Surveys",
        description: "Dedicated records for survey-related information.",
      },
    ],
    paragraphs: [
      "The Survey stage in the Energy pipeline connects this activity with the wider customer journey.",
      "The exact survey fields, assessment methodology, load calculation rules and technical documentation depend on the organisation's configuration.",
    ],
  },
  {
    id: "design-proposals",
    type: "features",
    eyebrow: "System Design and Proposals",
    title: "Organise Energy System Design and Customer Proposals",
    description:
      "After site evaluation and requirement assessment, energy businesses need to progress towards system design and customer proposals.",
    items: [
      {
        title: "Design Stage",
        description:
          "Design is a separate stage in the Energy pipeline for tracking design-related progress.",
      },
      {
        title: "Products",
        description:
          "A dedicated workspace object for maintaining product-related information.",
      },
      {
        title: "Proposals",
        description:
          "A dedicated workspace object for organising customer proposal records.",
      },
      {
        title: "Proposal Stage",
        description:
          "Tracks opportunities progressing through the proposal stage.",
      },
    ],
  },
  {
    id: "savings-estimate-agent",
    type: "text",
    eyebrow: "AI for Energy Businesses",
    title: "Savings Estimate Agent",
    description:
      "The Savings Estimate Agent supports savings-estimate-related activities within the energy workflow.",
    paragraphs: [
      "The Savings Estimate Agent is one of the two AI agents included in the Energy industry pack.",
      "It is relevant to solar and energy businesses where projected savings may form part of a customer proposal.",
      "The exact calculation methodology, required inputs, assumptions and output formats depend on the configured implementation.",
      "Savings estimates should be reviewed against the relevant system specifications, energy consumption information, tariffs and other applicable assumptions. The agent should not be treated as an independent technical or financial authority.",
    ],
  },
  {
    id: "installation-commissioning",
    type: "features",
    eyebrow: "Project Management",
    title: "Track Installation Projects and Commissioning",
    description:
      "Energy businesses need to coordinate the transition from a confirmed order to installation and commissioning.",
    items: [
      {
        title: "Projects",
        description:
          "A dedicated workspace object for maintaining project-related records.",
      },
      {
        title: "Installation",
        description:
          "A dedicated workspace object and pipeline stage for organising installation-related information and tracking progress.",
      },
      {
        title: "Commissioning",
        description:
          "A dedicated workspace object for maintaining commissioning records.",
      },
      {
        title: "Commissioned",
        description:
          "A pipeline stage that identifies projects that have reached commissioning.",
      },
    ],
    paragraphs: [
      "This creates a structured view of the journey from commercial confirmation through installation and commissioning.",
      "The platform's installation-related records help teams organise project information, while the Commissioned stage provides visibility into projects that have reached that milestone.",
      "The exact installation planning process, technician scheduling, equipment allocation, engineering validation and commissioning checklist functionality depend on the organisation's configuration.",
    ],
  },
  {
    id: "amc-service",
    type: "features",
    eyebrow: "AMC and Service Management",
    title: "Manage Annual Maintenance Contracts and Renewals",
    description:
      "Annual Maintenance Contracts are important for energy businesses that continue providing maintenance and support after installation.",
    items: [
      {
        title: "AMC Workspace Object",
        description:
          "Maintain Annual Maintenance Contract information in a dedicated workspace object.",
      },
      {
        title: "Service Workspace Object",
        description: "Maintain service-related records.",
      },
      {
        title: "AMC Pipeline Stage",
        description:
          "Track the Annual Maintenance Contract stage in the configured Energy pipeline.",
      },
      {
        title: "AMC Renewal Agent",
        description:
          "Supports AMC renewal-related workflows, helping businesses manage the renewal stage of customer relationships. Its exact triggers, reminder channels, timing and actions depend on the configured workflow.",
      },
      {
        title: "AMC Renewals KPI",
        description:
          "Provides dashboard visibility into renewal-related activity for Annual Maintenance Contracts.",
      },
    ],
    paragraphs: [
      "The AMC Renewal Agent should not be interpreted as independently renewing contracts, collecting payments or changing contractual terms without the required configuration and authorisation.",
    ],
  },
  {
    id: "subsidy-net-metering",
    type: "text",
    eyebrow: "Document Workflows",
    title: "Track Subsidy and Net-Metering Documents",
    description:
      "Solar and energy projects may involve documentation associated with subsidies and net metering.",
    paragraphs: [
      "DigiCRM AI specifically confirms that its document workflows track subsidy and net-metering filings.",
      "This provides a way to organise and track relevant filing-related documents as part of the customer and project workflow.",
      "The exact documents, applicable subsidy schemes, eligibility requirements, filing authorities, approval processes and submission mechanisms depend on the project and implementation.",
      "Document tracking should not be interpreted as a guarantee of subsidy eligibility, approval or automatic filing with government authorities.",
    ],
  },
  {
    id: "dashboard-kpis",
    type: "features",
    eyebrow: "Energy Analytics",
    title: "Energy CRM Dashboard and KPIs",
    description:
      "DigiCRM AI includes four industry-specific dashboard KPIs for energy businesses.",
    items: [
      {
        title: "Survey to Order",
        description:
          "Tracks conversion or progression from the survey stage to an order. It helps businesses understand how effectively surveyed opportunities move towards commercial confirmation.",
      },
      {
        title: "Average System Size",
        description:
          "Provides visibility into the average size of energy systems handled. The specific system-size unit, calculation method and reporting period depend on the organisation's configuration.",
      },
      {
        title: "Installation TAT",
        description:
          "Refers to installation turnaround time. It helps project managers review the time associated with installation activities and monitor project progress. The exact start and end points used in the calculation depend on the configured reporting definition.",
      },
      {
        title: "AMC Renewals",
        description:
          "Tracks renewal-related activity for Annual Maintenance Contracts and helps service teams and business managers maintain visibility into the AMC renewal pipeline.",
      },
    ],
  },
  {
    id: "client-portal",
    type: "features",
    eyebrow: "Client Portal",
    title: "Client Portal for Energy Businesses",
    description:
      "The wider DigiCRM AI platform includes a client portal that brings four types of interactions into one place.",
    items: [
      {
        title: "Documents",
        description: "Access and manage document-related interactions.",
      },
      {
        title: "Approvals",
        description: "Organise approval-related activities.",
      },
      {
        title: "Invoices",
        description: "Maintain invoice-related information.",
      },
      {
        title: "Payments",
        description: "Access payment-related information and interactions.",
      },
    ],
    paragraphs: [
      "For solar and energy businesses, these capabilities can support customer interactions around project documents, approvals, invoices and payments.",
      "The exact portal access, document requirements, approval steps and payment-related functionality depend on the organisation's configuration.",
    ],
  },
  {
    id: "platform-products",
    type: "features",
    eyebrow: "Connected Platform",
    title: "How the Full DigiCRM AI Platform Supports Energy Businesses",
    description:
      "Every DigiCRM AI industry pack inherits the full platform. Energy businesses can therefore use the wider product ecosystem alongside their industry-specific workspace.",
    items: [
      {
        title: "DigiCRM",
        description: "Core sales CRM for leads, customers and sales pipelines.",
      },
      {
        title: "DigiMarketing",
        description: "Campaigns, marketing journeys and attribution.",
      },
      {
        title: "DigiSales",
        description: "Field and inside-sales execution.",
      },
      {
        title: "DigiService",
        description: "Customer support and service workflows with SLA management.",
      },
      {
        title: "DigiAI",
        description: "AI agents and assistant capabilities.",
      },
      {
        title: "DigiFlow",
        description: "No-code AI workflow builder.",
      },
      {
        title: "DigiVerify",
        description: "Verification and KYC as a workflow step.",
      },
      {
        title: "DigiPortal",
        description: "Portals for customers, partners and dealers.",
      },
    ],
    paragraphs: [
      "Together, these products provide a broader environment for managing sales, customer communication, service, AI assistance and workflow automation.",
      "The specific capabilities available to an energy business depend on the products, integrations and workflows configured for its workspace.",
    ],
  },
  {
    id: "user-groups",
    type: "features",
    eyebrow: "Who Can Use It",
    title: "Who Can Use an Energy CRM?",
    description:
      "DigiCRM AI's Energy industry pack identifies three primary user groups.",
    items: [
      {
        title: "Sales Engineers",
        description:
          "Sales engineers manage customer enquiries, site surveys, energy requirements, system proposals and commercial negotiations. The Energy CRM provides a configured pipeline and dedicated workspace objects for leads, sites, energy requirements, site surveys, products and proposals.",
      },
      {
        title: "Project Managers",
        description:
          "Project managers coordinate the progression of energy projects after an order. The platform includes Projects, Installation and Commissioning as dedicated workspace objects, along with corresponding stages in the Energy pipeline.",
      },
      {
        title: "Service Teams",
        description:
          "Service teams manage customer relationships after installation and commissioning. The platform includes Service and AMC records, an AMC Renewal Agent and AMC Renewals reporting.",
      },
    ],
  },
  {
    id: "business-types",
    type: "features",
    eyebrow: "Business Types",
    title: "Types of Energy Businesses That Can Benefit from CRM Software",
    description:
      "A dedicated Energy CRM can support businesses managing site surveys, energy requirements, system proposals, installation projects and ongoing service relationships.",
    items: [
      {
        title: "Solar Installation Companies",
        description:
          "Solar installation companies manage customer enquiries, site surveys, system design, proposals, installation and commissioning. An Energy CRM provides a structured way to manage these activities.",
      },
      {
        title: "Rooftop Solar Businesses",
        description:
          "Rooftop solar businesses need to manage customer requirements, site evaluations, system proposals and installation projects. They can use the Energy pipeline to track opportunities from enquiry through commissioning.",
      },
      {
        title: "Commercial and Industrial Solar Providers",
        description:
          "Businesses providing solar systems to commercial and industrial customers often handle detailed energy requirements, proposals and project coordination. A dedicated CRM helps organise these stages.",
      },
      {
        title: "Energy Equipment Providers",
        description:
          "Companies selling energy-related products and equipment can manage leads, products, proposals, orders and customer relationships through a centralised workspace.",
      },
      {
        title: "Solar Operations and Maintenance Companies",
        description:
          "Businesses providing post-installation services can use AMC and Service records to organise ongoing customer relationships and renewal activities.",
      },
      {
        title: "Energy Project Developers",
        description:
          "Energy project developers can use the platform to manage leads, site information, requirements, proposals, projects, installation and commissioning records.",
      },
    ],
  },
  {
    id: "benefits",
    type: "benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Energy Businesses",
    description:
      "Connect customer acquisition, site evaluation, proposals, installation projects, commissioning and ongoing service relationships.",
    items: [
      {
        title: "Centralised lead management",
        description:
          "Maintain customer enquiries and sales opportunities within one workspace.",
      },
      {
        title: "Site management",
        description:
          "Organise installation site records through a dedicated Sites object.",
      },
      {
        title: "Energy requirement tracking",
        description: "Maintain customer energy requirement information.",
      },
      {
        title: "Site survey management",
        description:
          "Organise survey-related records and track the Survey stage.",
      },
      {
        title: "Design-stage visibility",
        description: "Track opportunities progressing through the Design stage.",
      },
      {
        title: "Proposal management",
        description:
          "Maintain customer proposal records and monitor proposal-stage opportunities.",
      },
      {
        title: "Savings estimate support",
        description:
          "Use the Savings Estimate Agent for configured savings-estimate workflows.",
      },
      {
        title: "Commercial negotiation tracking",
        description: "Monitor opportunities progressing through negotiations.",
      },
      {
        title: "Order tracking",
        description:
          "Maintain order-related records and follow opportunities through the Order stage.",
      },
      {
        title: "Installation project visibility",
        description: "Organise project and installation records.",
      },
      {
        title: "Commissioning tracking",
        description:
          "Maintain commissioning records and identify projects that have reached the Commissioned stage.",
      },
      {
        title: "AMC management",
        description: "Organise Annual Maintenance Contract information.",
      },
      {
        title: "AMC renewal support",
        description:
          "Use the AMC Renewal Agent for configured renewal workflows.",
      },
      {
        title: "Service records",
        description:
          "Maintain service-related information alongside customer and project records.",
      },
      {
        title: "Subsidy documentation tracking",
        description:
          "Track subsidy-related filings through document workflows.",
      },
      {
        title: "Net-metering documentation tracking",
        description: "Organise net-metering filing-related documents.",
      },
      {
        title: "Installation performance monitoring",
        description: "Review Installation TAT through the dashboard.",
      },
      {
        title: "System-size reporting",
        description: "Monitor Average System Size.",
      },
      {
        title: "Survey conversion reporting",
        description: "Track Survey to Order progression.",
      },
      {
        title: "AMC renewal reporting",
        description: "Maintain visibility into AMC renewal activity.",
      },
      {
        title: "Configurable pipeline",
        description:
          "Rename, reorder or add stages according to business requirements.",
      },
      {
        title: "Connected platform capabilities",
        description:
          "Use the wider DigiCRM AI product suite alongside the Energy workspace.",
      },
    ],
  },
  {
    id: "faq",
    type: "faq",
    eyebrow: "FAQs",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What is an Energy CRM?",
        answer:
          "An Energy CRM is software that helps solar and energy businesses manage customer enquiries, site surveys, energy requirements, proposals, orders, installation, commissioning, service and AMC renewals.",
      },
      {
        question: "What is DigiCRM AI's Energy CRM?",
        answer:
          "DigiCRM AI's Energy CRM is an industry-specific workspace designed for solar and energy businesses managing site surveys, load assessment, proposals, installation projects, commissioning and AMC renewals.",
      },
      {
        question: "Which stages are included in DigiCRM AI's Energy pipeline?",
        answer:
          "The configured pipeline includes Lead, Survey, Design, Proposal, Negotiation, Order, Installation, Commissioned and AMC.",
      },
      {
        question: "Can energy businesses customise the pipeline?",
        answer:
          "Yes. The Energy pipeline is editable at the workspace level. Businesses can rename stages, reorder them or add their own stages through settings.",
      },
      {
        question: "Which workspace objects are available in the Energy industry pack?",
        answer:
          "The workspace includes Leads, Sites, Energy Requirements, Site Surveys, Products, Proposals, Projects, Installation, Commissioning, AMC, Service and Payments.",
      },
      {
        question: "Does DigiCRM AI support site survey management?",
        answer:
          "Yes. Sites and Site Surveys are dedicated workspace objects, while Survey is a separate stage in the Energy pipeline.",
      },
      {
        question: "Can businesses track customer energy requirements?",
        answer:
          "Yes. Energy Requirements is included as a dedicated workspace object for maintaining customer requirement-related information.",
      },
      {
        question: "Does DigiCRM AI support energy system proposals?",
        answer:
          "Yes. Proposals is a dedicated workspace object, and Proposal is a stage in the configured Energy pipeline.",
      },
      {
        question: "What is the Savings Estimate Agent?",
        answer:
          "The Savings Estimate Agent is an AI agent included in the Energy industry pack. It supports savings estimate-related workflows. Its calculation methodology and required inputs depend on configuration.",
      },
      {
        question: "Can energy businesses track installation projects?",
        answer:
          "Yes. Projects and Installation are dedicated workspace objects. Installation is also a separate stage in the Energy pipeline.",
      },
      {
        question: "Does DigiCRM AI support commissioning tracking?",
        answer:
          "Yes. Commissioning is a dedicated workspace object, and Commissioned is a stage in the configured Energy pipeline.",
      },
      {
        question: "Can businesses manage Annual Maintenance Contracts?",
        answer:
          "Yes. AMC is a dedicated workspace object and a stage in the Energy pipeline. The platform also includes an AMC Renewal Agent and an AMC Renewals dashboard KPI.",
      },
      {
        question: "What does the AMC Renewal Agent do?",
        answer:
          "The AMC Renewal Agent supports AMC renewal-related workflows. Its exact triggers, reminder channels and actions depend on the configured implementation.",
      },
      {
        question: "Does the Energy CRM include service management?",
        answer:
          "Yes. Service is included as a dedicated workspace object for maintaining service-related records.",
      },
      {
        question: "Can DigiCRM AI track subsidy and net-metering documents?",
        answer:
          "Yes. Its document workflows track subsidy and net-metering filings. The exact documentation and filing processes depend on the relevant project and implementation.",
      },
      {
        question: "Which KPIs are available in the Energy dashboard?",
        answer:
          "The four listed KPIs are Survey to Order, Average System Size, Installation TAT and AMC Renewals.",
      },
      {
        question: "What is Installation TAT?",
        answer:
          "Installation TAT refers to installation turnaround time. It helps energy businesses monitor the time associated with installation activities. The calculation depends on the configured reporting definition.",
      },
      {
        question: "Who is DigiCRM AI's Energy CRM designed for?",
        answer:
          "The Energy industry pack is built for Sales Engineers, Project Managers and Service teams.",
      },
      {
        question: "Can customers access documents and invoices through DigiCRM AI?",
        answer:
          "The wider DigiCRM AI platform includes a client portal with Documents, Approvals, Invoices and Payments. Availability and access depend on the organisation's portal configuration.",
      },
      {
        question: "Does the Energy industry pack include the full DigiCRM AI platform?",
        answer:
          "Yes. Every industry pack inherits the full platform, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
];

export default function EnergyContent() {
  return <ProductContentRenderer sections={sections} />;
}
