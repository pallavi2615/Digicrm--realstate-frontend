
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "property-management-overview",
    eyebrow: "Property",
    title:
      "Property Management CRM Software: Manage Properties, Tenants, Leases, Rent and Maintenance",
    paragraphs: [
      "Property management involves much more than maintaining a list of buildings and tenants. Property managers need to coordinate property owners, units, tenant enquiries, property visits, applications, verification, leases, move-ins, rent collection, maintenance requests, inspections and renewals.",
      "As a property portfolio grows, managing these activities through separate spreadsheets and manual records can make it difficult to maintain an accurate view of occupancy, rent collection, pending maintenance and upcoming lease renewals.",
      "DigiCRM AI Property Management CRM brings these activities into one operational workspace. It helps property management businesses organise properties, units, owners, tenants, leases, rent records, maintenance requests, complaints, vendors, inspections and renewals.",
      "The platform includes a dedicated property management pipeline, AI agents for rent reminders and maintenance triage, a client portal for owners and tenants, and dashboards covering occupancy, rent collected, renewal rate and maintenance SLA.",
    ],
  },
  {
    type: "features",
    id: "property-management-at-a-glance",
    eyebrow: "Industry at a Glance",
    title: "Property Management CRM at a Glance",
    items: [
      {
        title: "Product",
        description: "DigiCRM AI Property Management CRM.",
      },
      {
        title: "Industry",
        description: "Property Management.",
      },
      {
        title: "Primary Purpose",
        description:
          "Manage properties, units, owners, tenants, leases, rent, maintenance and renewals.",
      },
      {
        title: "Core Workflow",
        description:
          "Inquiry to Property Match, Visit, Application, Verification, Lease, Move-in and Renewal.",
      },
      {
        title: "Workspace Objects",
        description:
          "Properties, Units, Owners, Tenants, Leases, Rent, Maintenance, Complaints, Vendors, Inspections and Renewals.",
      },
      {
        title: "AI Agents",
        description: "Rent Reminder Agent and Maintenance Triage Agent.",
      },
      {
        title: "Dashboard KPIs",
        description:
          "Occupancy, Rent Collected, Renewal Rate and Maintenance SLA.",
      },
      {
        title: "Client Portal",
        description: "Documents, approvals, invoices and payments.",
      },
      {
        title: "Owner and Tenant Access",
        description: "Self-service portal through DigiPortal.",
      },
      {
        title: "Pipeline Configuration",
        description:
          "Rename, reorder or add stages through workspace settings.",
      },
      {
        title: "Primary Users",
        description: "Portfolio Managers, Facility Teams and Owners.",
      },
    ],
  },
  {
    type: "text",
    id: "what-is-property-management-crm",
    eyebrow: "Industry Overview",
    title: "What Is DigiCRM AI Property Management CRM?",
    paragraphs: [
      "DigiCRM AI Property Management CRM is an industry-focused operational workspace designed to help property management teams organise the activities associated with managing properties and their occupants.",
      "The platform connects property enquiries with property matching, visits, applications, verification, lease creation, move-ins and renewals through a dedicated pipeline.",
      "It also provides separate records for properties, units, owners, tenants, leases, rent, maintenance, complaints, vendors and inspections. This allows property-related information and operational activities to be maintained within a common workspace.",
      "The platform includes AI agents for rent reminders and maintenance triage. Its reporting dashboards provide visibility into occupancy, rent collected, renewal rate and maintenance SLA.",
      "Through DigiPortal, owners and tenants can also access a self-service portal. This provides a client-facing environment alongside the internal property management workspace.",
    ],
  },
  {
    type: "benefits",
    id: "why-property-management-crm",
    eyebrow: "Why DigiCRM AI",
    title: "Why Property Management Businesses Need a Dedicated CRM",
    items: [
      {
        title: "Centralised Property and Unit Records",
        description:
          "Property managers need to maintain information about the properties and individual units under their management. DigiCRM AI includes separate Properties and Units objects. This provides a structured foundation for organising property-level and unit-level records within the same workspace.",
      },
      {
        title: "Organised Owner and Tenant Management",
        description:
          "Property management involves coordinating two important groups: property owners and tenants. The platform includes dedicated Owners and Tenants objects, allowing these relationships to be represented separately within the workspace. Owners and tenants can also access a self-service portal through DigiPortal.",
      },
      {
        title: "Structured Lease and Renewal Tracking",
        description:
          "Lease management involves several stages, from an initial enquiry and property visit to application, verification, lease and move-in. DigiCRM AI provides a pipeline that follows these stages and includes a dedicated Renewals object.",
      },
      {
        title: "Rent Collection Visibility",
        description:
          "Rent collection is a recurring operational activity for property management businesses. The platform includes Rent as a workspace object and Rent Collected as a dashboard KPI. Its Rent Reminder Agent also supports rent reminder activities within the configured workflow.",
      },
      {
        title: "Maintenance and Complaint Management",
        description:
          "Maintenance requests and complaints require coordination between occupants, property managers, facility teams and vendors. DigiCRM AI includes separate Maintenance, Complaints and Vendors objects. Its Maintenance Triage Agent supports the maintenance-related workflow.",
      },
      {
        title: "Property Operations and Performance Reporting",
        description:
          "Property managers need visibility into how their portfolios are performing. The platform's dashboard includes occupancy, rent collected, renewal rate and maintenance SLA. These indicators provide an overview of important property management activities.",
      },
    ],
  },
  {
    type: "features",
    id: "property-management-properties",
    eyebrow: "Property Management",
    title: "Property Management",
    description:
      "The Properties object provides a dedicated place to maintain property-related records within the workspace. Property managers can organise their property information alongside the associated units, owners, tenants, leases and maintenance activities.",
    items: [
      {
        title: "Properties Object",
        description:
          "Maintain property-related records within the operational workspace.",
      },
      {
        title: "Portfolio Organisation",
        description:
          "Organise information across multiple properties managed by the business.",
      },
      {
        title: "Connected Property Records",
        description:
          "Maintain property information alongside related units, owners, tenants, leases and maintenance activities.",
      },
    ],
  },
  {
    type: "features",
    id: "property-management-units",
    eyebrow: "Unit Management",
    title: "Unit Management",
    description:
      "Individual units are an important part of property management because occupancy and tenancy activities often need to be tracked at the unit level. DigiCRM AI includes Units as a separate workspace object.",
    items: [
      {
        title: "Dedicated Unit Records",
        description:
          "Maintain unit-related information independently of the broader property record.",
      },
      {
        title: "Property and Unit Organisation",
        description:
          "The relationship between property and unit records can support a more organised view of a managed portfolio.",
      },
      {
        title: "Configurable Unit Information",
        description:
          "Specific unit fields, occupancy statuses and property hierarchies depend on workspace configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "property-management-owners",
    eyebrow: "Owner Management",
    title: "Property Owner Management",
    description:
      "Property owners are important stakeholders in property management operations. The platform includes Owners as a dedicated workspace object.",
    items: [
      {
        title: "Owner Records",
        description:
          "Maintain owner-related records alongside properties, units, leases and operational activities.",
      },
      {
        title: "Owner Self-Service Portal",
        description:
          "Owners can access a self-service portal through DigiPortal, giving them a dedicated environment for relevant client-facing activities.",
      },
      {
        title: "Configured Owner Access",
        description:
          "The exact information and portal features available to each owner depend on portal configuration and permissions.",
      },
    ],
  },
  {
    type: "features",
    id: "property-management-tenants",
    eyebrow: "Tenant Management",
    title: "Tenant Management",
    description:
      "Tenant management involves maintaining records and coordinating activities throughout the tenancy lifecycle. DigiCRM AI includes Tenants as a dedicated workspace object.",
    items: [
      {
        title: "Tenant Records",
        description:
          "Maintain tenant-related records within the property management workspace.",
      },
      {
        title: "Tenant Onboarding",
        description:
          "Follow tenant-related activity through the pipeline, from enquiry and property matching to application, verification, lease and move-in.",
      },
      {
        title: "Tenant Self-Service Portal",
        description:
          "Tenants can use the DigiPortal self-service portal to access available client-facing features.",
      },
    ],
  },
  {
    type: "features",
    id: "property-management-leases",
    eyebrow: "Lease Management",
    title: "Lease Management",
    description:
      "Leases are central to property management because they define the tenancy relationship and its associated terms. DigiCRM AI includes Leases as a workspace object.",
    items: [
      {
        title: "Lease Records",
        description:
          "Maintain lease-related information and records within the workspace.",
      },
      {
        title: "Lease Pipeline Stage",
        description:
          "Lease is a dedicated stage in the property management pipeline, following Inquiry, Property Match, Visit, Application and Verification.",
      },
      {
        title: "Structured Leasing Progress",
        description:
          "Track the movement of a prospective tenant through the leasing process.",
      },
    ],
  },
  {
    type: "features",
    id: "property-management-rent",
    eyebrow: "Rent Management",
    title: "Rent Management and Collection Visibility",
    description:
      "Rent is a recurring activity in property management. Businesses need to maintain visibility into rent-related records and collection performance.",
    items: [
      {
        title: "Rent Records",
        description:
          "Rent is included as a dedicated workspace object for maintaining rent-related records.",
      },
      {
        title: "Rent Collected KPI",
        description:
          "The Rent Collected dashboard KPI provides visibility into rent collection performance recorded in the workspace.",
      },
      {
        title: "Rent Reminder Agent",
        description:
          "The Rent Reminder Agent supports reminder-related activities within the configured workflow.",
      },
      {
        title: "Reminder Configuration",
        description:
          "The specific reminder schedule, triggers, communication method and collection workflow depend on implementation.",
      },
      {
        title: "Payment Processing Scope",
        description:
          "The presence of rent tracking and reminders does not by itself establish automatic bank transfers, payment processing or bank reconciliation.",
      },
    ],
  },
  {
    type: "features",
    id: "property-management-maintenance",
    eyebrow: "Maintenance Management",
    title: "Property Maintenance Management",
    description:
      "Maintenance is an ongoing responsibility for property management and facility teams. DigiCRM AI includes Maintenance as a dedicated workspace object.",
    items: [
      {
        title: "Maintenance Records",
        description:
          "Manage maintenance-related records within the same environment as properties, units, tenants, vendors and inspections.",
      },
      {
        title: "Maintenance Triage Agent",
        description:
          "The Maintenance Triage Agent provides AI-supported assistance for maintenance triage activities.",
      },
      {
        title: "Configurable Triage Process",
        description:
          "Its exact classification criteria, routing rules and actions depend on the configured implementation.",
      },
    ],
  },
  {
    type: "features",
    id: "property-management-complaints",
    eyebrow: "Complaint Management",
    title: "Complaint Management",
    description:
      "Property managers may receive complaints from tenants and other occupants about property-related issues. The platform includes Complaints as a separate workspace object.",
    items: [
      {
        title: "Complaint Records",
        description:
          "Maintain complaint-related information within the property management environment.",
      },
      {
        title: "Connected Operational Records",
        description:
          "Complaints can be considered alongside maintenance and vendor records when coordinating operational activities.",
      },
      {
        title: "Configurable Resolution Workflow",
        description:
          "Specific complaint categories, escalation rules and resolution workflows depend on workspace configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "property-management-vendors",
    eyebrow: "Vendor Management",
    title: "Property Management Vendor Records",
    description:
      "Property maintenance and facility operations may involve external service providers and vendors. DigiCRM AI includes Vendors as a dedicated workspace object.",
    items: [
      {
        title: "Vendor Records",
        description:
          "Organise vendor-related information within the operational workspace.",
      },
      {
        title: "Connected Maintenance Activities",
        description:
          "Maintain vendor information alongside properties, maintenance and inspections.",
      },
      {
        title: "Configurable Vendor Information",
        description:
          "The exact vendor fields, assignment rules and service processes depend on configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "property-management-inspections",
    eyebrow: "Inspection Management",
    title: "Property Inspection Management",
    description:
      "Property inspections are relevant to ongoing property maintenance and operational oversight. The platform includes Inspections as a dedicated workspace object.",
    items: [
      {
        title: "Inspection Records",
        description:
          "Maintain inspection-related records alongside properties, units, maintenance and vendors.",
      },
      {
        title: "Operational Oversight",
        description:
          "Keep inspection information within the wider property management environment.",
      },
      {
        title: "Configurable Inspection Process",
        description:
          "The exact inspection schedules, checklists, approval processes and reporting fields depend on the business's configured workflow.",
      },
    ],
  },
  {
    type: "features",
    id: "property-management-renewals",
    eyebrow: "Renewal Management",
    title: "Lease and Tenancy Renewal Management",
    description:
      "Lease renewals are an important part of maintaining tenancy continuity and managing property occupancy. DigiCRM AI includes Renewals as a dedicated workspace object and Renewal as the final stage in its configured property management pipeline.",
    items: [
      {
        title: "Renewal Records",
        description:
          "Maintain renewal-related information separately from the initial leasing process.",
      },
      {
        title: "Renewal Pipeline Stage",
        description:
          "Track the renewal stage as part of the configured tenancy lifecycle.",
      },
      {
        title: "Configurable Renewal Workflow",
        description:
          "Specific renewal notice periods, reminder schedules and approval steps depend on implementation.",
      },
    ],
  },
  {
    type: "features",
    id: "property-management-client-portal",
    eyebrow: "DigiPortal",
    title: "Self-Service Client Portal for Owners and Tenants",
    description:
      "DigiCRM AI includes a client portal through DigiPortal. The platform specifically confirms that owners and tenants receive access to a self-service portal.",
    items: [
      {
        title: "Documents",
        description:
          "Provide document access and support document-related activities.",
      },
      {
        title: "Approvals",
        description:
          "Support approval-related processes within the configured workflow.",
      },
      {
        title: "Invoices",
        description:
          "Include invoice-related interactions in the client-facing portal.",
      },
      {
        title: "Payments",
        description:
          "Include payment-related interactions in the client-facing portal.",
      },
      {
        title: "Owner and Tenant Access",
        description:
          "Provide a shared client-facing environment for relevant owner- and tenant-facing activities. The exact information available to each user depends on portal configuration and permissions.",
      },
    ],
  },
  {
    type: "steps",
    id: "property-management-pipeline",
    eyebrow: "Property Management Lifecycle",
    title: "The Property Management Pipeline",
    description:
      "DigiCRM AI provides a configured property management pipeline designed around the tenant and leasing lifecycle. The default pipeline includes eight stages.",
    items: [
      {
        title: "Inquiry",
        description:
          "Records an initial enquiry from a prospective tenant or occupant.",
      },
      {
        title: "Property Match",
        description:
          "Tracks the process of matching the enquiry with a suitable property or unit.",
      },
      {
        title: "Visit",
        description:
          "Represents the property visit stage.",
      },
      {
        title: "Application",
        description:
          "Tracks the application stage of the prospective tenancy.",
      },
      {
        title: "Verification",
        description:
          "Represents the verification stage before leasing.",
      },
      {
        title: "Lease",
        description:
          "Tracks progress into the lease stage.",
      },
      {
        title: "Move-in",
        description:
          "Represents the tenant's move-in stage.",
      },
      {
        title: "Renewal",
        description:
          "Tracks the renewal stage of the tenancy lifecycle.",
      },
    ],
  },
  {
    type: "text",
    id: "property-management-pipeline-customisation",
    eyebrow: "Workspace Configuration",
    title: "Customising the Property Management Pipeline",
    paragraphs: [
      "Property management businesses may have different processes depending on their portfolio, tenancy model and operational requirements.",
      "DigiCRM AI allows businesses to rename existing pipeline stages, reorder stages according to their operating process, add additional stages through workspace settings and configure the pipeline around their property management workflow.",
      "This flexibility allows teams to adapt the default leasing lifecycle to their internal processes.",
    ],
  },
  {
    type: "features",
    id: "property-management-workspace-objects",
    eyebrow: "Workspace Structure",
    title: "Property Management Workspace Objects",
    description:
      "The Property Management industry pack includes dedicated records for the main entities involved in managing properties and tenancies.",
    items: [
      {
        title: "Properties",
        description:
          "Records for properties managed by the business.",
      },
      {
        title: "Units",
        description:
          "Individual units within managed properties.",
      },
      {
        title: "Owners",
        description: "Property owner records.",
      },
      {
        title: "Tenants",
        description: "Tenant-related records.",
      },
      {
        title: "Leases",
        description: "Lease-related information and records.",
      },
      {
        title: "Rent",
        description: "Rent-related records.",
      },
      {
        title: "Maintenance",
        description: "Maintenance-related activities and records.",
      },
      {
        title: "Complaints",
        description:
          "Records of property or tenancy-related complaints.",
      },
      {
        title: "Vendors",
        description: "Vendor-related records.",
      },
      {
        title: "Inspections",
        description: "Property inspection records.",
      },
      {
        title: "Renewals",
        description: "Lease and tenancy renewal records.",
      },
    ],
  },
  {
    type: "features",
    id: "property-management-ai-agents",
    eyebrow: "DigiAI",
    title: "AI Agents in DigiCRM AI Property Management CRM",
    description:
      "The Property Management industry pack includes two AI agents: the Rent Reminder Agent and the Maintenance Triage Agent.",
    items: [
      {
        title: "Rent Reminder Agent",
        description:
          "The Rent Reminder Agent supports rent reminder activities within the property management workflow. Rent is a recurring operational responsibility, and property managers need to maintain visibility into rent-related records and collection activity. The agent is designed to support reminders associated with this process. Its timing, triggers, communication channels and permitted actions depend on the configured implementation. The agent should not be interpreted as an automatic rent collection or payment-processing system.",
      },
      {
        title: "Maintenance Triage Agent",
        description:
          "The Maintenance Triage Agent supports the initial triage of maintenance-related activities. Property managers and facility teams may need to organise incoming maintenance information and coordinate the next steps with relevant personnel or vendors. The agent provides AI-supported assistance for maintenance triage within its configured scope. Its classification criteria, routing logic and record updates depend on implementation and permissions.",
      },
      {
        title: "AI Agents and Approved Business Knowledge",
        description:
          "DigiCRM AI agents can answer from approved business policies and update records within their configured permissions. For property management businesses, this means agent responses can be aligned with published and approved operational information, such as the business's established policies and procedures. Agents should rely on approved knowledge rather than unpublished or unverified instructions. Their ability to update records depends on the permissions and actions configured for them.",
      },
    ],
  },
  {
    type: "features",
    id: "property-management-dashboard",
    eyebrow: "Reports & Dashboards",
    title: "Property Management CRM Dashboard and KPIs",
    description:
      "DigiCRM AI includes four industry-specific dashboard indicators for property management.",
    items: [
      {
        title: "Occupancy",
        description:
          "Occupancy provides visibility into how much of a managed property portfolio is occupied. It can help property managers review portfolio utilisation.",
      },
      {
        title: "Rent Collected",
        description:
          "This indicator provides visibility into rent collection activity recorded in the workspace. It can help teams monitor collection performance over a selected reporting period.",
      },
      {
        title: "Renewal Rate",
        description:
          "Renewal rate helps property managers understand how effectively existing tenancies are being renewed. It is relevant to tenancy continuity and portfolio retention.",
      },
      {
        title: "Maintenance SLA",
        description:
          "Maintenance SLA provides visibility into maintenance-related service performance against configured timelines. It can help facility teams monitor the handling of maintenance activities.",
      },
      {
        title: "Reporting Configuration",
        description:
          "The exact formulas, reporting periods, thresholds and data conditions depend on workspace configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "property-management-operations",
    eyebrow: "Operational Workflows",
    title: "How DigiCRM AI Supports Property Management Operations",
    items: [
      {
        title: "Portfolio Management",
        description:
          "Portfolio managers need visibility into properties, units, owners, tenants and occupancy across the managed portfolio. The Properties and Units objects provide a structured foundation for maintaining these records, while the Occupancy dashboard KPI offers a portfolio-level performance indicator.",
      },
      {
        title: "Tenant Onboarding",
        description:
          "Tenant onboarding involves several stages before a tenant moves into a property. The configured pipeline follows Inquiry, Property Match, Visit, Application, Verification, Lease and Move-in. This provides a consistent structure for tracking prospective tenants through the onboarding process.",
      },
      {
        title: "Lease Administration",
        description:
          "Lease records and renewal records are maintained as separate workspace objects. This allows teams to organise initial lease-related activity and subsequent renewal processes within the same operational environment.",
      },
      {
        title: "Rent Administration",
        description:
          "The Rent object and Rent Reminder Agent support rent-related record management and reminder activities. Rent Collected provides an additional dashboard indicator for reviewing collection performance.",
      },
      {
        title: "Facility and Maintenance Operations",
        description:
          "Facility teams can work with Maintenance, Complaints, Vendors and Inspections records to organise property-related operational activities. The Maintenance Triage Agent supports the maintenance triage process within its configured scope.",
      },
      {
        title: "Owner and Tenant Communication",
        description:
          "DigiPortal provides a self-service portal for owners and tenants. Its listed capabilities include documents, approvals, invoices and payments. This provides a shared client-facing environment alongside the internal property management workspace.",
      },
    ],
  },
  {
    type: "features",
    id: "property-management-users",
    eyebrow: "Who It's Built For",
    title: "Who Is DigiCRM AI Property Management CRM Built For?",
    items: [
      {
        title: "Portfolio Managers",
        description:
          "Portfolio managers oversee multiple properties and need visibility into occupancy, rent collection, lease renewals and property-related operations. DigiCRM AI provides property, unit, owner, tenant, lease and renewal records, alongside dashboards for occupancy, rent collected and renewal rate.",
      },
      {
        title: "Facility Teams",
        description:
          "Facility teams coordinate maintenance-related activities and work with vendors and inspections. The Maintenance, Complaints, Vendors and Inspections objects provide a structured environment for maintaining related operational records. The Maintenance Triage Agent supports maintenance triage activities.",
      },
      {
        title: "Property Owners",
        description:
          "Property owners are stakeholders in the property management process. DigiCRM AI provides owners with access to a self-service portal through DigiPortal. The portal includes documents, approvals, invoices and payments, allowing owners to access the available client-facing features according to their permissions.",
      },
    ],
  },
  {
    type: "features",
    id: "property-management-product-suite",
    eyebrow: "DigiCRM AI Platform",
    title: "DigiCRM AI Platform Capabilities for Property Management",
    description:
      "Every industry pack inherits the broader DigiCRM AI platform. The Property Management workspace can therefore be used alongside the platform's product suite.",
    items: [
      {
        title: "DigiCRM",
        description:
          "Core CRM for managing customer and business relationships.",
      },
      {
        title: "DigiMarketing",
        description: "Campaigns, customer journeys and attribution.",
      },
      {
        title: "DigiSales",
        description: "Field and inside-sales execution.",
      },
      {
        title: "DigiService",
        description: "Customer support and service workflows.",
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
  },
  {
    type: "benefits",
    id: "property-management-benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Property Management",
    items: [
      {
        title: "Centralised Property and Unit Records",
        description:
          "Dedicated Properties and Units objects provide a structured way to maintain information across a managed portfolio.",
      },
      {
        title: "Organised Owner and Tenant Information",
        description:
          "Separate Owners and Tenants records help property management businesses maintain visibility into the different stakeholders associated with their properties.",
      },
      {
        title: "Structured Leasing Lifecycle",
        description:
          "The configured pipeline follows the process from initial enquiry and property matching through visits, applications, verification, lease, move-in and renewal.",
      },
      {
        title: "Rent Reminder Support",
        description:
          "The Rent Reminder Agent supports reminder-related activities, while the Rent object and Rent Collected KPI provide visibility into rent records and collection performance.",
      },
      {
        title: "Better Maintenance Coordination",
        description:
          "Maintenance, Complaints, Vendors and Inspections records provide a shared structure for property-related operational activities.",
      },
      {
        title: "Maintenance Triage Assistance",
        description:
          "The Maintenance Triage Agent supports the initial organisation of maintenance-related activities within its configured scope.",
      },
      {
        title: "Owner and Tenant Self-Service",
        description:
          "DigiPortal provides owners and tenants with a self-service portal for documents, approvals, invoices and payments.",
      },
      {
        title: "Portfolio Performance Visibility",
        description:
          "Occupancy, Rent Collected, Renewal Rate and Maintenance SLA provide property management teams with industry-specific performance indicators.",
      },
      {
        title: "Configurable Operational Workflows",
        description:
          "Businesses can rename, reorder and add pipeline stages to reflect their property management processes.",
      },
    ],
  },
  {
    type: "faq",
    id: "property-management-faqs",
    eyebrow: "FAQs",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What is DigiCRM AI Property Management CRM?",
        answer:
          "DigiCRM AI Property Management CRM is an industry-focused operational workspace for managing properties, units, owners, tenants, leases, rent, maintenance requests, complaints, vendors, inspections and renewals.",
      },
      {
        question:
          "What activities can be managed through DigiCRM AI Property Management CRM?",
        answer:
          "The workspace supports property and unit management, owner and tenant records, lease tracking, rent-related records, maintenance, complaints, vendor records, inspections and renewals.",
      },
      {
        question:
          "What stages are included in the property management pipeline?",
        answer:
          "The default pipeline includes Inquiry, Property Match, Visit, Application, Verification, Lease, Move-in and Renewal.",
      },
      {
        question:
          "Can the property management pipeline be customised?",
        answer:
          "Yes. Businesses can rename, reorder or add pipeline stages through workspace settings.",
      },
      {
        question:
          "Does DigiCRM AI support property and unit management?",
        answer:
          "Yes. Properties and Units are separate workspace objects, allowing businesses to maintain property-level and unit-level records.",
      },
      {
        question:
          "Can property owners be managed through the CRM?",
        answer:
          "Yes. Owners are included as a dedicated workspace object. Property owners can also access a self-service portal through DigiPortal.",
      },
      {
        question: "Can tenants access their own portal?",
        answer:
          "Yes. DigiCRM AI confirms that owners and tenants receive access to a self-service portal through DigiPortal.",
      },
      {
        question:
          "What features are available in the owner and tenant portal?",
        answer:
          "The client portal includes Documents, Approvals, Invoices and Payments. The exact information and access available to each user depend on permissions and configuration.",
      },
      {
        question:
          "Does DigiCRM AI include lease management?",
        answer:
          "Yes. Leases are included as a dedicated workspace object, and Lease is a stage in the configured property management pipeline.",
      },
      {
        question: "Can lease renewals be tracked?",
        answer:
          "Yes. Renewals are included as a dedicated workspace object, and Renewal is the final stage in the default property management pipeline.",
      },
      {
        question: "Does the platform support rent tracking?",
        answer:
          "Yes. Rent is included as a workspace object, and Rent Collected is one of the dashboard KPIs.",
      },
      {
        question: "What is the Rent Reminder Agent?",
        answer:
          "The Rent Reminder Agent is an AI agent included in the Property Management pack to support rent reminder activities. Its triggers, timing and communication method depend on the configured implementation.",
      },
      {
        question: "Does DigiCRM AI automatically collect rent?",
        answer:
          "The Property Management workspace includes rent records and a Rent Reminder Agent. These capabilities do not establish automatic payment processing, bank transfers or bank reconciliation.",
      },
      {
        question: "Does DigiCRM AI support maintenance management?",
        answer:
          "Yes. Maintenance is a dedicated workspace object, and the platform also includes Complaints, Vendors and Inspections records.",
      },
      {
        question: "What does the Maintenance Triage Agent do?",
        answer:
          "The Maintenance Triage Agent supports maintenance triage activities within the configured workflow. Its classification, routing and record-update capabilities depend on implementation and permissions.",
      },
      {
        question: "Can property managers maintain vendor records?",
        answer:
          "Yes. Vendors are included as a dedicated workspace object, allowing property management teams to organise vendor-related information.",
      },
      {
        question: "Does DigiCRM AI support property inspections?",
        answer:
          "Yes. Inspections are included as a dedicated workspace object. Specific inspection schedules, checklists and approval processes depend on workspace configuration.",
      },
      {
        question:
          "What KPIs are available in the property management dashboard?",
        answer:
          "The dashboard includes Occupancy, Rent Collected, Renewal Rate and Maintenance SLA.",
      },
      {
        question:
          "Who can use DigiCRM AI Property Management CRM?",
        answer:
          "The industry pack identifies Portfolio Managers, Facility Teams and Owners as its primary user groups.",
      },
      {
        question:
          "Can DigiCRM AI manage multiple properties and tenants?",
        answer:
          "The workspace includes separate records for Properties, Units, Owners and Tenants, providing a structure for managing property and tenancy information across a portfolio. The exact portfolio hierarchy and access configuration depend on the business's setup.",
      },
    ],
  },
];

export default function PropertyManagementContent() {
  return <ProductContentRenderer sections={sections} />;
}
