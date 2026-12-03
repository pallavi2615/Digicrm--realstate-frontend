
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "higher-education-overview",
    eyebrow: "Education",
    title:
      "Higher Education CRM Software: Manage Student Enquiries, Applications, Admissions and Fees",
    paragraphs: [
      "Higher education institutions manage a large number of student enquiries across multiple courses, colleges, departments and campuses. The admission process involves several stages, including initial enquiry, counselling, course selection, application submission, document collection, verification, admission decisions, fee payment and enrolment.",
      "Managing these activities across disconnected spreadsheets, emails and manual records can make it difficult for admissions teams to track student progress, coordinate counsellors and maintain visibility into application and fee status.",
      "DigiCRM AI Higher Education CRM provides a centralised workspace for managing student enquiries and admission activities across programmes and campuses. It connects student lead management with counselling, course selection, applications, document verification, admission decisions and fee tracking.",
      "The platform includes a configurable admission pipeline, dedicated records for students, courses, colleges, applications, counselling, documents, admissions, fees and scholarships. AI agents support counselling follow-ups and document collection, while dashboards provide visibility into application rates, enquiry-to-enrolment conversion, counsellor productivity and fee realisation.",
      "Through its client portal, the platform provides a shared environment for documents, approvals, invoices and payments.",
    ],
  },
  {
    type: "features",
    id: "higher-education-at-a-glance",
    eyebrow: "Industry at a Glance",
    title: "Higher Education CRM at a Glance",
    items: [
      {
        title: "Product",
        description: "DigiCRM AI Higher Education CRM.",
      },
      {
        title: "Industry",
        description: "Education.",
      },
      {
        title: "Primary Purpose",
        description:
          "Manage student enquiries, counselling, applications, admissions and fee tracking.",
      },
      {
        title: "Core Workflow",
        description: "New Enquiry to Enrolled.",
      },
      {
        title: "Pipeline Stages",
        description:
          "New Enquiry, Contacted, Counselling, Course Selected, Application, Documents, Admission, Fee Paid and Enrolled.",
      },
      {
        title: "Workspace Objects",
        description:
          "Student Leads, Courses, Colleges, Applications, Counselling, Documents, Admissions, Fees, Scholarships and Follow-ups.",
      },
      {
        title: "AI Agents",
        description:
          "Counselling Follow-up Agent and Document Chase Agent.",
      },
      {
        title: "Dashboard KPIs",
        description:
          "Application Rate, Enquiry-to-Enrolment, Counsellor Productivity and Fee Realisation.",
      },
      {
        title: "Client Portal",
        description: "Documents, approvals, invoices and payments.",
      },
      {
        title: "Campaign Lead Import",
        description: "CSV import with column mapping.",
      },
      {
        title: "Primary Users",
        description:
          "Admissions Officers, Counsellors and Academic Heads.",
      },
      {
        title: "Configurability",
        description:
          "Pipeline stages can be renamed, reordered or extended.",
      },
    ],
  },
  {
    type: "text",
    id: "what-is-higher-education-crm",
    eyebrow: "Industry Overview",
    title: "What Is DigiCRM AI Higher Education CRM?",
    paragraphs: [
      "DigiCRM AI Higher Education CRM is an industry-focused customer relationship management workspace designed for institutions handling student enquiries and admission processes across programmes and campuses.",
      "It brings the student admission journey into a structured pipeline, allowing teams to track prospective students from their first enquiry through counselling, course selection, application submission, document collection, admission, fee payment and final enrolment.",
      "The workspace includes dedicated records for Student Leads, Courses, Colleges, Applications, Counselling, Documents, Admissions, Fees, Scholarships and Follow-ups. These records provide a common structure for managing information generated throughout the admission process.",
      "The platform also includes AI agents for counselling follow-ups and document collection. Its reporting dashboards help institutions monitor application rates, enquiry-to-enrolment conversion, counsellor productivity and fee realisation.",
      "Through its client portal, the platform provides a shared environment for documents, approvals, invoices and payments.",
    ],
  },
  {
    type: "benefits",
    id: "why-higher-education-crm",
    eyebrow: "Why DigiCRM AI",
    title: "Why Higher Education Institutions Need a Dedicated CRM",
    items: [
      {
        title: "Centralised Student Enquiry Management",
        description:
          "Institutions receive enquiries from prospective students interested in different programmes and campuses. A dedicated student lead management process helps admissions teams maintain enquiry records and track each student's progress through the admission pipeline.",
      },
      {
        title: "Structured Counselling Activities",
        description:
          "Counselling helps prospective students understand available courses and make informed programme selections. DigiCRM AI includes Counselling as a dedicated workspace object and a Counselling stage in the admission pipeline. Its Counselling Follow-up Agent supports follow-up activities within this process.",
      },
      {
        title: "Course and College Management",
        description:
          "Higher education institutions may manage admissions across multiple courses and colleges. The platform includes separate Courses and Colleges objects, allowing student admission records to be organised around the academic options available within the institution's workspace.",
      },
      {
        title: "Application and Document Tracking",
        description:
          "Application submission and document collection are important stages of the admission process. DigiCRM AI includes separate Applications and Documents objects. Its Document Chase Agent supports document-related follow-ups, helping teams manage this part of the admission workflow.",
      },
      {
        title: "Admission and Enrolment Tracking",
        description:
          "An application does not automatically become an enrolment. It must progress through the institution's admission process, including the relevant admission decision and fee-related stages. The platform's pipeline includes separate Admission, Fee Paid and Enrolled stages, providing visibility into these milestones.",
      },
      {
        title: "Fee and Scholarship Visibility",
        description:
          "Fee management is an important part of student admissions and enrolment. DigiCRM AI includes Fees and Scholarships as dedicated workspace objects. Its dashboard also includes Fee Realisation as an industry-specific KPI, helping institutions monitor fee-related performance.",
      },
    ],
  },
  {
    type: "features",
    id: "higher-education-student-leads",
    eyebrow: "Student Recruitment",
    title: "Student Lead Management",
    description:
      "Student lead management is the starting point of the higher education admission workflow. DigiCRM AI includes Student Leads as a dedicated workspace object. Admissions teams can organise prospective student enquiries and track their progress through the configured admission pipeline.",
    items: [
      {
        title: "Student Enquiry Records",
        description:
          "Maintain student enquiry records for prospective students interested in institutional programmes.",
      },
      {
        title: "New and Contacted Prospects",
        description:
          "Track new enquiries and prospects who have been contacted by the admissions team.",
      },
      {
        title: "Counselling Activity",
        description:
          "Organise counselling-related activity as students progress through the admission journey.",
      },
      {
        title: "Course Selection",
        description:
          "Monitor the course selection stage of the student journey.",
      },
      {
        title: "Application Progress",
        description:
          "Follow student movement into the application process.",
      },
      {
        title: "Admission and Enrolment",
        description:
          "Track movement towards admission and final enrolment.",
      },
    ],
  },
  {
    type: "features",
    id: "higher-education-course-management",
    eyebrow: "Academic Programmes",
    title: "Course Management",
    description:
      "Courses are one of the main records in the Higher Education workspace. DigiCRM AI includes Courses as a dedicated object, allowing student enquiries and application-related activities to be organised around academic programmes.",
    items: [
      {
        title: "Course Records",
        description:
          "Maintain course-related information within the higher education workspace.",
      },
      {
        title: "Multi-Programme Admissions",
        description:
          "Organise student enquiry and application-related activities around different academic programmes.",
      },
      {
        title: "Course Information",
        description:
          "Course-related information can form part of the student enquiry and counselling process.",
      },
      {
        title: "Configurable Academic Data",
        description:
          "The exact course fields, programme categories, eligibility information and academic data structure depend on workspace configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "higher-education-college-management",
    eyebrow: "Institution Management",
    title: "College Management",
    description:
      "The platform includes Colleges as a separate workspace object. This provides a structured way to maintain college-related records within the higher education environment, particularly for institutions managing student enquiries across different colleges or campuses.",
    items: [
      {
        title: "College Records",
        description:
          "Maintain college-related records alongside student leads and academic programmes.",
      },
      {
        title: "Multi-Campus Enquiries",
        description:
          "Organise student enquiry information for institutions handling admissions across multiple campuses.",
      },
      {
        title: "Academic Relationships",
        description:
          "The exact college hierarchy, campus structure and academic relationships depend on implementation.",
      },
    ],
  },
  {
    type: "features",
    id: "higher-education-counselling",
    eyebrow: "Student Counselling",
    title: "Counselling Management",
    description:
      "Counselling is a dedicated stage in the higher education admission pipeline and a separate workspace object. This allows institutions to represent counselling-related activity within the same system used to manage student leads, courses, applications and admissions.",
    items: [
      {
        title: "Counselling Records",
        description:
          "Maintain counselling-related records and activities within the higher education workspace.",
      },
      {
        title: "Counselling Stage",
        description:
          "Track students as they progress through the Counselling stage of the admission pipeline.",
      },
      {
        title: "Course Selection Continuity",
        description:
          "Maintain continuity as students move from initial enquiry towards course selection and application.",
      },
      {
        title: "AI-Assisted Follow-ups",
        description:
          "The Counselling Follow-up Agent provides AI-supported assistance for follow-up activities associated with this process.",
      },
    ],
  },
  {
    type: "features",
    id: "higher-education-application-management",
    eyebrow: "Applications",
    title: "Application Management",
    description:
      "Applications are included as a dedicated workspace object and form a separate stage in the admission pipeline. This allows institutions to distinguish students who have progressed beyond counselling and course selection into the application process.",
    items: [
      {
        title: "Application Records",
        description:
          "Maintain student application records within the higher education workspace.",
      },
      {
        title: "Application Pipeline Stage",
        description:
          "Track application progress as a separate stage in the admission workflow.",
      },
      {
        title: "Application Visibility",
        description:
          "Provide admissions teams with a structured view of prospective students moving through the formal admission workflow.",
      },
      {
        title: "Configurable Requirements",
        description:
          "The exact application fields, submission requirements and approval conditions depend on the institution's configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "higher-education-document-management",
    eyebrow: "Documents & Verification",
    title: "Document Management and Verification",
    description:
      "Document collection and verification are important parts of higher education admissions. Institutions may need to collect supporting documents before progressing an application through the admission process.",
    items: [
      {
        title: "Documents Object",
        description:
          "Maintain student document records as a dedicated workspace object.",
      },
      {
        title: "Documents Pipeline Stage",
        description:
          "Track the document collection stage separately within the admission pipeline.",
      },
      {
        title: "Document Chase Agent",
        description:
          "The Document Chase Agent supports document-related follow-ups.",
      },
      {
        title: "Document Verification",
        description:
          "Document verification forms part of the broader admission workflow. The specific document types, verification rules, acceptance criteria and approval process depend on institutional requirements and configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "higher-education-admission-management",
    eyebrow: "Admissions",
    title: "Admission Management",
    description:
      "Admission is a dedicated stage in the higher education pipeline and a separate workspace object. This provides a structured way to track students who have progressed through counselling, course selection, application and document-related activities.",
    items: [
      {
        title: "Admission Records",
        description:
          "Maintain records associated with student admissions.",
      },
      {
        title: "Admission Decisions",
        description:
          "The platform's positioning includes admission decisions as part of the student management process.",
      },
      {
        title: "Institutional Policies",
        description:
          "Specific admission criteria, decision rules and approval authorities are determined by the institution's own admission policies and configured workflow.",
      },
    ],
  },
  {
    type: "features",
    id: "higher-education-fee-management",
    eyebrow: "Fees & Payments",
    title: "Fee Management",
    description:
      "Fee tracking is an important part of the admission and enrolment process. DigiCRM AI includes Fees as a dedicated workspace object. The pipeline also includes Fee Paid as a separate stage before Enrolled.",
    items: [
      {
        title: "Fee Records",
        description:
          "Maintain fee-related records within the higher education workspace.",
      },
      {
        title: "Fee Paid Stage",
        description:
          "Distinguish fee-related progress from the final enrolment stage.",
      },
      {
        title: "Fee Realisation KPI",
        description:
          "Monitor fee-related performance through the Fee Realisation dashboard indicator.",
      },
      {
        title: "Configurable Fee Structure",
        description:
          "The specific fee structure, payment schedules, instalment rules and collection processes depend on institutional configuration.",
      },
      {
        title: "Payment Processing Scope",
        description:
          "Fee tracking should not be interpreted as confirmation of automatic payment processing or bank reconciliation.",
      },
    ],
  },
  {
    type: "features",
    id: "higher-education-scholarship-management",
    eyebrow: "Scholarships",
    title: "Scholarship Management",
    description:
      "Scholarships are included as a dedicated workspace object in the Higher Education pack. This allows scholarship-related records to be maintained within the same environment as student leads, courses, applications, admissions and fees.",
    items: [
      {
        title: "Scholarship Records",
        description:
          "Maintain scholarship-related information within the admission workspace.",
      },
      {
        title: "Admission and Financial Tracking",
        description:
          "Scholarship information can form part of the broader student admission and financial tracking process.",
      },
      {
        title: "Institutional Scholarship Policies",
        description:
          "The exact scholarship categories, eligibility criteria, award values, approval steps and disbursement processes depend on the institution's policies and configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "higher-education-follow-ups",
    eyebrow: "Follow-up Management",
    title: "Follow-up Management",
    description:
      "Follow-ups are included as a dedicated workspace object. This is relevant to admission processes that involve repeated communication with prospective students at different stages.",
    items: [
      {
        title: "Follow-up Records",
        description:
          "Maintain follow-up activity records within the higher education workspace.",
      },
      {
        title: "Connected Admission Activities",
        description:
          "Follow-up activity can be associated with enquiries, counselling, applications and document collection.",
      },
      {
        title: "Counselling Follow-ups",
        description:
          "The Counselling Follow-up Agent supports follow-up activities associated with student counselling.",
      },
      {
        title: "Document Collection Follow-ups",
        description:
          "The Document Chase Agent supports document-related follow-up activities.",
      },
    ],
  },
  {
    type: "features",
    id: "higher-education-client-portal",
    eyebrow: "DigiPortal",
    title: "Client Portal for Higher Education",
    description:
      "DigiCRM AI includes a client portal with four listed capabilities. The portal provides a shared environment for client-facing document and approval activities, along with invoice and payment-related interactions.",
    items: [
      {
        title: "Documents",
        description:
          "Support document-related activities and exchange within the client-facing portal.",
      },
      {
        title: "Approvals",
        description:
          "Provide access to approval-related interactions within the configured workflow.",
      },
      {
        title: "Invoices",
        description:
          "Include invoice-related interactions in the portal.",
      },
      {
        title: "Payments",
        description:
          "Include payment-related interactions in the portal.",
      },
      {
        title: "Admission-Related Information",
        description:
          "Within higher education workflows, these capabilities can support the exchange of relevant admission documents and financial information. The exact information available to each user depends on portal configuration and permissions.",
      },
    ],
  },
  {
    type: "features",
    id: "higher-education-csv-import",
    eyebrow: "Campaign Management",
    title: "Bulk Campaign Lead Import",
    description:
      "DigiCRM AI supports CSV import with column mapping for campaign leads. This capability allows campaign lead data to be imported from CSV files by mapping incoming columns to the corresponding fields.",
    items: [
      {
        title: "CSV Campaign Lead Import",
        description:
          "Import campaign-generated lead information from CSV files.",
      },
      {
        title: "Column Mapping",
        description:
          "Map incoming CSV columns to the corresponding CRM fields during the import process.",
      },
      {
        title: "Student Recruitment Campaigns",
        description:
          "For higher education institutions running student recruitment campaigns, this can support the transfer of campaign-generated lead information into the CRM environment.",
      },
      {
        title: "Import Scope",
        description:
          "The confirmed functionality specifically refers to campaign leads. It should not be interpreted as confirmation that every type of student record, application, academic document or historical admission dataset can be bulk imported through the same process.",
      },
    ],
  },
  {
    type: "steps",
    id: "higher-education-admission-pipeline",
    eyebrow: "Student Admission Lifecycle",
    title: "The Higher Education Admission Pipeline",
    description:
      "DigiCRM AI provides a configured admission pipeline designed around the student journey from initial enquiry to enrolment. The default pipeline includes nine stages.",
    items: [
      {
        title: "New Enquiry",
        description:
          "Records a new enquiry from a prospective student.",
      },
      {
        title: "Contacted",
        description:
          "Tracks prospective students who have been contacted by the admissions team.",
      },
      {
        title: "Counselling",
        description:
          "Represents the counselling stage of the admission journey.",
      },
      {
        title: "Course Selected",
        description:
          "Tracks students who have selected a course or programme.",
      },
      {
        title: "Application",
        description:
          "Represents the application stage of the admission process.",
      },
      {
        title: "Documents",
        description:
          "Tracks the document collection stage.",
      },
      {
        title: "Admission",
        description:
          "Represents the admission stage and associated decision process.",
      },
      {
        title: "Fee Paid",
        description:
          "Tracks the fee payment milestone.",
      },
      {
        title: "Enrolled",
        description:
          "Represents the final enrolment stage.",
      },
    ],
  },
  {
    type: "text",
    id: "higher-education-pipeline-customisation",
    eyebrow: "Workspace Configuration",
    title: "Customising the Admission Pipeline",
    paragraphs: [
      "Different institutions may follow different admission processes depending on their academic programmes, campuses and internal policies.",
      "DigiCRM AI allows institutions to rename existing pipeline stages, reorder stages according to their admission workflow, add additional stages through workspace settings and configure the pipeline around institutional requirements.",
      "This flexibility allows the admission process to reflect the institution's own terminology and operating structure.",
    ],
  },
  {
    type: "features",
    id: "higher-education-workspace-objects",
    eyebrow: "Workspace Structure",
    title: "Higher Education Workspace Objects",
    description:
      "The Higher Education industry pack includes dedicated records for the main entities involved in student recruitment and admissions.",
    items: [
      {
        title: "Student Leads",
        description: "Prospective student enquiry records.",
      },
      {
        title: "Courses",
        description: "Academic programme records.",
      },
      {
        title: "Colleges",
        description: "College-related records.",
      },
      {
        title: "Applications",
        description: "Student application records.",
      },
      {
        title: "Counselling",
        description: "Counselling-related records and activities.",
      },
      {
        title: "Documents",
        description: "Student document records.",
      },
      {
        title: "Admissions",
        description: "Admission-related records.",
      },
      {
        title: "Fees",
        description: "Fee-related records.",
      },
      {
        title: "Scholarships",
        description: "Scholarship-related records.",
      },
      {
        title: "Follow-ups",
        description: "Follow-up activity records.",
      },
    ],
  },
  {
    type: "features",
    id: "higher-education-ai-agents",
    eyebrow: "DigiAI",
    title: "AI Agents in DigiCRM AI Higher Education CRM",
    description:
      "The Higher Education industry pack includes two AI agents: the Counselling Follow-up Agent and the Document Chase Agent.",
    items: [
      {
        title: "Counselling Follow-up Agent",
        description:
          "The Counselling Follow-up Agent supports follow-up activities associated with student counselling. Prospective students may need multiple interactions before selecting a course or proceeding with an application. Counselling follow-ups help admissions teams maintain continuity during this stage. The agent is designed to support this part of the admission workflow within its configured scope. Its triggers, follow-up timing, communication channels and permitted actions depend on the implementation.",
      },
      {
        title: "Document Chase Agent",
        description:
          "The Document Chase Agent supports document-related follow-up activities. During admissions, students may need to provide documents required for application processing and verification. Admissions teams need visibility into outstanding document requirements and follow-up activity. The agent supports this document collection process within its configured scope. The exact document requirements, reminder conditions, communication method and record updates depend on institutional configuration.",
      },
      {
        title: "AI Agents and Approved Institutional Policies",
        description:
          "DigiCRM AI agents can answer from approved policies and update records within their configured permissions. For higher education institutions, this is relevant to questions and workflows involving approved admission information, document requirements and institutional procedures. Agent responses should rely on published, approved knowledge. Their ability to update records depends on the permissions and actions configured for them. AI agents should not be treated as independent authorities for admission eligibility or final admission decisions. These remain governed by institutional policies and authorised processes.",
      },
    ],
  },
  {
    type: "features",
    id: "higher-education-dashboard",
    eyebrow: "Reports & Dashboards",
    title: "Higher Education CRM Dashboard and KPIs",
    description:
      "DigiCRM AI includes four industry-specific dashboard indicators for higher education institutions.",
    items: [
      {
        title: "Application Rate",
        description:
          "The rate at which student enquiries or prospects progress to applications, based on configured reporting data. It helps institutions understand how effectively prospective students progress from initial interest towards submitting an application.",
      },
      {
        title: "Enquiry-to-Enrolment",
        description:
          "Measures conversion from initial student enquiry to final enrolment. This KPI connects the beginning and end of the student recruitment process and provides visibility into how many enquiries ultimately progress to enrolment.",
      },
      {
        title: "Counsellor Productivity",
        description:
          "Measures counselling team activity and performance. It can help admissions managers understand workload and team contribution.",
      },
      {
        title: "Fee Realisation",
        description:
          "Measures fee collection performance recorded in the workspace. It provides visibility into fee-related financial performance associated with admissions and enrolment.",
      },
      {
        title: "Reporting Configuration",
        description:
          "The exact formulas, reporting periods and data conditions depend on workspace configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "higher-education-operations",
    eyebrow: "Admission Operations",
    title: "How DigiCRM AI Supports Higher Education Admission Operations",
    items: [
      {
        title: "Student Recruitment",
        description:
          "Admissions teams can manage student enquiries through the Student Leads object and track their movement through the admission pipeline. The Application Rate and Enquiry-to-Enrolment KPIs provide visibility into how enquiries progress through the recruitment process.",
      },
      {
        title: "Multi-Programme Admission Management",
        description:
          "The Courses and Colleges objects provide a structured way to maintain academic programme and college-related records. This is relevant to institutions managing enquiries across multiple programmes and campuses.",
      },
      {
        title: "Counselling Operations",
        description:
          "Counselling is represented as both a pipeline stage and a workspace object. The Counselling Follow-up Agent supports follow-up activities associated with this part of the student journey.",
      },
      {
        title: "Application and Document Processing",
        description:
          "Applications and Documents are maintained as separate workspace objects and pipeline stages. The Document Chase Agent supports document-related follow-ups, while document verification forms part of the broader admission workflow.",
      },
      {
        title: "Admission Progress Tracking",
        description:
          "The Admission stage and Admissions object allow institutions to maintain records associated with admission progress. The pipeline continues through Fee Paid and Enrolled, providing visibility into the later stages of the student journey.",
      },
      {
        title: "Fee and Scholarship Administration",
        description:
          "Fees and Scholarships are included as separate workspace objects. Fee Realisation provides a dashboard indicator for monitoring fee-related performance.",
      },
      {
        title: "Team Performance Monitoring",
        description:
          "Reports and dashboards cover stage timing, revenue and team performance. Counsellor Productivity provides an additional indicator relevant to the admissions team.",
      },
    ],
  },
  {
    type: "features",
    id: "higher-education-users",
    eyebrow: "Who It's Built For",
    title: "Who Is DigiCRM AI Higher Education CRM Built For?",
    items: [
      {
        title: "Admissions Officers",
        description:
          "Admissions officers manage the admission process and need visibility into student enquiries, applications, documents, admission decisions and fee-related milestones. DigiCRM AI provides a structured pipeline and dedicated workspace objects for these activities.",
      },
      {
        title: "Counsellors",
        description:
          "Counsellors interact with prospective students during the course selection and application process. The Counselling stage, Counselling object and Counselling Follow-up Agent support counselling-related activities within the admission workflow.",
      },
      {
        title: "Academic Heads",
        description:
          "Academic heads need visibility into student admission activity across courses and colleges. The platform includes Courses and Colleges objects, alongside reporting on application rates, enquiry-to-enrolment conversion and team performance.",
      },
    ],
  },
  {
    type: "features",
    id: "higher-education-product-suite",
    eyebrow: "DigiCRM AI Platform",
    title: "DigiCRM AI Platform Capabilities for Higher Education",
    description:
      "Every industry pack inherits the broader DigiCRM AI platform. The Higher Education workspace can therefore be used alongside the platform's product suite.",
    items: [
      {
        title: "DigiCRM",
        description:
          "Core CRM for managing student leads and institutional relationships.",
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
    id: "higher-education-benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of Using DigiCRM AI for Higher Education Institutions",
    items: [
      {
        title: "Centralised Student Enquiry Management",
        description:
          "Student Leads provide a dedicated record type for managing prospective student enquiries across programmes and campuses.",
      },
      {
        title: "Structured Counselling Workflows",
        description:
          "The Counselling stage and Counselling Follow-up Agent support counselling-related activities within the admission process.",
      },
      {
        title: "Better Application Visibility",
        description:
          "Dedicated Applications and Documents objects help distinguish application progress from document-related activities.",
      },
      {
        title: "Organised Admission Tracking",
        description:
          "The pipeline connects enquiries with course selection, applications, documents, admission, fee payment and enrolment.",
      },
      {
        title: "AI-Assisted Document Follow-ups",
        description:
          "The Document Chase Agent supports follow-up activities associated with document collection.",
      },
      {
        title: "Fee and Scholarship Records",
        description:
          "Dedicated Fees and Scholarships objects provide a structure for maintaining related records within the admission workspace.",
      },
      {
        title: "Admission Performance Reporting",
        description:
          "Application Rate and Enquiry-to-Enrolment provide visibility into student recruitment and admission conversion.",
      },
      {
        title: "Counsellor Performance Visibility",
        description:
          "The Counsellor Productivity KPI helps institutions review the activity and performance of their counselling teams.",
      },
      {
        title: "Campaign Lead Import",
        description:
          "CSV import with column mapping supports the import of campaign leads into the platform.",
      },
      {
        title: "Configurable Admission Processes",
        description:
          "Institutions can rename, reorder and add pipeline stages to reflect their own admission workflows.",
      },
    ],
  },
  {
    type: "faq",
    id: "higher-education-faqs",
    eyebrow: "FAQs",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What is DigiCRM AI Higher Education CRM?",
        answer:
          "DigiCRM AI Higher Education CRM is an industry-focused CRM workspace for managing student enquiries, counselling, course selection, applications, documents, admissions, fees, scholarships and enrolments.",
      },
      {
        question:
          "What activities can be managed through DigiCRM AI Higher Education CRM?",
        answer:
          "The workspace supports student lead management, course and college records, counselling, applications, document collection, admissions, fee tracking, scholarship records and follow-ups.",
      },
      {
        question:
          "What stages are included in the higher education admission pipeline?",
        answer:
          "The default pipeline includes New Enquiry, Contacted, Counselling, Course Selected, Application, Documents, Admission, Fee Paid and Enrolled.",
      },
      {
        question:
          "Can institutions customise the admission pipeline?",
        answer:
          "Yes. Institutions can rename, reorder or add pipeline stages through workspace settings.",
      },
      {
        question:
          "Can DigiCRM AI manage student enquiries across multiple campuses?",
        answer:
          "Yes. The Higher Education workspace is positioned for managing student enquiries across programmes and campuses. Its configuration includes dedicated Student Leads, Courses and Colleges objects.",
      },
      {
        question: "Does DigiCRM AI include course management?",
        answer:
          "Yes. Courses are included as a dedicated workspace object, allowing institutions to maintain course-related records within the higher education environment.",
      },
      {
        question: "Does the platform support college records?",
        answer:
          "Yes. Colleges are included as a dedicated workspace object. This supports the organisation of college-related information alongside student leads and academic programmes.",
      },
      {
        question:
          "Can counselling activities be managed through the CRM?",
        answer:
          "Yes. Counselling is included as both a pipeline stage and a workspace object. The platform also includes a Counselling Follow-up Agent.",
      },
      {
        question: "What is the Counselling Follow-up Agent?",
        answer:
          "The Counselling Follow-up Agent supports follow-up activities associated with student counselling. Its triggers, timing, communication channels and permitted actions depend on the configured implementation.",
      },
      {
        question:
          "Does DigiCRM AI support application tracking?",
        answer:
          "Yes. Applications are included as a dedicated workspace object and a separate stage in the higher education pipeline.",
      },
      {
        question: "Can the platform manage student documents?",
        answer:
          "Yes. Documents are included as a workspace object and a separate pipeline stage. The platform also provides a Document Chase Agent to support document-related follow-ups.",
      },
      {
        question: "What is the Document Chase Agent?",
        answer:
          "The Document Chase Agent supports follow-up activities related to student document collection. Its reminder conditions, communication channels and actions depend on configuration.",
      },
      {
        question:
          "Does DigiCRM AI support document verification?",
        answer:
          "Document verification is identified as part of the Higher Education admission workflow. The exact document types, verification rules and approval process depend on institutional requirements and implementation.",
      },
      {
        question:
          "Can institutions track admission decisions?",
        answer:
          "Yes. The Higher Education workspace includes an Admission stage and a dedicated Admissions object. Admission decisions remain governed by the institution's policies and authorised processes.",
      },
      {
        question: "Does DigiCRM AI support fee tracking?",
        answer:
          "Yes. Fees are included as a dedicated workspace object, and Fee Paid is a separate stage in the admission pipeline. Fee Realisation is also one of the dashboard KPIs.",
      },
      {
        question: "Can scholarship records be maintained?",
        answer:
          "Yes. Scholarships are included as a dedicated workspace object. The specific scholarship categories, eligibility criteria and approval processes depend on institutional configuration.",
      },
      {
        question:
          "What KPIs are available in the Higher Education dashboard?",
        answer:
          "The four industry-specific KPIs are Application Rate, Enquiry-to-Enrolment, Counsellor Productivity and Fee Realisation.",
      },
      {
        question:
          "Does DigiCRM AI support bulk campaign lead imports?",
        answer:
          "Yes. CSV import with column mapping handles campaign leads. This confirmed capability specifically relates to campaign lead imports.",
      },
      {
        question: "Does DigiCRM AI provide a client portal?",
        answer:
          "Yes. The platform includes a client portal with Documents, Approvals, Invoices and Payments.",
      },
      {
        question:
          "Who can use DigiCRM AI Higher Education CRM?",
        answer:
          "The industry pack identifies Admissions Officers, Counsellors and Academic Heads as its primary user groups.",
      },
    ],
  },
];

export default function HigherEducationContent() {
  return <ProductContentRenderer sections={sections} />;
}
