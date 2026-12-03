
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "clinics-overview",
    eyebrow: "Healthcare",
    title:
      "Clinics CRM Software: Appointment Booking, Treatment Packages and Patient Follow-Ups",
    paragraphs: [
      "Clinics need to coordinate patient enquiries, appointment bookings, consultations, treatment plans, ongoing treatments and follow-up visits. Alongside patient care, clinic teams also manage treatment packages, payments, appointment reminders and patient feedback.",
      "DigiCRM AI for Clinics is an industry-configured CRM workspace designed to bring these activities into one organised environment. It is positioned for small-format clinics that need appointment booking, treatment packages, payments, patient recalls and review generation in one place.",
      "The clinic pipeline follows seven stages: Enquiry, Booked, Visited, Treatment Plan, In Treatment, Completed and Recall. This structure helps clinic teams track the patient journey from the first enquiry through appointment booking and treatment completion to subsequent recall activities.",
      "The workspace includes eight objects: Patients, Doctors, Appointments, Treatments, Follow-ups, Packages, Payments and Reviews. These provide dedicated areas for organising patient information, doctor records, appointments, treatment activities, follow-up schedules, treatment packages, payment records and reviews.",
      "DigiCRM AI also includes two specialised AI agents in its Clinics industry pack: a Recall Agent and a Review Request Agent. The dashboard tracks four industry-specific KPIs: Booking Rate, Show-up Rate, Package Uptake and Review Score.",
      "The platform includes a client portal for documents, approvals, invoices and payments. Its reports and dashboards provide visibility into stage timing, revenue and team performance.",
      "The Clinics industry pack inherits the full DigiCRM AI platform, including CRM, marketing, sales, service, AI agents, workflow automation, verification and portal capabilities. Its pipeline stages are configured for clinics but can be renamed, reordered or expanded through workspace settings.",
    ],
  },
  {
    type: "features",
    id: "clinics-at-a-glance",
    eyebrow: "Industry at a Glance",
    title: "Clinics CRM at a Glance",
    items: [
      {
        title: "Industry",
        description: "Healthcare, Clinics.",
      },
      {
        title: "Solution",
        description: "DigiCRM AI Clinics CRM.",
      },
      {
        title: "Primary Focus",
        description:
          "Appointment booking, treatment packages, payments, patient recalls and review generation.",
      },
      {
        title: "Core Capabilities",
        description:
          "Appointment management, treatment tracking, package management, payment records, recall workflows and review requests.",
      },
      {
        title: "Pipeline Stages",
        description:
          "Enquiry, Booked, Visited, Treatment Plan, In Treatment, Completed and Recall.",
      },
      {
        title: "Workspace Objects",
        description:
          "Patients, Doctors, Appointments, Treatments, Follow-ups, Packages, Payments and Reviews.",
      },
      {
        title: "Dashboard KPIs",
        description:
          "Booking Rate, Show-up Rate, Package Uptake and Review Score.",
      },
      {
        title: "AI Agents",
        description: "Recall Agent and Review Request Agent.",
      },
      {
        title: "Client Portal",
        description: "Documents, approvals, invoices and payments.",
      },
      {
        title: "Reports and Dashboards",
        description: "Stage timing, revenue and team performance.",
      },
      {
        title: "Primary Users",
        description: "Clinic Owners, Front Desk and Doctors.",
      },
      {
        title: "Platform Components",
        description:
          "DigiCRM, DigiMarketing, DigiSales, DigiService, DigiAI, DigiFlow, DigiVerify and DigiPortal.",
      },
    ],
  },
  {
    type: "benefits",
    id: "why-clinics-choose-digicrm",
    eyebrow: "Why DigiCRM AI",
    title: "Why Clinics Choose DigiCRM AI",
    items: [
      {
        title: "Appointment Booking Management",
        description:
          "Appointment booking is central to clinic operations. Teams need to organise patient enquiries and monitor whether prospective patients have progressed to booked appointments. DigiCRM AI provides a dedicated Appointments object and a pipeline with separate Enquiry and Booked stages. This allows clinic teams to distinguish incoming patient enquiries from those that have progressed to appointment booking.",
      },
      {
        title: "Patient Journey Tracking",
        description:
          "The Clinics pipeline follows the patient journey through seven stages: Enquiry, Booked, Visited, Treatment Plan, In Treatment, Completed and Recall. Separating these stages provides a structured view of patient progression, from initial interest to treatment completion and subsequent recall.",
      },
      {
        title: "Treatment Plan and Treatment Tracking",
        description:
          "The pipeline includes separate Treatment Plan and In Treatment stages. This distinction allows clinic teams to identify patients who have reached the treatment-planning stage separately from those who are undergoing treatment. The Treatments object provides a dedicated workspace area for organising treatment-related records.",
      },
      {
        title: "Treatment Package Management",
        description:
          "Treatment packages are a specific part of the Clinics solution. The Packages object provides a dedicated area for package-related records, while Package Uptake is one of the four dashboard KPIs. This allows clinics to organise treatment packages and monitor their uptake alongside appointment and treatment activity.",
      },
      {
        title: "Patient Recall Management",
        description:
          "Patient recalls are an important part of the clinic workflow. DigiCRM AI includes a Recall stage, a dedicated Follow-ups object and a specialised Recall Agent. These capabilities support configured recall activities for patients who need subsequent appointments or follow-up interactions.",
      },
      {
        title: "WhatsApp Appointment Reminders",
        description:
          "The Clinics page specifically states that appointment reminders go out on WhatsApp automatically. This capability is intended to support appointment communication and patient attendance. The exact messaging setup, account requirements and integration method should be confirmed during implementation. The listed capability should not be interpreted as confirmation of unrestricted WhatsApp Business API automation.",
      },
      {
        title: "Review Generation",
        description:
          "The Clinics industry pack includes review generation as part of its positioning. It also provides a Reviews object and a specialised Review Request Agent. These capabilities support the organisation of review-related records and configured review-request activities. The agent should not be assumed to create, publish or control public reviews automatically.",
      },
      {
        title: "Payment and Revenue Visibility",
        description:
          "Payments are included as a dedicated workspace object, while revenue is part of the reporting and dashboard capabilities. The client portal also includes payments and invoices. Payment records and portal payment interactions should not be interpreted as confirmation of automatic payment processing or bank reconciliation. The precise payment workflow depends on configuration.",
      },
      {
        title: "Reports for Clinic Performance",
        description:
          "The Clinics industry pack includes dashboards covering stage timing, revenue and team performance. Its four dedicated KPIs are Booking Rate, Show-up Rate, Package Uptake and Review Score. These indicators help clinic owners and teams monitor appointment activity, patient attendance, treatment package uptake and review performance.",
      },
    ],
  },
  {
    type: "steps",
    id: "clinics-pipeline",
    eyebrow: "Patient Journey",
    title: "The Clinics Pipeline",
    description:
      "DigiCRM AI provides a seven-stage pipeline designed around the patient journey in a clinic.",
    items: [
      {
        title: "Enquiry",
        description: "Organises incoming patient enquiries.",
      },
      {
        title: "Booked",
        description:
          "Tracks patients who have progressed to appointment booking.",
      },
      {
        title: "Visited",
        description: "Represents patients who have reached the visit stage.",
      },
      {
        title: "Treatment Plan",
        description:
          "Identifies patients who have reached the treatment-planning stage.",
      },
      {
        title: "In Treatment",
        description: "Tracks patients undergoing treatment.",
      },
      {
        title: "Completed",
        description:
          "Represents patients who have reached treatment completion.",
      },
      {
        title: "Recall",
        description:
          "Organises patients who have progressed to the recall stage.",
      },
    ],
  },
  {
    type: "text",
    id: "clinics-pipeline-customisation",
    eyebrow: "Workspace Configuration",
    title: "Customising the Clinic Pipeline",
    paragraphs: [
      "The stages are configured for clinics. Teams can rename, reorder or add stages through workspace settings.",
      "This allows clinics to adapt the pipeline to their appointment processes, treatment categories and follow-up requirements.",
      "The seven-stage structure provides a common framework for monitoring patient progression without treating every appointment or treatment interaction as a separate, disconnected activity.",
    ],
  },
  {
    type: "features",
    id: "clinics-workspace-objects",
    eyebrow: "Workspace Structure",
    title: "Clinic Workspace Objects",
    description:
      "The Clinics industry pack includes eight workspace objects for organising patient and operational information.",
    items: [
      {
        title: "Patients",
        description: "Maintains patient-related records.",
      },
      {
        title: "Doctors",
        description:
          "Provides a dedicated area for doctor-related information.",
      },
      {
        title: "Appointments",
        description: "Organises appointment-related records.",
      },
      {
        title: "Treatments",
        description:
          "Provides a dedicated area for treatment-related records.",
      },
      {
        title: "Follow-ups",
        description: "Organises patient follow-up activities.",
      },
      {
        title: "Packages",
        description: "Maintains treatment package-related records.",
      },
      {
        title: "Payments",
        description: "Organises payment-related records.",
      },
      {
        title: "Reviews",
        description:
          "Provides a dedicated area for review-related records.",
      },
    ],
  },
  {
    type: "features",
    id: "clinics-enquiry-appointments",
    eyebrow: "Patient Enquiry Management",
    title: "Patient Enquiry and Appointment Management",
    description:
      "Patient enquiries are the starting point of the clinic's patient journey. Clinics need to organise incoming enquiries and move interested patients towards appointment booking. DigiCRM AI provides a dedicated Enquiry stage and an Appointments object for organising these activities.",
    items: [
      {
        title: "Enquiry Tracking",
        description:
          "The Enquiry stage represents the beginning of the configured clinic pipeline. It provides a defined point for organising prospective patient interactions before they progress to appointment booking.",
      },
      {
        title: "Appointment Booking",
        description:
          "The Booked stage identifies patients who have progressed from enquiry to appointment booking. The Appointments object provides a separate workspace area for appointment-related records.",
      },
      {
        title: "Visit Tracking",
        description:
          "The Visited stage distinguishes patients who have reached the visit milestone from those who have only booked an appointment. This creates a clear separation between appointment booking and actual patient visits.",
      },
      {
        title: "Booking and Attendance Visibility",
        description:
          "Booking Rate and Show-up Rate are separate dashboard KPIs. Booking Rate provides visibility into appointment booking activity, while Show-up Rate provides a measure of patient attendance according to the configured reporting rules. This distinction helps clinics monitor both appointment conversion and attendance.",
      },
    ],
  },
  {
    type: "features",
    id: "clinics-treatment-management",
    eyebrow: "Treatment Management",
    title: "Treatment Planning and Management",
    description:
      "Treatment planning and treatment delivery are represented as separate stages in the Clinics pipeline. This allows clinics to organise patient progression beyond the initial visit.",
    items: [
      {
        title: "Treatment Plan Stage",
        description:
          "The Treatment Plan stage identifies patients who have reached the treatment-planning milestone. It separates treatment planning from the initial patient visit and subsequent treatment activity.",
      },
      {
        title: "In Treatment Stage",
        description:
          "The In Treatment stage represents patients who are undergoing treatment. The Treatments object provides a dedicated workspace area for organising treatment-related records.",
      },
      {
        title: "Completed Stage",
        description:
          "The Completed stage represents patients who have reached the treatment-completion milestone. This provides a distinct point in the patient journey before subsequent recall activity.",
      },
      {
        title: "Treatment Records",
        description:
          "The Treatments object is designed to organise treatment-related information within the clinic workspace. The specific clinical documentation, treatment protocols, medical records and procedure-management functions are not detailed on the industry page and should not be assumed.",
      },
    ],
  },
  {
    type: "features",
    id: "clinics-package-management",
    eyebrow: "Treatment Packages",
    title: "Treatment Package Management",
    description:
      "Treatment packages are a core part of the Clinics industry pack. The solution includes a dedicated Packages object and a Package Uptake dashboard KPI.",
    items: [
      {
        title: "Package Records",
        description:
          "The Packages object provides a workspace area for organising treatment package-related records. This allows package information to be maintained separately from general patient, appointment and treatment records.",
      },
      {
        title: "Package Uptake",
        description:
          "Package Uptake measures package-related performance according to the configured reporting rules. It provides a dashboard-level view of how treatment packages are being adopted.",
      },
      {
        title: "Package Management Within the Patient Journey",
        description:
          "Treatment packages can be considered alongside the Treatment Plan and In Treatment stages. The industry page confirms package management and package uptake tracking, but does not specify package pricing rules, instalment structures, expiry conditions, discounts or automatic renewals.",
      },
    ],
  },
  {
    type: "features",
    id: "clinics-recall-follow-up",
    eyebrow: "Patient Follow-Ups",
    title: "Patient Recall and Follow-Up Management",
    description:
      "Patient recalls are an explicit part of the Clinics solution. The pipeline includes a Recall stage, while the workspace includes a dedicated Follow-ups object and a Recall Agent.",
    items: [
      {
        title: "Recall Stage",
        description:
          "The Recall stage represents patients who have progressed to the recall part of the clinic journey. It provides a separate milestone for organising subsequent patient interactions.",
      },
      {
        title: "Follow-ups Object",
        description:
          "The Follow-ups object provides a dedicated area for organising follow-up activities. This keeps follow-up records distinct from general patient, appointment and treatment records.",
      },
      {
        title: "Recall Agent",
        description:
          "The Recall Agent is a specialised AI agent included in the Clinics industry pack. It supports configured recall-related activities. Its exact triggers, instructions, communication channels and permitted actions depend on workspace configuration.",
      },
      {
        title: "WhatsApp Appointment Reminders",
        description:
          "The Clinics page states that appointment reminders go out on WhatsApp automatically. This supports appointment communication within the clinic workflow. The specific messaging setup and integration requirements depend on implementation.",
      },
      {
        title: "Follow-Up Coordination",
        description:
          "The combination of the Recall stage, Follow-ups object and Recall Agent provides a structured foundation for organising patient recall activities. The exact recall intervals, clinical follow-up rules and reminder schedules are not specified by the industry page.",
      },
    ],
  },
  {
    type: "features",
    id: "clinics-reviews",
    eyebrow: "Review Generation",
    title: "Review Generation and Patient Feedback",
    description:
      "Patient reviews are included in the Clinics solution as a specific operational area. The workspace provides a Reviews object and a Review Request Agent.",
    items: [
      {
        title: "Reviews Object",
        description:
          "The Reviews object provides a dedicated area for organising review-related records. This separates review information from patient, appointment and treatment records.",
      },
      {
        title: "Review Request Agent",
        description:
          "The Review Request Agent supports configured activities associated with requesting patient reviews. Its exact triggers, messaging channels, timing and actions depend on the configured agent and workflow.",
      },
      {
        title: "Review Score",
        description:
          "Review Score is one of the four dashboard KPIs. It provides visibility into review performance according to the workspace's configured reporting rules.",
      },
      {
        title: "Review Generation",
        description:
          "The Clinics solution includes review generation in its positioning. This should be understood as support for configured review-request activities and review-related records, rather than a guarantee of positive reviews or automatic publication on external review platforms.",
      },
    ],
  },
  {
    type: "features",
    id: "clinics-payments-revenue",
    eyebrow: "Payments & Revenue",
    title: "Payments and Revenue Management",
    description:
      "Payments are included as a dedicated object in the Clinics workspace. The platform also includes a client portal with invoices and payments, while reports and dashboards cover revenue.",
    items: [
      {
        title: "Payments Object",
        description:
          "The Payments object provides a dedicated area for organising payment-related records. This keeps payment information separate from appointments, treatments and package records.",
      },
      {
        title: "Invoices and Payments in the Client Portal",
        description:
          "The client portal includes invoices and payments. This provides a place for external users to access payment-related interactions within the configured portal experience.",
      },
      {
        title: "Revenue Reporting",
        description:
          "Revenue is included in the reporting and dashboard capabilities. This gives clinic owners a financial performance view alongside operational indicators such as Booking Rate and Package Uptake.",
      },
      {
        title: "Payment Workflow Scope",
        description:
          "Payment records and portal payment functionality should not be interpreted as confirmation of automatic payment processing, payment gateway integration or bank reconciliation. The exact payment workflow and any external connections depend on configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "clinics-ai-agents",
    eyebrow: "DigiAI",
    title: "AI Agents for Clinics",
    description:
      "DigiCRM AI includes two specialised AI agents in its Clinics industry pack.",
    items: [
      {
        title: "Recall Agent",
        description:
          "The Recall Agent supports configured activities associated with patient recalls. It is relevant to the Recall stage and the Follow-ups object. Its instructions, available tools, communication channels and permitted record updates depend on configuration.",
      },
      {
        title: "Review Request Agent",
        description:
          "The Review Request Agent supports configured activities associated with requesting patient reviews. It works alongside the Reviews object and the clinic's review-related workflows. The precise request timing, triggers, channels and actions depend on implementation.",
      },
      {
        title: "Approved Knowledge and Record Permissions",
        description:
          "The wider DigiCRM AI platform supports AI agents that answer from approved policy and update records within authorised permissions. Policy-related answers require published, approved knowledge. Any record updates must remain within the permissions assigned to the agent. These agents support configured operational activities and should not be treated as substitutes for clinical judgement or medical decision-making.",
      },
    ],
  },
  {
    type: "features",
    id: "clinics-dashboard-kpis",
    eyebrow: "Reports & Dashboards",
    title: "Reports and Dashboards for Clinics",
    description:
      "DigiCRM AI provides four dashboard KPIs designed for the Clinics industry pack.",
    items: [
      {
        title: "Booking Rate",
        description:
          "Booking Rate provides visibility into appointment booking activity. It helps clinic owners and front-desk teams monitor the progression from patient enquiries to booked appointments.",
      },
      {
        title: "Show-up Rate",
        description:
          "Show-up Rate provides a measure of patient attendance against booked appointments. It is relevant to appointment coordination and the No-show Reduction Agent available in the wider platform, although the Clinics industry pack specifically lists the Recall Agent and Review Request Agent.",
      },
      {
        title: "Package Uptake",
        description:
          "Package Uptake tracks treatment package adoption according to configured reporting rules. It complements the Packages object and provides a dashboard-level view of package performance.",
      },
      {
        title: "Review Score",
        description:
          "Review Score provides visibility into review-related performance. It complements the Reviews object and Review Request Agent.",
      },
      {
        title: "Stage Timing, Revenue and Team Performance",
        description:
          "In addition to its four industry-specific KPIs, the Clinics page identifies stage timing, revenue and team performance as reporting and dashboard capabilities. These views provide operational and business-performance context alongside appointment, package and review metrics.",
      },
    ],
  },
  {
    type: "features",
    id: "clinics-team-workflows",
    eyebrow: "Team Workflows",
    title: "How DigiCRM AI Supports Different Clinic Teams",
    items: [
      {
        title: "Clinic Owners",
        description:
          "Clinic owners can use the dashboard to monitor Booking Rate, Show-up Rate, Package Uptake and Review Score. Reports also cover stage timing, revenue and team performance, providing visibility into both patient workflow progression and clinic operations.",
      },
      {
        title: "Front Desk",
        description:
          "Front-desk teams are identified as a primary user group. The Enquiry, Booked and Visited stages provide a structured view of patient progression around appointments and visits. The Patients and Appointments objects provide dedicated areas for organising related records.",
      },
      {
        title: "Doctors",
        description:
          "Doctors are also identified as primary users of the Clinics industry pack. The Doctors object provides a dedicated area for doctor-related information, while the Treatments and Appointments objects organise treatment and appointment-related records.",
      },
    ],
  },
  {
    type: "features",
    id: "clinics-product-suite",
    eyebrow: "DigiCRM AI Platform",
    title: "How the DigiCRM AI Product Suite Supports Clinics",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. The Clinics workspace combines the wider product suite with a patient enquiry, appointment, treatment and recall pipeline.",
    items: [
      {
        title: "DigiCRM",
        description:
          "Core CRM for organising patient-related records and operational pipelines.",
      },
      {
        title: "DigiMarketing",
        description:
          "Supports campaigns, journeys, lead capture, segmentation and attribution.",
      },
      {
        title: "DigiSales",
        description: "Supports field and inside-sales execution.",
      },
      {
        title: "DigiService",
        description:
          "Supports customer support, tickets, escalations and SLA management.",
      },
      {
        title: "DigiAI",
        description: "Provides AI assistants and specialised agents.",
      },
      {
        title: "DigiFlow",
        description:
          "Provides no-code workflow building with triggers, conditions, AI decisions, actions, approvals and branching.",
      },
      {
        title: "DigiVerify",
        description:
          "Provides verification and KYC capabilities that can be used within workflows and records.",
      },
      {
        title: "DigiPortal",
        description: "Provides portals for customers, partners and dealers.",
      },
    ],
  },
  {
    type: "features",
    id: "clinics-use-cases",
    eyebrow: "Practical Applications",
    title: "Clinics CRM Use Cases",
    items: [
      {
        title: "Patient Enquiry Management",
        description:
          "Clinics can organise incoming patient enquiries through the Enquiry stage and the Patients object.",
      },
      {
        title: "Appointment Booking",
        description:
          "The Booked stage and Appointments object provide dedicated areas for organising appointment-related activity.",
      },
      {
        title: "Patient Visit Tracking",
        description:
          "The Visited stage distinguishes patients who have attended from those who have only booked appointments.",
      },
      {
        title: "Treatment Planning",
        description:
          "The Treatment Plan stage provides a separate milestone for organising treatment-planning progress.",
      },
      {
        title: "Treatment Management",
        description:
          "The In Treatment and Completed stages, together with the Treatments object, provide a structured view of treatment progression.",
      },
      {
        title: "Treatment Package Management",
        description:
          "The Packages object and Package Uptake KPI support the organisation and monitoring of treatment packages.",
      },
      {
        title: "Patient Recall",
        description:
          "The Recall stage, Follow-ups object and Recall Agent support configured patient recall activities.",
      },
      {
        title: "WhatsApp Appointment Reminders",
        description:
          "The Clinics page identifies automatic WhatsApp appointment reminders as a capability of the solution.",
      },
      {
        title: "Review Requests",
        description:
          "The Reviews object and Review Request Agent support configured review-request activities and review-related record management.",
      },
      {
        title: "Payment and Revenue Tracking",
        description:
          "The Payments object, client portal and revenue reporting provide dedicated areas for organising payment-related records and monitoring revenue.",
      },
      {
        title: "Clinic Performance Monitoring",
        description:
          "Booking Rate, Show-up Rate, Package Uptake and Review Score provide a clinic-specific dashboard view of operational performance.",
      },
    ],
  },
  {
    type: "benefits",
    id: "clinics-benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of an Industry-Specific Clinics CRM",
    items: [
      {
        title: "A Patient Journey-Based Pipeline",
        description:
          "The seven-stage pipeline follows the progression from Enquiry to Recall, with separate milestones for booking, visiting, treatment planning, treatment and completion.",
      },
      {
        title: "Centralised Appointment Organisation",
        description:
          "The Appointments object and separate Booked and Visited stages provide a structured way to organise appointment-related activity.",
      },
      {
        title: "Treatment and Package Visibility",
        description:
          "The Treatments and Packages objects, along with the Package Uptake KPI, provide dedicated areas for organising treatment and package-related information.",
      },
      {
        title: "Structured Patient Recall",
        description:
          "The Recall stage, Follow-ups object and Recall Agent support configured follow-up and recall activities.",
      },
      {
        title: "Appointment Reminder Support",
        description:
          "The Clinics page identifies automatic WhatsApp appointment reminders as part of the solution.",
      },
      {
        title: "Review Request Management",
        description:
          "The Review Request Agent and Reviews object support configured review-request activities and review-related records.",
      },
      {
        title: "Operational and Revenue Reporting",
        description:
          "Stage timing, revenue and team performance are included in the reporting capabilities, alongside four clinic-specific KPIs.",
      },
      {
        title: "Configurable Clinic Workspace",
        description:
          "The pipeline can be renamed, reordered or expanded through workspace settings. The industry pack also inherits the wider platform's terminology, fields, stages and KPIs.",
      },
    ],
  },
  {
    type: "faq",
    id: "clinics-faqs",
    eyebrow: "FAQs",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What is DigiCRM AI for Clinics?",
        answer:
          "DigiCRM AI for Clinics is an industry-configured CRM workspace designed for small-format clinics. It brings appointment booking, treatment packages, payments, patient recalls and review generation into one place.",
      },
      {
        question: "Who can use DigiCRM AI Clinics CRM?",
        answer:
          "The Clinics industry pack is designed primarily for clinic owners, front-desk teams and doctors.",
      },
      {
        question: "What are the main features of DigiCRM AI for clinics?",
        answer:
          "Its main capabilities include patient enquiry management, appointment booking, visit tracking, treatment planning, treatment management, package management, patient recalls, payment records, review requests and performance dashboards.",
      },
      {
        question: "Which stages are available in the Clinics pipeline?",
        answer:
          "The seven configured stages are Enquiry, Booked, Visited, Treatment Plan, In Treatment, Completed and Recall.",
      },
      {
        question: "Can clinics customise the pipeline?",
        answer:
          "Yes. Clinics can rename, reorder or add stages through workspace settings.",
      },
      {
        question:
          "Which workspace objects are available in the Clinics industry pack?",
        answer:
          "The eight objects are Patients, Doctors, Appointments, Treatments, Follow-ups, Packages, Payments and Reviews.",
      },
      {
        question: "Does DigiCRM AI support appointment booking?",
        answer:
          "Yes. Appointment booking is part of the Clinics solution, and the workspace includes an Appointments object and a dedicated Booked stage.",
      },
      {
        question: "Does DigiCRM AI support WhatsApp appointment reminders?",
        answer:
          "Yes. The Clinics page states that appointment reminders go out on WhatsApp automatically. The exact messaging setup and integration method depend on implementation.",
      },
      {
        question: "Can the platform track patient visits?",
        answer:
          "Yes. Visited is a separate stage in the clinic pipeline, distinguishing patients who have visited from those who have only booked appointments.",
      },
      {
        question: "Does DigiCRM AI support treatment planning?",
        answer:
          "Yes. Treatment Plan is a dedicated stage in the pipeline, followed by In Treatment and Completed.",
      },
      {
        question: "Can clinics manage treatment packages?",
        answer:
          "Yes. The Clinics workspace includes a Packages object, and Package Uptake is one of its dashboard KPIs.",
      },
      {
        question: "What is the Recall Agent?",
        answer:
          "The Recall Agent is a specialised AI agent included in the Clinics industry pack. It supports configured activities associated with patient recall and follow-up.",
      },
      {
        question: "Can DigiCRM AI manage patient follow-ups?",
        answer:
          "Yes. The workspace includes a Follow-ups object and a Recall stage for organising follow-up and recall activities.",
      },
      {
        question: "Does DigiCRM AI support review generation?",
        answer:
          "Yes. Review generation is part of the Clinics solution's positioning. The workspace includes a Reviews object and a Review Request Agent for configured review-request activities.",
      },
      {
        question: "What is the Review Request Agent?",
        answer:
          "The Review Request Agent is a specialised AI agent designed to support configured activities associated with requesting patient reviews.",
      },
      {
        question: "Which dashboard KPIs are available for clinics?",
        answer:
          "The four listed KPIs are Booking Rate, Show-up Rate, Package Uptake and Review Score.",
      },
      {
        question: "Can clinics monitor revenue and team performance?",
        answer:
          "Yes. The Clinics page identifies stage timing, revenue and team performance as reporting and dashboard capabilities.",
      },
      {
        question: "Does DigiCRM AI include payment management for clinics?",
        answer:
          "The Clinics workspace includes a Payments object, while the client portal includes invoices and payments. The exact payment workflow depends on configuration.",
      },
      {
        question: "Does DigiCRM AI provide a client portal for clinics?",
        answer:
          "Yes. The client portal includes Documents, Approvals, Invoices and Payments.",
      },
      {
        question:
          "Does DigiCRM AI replace clinic management or clinical software?",
        answer:
          "The Clinics industry page describes CRM capabilities covering patient enquiries, appointments, treatments, packages, payments, recalls and reviews. It does not establish that DigiCRM AI replaces electronic medical records, electronic health records, clinical decision-support systems or specialised clinical software.",
      },
    ],
  },
];

export default function ClinicsContent() {
  return <ProductContentRenderer sections={sections} />;
}
