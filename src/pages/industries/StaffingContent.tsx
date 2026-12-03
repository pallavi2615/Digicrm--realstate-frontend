
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    id: "overview",
    type: "text",
    eyebrow: "Staffing CRM",
    title: "Manage Client Requisitions, Candidate Pipelines, Interviews and Placements",
    description:
      "An industry-specific CRM for staffing and recruitment firms to manage client requisitions, candidate records, submissions, interviews, offers, placements and invoicing.",
    paragraphs: [
      "Staffing and recruitment firms manage multiple hiring requirements across clients, candidates, recruiters and account management teams. Each open position involves several connected activities, including receiving client requisitions, sourcing suitable candidates, submitting profiles, coordinating interviews, tracking offers and confirming successful placements.",
      "DigiCRM AI Staffing CRM provides an industry-specific workspace for managing these recruitment activities through a configurable pipeline. It brings client requisitions, candidate records, submissions, interviews, offers, placements and invoices into a connected workspace.",
      "The staffing workspace also includes AI agents for candidate matching and interview scheduling, alongside dashboards for monitoring recruitment timelines, placement performance and team productivity.",
    ],
  },
  {
    id: "what-is-staffing-crm",
    type: "text",
    eyebrow: "Staffing CRM Basics",
    title: "What Is a Staffing CRM?",
    description:
      "A Staffing CRM is a customer relationship and recruitment management system used by staffing firms to manage client requisitions, candidate pipelines, submissions, interviews, offers and placements.",
    paragraphs: [
      "Recruitment businesses handle two connected workflows: managing hiring requirements from clients and moving candidates through the selection process. When these activities are tracked separately, recruiters and account managers may have difficulty monitoring submissions, interview progress, offers and completed placements.",
      "A staffing CRM connects these activities through structured records and pipeline stages.",
      "DigiCRM AI provides an industry-configured workspace that brings client and candidate activities together, from the initial hiring requirement through candidate placement and invoicing.",
    ],
    items: [
      "Client requisition management",
      "Candidate pipeline management",
      "Candidate record management",
      "Candidate submissions",
      "Interview coordination",
      "Offer tracking",
      "Placement management",
      "Invoice tracking",
      "Recruitment reporting",
      "Candidate matching support",
      "Interview scheduling support",
      "Candidate record deduplication",
      "Recruitment timeline monitoring",
      "Placement performance reporting",
      "Team productivity monitoring",
    ],
  },
  {
    id: "why-staffing-firms-need-crm",
    type: "features",
    eyebrow: "Why Staffing Firms Need a CRM",
    title: "Connect Client Hiring Requirements with Candidate Recruitment",
    description:
      "Staffing businesses need to coordinate client requirements and candidate progress. A dedicated CRM helps recruiters and account managers maintain visibility into the recruitment process.",
    items: [
      {
        title: "Client Requisition Management",
        description:
          "Staffing firms receive hiring requirements from clients for open positions. DigiCRM AI includes Requisitions as a dedicated workspace object, allowing teams to maintain and track client hiring requirements. The Requisition pipeline stage provides a structured starting point for each open position.",
      },
      {
        title: "Candidate Pipeline Management",
        description:
          "Recruiters need to maintain candidate records and monitor their progress through the recruitment process. DigiCRM AI includes Candidates as a dedicated workspace object and provides a configurable pipeline from Sourcing through Joined.",
      },
      {
        title: "Candidate Submissions",
        description:
          "Once suitable candidates are identified, their profiles may be submitted to clients for consideration. DigiCRM AI includes Submissions as a dedicated workspace object and Submitted as a separate pipeline stage.",
      },
      {
        title: "Interview Coordination",
        description:
          "Recruitment teams need to coordinate interviews between candidates and clients. DigiCRM AI includes Interviews as a dedicated workspace object, an Interview stage in its pipeline and an Interview Scheduling Agent.",
      },
      {
        title: "Offer Tracking",
        description:
          "Candidates who progress through interviews may reach the offer stage. DigiCRM AI includes Offers as a dedicated workspace object and Offer as a separate pipeline stage, providing visibility into candidates progressing through this part of recruitment.",
      },
      {
        title: "Placement Management",
        description:
          "A successful recruitment process results in a candidate joining the client organisation. DigiCRM AI includes Placements as a dedicated workspace object and Joined as a pipeline stage for tracking successful placements.",
      },
      {
        title: "Invoice Tracking",
        description:
          "Recruitment placements may involve invoicing associated with the staffing workflow. DigiCRM AI includes Invoices as a dedicated workspace object and Invoiced as the final stage of its configured recruitment pipeline.",
      },
      {
        title: "Recruitment Performance Reporting",
        description:
          "Staffing firms need visibility into recruitment timelines, placement performance and team productivity. DigiCRM AI provides four staffing-specific dashboard KPIs: Fill Rate, Time to Fill, Submission-to-Interview and Placement Margin.",
      },
    ],
  },
  {
    id: "recruitment-pipeline",
    type: "steps",
    eyebrow: "Staffing Recruitment Pipeline",
    title: "Seven Configured Stages from Requisition to Invoicing",
    description:
      "The staffing workspace comes with a configured recruitment pipeline. Teams can rename, reorder or add stages through workspace settings to align the process with their recruitment operations.",
    items: [
      {
        title: "Requisition",
        description:
          "Record a client's hiring requirement and begin tracking the open position.",
      },
      {
        title: "Sourcing",
        description:
          "Track the sourcing stage as recruiters work on identifying candidates.",
      },
      {
        title: "Submitted",
        description:
          "Monitor candidates whose profiles have been submitted for consideration.",
      },
      {
        title: "Interview",
        description:
          "Track candidates progressing through the interview stage.",
      },
      {
        title: "Offer",
        description:
          "Monitor candidates who have reached the offer stage.",
      },
      {
        title: "Joined",
        description:
          "Record candidates who have joined following the recruitment process.",
      },
      {
        title: "Invoiced",
        description:
          "Track the invoicing stage associated with the placement workflow.",
      },
    ],
    paragraphs: [
      "The configurable pipeline allows staffing firms to adapt the recruitment process to their internal stages and operating requirements. Teams can rename, reorder or add stages through workspace settings rather than relying on one fixed sequence.",
    ],
  },
  {
    id: "workspace-objects",
    type: "features",
    eyebrow: "Staffing CRM Workspace",
    title: "Eight Dedicated Workspace Objects",
    description:
      "The Staffing CRM workspace includes eight primary objects that organise client relationships, recruitment requirements and candidate progress.",
    items: [
      {
        title: "Clients",
        description:
          "Maintain records of organisations that engage the staffing firm for recruitment requirements.",
      },
      {
        title: "Requisitions",
        description: "Track client hiring requirements and open positions.",
      },
      {
        title: "Candidates",
        description: "Maintain candidate records within the recruitment workspace.",
      },
      {
        title: "Submissions",
        description:
          "Track candidate profiles submitted during the recruitment process.",
      },
      {
        title: "Interviews",
        description:
          "Maintain records associated with candidate interviews.",
      },
      {
        title: "Offers",
        description: "Track candidates progressing through the offer stage.",
      },
      {
        title: "Placements",
        description: "Maintain records of successful placements.",
      },
      {
        title: "Invoices",
        description: "Track invoices associated with the staffing workflow.",
      },
    ],
    paragraphs: [
      "These connected objects provide a structured view of recruitment activity, from client requirements to candidate placement and invoicing.",
    ],
  },
  {
    id: "client-requisition-management",
    type: "features",
    eyebrow: "Client and Requisition Management",
    title: "Organise Client Relationships and Open Hiring Requirements",
    description:
      "Staffing firms work with multiple organisations, each of which may have several open positions and recruitment requirements. Managing client and requisition records together helps teams maintain visibility into the hiring work they are handling.",
    items: [
      {
        title: "Client Records",
        description:
          "The Clients object maintains records of organisations that engage the staffing firm for recruitment requirements. It provides a dedicated place for client-related information within the staffing workspace.",
      },
      {
        title: "Requisition Records",
        description:
          "The Requisitions object tracks client hiring requirements and open positions. This allows recruiters and account managers to organise the positions they are working to fill.",
      },
      {
        title: "Requisition Pipeline Stage",
        description:
          "Requisition is the first stage in the configured staffing pipeline. It provides a structured starting point for tracking a client's hiring requirement before candidate sourcing begins.",
      },
    ],
  },
  {
    id: "candidate-management",
    type: "features",
    eyebrow: "Candidate Management",
    title: "Maintain Candidate Records and Track Recruitment Progress",
    description:
      "Candidate information is central to recruitment operations. Staffing firms need to maintain candidate records and track how candidates progress against client hiring requirements.",
    items: [
      {
        title: "Candidate Records",
        description:
          "The Candidates object provides a dedicated place for maintaining candidate records within the recruitment workspace.",
      },
      {
        title: "Candidate Sourcing",
        description:
          "The Sourcing stage tracks the process through which recruiters work on identifying candidates for open client requirements.",
      },
      {
        title: "Candidate Deduplication",
        description:
          "DigiCRM AI supports candidate record deduplication using email addresses and phone numbers at intake. This helps identify duplicate candidate records based on these two fields when candidate information enters the workspace.",
      },
    ],
    paragraphs: [
      "The stated deduplication mechanism is based on email and phone. It should not be treated as confirmation of broader identity matching, resume similarity detection or duplicate detection across every possible candidate attribute.",
    ],
  },
  {
    id: "candidate-submissions",
    type: "features",
    eyebrow: "Candidate Submission Management",
    title: "Track Candidate Profiles Submitted to Clients",
    description:
      "After sourcing candidates, recruiters submit suitable profiles to clients for consideration. Tracking submissions helps staffing teams understand which candidates have progressed beyond sourcing.",
    items: [
      {
        title: "Submissions Workspace Object",
        description:
          "The Submissions object provides a dedicated place for tracking candidate profiles submitted during the recruitment process.",
      },
      {
        title: "Submitted Pipeline Stage",
        description:
          "Submitted is a separate stage in the configured recruitment pipeline. It helps teams monitor candidates whose profiles have been submitted for consideration.",
      },
    ],
  },
  {
    id: "interview-management",
    type: "features",
    eyebrow: "Interview Management and Scheduling",
    title: "Coordinate Candidate Interviews with a Dedicated AI Agent",
    description:
      "Interview coordination is an important stage between candidate submission and subsequent hiring decisions. Staffing teams need to manage interview-related records and coordinate the process with candidates and clients.",
    items: [
      {
        title: "Interview Records",
        description:
          "The Interviews object provides a dedicated place for maintaining records associated with candidate interviews.",
      },
      {
        title: "Interview Pipeline Stage",
        description:
          "The Interview stage tracks candidates progressing through the interview process.",
      },
      {
        title: "Interview Scheduling Agent",
        description:
          "The Interview Scheduling Agent is an AI agent included in the Staffing industry pack. It supports the interview coordination stage of recruitment and helps staffing teams manage the process between candidate submission and subsequent hiring stages.",
      },
    ],
    paragraphs: [
      "The specific scheduling rules, calendar connections, communication channels and booking actions depend on the configured setup.",
    ],
  },
  {
    id: "candidate-match-agent",
    type: "features",
    eyebrow: "AI-Powered Candidate Matching",
    title: "Candidate Match Agent for Recruitment Workflows",
    description:
      "DigiCRM AI includes the Candidate Match Agent as one of two AI agents in its Staffing industry pack.",
    items: [
      {
        title: "Candidate Matching Support",
        description:
          "The Candidate Match Agent supports candidate matching within the staffing workflow. It is designed for recruitment teams managing candidate pipelines against client hiring requirements.",
      },
      {
        title: "Recruitment Pipeline Support",
        description:
          "Candidate matching is relevant to recruitment operations, particularly when multiple requisitions and candidate records are being managed simultaneously. The agent is included as a staffing-specific capability.",
      },
    ],
    paragraphs: [
      "The exact matching criteria, data inputs and actions depend on the configured implementation. The agent should not automatically be interpreted as guaranteeing candidate suitability or making final hiring decisions.",
    ],
  },
  {
    id: "offer-management",
    type: "text",
    eyebrow: "Offer Management",
    title: "Track Candidates Progressing Through the Offer Stage",
    description:
      "After interviews, candidates may progress to the offer stage as part of the recruitment process.",
    paragraphs: [
      "DigiCRM AI includes Offers as a dedicated workspace object for tracking candidates progressing through the offer stage.",
      "The configured recruitment pipeline also includes Offer as a separate stage, providing visibility into this part of the candidate journey.",
      "This allows staffing teams to distinguish candidates who have reached the offer stage from those still being sourced, submitted or interviewed.",
    ],
  },
  {
    id: "placement-management",
    type: "features",
    eyebrow: "Placement Management",
    title: "Track Successful Candidate Joining and Placements",
    description:
      "A successful recruitment process progresses towards the candidate joining the client organisation. Staffing firms need to maintain placement records and track the outcome of their hiring requirements.",
    items: [
      {
        title: "Placement Records",
        description:
          "The Placements object provides a dedicated place for maintaining records of successful placements.",
      },
      {
        title: "Joined Pipeline Stage",
        description:
          "Joined is the pipeline stage used to record candidates who have joined following the recruitment process.",
      },
      {
        title: "Placement Performance",
        description:
          "Placement-related performance is reflected in staffing dashboard reporting, including Fill Rate and Placement Margin.",
      },
    ],
  },
  {
    id: "invoice-management",
    type: "text",
    eyebrow: "Recruitment Invoicing",
    title: "Track Invoices Associated with the Staffing Workflow",
    description:
      "Invoicing is part of the recruitment workflow associated with successful placements.",
    paragraphs: [
      "DigiCRM AI includes Invoices as one of the eight primary Staffing workspace objects. This provides a dedicated place for tracking invoices associated with the staffing workflow.",
      "Invoiced is also the final stage in the configured recruitment pipeline. It allows staffing teams to track the invoicing stage associated with a placement.",
      "The presence of an invoice object does not by itself establish automated invoice generation, payment collection or bank reconciliation.",
    ],
  },
  {
    id: "candidate-deduplication",
    type: "features",
    eyebrow: "Candidate Record Quality",
    title: "Identify Duplicate Candidate Records at Intake",
    description:
      "Candidate data is an important part of recruitment operations. Staffing firms may receive candidate details through multiple intake channels, which can result in duplicate records.",
    items: [
      {
        title: "Email-Based Deduplication",
        description:
          "DigiCRM AI supports candidate record deduplication using email addresses at intake. This helps identify duplicate candidate records based on email information.",
      },
      {
        title: "Phone-Based Deduplication",
        description:
          "Candidate record deduplication also uses phone numbers at intake, providing a second stated field for identifying duplicate records.",
      },
    ],
    paragraphs: [
      "The stated deduplication mechanism is based on email and phone. It should not be treated as confirmation of broader identity matching, resume similarity detection or duplicate detection across every possible candidate attribute.",
    ],
  },
  {
    id: "recruitment-dashboard",
    type: "features",
    eyebrow: "Staffing CRM Dashboard and KPIs",
    title: "Four Recruitment KPIs for Staffing Performance",
    description:
      "Staffing firms need visibility into recruitment performance across open requisitions, candidate submissions and completed placements. DigiCRM AI provides staffing-specific dashboard KPIs and reporting for reviewing stage timing, revenue and team performance.",
    items: [
      {
        title: "Fill Rate",
        description:
          "Measures recruitment performance in filling client requirements. It helps staffing firms review how effectively they are filling open positions and delivering against client requisitions.",
      },
      {
        title: "Time to Fill",
        description:
          "Measures the time taken to fill a hiring requirement. This KPI helps recruitment teams review hiring timelines and understand how long requisitions take to progress towards a successful placement.",
      },
      {
        title: "Submission-to-Interview",
        description:
          "Measures progression from candidate submission to the interview stage. It helps staffing teams review how submitted candidate profiles progress through the recruitment process.",
      },
      {
        title: "Placement Margin",
        description:
          "Measures the margin associated with recruitment placements. It provides visibility into placement-related financial performance.",
      },
    ],
    paragraphs: [
      "These indicators help delivery heads, recruiters and account managers review recruitment progress and identify areas that may require operational attention.",
      "The exact calculation methods and reporting inputs depend on workspace configuration.",
    ],
  },
  {
    id: "client-portal",
    type: "features",
    eyebrow: "Client Portal for Staffing Operations",
    title: "Bring Documents, Approvals, Invoices and Payments Together",
    description:
      "DigiCRM AI includes a client portal that brings important business documents and financial records into one place.",
    items: [
      {
        title: "Documents",
        description:
          "Supports document-related records and interactions as part of the client relationship and staffing workflow.",
      },
      {
        title: "Approvals",
        description:
          "Supports approval-related records and interactions.",
      },
      {
        title: "Invoices",
        description:
          "Provides access to invoice-related information as part of the client workflow.",
      },
      {
        title: "Payments",
        description:
          "Supports payment-related records and interactions.",
      },
    ],
    paragraphs: [
      "This provides a shared place for managing these records as part of the client relationship and staffing workflow. The presence of payment records does not, by itself, establish automated payment processing or bank reconciliation.",
    ],
  },
  {
    id: "user-groups",
    type: "features",
    eyebrow: "Who Can Use It",
    title: "Who Can Use a Staffing CRM?",
    description:
      "The Staffing industry pack is designed for three primary roles within staffing and recruitment organisations.",
    items: [
      {
        title: "Delivery Heads",
        description:
          "Delivery heads monitor recruitment delivery, placement progress and team performance. The staffing dashboard provides visibility into recruitment timelines, fill rates, placement margins and team productivity.",
      },
      {
        title: "Recruiters",
        description:
          "Recruiters manage candidate records, submissions, interviews and offers. The Candidates, Submissions, Interviews and Offers objects provide dedicated places for organising these activities. The Candidate Match Agent and Interview Scheduling Agent support configured recruitment workflows.",
      },
      {
        title: "Account Managers",
        description:
          "Account managers manage client relationships and track requisitions and placement activity. The Clients and Requisitions objects help organise client requirements, while the recruitment pipeline provides visibility into progress towards successful placements and invoicing.",
      },
    ],
    paragraphs: [
      "The workspace brings these roles into a connected recruitment process, with shared visibility into relevant client, candidate and placement records.",
    ],
  },
  {
    id: "configurable-workflows",
    type: "text",
    eyebrow: "Configurable Staffing Workflows",
    title: "Adapt the Recruitment Pipeline to Your Organisation",
    description:
      "The Staffing industry pack comes with recruitment stages configured for staffing operations.",
    paragraphs: [
      "Teams can rename, reorder or add stages through workspace settings. This allows organisations to adapt the pipeline to their recruitment process without relying on one fixed sequence.",
      "The configurable pipeline can accommodate different internal recruitment stages and operating requirements while maintaining a structured view of client requisitions, candidate progress, placements and invoicing.",
    ],
  },
  {
    id: "platform-products",
    type: "features",
    eyebrow: "Connected DigiCRM AI Platform",
    title: "How the Full DigiCRM AI Platform Supports Staffing Firms",
    description:
      "Every industry pack inherits the wider DigiCRM AI platform. Staffing firms can therefore use the broader product ecosystem alongside their industry-specific workspace.",
    items: [
      {
        title: "DigiCRM",
        description:
          "Core CRM for managing business relationships and records.",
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
        description: "Customer support and SLA management.",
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
      "The availability of these platform products does not mean every integration or workflow is automatically configured for every staffing organisation. Specific connections and automation depend on implementation.",
    ],
  },
  {
    id: "benefits",
    type: "benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Staffing and Recruitment Firms",
    description:
      "Bring client requisitions, candidate records, submissions, interviews, offers, placements and invoices into one staffing workspace.",
    items: [
      {
        title: "Centralised client records",
        description:
          "Maintain records of organisations that engage the staffing firm.",
      },
      {
        title: "Requisition management",
        description:
          "Track client hiring requirements and open positions.",
      },
      {
        title: "Candidate management",
        description:
          "Maintain candidate records within the recruitment workspace.",
      },
      {
        title: "Candidate pipeline tracking",
        description:
          "Monitor candidates through sourcing, submission, interview, offer and joining stages.",
      },
      {
        title: "Candidate submissions",
        description:
          "Track candidate profiles submitted for client consideration.",
      },
      {
        title: "Interview management",
        description:
          "Maintain interview records and track interview-stage progress.",
      },
      {
        title: "Interview scheduling support",
        description:
          "Use the Interview Scheduling Agent for configured interview coordination workflows.",
      },
      {
        title: "Candidate matching support",
        description:
          "Use the Candidate Match Agent for configured candidate matching workflows.",
      },
      {
        title: "Offer tracking",
        description:
          "Monitor candidates progressing through the offer stage.",
      },
      {
        title: "Placement management",
        description:
          "Maintain records of successful placements and candidate joining.",
      },
      {
        title: "Recruitment invoicing",
        description:
          "Track invoices associated with the staffing workflow.",
      },
      {
        title: "Candidate deduplication",
        description:
          "Identify duplicate candidate records using email addresses and phone numbers at intake.",
      },
      {
        title: "Fill Rate reporting",
        description:
          "Review recruitment performance in filling client requirements.",
      },
      {
        title: "Time to Fill reporting",
        description:
          "Monitor the time taken to fill hiring requirements.",
      },
      {
        title: "Submission-to-Interview reporting",
        description:
          "Review how submitted candidate profiles progress to interviews.",
      },
      {
        title: "Placement Margin reporting",
        description:
          "Monitor margin associated with recruitment placements.",
      },
      {
        title: "Team performance visibility",
        description:
          "Review recruitment progress, stage timing and team performance.",
      },
      {
        title: "Configurable recruitment pipeline",
        description:
          "Rename, reorder or add stages to match internal recruitment processes.",
      },
      {
        title: "Client portal",
        description:
          "Bring documents, approvals, invoices and payments together in one place.",
      },
      {
        title: "Connected platform capabilities",
        description:
          "Use the wider DigiCRM AI product suite alongside the Staffing industry pack.",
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
        question: "What is a Staffing CRM?",
        answer:
          "A Staffing CRM is a customer relationship and recruitment management system used by staffing firms to manage client requisitions, candidate pipelines, submissions, interviews, offers and placements.",
      },
      {
        question: "What is DigiCRM AI Staffing CRM?",
        answer:
          "DigiCRM AI Staffing CRM is an industry-specific workspace designed for staffing and recruitment firms. It provides a configurable recruitment pipeline, candidate and client records, placement tracking, AI agents and recruitment performance dashboards.",
      },
      {
        question: "What recruitment stages are available in DigiCRM AI?",
        answer:
          "The configured staffing pipeline includes Requisition, Sourcing, Submitted, Interview, Offer, Joined and Invoiced. Teams can rename, reorder or add stages through workspace settings.",
      },
      {
        question: "Can staffing firms customise the recruitment pipeline?",
        answer:
          "Yes. The staffing pipeline is editable per workspace. Teams can rename existing stages, change their order or add new stages to match their recruitment process.",
      },
      {
        question: "Can DigiCRM AI manage client hiring requisitions?",
        answer:
          "Yes. Requisitions are a dedicated workspace object, allowing staffing teams to maintain and track client hiring requirements.",
      },
      {
        question: "Can recruiters manage candidate records in DigiCRM AI?",
        answer:
          "Yes. Candidates are a dedicated workspace object. Recruiters can manage candidate records alongside submissions, interviews, offers and placements.",
      },
      {
        question: "Does DigiCRM AI support candidate deduplication?",
        answer:
          "Yes. Candidate records are deduplicated using email addresses and phone numbers at intake.",
      },
      {
        question: "What is the Candidate Match Agent?",
        answer:
          "The Candidate Match Agent is an AI agent included in the Staffing industry pack to support candidate matching within the recruitment workflow. Its exact matching criteria and actions depend on the configured implementation.",
      },
      {
        question: "Does DigiCRM AI include an interview scheduling agent?",
        answer:
          "Yes. The Staffing industry pack includes an Interview Scheduling Agent. Its specific scheduling rules, calendar connections and communication methods depend on the configured setup.",
      },
      {
        question: "Can recruiters track candidate submissions?",
        answer:
          "Yes. Submissions are included as a dedicated workspace object, and Submitted is a configured stage in the staffing recruitment pipeline.",
      },
      {
        question: "Can DigiCRM AI track interviews and job offers?",
        answer:
          "Yes. Interviews and Offers are separate workspace objects. The configured pipeline also includes Interview and Offer stages for monitoring candidate progress.",
      },
      {
        question: "Can staffing firms track successful placements?",
        answer:
          "Yes. Placements are included as a dedicated workspace object, and Joined is a stage in the configured recruitment pipeline.",
      },
      {
        question: "Does DigiCRM AI support recruitment invoicing?",
        answer:
          "Yes. Invoices are included as a staffing workspace object, and Invoiced is the final stage in the configured recruitment pipeline.",
      },
      {
        question: "Which recruitment KPIs are available?",
        answer:
          "The Staffing dashboard includes Fill Rate, Time to Fill, Submission-to-Interview and Placement Margin.",
      },
      {
        question: "Can staffing managers monitor team performance?",
        answer:
          "Yes. The platform provides reports and dashboards covering stage timing, revenue and team performance. Staffing-specific KPIs provide additional visibility into recruitment and placement activity.",
      },
      {
        question: "Does DigiCRM AI provide a client portal?",
        answer:
          "Yes. The client portal supports documents, approvals, invoices and payments in one place.",
      },
      {
        question: "Who should use DigiCRM AI Staffing CRM?",
        answer:
          "The Staffing industry pack is built for delivery heads, recruiters and account managers in staffing and recruitment firms.",
      },
      {
        question: "Can staffing firms use other DigiCRM AI products with the Staffing pack?",
        answer:
          "Yes. Every industry pack inherits the wider platform, including DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
      {
        question: "Does the Staffing CRM support different recruitment processes?",
        answer:
          "Yes. The pipeline can be customised for each workspace by renaming, reordering or adding stages. This allows staffing teams to adapt the configured workflow to their operations.",
      },
      {
        question: "What makes DigiCRM AI useful for recruitment firms?",
        answer:
          "DigiCRM AI brings client requisitions, candidate records, submissions, interviews, offers, placements and invoices into one staffing workspace. Its candidate matching and interview scheduling agents, configurable pipeline and recruitment dashboards provide additional support for managing staffing operations.",
      },
    ],
  },
];

export default function StaffingContent() {
  return <ProductContentRenderer sections={sections} />;
}
