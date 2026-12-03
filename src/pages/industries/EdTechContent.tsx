
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "edtech-overview",
    eyebrow: "Education Technology",
    title: "EdTech CRM: Manage Demo Classes, Student Enrolments, Payments and Renewals",
    paragraphs: [
      "An EdTech CRM helps online learning platforms, digital education companies and technology-enabled training providers manage the complete student acquisition and engagement journey. From the first course enquiry to demo class attendance, counselling, enrolment, payment and subscription renewal, a centralised CRM gives teams visibility into every stage of the student lifecycle.",
      "DigiCRM AI provides an EdTech CRM workspace designed around the way education technology businesses acquire and retain learners. It enables teams to track leads, schedule and monitor demo classes, manage counsellor interactions, record batch selections, follow enrolments and payments, and monitor subscription renewals. Its industry pipeline can be configured to match an organisation's admission and sales process.",
      "The platform also includes AI-powered lead intent scoring, which evaluates intent using activity and calls. This gives growth and counselling teams an additional way to understand prospective students and prioritise follow-ups.",
    ],
  },
  {
    type: "text",
    id: "what-is-edtech-crm",
    eyebrow: "Industry Overview",
    title: "What Is an EdTech CRM?",
    paragraphs: [
      "An EdTech CRM (Customer Relationship Management) system is a platform that helps education technology companies manage prospective learners, student information, course enquiries, demo classes, counselling interactions, enrolments, subscriptions and ongoing engagement.",
      "Unlike a general-purpose sales CRM, an EdTech-focused CRM organises the customer journey around education-specific activities. These can include capturing and managing student enquiries; tracking prospective learners from initial contact to demo class; monitoring demo bookings and attendance; managing counsellor calls and follow-ups; recording course and batch selections; tracking student enrolments and payments; monitoring subscription renewals; measuring engagement and lead intent; and reviewing counsellor productivity and revenue performance.",
      "For EdTech businesses offering online courses, learning subscriptions, test preparation, professional certification programmes or digital training, these processes help connect marketing, counselling, academic operations and revenue teams.",
    ],
  },
  {
    type: "benefits",
    id: "why-edtech-needs-crm",
    eyebrow: "Why DigiCRM AI",
    title: "Why EdTech Companies Need a Dedicated CRM",
    description:
      "EdTech companies often receive enquiries from multiple marketing channels and manage large volumes of prospective students. A learner may enquire about a course, attend a demonstration, speak with a counsellor, compare batches and eventually decide whether to enrol. An EdTech CRM brings these activities into a structured workspace.",
    items: [
      {
        title: "Centralised Student Lead Management",
        description:
          "A centralised lead management system gives teams a common place to track prospective learners and their interactions. Instead of maintaining separate records across departments, leads can be managed through a consistent pipeline. The workspace includes leads, students, courses, counsellors, batches, demo classes, enrolments, subscriptions, payments and engagement records.",
      },
      {
        title: "Demo Class Tracking",
        description:
          "Demo classes are an important part of the student acquisition process for many EdTech companies. An EdTech CRM tracks the movement of leads through demo booking and attendance stages. Teams can distinguish between students who have booked a demonstration, attended it or still require follow-up.",
      },
      {
        title: "Counsellor Follow-up Management",
        description:
          "Counsellors help prospective students understand available courses, batches and enrolment options. A structured pipeline makes it easier to identify which leads have been contacted, counselled or converted. Teams can also review revenue per counsellor and use stage-level reporting to understand sales performance.",
      },
      {
        title: "Student Enrolment and Payment Tracking",
        description:
          "Once a prospective learner decides to join a programme, the CRM can track the enrolment and payment stages. The workspace includes enrolment, subscription and payment records, allowing teams to organise these activities alongside the wider student journey.",
      },
      {
        title: "Subscription and Renewal Management",
        description:
          "For EdTech companies operating on subscription-based learning models, renewals are an important part of revenue and student retention. A dedicated renewal stage helps teams monitor learners who have reached the renewal point. The platform also includes a Renewal Agent to support renewal-related workflows.",
      },
      {
        title: "Engagement and Lead Intent Scoring",
        description:
          "DigiCRM AI includes AI-based lead intent scoring using activity and calls. This helps teams assess prospective learner interest and prioritise their sales and counselling efforts.",
      },
    ],
  },
  {
    type: "steps",
    id: "edtech-sales-pipeline",
    eyebrow: "Student Acquisition Lifecycle",
    title: "Industry-Specific EdTech Sales Pipeline",
    description:
      "The EdTech workspace comes with a configured pipeline that reflects the typical stages of student acquisition and subscription management.",
    items: [
      {
        title: "Lead",
        description: "Records a prospective student's initial enquiry.",
      },
      {
        title: "Contacted",
        description: "Tracks leads that have received an initial contact.",
      },
      {
        title: "Demo Booked",
        description:
          "Identifies prospective students who have booked a demo class.",
      },
      {
        title: "Demo Attended",
        description:
          "Tracks students who have attended the demonstration.",
      },
      {
        title: "Counselled",
        description:
          "Records leads that have progressed through counselling.",
      },
      {
        title: "Enrolled",
        description:
          "Tracks students who have completed the enrolment stage.",
      },
      {
        title: "Paid",
        description:
          "Identifies students who have reached the paid stage.",
      },
      {
        title: "Renewed",
        description:
          "Tracks students who have completed the renewal stage.",
      },
    ],
  },
  {
    type: "text",
    id: "edtech-pipeline-customisation",
    eyebrow: "Workspace Configuration",
    title: "Customising the EdTech Pipeline",
    paragraphs: [
      "The pipeline is configurable at the workspace level. Businesses can rename stages, change their order or add stages through settings to reflect their own admission, sales and renewal processes.",
    ],
  },
  {
    type: "features",
    id: "edtech-workspace-objects",
    eyebrow: "Workspace Structure",
    title: "Student and Workspace Record Management",
    description:
      "The EdTech workspace includes education-focused records that help teams organise information across the student lifecycle.",
    items: [
      {
        title: "Leads",
        description: "Manage prospective student enquiries.",
      },
      {
        title: "Students",
        description: "Maintain student-related records.",
      },
      {
        title: "Courses",
        description: "Organise course-related information.",
      },
      {
        title: "Counsellors",
        description:
          "Maintain counsellor records and support team-level tracking.",
      },
      {
        title: "Batches",
        description: "Organise batch-related information.",
      },
      {
        title: "Demo Classes",
        description: "Track demonstration class activity.",
      },
      {
        title: "Enrolments",
        description: "Maintain enrolment records.",
      },
      {
        title: "Subscriptions",
        description: "Track subscription-related records.",
      },
      {
        title: "Payments",
        description: "Maintain payment-related records.",
      },
      {
        title: "Engagement",
        description: "Organise learner engagement information.",
      },
    ],
  },
  {
    type: "features",
    id: "edtech-dashboard-kpis",
    eyebrow: "Reports & Analytics",
    title: "EdTech Performance Dashboard and KPIs",
    description:
      "DigiCRM AI includes reports and dashboards for reviewing stage timing, revenue and team performance. The EdTech workspace highlights four industry-specific KPIs.",
    items: [
      {
        title: "Demo Attendance",
        description:
          "Tracks attendance against demo class activity.",
      },
      {
        title: "Demo-to-Paid Conversion",
        description:
          "Measures the progression from demo participation to paid enrolment.",
      },
      {
        title: "Renewal Rate",
        description:
          "Tracks subscription renewal performance.",
      },
      {
        title: "Revenue per Counsellor",
        description:
          "Measures revenue associated with counsellor performance.",
      },
    ],
  },
  {
    type: "features",
    id: "edtech-ai-agents",
    eyebrow: "DigiAI",
    title: "AI Agents for EdTech",
    description:
      "DigiCRM AI includes two AI agents specifically listed in its EdTech industry pack: the Demo Reminder Agent and the Renewal Agent.",
    items: [
      {
        title: "Demo Reminder Agent",
        description:
          "The Demo Reminder Agent supports demo-related follow-up activities. Demo attendance is an important conversion indicator for EdTech businesses, and reminders can form part of the process for keeping prospective students informed about scheduled demonstrations. The exact reminder channels, timing and execution depend on the configured workflow and communication setup.",
      },
      {
        title: "Renewal Agent",
        description:
          "The Renewal Agent supports subscription renewal-related activities. For businesses that offer recurring learning subscriptions, renewal follow-ups can help teams keep track of students approaching the end of their subscription period. The agent operates within the platform's configured workflows and permissions.",
      },
      {
        title: "AI-Based Lead Intent Scoring",
        description:
          "DigiCRM AI supports lead intent scoring based on activity and calls. This provides an additional signal for understanding prospective student interest. Lead intent scoring can help teams distinguish between different levels of engagement and organise their follow-up priorities. It complements the regular CRM pipeline by adding an AI-based view of prospective learner activity.",
      },
    ],
  },
  {
    type: "features",
    id: "edtech-client-portal",
    eyebrow: "DigiPortal",
    title: "Client Portal for EdTech Businesses",
    description:
      "DigiCRM AI includes a client portal that brings key interactions into one place. The platform identifies the following portal capabilities.",
    items: [
      {
        title: "Documents",
        description: "A place for document-related interactions.",
      },
      {
        title: "Approvals",
        description: "A space for approval-related activities.",
      },
      {
        title: "Invoices",
        description: "Access to invoice-related information.",
      },
      {
        title: "Payments",
        description: "Access to payment-related information.",
      },
      {
        title: "EdTech Portal Interactions",
        description:
          "For EdTech organisations, a portal can support structured interactions with students and customers around relevant documents, approvals, invoices and payments. The exact portal configuration depends on the organisation's requirements.",
      },
    ],
  },
  {
    type: "features",
    id: "edtech-platform-products",
    eyebrow: "DigiCRM AI Platform",
    title: "How the Full DigiCRM AI Platform Fits into EdTech Operations",
    description:
      "Every industry pack inherits the wider DigiCRM AI platform. This connects the EdTech workspace with the platform's CRM, marketing, sales, service, AI, workflow, verification and portal products.",
    items: [
      {
        title: "DigiCRM",
        description:
          "Core CRM for managing leads and the student acquisition pipeline.",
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
          "The platform provides a broader operational environment around the EdTech CRM. The exact features available to a business depend on the products, integrations and workflows configured for its workspace.",
      },
    ],
  },
  {
    type: "features",
    id: "edtech-user-teams",
    eyebrow: "Who It's Built For",
    title: "Who Can Use an EdTech CRM?",
    description:
      "An EdTech CRM can support different teams involved in student acquisition, counselling, enrolment and ongoing engagement.",
    items: [
      {
        title: "Growth Teams",
        description:
          "Growth teams can manage prospective student leads and monitor movement through the acquisition pipeline. Demo attendance and demo-to-paid conversion provide visibility into important stages of the student journey.",
      },
      {
        title: "Student Counsellors",
        description:
          "Counsellors can use the pipeline to track prospective learners from initial contact through demo participation, counselling and enrolment. Revenue per counsellor also provides a team performance indicator.",
      },
      {
        title: "Academic Operations Teams",
        description:
          "Academic operations teams can work with course, batch, demo class, enrolment and student-related records within the configured workspace.",
      },
      {
        title: "EdTech Founders and Management",
        description:
          "Business leaders can use dashboards to review revenue, demo attendance, conversion and renewal performance. Stage timing and team performance reports provide additional operational visibility.",
      },
    ],
  },
  {
    type: "features",
    id: "edtech-business-types",
    eyebrow: "Industry Applications",
    title: "Types of EdTech Businesses That Can Benefit from CRM Software",
    description:
      "An education technology CRM can be useful across different digital learning business models.",
    items: [
      {
        title: "Online Learning Platforms",
        description:
          "Platforms offering online courses can use a CRM to manage enquiries, demo classes, course selection, enrolment and subscription renewals.",
      },
      {
        title: "Test Preparation Platforms",
        description:
          "Digital test preparation businesses can organise prospective students, counselling interactions, demo sessions, batch selection and paid enrolments.",
      },
      {
        title: "Professional Certification Providers",
        description:
          "Companies offering professional certification programmes can manage course enquiries, learner engagement, enrolments and subscription-related records.",
      },
      {
        title: "Skill Development Platforms",
        description:
          "Online skill development businesses can use CRM pipelines to track prospective learners from their first enquiry to programme enrolment and renewal.",
      },
      {
        title: "Subscription-Based Learning Companies",
        description:
          "Businesses offering recurring learning plans can use subscription and renewal records to organise the ongoing student relationship.",
      },
    ],
  },
  {
    type: "benefits",
    id: "edtech-benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for EdTech",
    description:
      "A structured EdTech CRM can improve visibility across the student acquisition and engagement process.",
    items: [
      {
        title: "Centralised Lead Tracking",
        description:
          "Manage prospective student records through a common workspace.",
      },
      {
        title: "Structured Demo Management",
        description:
          "Track demo bookings and attendance as distinct pipeline stages.",
      },
      {
        title: "Organised Counselling Workflows",
        description:
          "Follow prospective learners through contact and counselling stages.",
      },
      {
        title: "Enrolment Visibility",
        description:
          "Monitor the transition from lead to enrolled and paid student.",
      },
      {
        title: "Subscription Renewal Tracking",
        description:
          "Maintain renewal-related records and workflows.",
      },
      {
        title: "AI-Based Lead Intent Scoring",
        description:
          "Use activity and calls to assess prospective learner intent.",
      },
      {
        title: "Dedicated AI Agents",
        description:
          "Use the Demo Reminder Agent and Renewal Agent within configured workflows.",
      },
      {
        title: "Performance Reporting",
        description:
          "Review demo attendance, demo-to-paid conversion, renewal rate and revenue per counsellor.",
      },
      {
        title: "Configurable Pipeline",
        description:
          "Rename, reorder or add stages to match the organisation's processes.",
      },
      {
        title: "Connected Platform Capabilities",
        description:
          "Use the wider DigiCRM AI product suite alongside the EdTech industry workspace.",
      },
    ],
  },
  {
    type: "faq",
    id: "edtech-faqs",
    eyebrow: "FAQs",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What is an EdTech CRM?",
        answer:
          "An EdTech CRM is a customer relationship management platform designed for education technology businesses. It helps manage student enquiries, demo classes, counselling, courses, batches, enrolments, payments, subscriptions and renewals.",
      },
      {
        question: "What is DigiCRM AI's EdTech CRM?",
        answer:
          "DigiCRM AI's EdTech CRM is an industry-configured workspace for tracking prospective learners from their initial enquiry to demo class attendance, counselling, enrolment, payment and subscription renewal. It also includes AI-based lead intent scoring and dedicated demo reminder and renewal agents.",
      },
      {
        question: "What stages are included in the EdTech CRM pipeline?",
        answer:
          "The configured pipeline includes Lead, Contacted, Demo Booked, Demo Attended, Counselled, Enrolled, Paid and Renewed. Businesses can rename, reorder or add stages through workspace settings.",
      },
      {
        question: "Can an EdTech company customise its CRM pipeline?",
        answer:
          "Yes. The EdTech pipeline is editable at the workspace level. Businesses can rename existing stages, change their order or add stages according to their operational requirements.",
      },
      {
        question: "Can DigiCRM AI track demo classes?",
        answer:
          "Yes. Demo Classes are included as a workspace object, while Demo Booked and Demo Attended are separate stages in the EdTech pipeline. The dashboard also includes Demo Attendance as a KPI.",
      },
      {
        question: "Does DigiCRM AI support demo class reminders?",
        answer:
          "Yes. The EdTech industry pack includes a Demo Reminder Agent for demo-related reminder workflows. The exact channels, timing and execution depend on the configured setup.",
      },
      {
        question: "Can DigiCRM AI help track student enrolments?",
        answer:
          "Yes. Enrolments are included as a workspace object, and Enrolled is a dedicated stage in the EdTech pipeline. This helps teams monitor the progression of prospective learners into enrolled students.",
      },
      {
        question: "Does DigiCRM AI support subscription renewal management?",
        answer:
          "Yes. The EdTech workspace includes subscription records, a Renewed pipeline stage and a Renewal Agent for renewal-related workflows.",
      },
      {
        question: "Does DigiCRM AI provide AI-based lead scoring?",
        answer:
          "Yes. DigiCRM AI supports lead intent scoring based on activity and calls. This helps teams assess prospective student interest and organise follow-up priorities.",
      },
      {
        question: "Which KPIs are available in the EdTech dashboard?",
        answer:
          "The EdTech workspace highlights Demo Attendance, Demo-to-Paid Conversion, Renewal Rate and Revenue per Counsellor. These indicators help teams review acquisition and renewal performance.",
      },
      {
        question: "Can counsellors be tracked through DigiCRM AI?",
        answer:
          "Yes. Counsellors are included as workspace objects, and Revenue per Counsellor is one of the dashboard KPIs. This provides a way to review revenue associated with counsellor performance.",
      },
      {
        question: "Can DigiCRM AI manage courses and batches?",
        answer:
          "Yes. Courses and Batches are included as workspace objects in the EdTech industry pack. They provide structured records for course and batch-related information.",
      },
      {
        question: "Can EdTech companies manage payments through the CRM?",
        answer:
          "The EdTech workspace includes Payments as a workspace object and payment-related information within the client portal. This supports organising payment records and related interactions. It should not be interpreted as confirmation of automatic payment processing or bank reconciliation.",
      },
      {
        question: "Does DigiCRM AI provide a student or customer portal?",
        answer:
          "DigiCRM AI includes a client portal with document, approval, invoice and payment capabilities. The portal can be configured around the organisation's requirements and relevant customer interactions.",
      },
      {
        question: "Which AI agents are included in the EdTech industry pack?",
        answer:
          "The two AI agents specifically listed in the EdTech pack are the Demo Reminder Agent and the Renewal Agent.",
      },
      {
        question: "Which teams can use DigiCRM AI's EdTech CRM?",
        answer:
          "The industry pack identifies Growth, Counsellors and Academic Operations as its primary users. Management teams can also use the reports and dashboards to review revenue and team performance.",
      },
      {
        question: "Can an EdTech company monitor demo-to-paid conversion?",
        answer:
          "Yes. Demo-to-Paid is one of the four KPIs included in the EdTech dashboard. It measures the progression from demo participation to paid enrolment.",
      },
      {
        question: "Does the EdTech CRM support marketing and sales operations?",
        answer:
          "Yes. The EdTech workspace inherits the wider DigiCRM AI platform, which includes DigiMarketing for campaigns, journeys and attribution, DigiSales for field and inside-sales execution, and DigiCRM for core sales pipeline management.",
      },
      {
        question: "Can the EdTech CRM be connected with AI workflows?",
        answer:
          "The EdTech industry pack inherits DigiFlow, the platform's no-code AI workflow builder. Specific workflow behaviour depends on the triggers, conditions, actions, permissions and integrations configured for the business.",
      },
      {
        question: "Is DigiCRM AI suitable for subscription-based EdTech companies?",
        answer:
          "Yes. The EdTech workspace includes subscriptions, payments, engagement records, a renewal stage and a Renewal Agent. These capabilities can support businesses that manage recurring learning subscriptions and renewal-related activities.",
      },
    ],
  },
];

export default function EdTechContent() {
  return <ProductContentRenderer sections={sections} />;
}
