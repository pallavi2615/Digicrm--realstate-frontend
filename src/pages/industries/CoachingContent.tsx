
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "coaching-overview",
    eyebrow: "Education",
    title:
      "Coaching CRM: Manage Student Admissions, Batches, Attendance and Fee Collection",
    paragraphs: [
      "A Coaching CRM helps coaching institutes manage student enquiries, counselling, trial classes, admissions, batch allocation, attendance and fee collection through a centralised system. It brings admission teams, counsellors, faculty members and accounts departments into a structured operational workspace.",
      "DigiCRM AI offers an industry-specific Coaching CRM designed around the operational requirements of coaching centres and institutes. It helps manage the student journey from the first enquiry to counselling, trial class, admission, batch assignment, fee payment and active student status.",
      "The platform also supports parent communication, fee reminder workflows and attendance alerts. Its configurable pipeline and education-focused workspace records help coaching institutes organise student information and monitor important operational activities.",
    ],
  },
  {
    type: "text",
    id: "what-is-coaching-crm",
    eyebrow: "Industry Overview",
    title: "What Is a Coaching CRM?",
    paragraphs: [
      "A Coaching CRM (Customer Relationship Management) is software designed to help coaching institutes manage prospective students, admissions, batches, faculty, attendance, fees and parent communication.",
      "Coaching businesses handle several connected activities. A student may enquire about a course, attend a counselling session, participate in a trial class, complete admission formalities and get assigned to a batch. After admission, the institute needs to maintain attendance records, monitor fee instalments and communicate relevant updates to parents.",
      "A coaching CRM organises these activities in a common workspace.",
    ],
  },
  {
    type: "features",
    id: "coaching-crm-functions",
    eyebrow: "Core Functions",
    title: "Key Functions of a Coaching CRM",
    items: [
      {
        title: "Student Enquiry and Lead Management",
        description:
          "Capture and manage prospective student enquiries.",
      },
      {
        title: "Counselling and Admission Tracking",
        description:
          "Track students through counselling and admission activities.",
      },
      {
        title: "Trial Class Management",
        description:
          "Organise prospective students participating in trial classes.",
      },
      {
        title: "Batch Allocation and Capacity Monitoring",
        description:
          "Organise batch assignments and review batch capacity.",
      },
      {
        title: "Student and Parent Records",
        description:
          "Maintain student-related and parent-related information.",
      },
      {
        title: "Faculty and Attendance Records",
        description:
          "Maintain faculty information and attendance-related records.",
      },
      {
        title: "Test-Related Records",
        description:
          "Organise test-related information within the workspace.",
      },
      {
        title: "Fee and Instalment Tracking",
        description:
          "Maintain fee records and instalment-related information.",
      },
      {
        title: "Parent Communication",
        description:
          "Support parent communication regarding attendance and fees.",
      },
      {
        title: "Admission, Batch Fill and Dropout Reporting",
        description:
          "Review admission performance, batch occupancy and dropout indicators.",
      },
    ],
  },
  {
    type: "benefits",
    id: "why-coaching-needs-crm",
    eyebrow: "Why DigiCRM AI",
    title: "Why Coaching Institutes Need a Dedicated CRM",
    description:
      "Coaching institutes manage more than student admissions. They must coordinate counselling, batch capacity, faculty, attendance, fee instalments and communication with parents. A coaching-focused CRM brings these activities together.",
    items: [
      {
        title: "Centralised Student Enquiry Management",
        description:
          "Coaching institutes receive enquiries from students interested in different courses, subjects and programmes. A centralised CRM helps maintain enquiry records and track their progress through counselling, trial classes and admission. Teams can identify the current status of each prospective student and organise follow-up activities.",
      },
      {
        title: "Structured Counselling and Admission Tracking",
        description:
          "Counselling is an important part of the admission process. Prospective students may need information about course options, batch schedules and institute offerings before making an admission decision. A dedicated pipeline helps teams distinguish between new enquiries, students undergoing counselling, trial class participants and admitted learners.",
      },
      {
        title: "Batch Capacity Management",
        description:
          "Batch allocation is a key operational activity for coaching institutes. Each batch has a defined capacity, and institutes need visibility into how students are distributed across available batches. DigiCRM AI includes Batches as a workspace object and Batch Fill as a dashboard KPI. These provide a structured way to organise batch-related records and review batch occupancy.",
      },
      {
        title: "Attendance Management",
        description:
          "Attendance information helps coaching institutes monitor student participation. It can also support communication with parents when students miss classes or show changes in attendance patterns. The Coaching CRM includes Attendance as a workspace object and an Attendance Alert Agent. Parents also receive WhatsApp updates on attendance.",
      },
      {
        title: "Fee and Instalment Tracking",
        description:
          "Many coaching institutes collect fees through instalments rather than a single payment. Managing these cycles requires visibility into fee records, payment status and outstanding instalments. DigiCRM AI includes Fees and Instalments as workspace objects, along with Fee Collection as a dashboard KPI. Its Fee Reminder Agent supports fee-related reminder workflows.",
      },
      {
        title: "Parent Communication",
        description:
          "Parents often need updates about their children's attendance and fee status. The coaching industry pack specifically supports WhatsApp updates to parents regarding these two areas. The exact communication configuration depends on the implementation.",
      },
    ],
  },
  {
    type: "steps",
    id: "coaching-admission-pipeline",
    eyebrow: "Student Admission Lifecycle",
    title: "Coaching Admission and Student Management Pipeline",
    description:
      "The Coaching CRM includes a predefined pipeline covering the key stages of the student admission journey.",
    items: [
      {
        title: "Enquiry",
        description:
          "Records a prospective student's initial interest in the institute.",
      },
      {
        title: "Counselling",
        description: "Tracks students undergoing counselling.",
      },
      {
        title: "Trial Class",
        description:
          "Identifies prospective students participating in a trial class.",
      },
      {
        title: "Admission",
        description:
          "Tracks students progressing through the admission stage.",
      },
      {
        title: "Batch Assigned",
        description:
          "Records students who have been assigned to a batch.",
      },
      {
        title: "Fee Paid",
        description:
          "Identifies students who have reached the fee-paid stage.",
      },
      {
        title: "Active",
        description:
          "Tracks students who have reached active status.",
      },
    ],
  },
  {
    type: "text",
    id: "coaching-pipeline-customisation",
    eyebrow: "Workspace Configuration",
    title: "Customising the Coaching Pipeline",
    paragraphs: [
      "The pipeline is configured for coaching operations but remains editable at the workspace level. Institutes can rename existing stages, reorder them or add new stages through settings.",
      "This allows different coaching businesses to adapt the admission process to their own requirements.",
    ],
  },
  {
    type: "features",
    id: "coaching-workspace-objects",
    eyebrow: "Workspace Structure",
    title: "Coaching CRM Workspace Objects",
    description:
      "The Coaching CRM includes nine education-specific workspace objects.",
    items: [
      {
        title: "Enquiries",
        description:
          "Maintain prospective student enquiry records.",
      },
      {
        title: "Students",
        description: "Organise student-related information.",
      },
      {
        title: "Parents",
        description: "Maintain parent-related records.",
      },
      {
        title: "Batches",
        description: "Organise batch information.",
      },
      {
        title: "Faculty",
        description: "Maintain faculty records.",
      },
      {
        title: "Attendance",
        description: "Manage attendance-related records.",
      },
      {
        title: "Tests",
        description: "Organise test-related information.",
      },
      {
        title: "Fees",
        description: "Maintain fee-related records.",
      },
      {
        title: "Instalments",
        description: "Track instalment-related information.",
      },
    ],
  },
  {
    type: "features",
    id: "coaching-dashboard-kpis",
    eyebrow: "Reports & Analytics",
    title: "Coaching Performance Dashboard and KPIs",
    description:
      "DigiCRM AI includes reports and dashboards covering stage timing, revenue and team performance. The Coaching industry pack highlights four KPIs.",
    items: [
      {
        title: "Admission Rate",
        description:
          "Tracks the conversion of prospective students into admissions.",
      },
      {
        title: "Batch Fill",
        description:
          "Provides visibility into batch occupancy and capacity utilisation.",
      },
      {
        title: "Fee Collection",
        description: "Tracks fee collection performance.",
      },
      {
        title: "Dropout Rate",
        description: "Monitors student dropout levels.",
      },
    ],
  },
  {
    type: "features",
    id: "coaching-ai-agents",
    eyebrow: "DigiAI",
    title: "AI Agents for Coaching Institutes",
    description:
      "DigiCRM AI includes two AI agents specifically listed in its Coaching industry pack: the Fee Reminder Agent and the Attendance Alert Agent.",
    items: [
      {
        title: "Fee Reminder Agent",
        description:
          "The Fee Reminder Agent supports fee-related reminder activities for coaching institutes. Fee instalments are a recurring operational requirement for many coaching businesses. Tracking upcoming and pending fee payments can become difficult when student and payment records are maintained separately. The agent supports this process through configured reminder workflows. Its use can help accounts teams organise fee follow-ups and maintain visibility into payment-related activities.",
      },
      {
        title: "Attendance Alert Agent",
        description:
          "The Attendance Alert Agent supports attendance-related alert workflows. Attendance is an important part of student monitoring, particularly for institutes that need to keep parents informed about student participation. The Coaching CRM includes Attendance as a workspace object and specifically identifies parents as recipients of WhatsApp attendance updates. The agent supports attendance alerts within the configured communication workflow.",
      },
      {
        title: "AI Agents and Approved Institute Policies",
        description:
          "The wider DigiCRM AI platform includes agents that answer from an organisation's approved policy and update records within their configured permissions. For coaching institutes, this provides a framework for handling relevant operational information through approved knowledge and configured workflows. The exact scope of agent responses and record updates depends on the information and permissions made available to them.",
      },
    ],
  },
  {
    type: "features",
    id: "coaching-whatsapp-communication",
    eyebrow: "Parent Communication",
    title: "Parent Communication Through WhatsApp",
    description:
      "Parent communication is an important part of coaching institute operations. Parents may need regular information about student attendance and fee-related activities. DigiCRM AI's Coaching industry pack specifically states that parents receive WhatsApp updates on attendance and fees.",
    items: [
      {
        title: "Attendance Updates",
        description:
          "Parents can receive WhatsApp updates related to student attendance.",
      },
      {
        title: "Fee Updates",
        description:
          "Parents can receive WhatsApp updates related to fees.",
      },
      {
        title: "Communication Configuration",
        description:
          "These communication capabilities can help institutes maintain a more organised relationship with parents. The available communication setup and delivery behaviour depend on the implementation.",
      },
    ],
  },
  {
    type: "features",
    id: "coaching-client-portal",
    eyebrow: "DigiPortal",
    title: "Client Portal for Coaching Institutes",
    description:
      "DigiCRM AI includes a client portal with four core capabilities. For coaching businesses, the portal provides a common space for relevant document, approval, invoice and payment interactions. Its configuration can be aligned with the institute's operational requirements.",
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
    id: "coaching-platform-products",
    eyebrow: "DigiCRM AI Platform",
    title: "How the Full DigiCRM AI Platform Fits into Coaching Operations",
    description:
      "Every industry pack inherits the wider DigiCRM AI platform. This connects the Coaching CRM with products covering sales, marketing, customer service, AI agents, workflow automation, verification and customer portals.",
    items: [
      {
        title: "DigiCRM",
        description:
          "Core CRM for student enquiries and admission pipeline management.",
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
          "These products provide a broader operational environment for coaching businesses. The specific workflows and integrations available depend on the products and configurations used by the institute.",
      },
    ],
  },
  {
    type: "features",
    id: "coaching-user-groups",
    eyebrow: "Who It's Built For",
    title: "Who Can Use a Coaching CRM?",
    description:
      "DigiCRM AI's Coaching industry pack identifies three primary user groups.",
    items: [
      {
        title: "Centre Heads",
        description:
          "Centre heads oversee admission performance, batch utilisation, fee collection and overall centre operations. The dashboard KPIs provide visibility into these activities.",
      },
      {
        title: "Counsellors",
        description:
          "Counsellors manage student enquiries and guide prospective learners through counselling, trial classes and admission. The configured pipeline helps them track the progress of prospective students.",
      },
      {
        title: "Accounts Teams",
        description:
          "Accounts teams manage fee-related records and instalment information. The Fee Collection KPI and Fee Reminder Agent support fee-related operational workflows.",
      },
      {
        title: "Faculty Members",
        description:
          "Faculty members also have relevance within the coaching workspace through the Faculty and Attendance records.",
      },
    ],
  },
  {
    type: "features",
    id: "coaching-institute-types",
    eyebrow: "Industry Applications",
    title: "Types of Coaching Institutes That Can Benefit from CRM Software",
    description:
      "A coaching CRM can support institutes that manage structured student admissions, batches, attendance and fee cycles.",
    items: [
      {
        title: "Competitive Examination Coaching Institutes",
        description:
          "Institutes preparing students for competitive examinations can use a CRM to manage enquiries, counselling, trial classes, admissions and batch assignments.",
      },
      {
        title: "School Tuition Centres",
        description:
          "School tuition centres can organise student and parent records, batch information, attendance and fee instalments.",
      },
      {
        title: "Test Preparation Institutes",
        description:
          "Test preparation businesses can manage prospective student enquiries, counselling, trial classes, admissions and test-related records through a common workspace.",
      },
      {
        title: "Professional Examination Coaching Centres",
        description:
          "Institutes preparing learners for professional examinations can organise course enquiries, student admissions, faculty records and fee collection.",
      },
      {
        title: "Multi-Centre Coaching Businesses",
        description:
          "Coaching organisations operating multiple centres can use structured CRM records and dashboards to manage their student acquisition and operational activities. The exact centre-level data structure and access configuration depend on the workspace setup.",
      },
    ],
  },
  {
    type: "benefits",
    id: "coaching-benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Coaching Institutes",
    description:
      "A dedicated coaching CRM can help institutes organise their student lifecycle and improve visibility across admission and operational processes.",
    items: [
      {
        title: "Centralised Enquiry Management",
        description:
          "Maintain prospective student enquiries in a common workspace.",
      },
      {
        title: "Structured Admission Pipeline",
        description:
          "Track students from enquiry and counselling to trial class, admission and active status.",
      },
      {
        title: "Batch Visibility",
        description:
          "Organise batch records and monitor batch fill.",
      },
      {
        title: "Attendance Tracking",
        description:
          "Maintain attendance-related records and support attendance alert workflows.",
      },
      {
        title: "Fee and Instalment Management",
        description:
          "Organise fee records and instalment-related information.",
      },
      {
        title: "Fee Reminder Workflows",
        description:
          "Use the Fee Reminder Agent for configured fee-related reminders.",
      },
      {
        title: "Parent Communication",
        description:
          "Send WhatsApp updates to parents about attendance and fees.",
      },
      {
        title: "Admission Performance Reporting",
        description:
          "Monitor admission rate and student progression.",
      },
      {
        title: "Financial Visibility",
        description:
          "Review fee collection performance through dashboard reporting.",
      },
      {
        title: "Student Retention Monitoring",
        description:
          "Use dropout rate as an indicator of student retention.",
      },
      {
        title: "Configurable Workflows",
        description:
          "Adapt the default coaching pipeline by renaming, reordering or adding stages.",
      },
      {
        title: "Connected Platform Capabilities",
        description:
          "Use the wider DigiCRM AI product suite alongside the Coaching CRM workspace.",
      },
    ],
  },
  {
    type: "faq",
    id: "coaching-faqs",
    eyebrow: "FAQs",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What is a Coaching CRM?",
        answer:
          "A Coaching CRM is customer relationship management software designed for coaching institutes. It helps manage student enquiries, counselling, trial classes, admissions, batches, attendance, fees, instalments and parent communication.",
      },
      {
        question: "What is DigiCRM AI's Coaching CRM?",
        answer:
          "DigiCRM AI's Coaching CRM is an industry-specific workspace for managing the student journey from initial enquiry to counselling, trial class, admission, batch assignment, fee payment and active student status.",
      },
      {
        question: "What stages are included in the Coaching CRM pipeline?",
        answer:
          "The default pipeline includes Enquiry, Counselling, Trial Class, Admission, Batch Assigned, Fee Paid and Active. These stages can be renamed, reordered or expanded through workspace settings.",
      },
      {
        question: "Can coaching institutes customise their CRM pipeline?",
        answer:
          "Yes. The coaching pipeline is editable at the workspace level. Institutes can rename stages, change their order or add stages according to their admission and operational processes.",
      },
      {
        question: "Can DigiCRM AI manage student records?",
        answer:
          "Yes. Students are included as a dedicated workspace object. The platform also includes Enquiries, Parents, Batches, Faculty, Attendance, Tests, Fees and Instalments.",
      },
      {
        question: "Does DigiCRM AI support trial class management?",
        answer:
          "Yes. Trial Class is a dedicated stage in the Coaching CRM pipeline. This allows institutes to distinguish prospective students who have reached the trial class stage from those who are still at enquiry or counselling.",
      },
      {
        question: "Can DigiCRM AI track batch allocation?",
        answer:
          "Yes. Batch Assigned is a dedicated pipeline stage, and Batches are included as a workspace object. The dashboard also includes Batch Fill as an operational KPI.",
      },
      {
        question: "Does the Coaching CRM support attendance tracking?",
        answer:
          "Yes. Attendance is included as a workspace object. The platform also provides an Attendance Alert Agent for attendance-related alert workflows.",
      },
      {
        question: "Can parents receive attendance updates through WhatsApp?",
        answer:
          "Yes. The Coaching industry pack specifically states that parents receive WhatsApp updates on attendance.",
      },
      {
        question: "Can parents receive fee updates through WhatsApp?",
        answer:
          "Yes. The Coaching industry pack specifies WhatsApp updates to parents about fees as well as attendance.",
      },
      {
        question: "Does DigiCRM AI provide an AI-based fee reminder system?",
        answer:
          "Yes. The Coaching industry pack includes a Fee Reminder Agent that supports fee-related reminder workflows. The exact configuration and communication behaviour depend on the implementation.",
      },
      {
        question: "Can coaching institutes manage fee instalments?",
        answer:
          "Yes. Fees and Instalments are both included as workspace objects. This helps institutes organise fee-related records and instalment information.",
      },
      {
        question: "Which KPIs are available in the Coaching CRM dashboard?",
        answer:
          "The four listed KPIs are Admission Rate, Batch Fill, Fee Collection and Dropout Rate. These help management review student admissions, batch utilisation, fee collection and retention.",
      },
      {
        question: "Can coaching institutes manage faculty records?",
        answer:
          "Yes. Faculty is included as a workspace object in the Coaching industry pack, allowing institutes to maintain faculty-related records.",
      },
      {
        question: "Does DigiCRM AI support test-related records?",
        answer:
          "Yes. Tests are included as a workspace object. The platform's listed functionality supports organising test-related information, although specific examination, assessment or result-management features are not detailed in the industry pack.",
      },
      {
        question: "Which AI agents are included in the Coaching industry pack?",
        answer:
          "The two specifically listed agents are the Fee Reminder Agent and Attendance Alert Agent.",
      },
      {
        question: "Who can use DigiCRM AI's Coaching CRM?",
        answer:
          "The industry pack identifies Centre Heads, Counsellors and Accounts teams as its primary users. Faculty records are also supported within the workspace.",
      },
      {
        question: "Does DigiCRM AI provide a client portal for coaching institutes?",
        answer:
          "Yes. The platform includes a client portal with Documents, Approvals, Invoices and Payments capabilities. The available configuration depends on the institute's requirements.",
      },
      {
        question: "Can the Coaching CRM be connected with marketing and sales tools?",
        answer:
          "The Coaching industry pack inherits the full DigiCRM AI platform, including DigiMarketing for campaigns, journeys and attribution, DigiSales for field and inside-sales execution, and DigiCRM for core CRM operations.",
      },
      {
        question:
          "Is DigiCRM AI suitable for coaching institutes that collect fees in instalments?",
        answer:
          "Yes. The workspace includes Fees and Instalments as separate objects, Fee Collection as a dashboard KPI and a Fee Reminder Agent. These capabilities support institutes that need to organise recurring fee cycles and related follow-ups.",
      },
    ],
  },
];

export default function CoachingContent() {
  return <ProductContentRenderer sections={sections} />;
}
