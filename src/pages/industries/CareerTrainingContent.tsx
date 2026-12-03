
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "career-training-overview",
    eyebrow: "Education",
    title:
      "Career & Training CRM: Manage Skill Development, Certifications and Placements",
    paragraphs: [
      "A Career & Training CRM helps skilling companies, vocational training institutes and certification providers manage learner enquiries, training programmes, cohorts, assessments, certifications and placement outcomes. It brings learner acquisition and training operations into a structured workspace, allowing teams to track progress from the first enquiry through enrolment, training completion and placement.",
      "DigiCRM AI offers an industry-specific Career & Training CRM designed for organisations that manage placement-linked programmes, professional training and skill development initiatives. It connects the sales pipeline with learner records, employer partnerships, cohort management and outcome reporting.",
      "The platform provides a configured learner journey, dedicated workspace objects, AI agents and performance dashboards. Its reporting capabilities include enrolment rate, completion rate, placement rate and average package, helping organisations monitor both training progress and employment outcomes.",
    ],
  },
  {
    type: "text",
    id: "what-is-career-training-crm",
    eyebrow: "Industry Overview",
    title: "What Is a Career & Training CRM?",
    paragraphs: [
      "A Career & Training CRM (Customer Relationship Management) is software designed to help skill development organisations, career training providers and certification institutes manage prospective learners, training programmes, cohorts, assessments, employers and placements.",
      "Unlike a conventional sales CRM, a Career & Training CRM needs to track activities beyond learner acquisition. Organisations must also monitor whether learners enrol, participate in training, complete assessments, receive certifications and progress towards employment opportunities.",
      "A dedicated CRM brings these activities into a common operational workspace.",
    ],
  },
  {
    type: "features",
    id: "career-training-functions",
    eyebrow: "Core Functions",
    title: "Key Functions of a Career & Training CRM",
    items: [
      {
        title: "Prospective Learner Enquiries",
        description: "Manage prospective learner enquiries.",
      },
      {
        title: "Counselling and Enrolment",
        description: "Track counselling and enrolment.",
      },
      {
        title: "Training Programmes and Cohorts",
        description: "Organise training programmes and cohorts.",
      },
      {
        title: "Trainer and Learner Records",
        description: "Maintain trainer and learner records.",
      },
      {
        title: "Assessments and Certification",
        description: "Track assessments and certification stages.",
      },
      {
        title: "Employer Information",
        description: "Manage employer-related information.",
      },
      {
        title: "Placement Outcomes",
        description: "Record placement outcomes.",
      },
      {
        title: "Enrolment and Completion Reporting",
        description: "Monitor enrolment and completion rates.",
      },
      {
        title: "Placement Performance",
        description: "Review placement performance and average packages.",
      },
      {
        title: "Learner and Placement Follow-ups",
        description:
          "Coordinate learner follow-ups and placement-related workflows.",
      },
    ],
  },
  {
    type: "benefits",
    id: "why-career-training-needs-crm",
    eyebrow: "Why DigiCRM AI",
    title: "Why Career & Training Organisations Need a Dedicated CRM",
    description:
      "Career training and skill development providers manage several connected processes. They acquire learners, conduct counselling, assess eligibility or readiness, organise training cohorts and monitor progress towards certification and employment. At the same time, placement teams work with employer-related information and placement records. A Career & Training CRM connects these activities.",
    items: [
      {
        title: "Centralised Learner Enquiry Management",
        description:
          "Training providers receive enquiries from people interested in different courses, certifications and career development programmes. A centralised CRM helps maintain lead records and track their movement through counselling and enrolment. Teams can monitor the status of prospective learners and organise their admission-related activities within a common pipeline.",
      },
      {
        title: "Training Programme and Cohort Management",
        description:
          "Training organisations often deliver programmes through structured cohorts. Each cohort may have its own learners, trainers, assessments and completion timelines. DigiCRM AI includes Programs, Cohorts, Learners and Trainers as workspace objects. This provides a structured foundation for maintaining programme and cohort-related records.",
      },
      {
        title: "Assessment and Certification Tracking",
        description:
          "Assessments help training providers monitor learner progress and readiness for programme completion. Certification is another important milestone in the learner lifecycle. The Career & Training pipeline includes separate Assessment and Certified stages. Assessments are also maintained as a dedicated workspace object, helping organisations organise these activities.",
      },
      {
        title: "Employer and Placement Management",
        description:
          "For placement-linked programmes, employment outcomes are an important measure of programme performance. Training providers need to maintain employer information and track learners who progress towards placement. DigiCRM AI includes Employers and Placements as workspace objects, along with a dedicated Placed pipeline stage. This helps organisations connect learner progress with placement-related records.",
      },
      {
        title: "Completion and Placement Reporting",
        description:
          "Training organisations need to measure more than the number of learners enrolled. Completion and placement outcomes provide a broader view of programme performance. DigiCRM AI includes Completion Rate and Placement Rate as dashboard KPIs. Its placement and completion reporting is built into the Career & Training industry pack.",
      },
    ],
  },
  {
    type: "steps",
    id: "career-training-pipeline",
    eyebrow: "Learner Lifecycle",
    title: "Industry-Specific Career & Training Pipeline",
    description:
      "The Career & Training CRM includes a configured pipeline that follows the learner journey from initial enquiry to placement.",
    items: [
      {
        title: "Enquiry",
        description:
          "Records a prospective learner's initial interest.",
      },
      {
        title: "Counselled",
        description:
          "Tracks learners who have progressed through counselling.",
      },
      {
        title: "Assessment",
        description:
          "Identifies learners at the assessment stage.",
      },
      {
        title: "Enrolled",
        description:
          "Tracks learners who have completed the enrolment stage.",
      },
      {
        title: "In Training",
        description:
          "Records learners currently undergoing training.",
      },
      {
        title: "Certified",
        description:
          "Identifies learners who have reached certification.",
      },
      {
        title: "Placed",
        description:
          "Tracks learners who have reached the placement stage.",
      },
    ],
  },
  {
    type: "text",
    id: "career-training-pipeline-customisation",
    eyebrow: "Workspace Configuration",
    title: "Customising the Career & Training Pipeline",
    paragraphs: [
      "The pipeline is configured for Career & Training operations but remains editable at the workspace level. Organisations can rename stages, reorder them or add new stages through settings to reflect their own processes.",
    ],
  },
  {
    type: "features",
    id: "career-training-workspace-objects",
    eyebrow: "Workspace Structure",
    title: "Career & Training CRM Workspace Objects",
    description:
      "The industry pack includes nine workspace objects that help organisations manage learner and employer-related information.",
    items: [
      {
        title: "Leads",
        description: "Manage prospective learner enquiries.",
      },
      {
        title: "Learners",
        description: "Maintain learner-related records.",
      },
      {
        title: "Programs",
        description: "Organise training and certification programmes.",
      },
      {
        title: "Cohorts",
        description: "Manage cohort-related information.",
      },
      {
        title: "Trainers",
        description: "Maintain trainer records.",
      },
      {
        title: "Assessments",
        description: "Organise assessment-related information.",
      },
      {
        title: "Placements",
        description: "Maintain placement-related records.",
      },
      {
        title: "Employers",
        description: "Manage employer information.",
      },
      {
        title: "Payments",
        description: "Maintain payment-related records.",
      },
    ],
  },
  {
    type: "features",
    id: "career-training-dashboard-kpis",
    eyebrow: "Reports & Analytics",
    title: "Career & Training Dashboard and KPIs",
    description:
      "DigiCRM AI includes reports and dashboards covering stage timing, revenue and team performance. The Career & Training industry pack highlights four specific KPIs.",
    items: [
      {
        title: "Enrolment Rate",
        description:
          "Tracks the proportion of prospective learners who progress to enrolment.",
      },
      {
        title: "Completion Rate",
        description:
          "Measures learner completion performance across training programmes.",
      },
      {
        title: "Placement Rate",
        description: "Tracks placement outcomes among learners.",
      },
      {
        title: "Average Package",
        description:
          "Provides visibility into the average package associated with placement outcomes.",
      },
    ],
  },
  {
    type: "text",
    id: "career-training-outcome-reporting",
    eyebrow: "Outcome Reporting",
    title: "Placement and Completion Reporting",
    paragraphs: [
      "Placement and completion reporting is built into the Career & Training industry pack. This allows organisations to review two important outcomes of their training programmes.",
      "Completion reporting helps monitor how learners progress through training and reach completion.",
      "Placement reporting helps track placement-related outcomes and evaluate the employment performance of training programmes.",
      "Together, these reporting capabilities provide a view of the learner journey beyond enrolment.",
    ],
  },
  {
    type: "features",
    id: "career-training-ai-agents",
    eyebrow: "DigiAI",
    title: "AI Agents for Career & Training",
    description:
      "DigiCRM AI includes two AI agents specifically listed in its Career & Training industry pack: the Cohort Nudge Agent and the Placement Match Agent.",
    items: [
      {
        title: "Cohort Nudge Agent",
        description:
          "The Cohort Nudge Agent supports cohort-related follow-up activities. Training programmes involve multiple learners progressing through structured cohorts. Maintaining engagement and keeping learners informed about relevant programme activities can require regular follow-ups. The Cohort Nudge Agent is designed to support these cohort-related workflows. Its exact triggers, communication channels and actions depend on the configured workflow.",
      },
      {
        title: "Placement Match Agent",
        description:
          "The Placement Match Agent supports placement-related matching workflows. Career training providers need to connect learner records with employer and placement information. A dedicated placement agent provides support for this part of the learner journey. The specific matching criteria, learner eligibility rules, employer requirements and decision process depend on the organisation's configuration. The agent should not be interpreted as a guarantee of placement or an autonomous recruitment decision-maker.",
      },
      {
        title: "AI Agents and Approved Organisational Knowledge",
        description:
          "The wider DigiCRM AI platform includes agents that answer from approved organisational policies and update records within configured permissions. For Career & Training organisations, this provides a framework for handling relevant information through approved knowledge and configured workflows. The exact scope of responses and record updates depends on the information and permissions made available to the agents.",
      },
    ],
  },
  {
    type: "features",
    id: "career-training-client-portal",
    eyebrow: "DigiPortal",
    title: "Client Portal for Career & Training Organisations",
    description:
      "DigiCRM AI includes a client portal with four core capabilities. For training providers, the portal can support structured interactions around relevant documents, approvals, invoices and payments. Its configuration depends on the organisation's operational requirements.",
    items: [
      {
        title: "Documents",
        description: "Document-related interactions and records.",
      },
      {
        title: "Approvals",
        description: "Approval-related activities.",
      },
      {
        title: "Invoices",
        description: "Invoice information and access.",
      },
      {
        title: "Payments",
        description: "Payment-related information and interactions.",
      },
    ],
  },
  {
    type: "features",
    id: "career-training-platform-products",
    eyebrow: "DigiCRM AI Platform",
    title:
      "How the Full DigiCRM AI Platform Fits into Career & Training Operations",
    description:
      "Every industry pack inherits the wider DigiCRM AI platform. This connects the Career & Training workspace with products covering CRM, marketing, sales, customer service, AI agents, workflow automation, verification and portals.",
    items: [
      {
        title: "DigiCRM",
        description:
          "Core CRM for managing learner leads and the enrolment pipeline.",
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
        description:
          "Customer support and service workflows with SLA management.",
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
      {
        title: "Platform Configuration",
        description:
          "These products provide a broader operational environment for career training businesses. The exact features and integrations available depend on the products and workflows configured for the organisation.",
      },
    ],
  },
  {
    type: "features",
    id: "career-training-user-groups",
    eyebrow: "Who It's Built For",
    title: "Who Can Use a Career & Training CRM?",
    description:
      "DigiCRM AI's Career & Training industry pack identifies three primary user groups.",
    items: [
      {
        title: "Program Heads",
        description:
          "Program heads oversee training programmes and learner progress. They can use the workspace to review enrolment, completion and placement performance across programmes.",
      },
      {
        title: "Placement Teams",
        description:
          "Placement teams manage employer-related information and placement records. The Employers and Placements objects, Placed pipeline stage and Placement Rate KPI support their operational requirements.",
      },
      {
        title: "Trainers",
        description:
          "Trainers are included as a dedicated workspace object. The CRM also provides records for learners, cohorts, programmes and assessments, creating a structured environment for training-related operations.",
      },
    ],
  },
  {
    type: "features",
    id: "career-training-organisation-types",
    eyebrow: "Industry Applications",
    title:
      "Types of Organisations That Can Benefit from Career & Training CRM Software",
    description:
      "A Career & Training CRM can support organisations that manage structured learning programmes and measure outcomes through certification, completion and placement.",
    items: [
      {
        title: "Skill Development Institutes",
        description:
          "Skill development providers can use a CRM to manage learner enquiries, programme enrolments, training cohorts, assessments and placement-related records.",
      },
      {
        title: "Vocational Training Centres",
        description:
          "Vocational training organisations can organise learners, trainers, programmes and assessments while monitoring completion and employment outcomes.",
      },
      {
        title: "Professional Certification Providers",
        description:
          "Certification organisations can manage prospective learners, enrolments, assessment stages and certification records through a structured pipeline.",
      },
      {
        title: "Employability and Career Development Programmes",
        description:
          "Organisations offering employability training can track learners from counselling and assessment through training completion and placement.",
      },
      {
        title: "Placement-Linked Training Providers",
        description:
          "Training providers that work with employer partners can use employer and placement records to organise placement-related operations and monitor placement outcomes.",
      },
    ],
  },
  {
    type: "benefits",
    id: "career-training-benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Career & Training",
    description:
      "A dedicated Career & Training CRM helps organisations maintain visibility across learner acquisition, programme delivery and employment outcomes.",
    items: [
      {
        title: "Centralised Learner Management",
        description:
          "Maintain prospective learner and learner records in a common workspace.",
      },
      {
        title: "Structured Enrolment Tracking",
        description:
          "Monitor learners from enquiry and counselling through enrolment.",
      },
      {
        title: "Programme Organisation",
        description: "Maintain training programme and cohort records.",
      },
      {
        title: "Trainer Management",
        description:
          "Organise trainer-related information within the workspace.",
      },
      {
        title: "Assessment Tracking",
        description:
          "Maintain assessment-related records and monitor the assessment stage.",
      },
      {
        title: "Certification Visibility",
        description:
          "Track learners who progress to the Certified stage.",
      },
      {
        title: "Employer Management",
        description:
          "Maintain employer records alongside learner and placement information.",
      },
      {
        title: "Placement Tracking",
        description:
          "Organise placement records and monitor learners reaching the Placed stage.",
      },
      {
        title: "Completion Reporting",
        description:
          "Review learner completion outcomes through dedicated reporting.",
      },
      {
        title: "Placement Reporting",
        description:
          "Monitor employment outcomes through placement reporting and the Placement Rate KPI.",
      },
      {
        title: "Performance Measurement",
        description:
          "Track enrolment rate, completion rate, placement rate and average package.",
      },
      {
        title: "AI-Assisted Workflows",
        description:
          "Use the Cohort Nudge Agent and Placement Match Agent within configured workflows.",
      },
      {
        title: "Configurable Pipeline",
        description:
          "Rename, reorder or add stages to match the organisation's processes.",
      },
      {
        title: "Connected Platform Capabilities",
        description:
          "Use the wider DigiCRM AI product suite alongside the Career & Training workspace.",
      },
    ],
  },
  {
    type: "faq",
    id: "career-training-faqs",
    eyebrow: "FAQs",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What is a Career & Training CRM?",
        answer:
          "A Career & Training CRM is customer relationship management software designed for skill development, vocational training and certification providers. It helps manage learner enquiries, programmes, cohorts, trainers, assessments, certifications, employers and placements.",
      },
      {
        question: "What is DigiCRM AI's Career & Training CRM?",
        answer:
          "DigiCRM AI's Career & Training CRM is an industry-specific workspace for managing placement-linked training programmes. It connects learner enquiries and enrolments with training progress, certification, employer information and placement outcomes.",
      },
      {
        question:
          "What stages are included in the Career & Training CRM pipeline?",
        answer:
          "The default pipeline includes Enquiry, Counselled, Assessment, Enrolled, In Training, Certified and Placed. Organisations can rename, reorder or add stages through workspace settings.",
      },
      {
        question:
          "Can training organisations customise their CRM pipeline?",
        answer:
          "Yes. The Career & Training pipeline is editable at the workspace level. Organisations can rename existing stages, change their order or add stages to match their learner and training processes.",
      },
      {
        question: "Can DigiCRM AI manage learner records?",
        answer:
          "Yes. Learners are included as a dedicated workspace object. The platform also includes Leads, Programs, Cohorts, Trainers, Assessments, Placements, Employers and Payments.",
      },
      {
        question:
          "Can DigiCRM AI manage training programmes and cohorts?",
        answer:
          "Yes. Programs and Cohorts are included as separate workspace objects. These records provide a structured way to organise programme and cohort-related information.",
      },
      {
        question: "Does DigiCRM AI support assessment tracking?",
        answer:
          "Yes. Assessments are included as a workspace object, and Assessment is also a dedicated stage in the Career & Training pipeline.",
      },
      {
        question: "Can the CRM track certification progress?",
        answer:
          "Yes. Certified is a dedicated pipeline stage. This helps organisations identify learners who have reached the certification stage of their training journey.",
      },
      {
        question: "Does DigiCRM AI support placement management?",
        answer:
          "Yes. Placements and Employers are included as workspace objects, and Placed is a dedicated pipeline stage. The platform also includes a Placement Match Agent and placement reporting.",
      },
      {
        question: "What is the Placement Match Agent?",
        answer:
          "The Placement Match Agent is an AI agent included in the Career & Training industry pack to support placement-related matching workflows. The exact matching criteria and actions depend on the organisation's configured requirements.",
      },
      {
        question: "What is the Cohort Nudge Agent?",
        answer:
          "The Cohort Nudge Agent supports cohort-related follow-up workflows. Its triggers, communication channels and actions depend on the configured setup.",
      },
      {
        question:
          "Which KPIs are available in the Career & Training dashboard?",
        answer:
          "The four listed KPIs are Enrolment Rate, Completion Rate, Placement Rate and Average Package. These indicators help organisations review learner acquisition, training outcomes and employment performance.",
      },
      {
        question: "Can DigiCRM AI report on training completion?",
        answer:
          "Yes. Completion reporting is built into the Career & Training industry pack, and Completion Rate is one of its dashboard KPIs.",
      },
      {
        question: "Can DigiCRM AI report on placement outcomes?",
        answer:
          "Yes. Placement reporting is built into the industry pack. Placement Rate and Average Package are also included as dashboard KPIs.",
      },
      {
        question: "Can organisations manage employer information?",
        answer:
          "Yes. Employers are included as a dedicated workspace object. This allows organisations to maintain employer-related records alongside placement information.",
      },
      {
        question:
          "Who can use DigiCRM AI's Career & Training CRM?",
        answer:
          "The industry pack identifies Program Heads, Placement Teams and Trainers as its primary users.",
      },
      {
        question:
          "Does the Career & Training CRM support payment records?",
        answer:
          "Yes. Payments are included as a workspace object, and the client portal provides payment-related capabilities. This supports organising payment information but does not establish automatic payment processing or bank reconciliation.",
      },
      {
        question:
          "Does DigiCRM AI provide a client portal for training organisations?",
        answer:
          "Yes. The platform includes a client portal with Documents, Approvals, Invoices and Payments capabilities. The exact configuration depends on the organisation's requirements.",
      },
      {
        question:
          "Can the Career & Training CRM be connected with marketing and sales operations?",
        answer:
          "Yes. The industry pack inherits the wider DigiCRM AI platform, including DigiMarketing for campaigns, journeys and attribution, DigiSales for field and inside-sales execution, and DigiCRM for core CRM operations.",
      },
      {
        question:
          "Is DigiCRM AI suitable for placement-linked training programmes?",
        answer:
          "Yes. The Career & Training workspace is specifically designed around placement-linked programmes. It includes learner, programme, cohort, employer and placement records, along with placement and completion reporting.",
      },
    ],
  },
];

export default function CareerTrainingContent() {
  return <ProductContentRenderer sections={sections} />;
}
