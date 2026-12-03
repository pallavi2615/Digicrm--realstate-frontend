
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "hospitals-overview",
    eyebrow: "Healthcare",
    title:
      "Hospital CRM Software: Patient Enquiry Management, Admissions and Post-Discharge Follow-Up",
    paragraphs: [
      "Hospitals manage several interconnected patient-facing processes, from the first enquiry and department selection to consultation scheduling, admission, discharge and follow-up. These activities often involve multiple teams, including hospital marketing, front-desk staff, doctors, department heads, billing teams and insurance or TPA coordinators.",
      "DigiCRM AI for Hospitals is an industry-configured CRM workspace designed to organise these interactions through a structured, department-wise patient journey. It brings patient enquiry management, referrals, admissions, TPA and insurance coordination, and post-discharge follow-up into a common operating environment.",
      "The hospital pipeline contains eight configured stages: Enquiry, Triage, Consult Booked, Consulted, Advised Admission, Admitted, Discharged and Follow-up. This structure provides a defined progression from the initial patient enquiry to consultation, admission and subsequent follow-up.",
      "The workspace includes dedicated objects for Patients, Doctors, Departments, Appointments, Admissions, Enquiries, Referrals, Insurance/TPA, Billing, Follow-ups and Feedback. These provide separate areas for organising patient-related information and the operational activities associated with the hospital journey.",
      "DigiCRM AI also includes two specialised AI agents in its Hospitals industry pack: an Enquiry Triage Agent and a No-show Reduction Agent. The dashboard tracks four industry-specific KPIs: Enquiry to Consult, No-show Rate, Referral Share and Follow-up Compliance.",
      "The platform includes a client portal for documents, approvals, invoices and payments. It also supports multi-unit hospital groups, with each unit isolated through its own roles and dashboards.",
      "The Hospitals industry pack inherits the full DigiCRM AI platform, including its CRM, marketing, sales, service, AI, workflow automation, verification and portal products. The industry workspace can be configured around the terminology, fields, stages and KPIs relevant to hospital operations.",
    ],
  },
  {
    type: "features",
    id: "hospitals-at-a-glance",
    eyebrow: "Industry at a Glance",
    title: "Hospital CRM at a Glance",
    items: [
      {
        title: "Industry",
        description: "Healthcare, Hospitals.",
      },
      {
        title: "Solution",
        description: "DigiCRM AI Hospitals CRM.",
      },
      {
        title: "Primary Focus",
        description:
          "Patient enquiries, department-wise routing, referrals, consultations, admissions and post-discharge follow-up.",
      },
      {
        title: "Core Capabilities",
        description:
          "Enquiry management, patient triage, appointment coordination, referral tracking, admission management and TPA/insurance coordination.",
      },
      {
        title: "Pipeline Stages",
        description:
          "Enquiry, Triage, Consult Booked, Consulted, Advised Admission, Admitted, Discharged and Follow-up.",
      },
      {
        title: "Workspace Objects",
        description:
          "Patients, Doctors, Departments, Appointments, Admissions, Enquiries, Referrals, Insurance/TPA, Billing, Follow-ups and Feedback.",
      },
      {
        title: "Dashboard KPIs",
        description:
          "Enquiry to Consult, No-show Rate, Referral Share and Follow-up Compliance.",
      },
      {
        title: "AI Agents",
        description: "Enquiry Triage Agent and No-show Reduction Agent.",
      },
      {
        title: "Client Portal",
        description: "Documents, approvals, invoices and payments.",
      },
      {
        title: "Multi-Unit Management",
        description:
          "Separate roles and dashboards for each hospital unit.",
      },
      {
        title: "Primary Users",
        description:
          "Hospital Marketing, Front Desk and Department Heads.",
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
    id: "why-hospitals-choose-digicrm",
    eyebrow: "Why DigiCRM AI",
    title: "Why Hospitals Choose DigiCRM AI",
    description:
      "A structured, department-wise environment for organising patient enquiries, consultations, admissions and follow-up activities.",
    items: [
      {
        title: "Department-Wise Patient Enquiry Routing",
        description:
          "Hospitals receive enquiries from patients looking for different departments, doctors and healthcare services. DigiCRM AI is designed to route patient enquiries to the appropriate department. Its Departments, Doctors and Enquiries objects provide dedicated areas for organising the information involved in this process.",
      },
      {
        title: "Structured Patient Enquiry Management",
        description:
          "The Enquiry stage represents the beginning of the hospital pipeline. It provides a defined point for organising incoming patient enquiries before they move to triage and consultation booking. The Patients and Enquiries objects provide separate workspace areas for patient-related and enquiry-related records.",
      },
      {
        title: "Patient Triage and Consultation Coordination",
        description:
          "The hospital pipeline includes a Triage stage followed by Consult Booked and Consulted. This separates the initial enquiry from triage and consultation-related progress. The Enquiry Triage Agent supports configured activities associated with patient enquiry triage.",
      },
      {
        title: "Referral Management",
        description:
          "Referral management is explicitly included in the Hospitals solution. The Referrals object provides a dedicated workspace area for organising referral-related records. Referral Share is also one of the four dashboard KPIs.",
      },
      {
        title: "Admission Management",
        description:
          "The hospital pipeline includes separate stages for Advised Admission and Admitted. This distinction helps teams track patients who have been advised admission separately from those who have reached the admission stage. The Admissions object provides a dedicated area for organising admission-related records.",
      },
      {
        title: "TPA and Insurance Coordination",
        description:
          "DigiCRM AI specifically includes TPA and insurance coordination in its Hospitals solution. The Insurance/TPA object provides a dedicated workspace area for organising related records. Exact insurer integrations, claim processing capabilities, authorisation procedures and settlement workflows depend on the configured implementation.",
      },
      {
        title: "Discharge and Post-Discharge Follow-Up",
        description:
          "DigiCRM AI includes Discharged and Follow-up as separate pipeline stages. It also provides a dedicated Follow-ups object and tracks Follow-up Compliance as a dashboard KPI. This creates a structured way to organise post-discharge follow-up activities.",
      },
      {
        title: "AI Agents for Enquiry Triage and No-Show Reduction",
        description:
          "The Hospitals industry pack includes an Enquiry Triage Agent and a No-show Reduction Agent. They support configured activities associated with patient enquiry triage and reducing missed consultations or appointments. Their exact triggers, communication methods, tasks and permitted record updates depend on workspace configuration.",
      },
      {
        title: "Multi-Unit Hospital Management",
        description:
          "DigiCRM AI supports multi-unit hospital groups. Each unit is isolated with its own roles and dashboards. This provides a structure for hospital groups that operate multiple units and need separate access arrangements and reporting views.",
      },
      {
        title: "Client Portal for Documents and Payments",
        description:
          "The client portal includes Documents, Approvals, Invoices and Payments. This provides an external workspace for document-related and financial interactions associated with the hospital's configured processes. Exact portal permissions, payment workflows and external connections depend on configuration.",
      },
    ],
  },
  {
    type: "steps",
    id: "hospitals-pipeline",
    eyebrow: "Patient Journey",
    title: "The Hospitals Pipeline",
    description:
      "DigiCRM AI provides an eight-stage pipeline designed around the patient journey, from the first enquiry to post-discharge follow-up.",
    items: [
      {
        title: "Enquiry",
        description: "Organises incoming patient enquiries.",
      },
      {
        title: "Triage",
        description: "Represents the triage stage following an enquiry.",
      },
      {
        title: "Consult Booked",
        description:
          "Tracks patients who have reached the consultation-booking stage.",
      },
      {
        title: "Consulted",
        description:
          "Identifies patients who have progressed to consultation.",
      },
      {
        title: "Advised Admission",
        description:
          "Represents patients who have been advised admission.",
      },
      {
        title: "Admitted",
        description: "Tracks patients who have reached the admission stage.",
      },
      {
        title: "Discharged",
        description:
          "Represents patients who have progressed to discharge.",
      },
      {
        title: "Follow-up",
        description: "Organises the post-discharge follow-up stage.",
      },
    ],
  },
  {
    type: "text",
    id: "hospitals-pipeline-customisation",
    eyebrow: "Workspace Configuration",
    title: "Customising the Hospital Pipeline",
    paragraphs: [
      "The pipeline stages are configured for hospitals. Teams can rename, reorder or add stages through workspace settings.",
      "This allows hospitals to adapt the pipeline to their department structures and internal patient coordination processes.",
      "The configured stages provide a common framework for monitoring patient progression across enquiry handling, triage, consultation, admission, discharge and follow-up.",
    ],
  },
  {
    type: "features",
    id: "hospitals-workspace-objects",
    eyebrow: "Workspace Structure",
    title: "Hospital Workspace Objects",
    description:
      "The Hospitals industry pack includes eleven workspace objects for organising patient, department and operational information.",
    items: [
      {
        title: "Patients",
        description: "Maintains patient-related records.",
      },
      {
        title: "Doctors",
        description: "Provides a dedicated area for doctor-related information.",
      },
      {
        title: "Departments",
        description: "Organises hospital department information.",
      },
      {
        title: "Appointments",
        description: "Maintains appointment-related records.",
      },
      {
        title: "Admissions",
        description: "Organises admission-related information.",
      },
      {
        title: "Enquiries",
        description: "Tracks incoming patient enquiries.",
      },
      {
        title: "Referrals",
        description:
          "Provides a dedicated area for referral-related records.",
      },
      {
        title: "Insurance/TPA",
        description:
          "Organises insurance and third-party administrator-related records.",
      },
      {
        title: "Billing",
        description: "Provides a workspace area for billing-related records.",
      },
      {
        title: "Follow-ups",
        description: "Organises follow-up activities.",
      },
      {
        title: "Feedback",
        description:
          "Provides a dedicated area for feedback-related records.",
      },
    ],
  },
  {
    type: "features",
    id: "hospital-patient-enquiries",
    eyebrow: "Patient Enquiry Management",
    title: "Patient Enquiry Management for Hospitals",
    description:
      "Patient enquiries are the starting point of the hospital's patient acquisition and coordination journey. Hospitals need to organise incoming enquiries, identify the appropriate department and move patients towards consultation.",
    items: [
      {
        title: "Incoming Patient Enquiries",
        description:
          "The Enquiry stage represents the first step in the configured hospital pipeline. The Enquiries object provides a dedicated area for organising incoming enquiries, while the Patients object maintains patient-related records.",
      },
      {
        title: "Department-Wise Routing",
        description:
          "The Hospitals solution specifically supports routing patient enquiries to the right department. The Departments object provides a dedicated workspace area for department information. The Doctors object provides a separate area for doctor-related records.",
      },
      {
        title: "Enquiry Progression",
        description:
          "After Enquiry, records can progress to Triage and Consult Booked. The separate stages help teams distinguish incoming enquiries from those that have moved towards consultation.",
      },
      {
        title: "Hospital Marketing and Enquiry Management",
        description:
          "Hospital Marketing is one of the primary user groups identified for this industry pack. The full platform also includes DigiMarketing, which supports campaigns, journeys, lead capture, segmentation and attribution. The specific campaign channels and external connections enabled for a hospital depend on configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "hospital-triage-consultation",
    eyebrow: "Patient Coordination",
    title: "Patient Triage and Consultation Management",
    description:
      "Triage and consultation are separate stages in the Hospitals pipeline. DigiCRM AI provides a structured progression from Enquiry to Triage, Consult Booked and Consulted.",
    items: [
      {
        title: "Triage Stage",
        description:
          "The Triage stage follows the initial Enquiry stage. It provides a separate milestone for organising the triage-related part of the patient journey. The Enquiry Triage Agent is included to support configured activities associated with this stage.",
      },
      {
        title: "Consultation Booking",
        description:
          "Consult Booked is a dedicated pipeline stage for patients who have progressed to consultation booking. The Appointments object provides a separate workspace area for appointment-related records.",
      },
      {
        title: "Consultation Tracking",
        description:
          "The Consulted stage represents the next milestone after consultation booking. Separating Consult Booked from Consulted provides visibility into the difference between a booked consultation and a consultation that has progressed to the consulted stage.",
      },
      {
        title: "Doctor and Department Records",
        description:
          "The Doctors and Departments objects provide dedicated areas for organising doctor-related and department-related information. The precise appointment scheduling rules, doctor availability functions, calendar integrations and clinical scheduling capabilities are not specified by the industry page.",
      },
    ],
  },
  {
    type: "features",
    id: "hospital-referral-management",
    eyebrow: "Referral Management",
    title: "Referral Management in Hospitals",
    description:
      "Referrals are an important part of hospital enquiry and patient coordination. DigiCRM AI includes referrals as a specific part of its Hospitals solution, with a dedicated Referrals object and a Referral Share dashboard KPI.",
    items: [
      {
        title: "Referral Records",
        description:
          "The Referrals object provides a workspace area for organising referral-related information. This allows referral records to be maintained separately from general patient enquiries and other hospital records.",
      },
      {
        title: "Referral Share",
        description:
          "Referral Share is one of the four industry-specific dashboard KPIs. It provides a measure of referral contribution according to the workspace's configured reporting rules.",
      },
      {
        title: "Referral Visibility",
        description:
          "Tracking referrals alongside enquiries and consultation progression gives hospitals a way to monitor referral-related activity within the broader patient journey. The industry page does not specify referral partner portals, automated referral attribution methods or referral commission management.",
      },
    ],
  },
  {
    type: "features",
    id: "hospital-admission-management",
    eyebrow: "Admission Management",
    title: "Hospital Admission Management",
    description:
      "Admission is a distinct part of the patient journey and is represented through two stages in the hospital pipeline.",
    items: [
      {
        title: "Advised Admission",
        description:
          "The Advised Admission stage identifies patients who have reached the admission-advised milestone. This allows hospitals to distinguish patients who have been advised admission from those who have already been admitted.",
      },
      {
        title: "Admitted",
        description:
          "The Admitted stage represents patients who have progressed to admission. The Admissions object provides a dedicated workspace area for organising admission-related records.",
      },
      {
        title: "Connecting Consultation and Admission",
        description:
          "The pipeline connects Consulted, Advised Admission and Admitted as separate stages. This gives teams a structured view of patient progression from consultation to the admission process. The specific clinical admission criteria, bed allocation, ward management, discharge approval and hospital information system integrations are not defined by the industry page.",
      },
    ],
  },
  {
    type: "features",
    id: "hospital-tpa-insurance",
    eyebrow: "Insurance Coordination",
    title: "TPA and Insurance Coordination",
    description:
      "The Hospitals industry pack specifically includes TPA and insurance coordination. Insurance-related activities can form part of the patient journey, requiring hospitals to organise relevant records and coordinate with third-party administrators or insurers.",
    items: [
      {
        title: "Insurance/TPA Workspace Object",
        description:
          "The Insurance/TPA object provides a dedicated area for organising insurance and third-party administrator-related information. This keeps these records distinct from the general Patients, Admissions and Billing objects.",
      },
      {
        title: "Coordination Within the Patient Journey",
        description:
          "TPA and insurance coordination is included in the overall Hospitals solution alongside referrals, admissions and post-discharge follow-up. The industry page does not specify automated claim submission, insurer API integrations, cashless pre-authorisation, claim adjudication or settlement processing. These capabilities should not be assumed without a configured implementation.",
      },
    ],
  },
  {
    type: "features",
    id: "hospital-discharge-follow-up",
    eyebrow: "Continuity of Care",
    title: "Discharge and Post-Discharge Follow-Up",
    description:
      "Discharge is followed by a dedicated Follow-up stage in the Hospitals pipeline. This reflects the need to organise patient interactions beyond the admission period.",
    items: [
      {
        title: "Discharged Stage",
        description:
          "The Discharged stage represents patients who have reached the discharge milestone. It separates discharge-related progress from earlier consultation and admission activities.",
      },
      {
        title: "Follow-up Stage",
        description:
          "The Follow-up stage provides a defined point for post-discharge activities. The Follow-ups object provides a dedicated area for organising follow-up records.",
      },
      {
        title: "Follow-up Compliance",
        description:
          "Follow-up Compliance is one of the four dashboard KPIs included in the Hospitals industry pack. It provides visibility into follow-up activity according to the configured reporting rules.",
      },
      {
        title: "Feedback",
        description:
          "The Feedback object provides a dedicated workspace area for organising feedback-related records. This adds a separate place for feedback within the broader patient coordination environment.",
      },
    ],
  },
  {
    type: "features",
    id: "hospital-ai-agents",
    eyebrow: "DigiAI",
    title: "AI Agents for Hospitals",
    description:
      "DigiCRM AI includes two specialised AI agents in its Hospitals industry pack.",
    items: [
      {
        title: "Enquiry Triage Agent",
        description:
          "The Enquiry Triage Agent supports configured activities associated with patient enquiry triage. It is relevant to the progression from the Enquiry stage to Triage and subsequent consultation coordination. Its exact instructions, knowledge sources, available tools and permitted record updates depend on the configured workspace.",
      },
      {
        title: "No-show Reduction Agent",
        description:
          "The No-show Reduction Agent supports configured activities associated with reducing missed appointments or consultations. It is relevant to the Consult Booked stage and appointment-related coordination. The exact reminder schedule, communication channels, triggers and follow-up actions depend on configuration.",
      },
      {
        title: "Approved Knowledge and Record Permissions",
        description:
          "The wider DigiCRM AI platform supports AI agents that answer from approved policy and update records within authorised permissions. Policy-related answers require published, approved knowledge. Record updates must remain within the permissions assigned to the agent. These agents should be understood as configured operational assistants, not as substitutes for clinical judgement or medical decision-making.",
      },
    ],
  },
  {
    type: "features",
    id: "hospital-multi-unit-management",
    eyebrow: "Multi-Unit Management",
    title: "Multi-Unit Hospital Group Management",
    description:
      "DigiCRM AI supports hospital groups that operate multiple units. The Hospitals industry page confirms that each unit is isolated with its own roles and dashboards.",
    items: [
      {
        title: "Separate Unit Access",
        description:
          "Each hospital unit has its own roles. This provides a structure for separating access between units within a multi-unit hospital group.",
      },
      {
        title: "Unit-Level Dashboards",
        description:
          "Each unit also has its own dashboards. This allows reporting views to remain separated at the unit level.",
      },
      {
        title: "Multi-Unit Operations",
        description:
          "The multi-unit structure is relevant to hospital groups that need to organise operations across separate facilities or units. The exact hierarchy, group-level reporting, cross-unit patient access and consolidation rules are not specified by the industry page.",
      },
    ],
  },
  {
    type: "features",
    id: "hospital-client-portal",
    eyebrow: "DigiPortal",
    title: "Client Portal for Hospitals",
    description:
      "DigiCRM AI includes a client portal with four listed areas: Documents, Approvals, Invoices and Payments.",
    items: [
      {
        title: "Documents",
        description:
          "The portal provides a place for document-related interactions. This can support document activities associated with the hospital's configured patient-facing processes.",
      },
      {
        title: "Approvals",
        description:
          "Approvals are included as a client portal capability. The exact approval types, authorised users and decision processes depend on configuration.",
      },
      {
        title: "Invoices",
        description:
          "The portal includes invoice-related functionality for external users. The Billing object also provides a separate workspace area for billing-related records.",
      },
      {
        title: "Payments",
        description:
          "Payments are listed as a portal capability. This should not be interpreted as confirmation of automatic payment processing, insurance settlement, cashless claim processing or bank reconciliation. The exact payment workflow and external connections depend on configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "hospital-dashboard-kpis",
    eyebrow: "Reports & Dashboards",
    title: "Reports and Dashboards for Hospitals",
    description:
      "DigiCRM AI provides four dashboard KPIs designed for the Hospitals industry pack.",
    items: [
      {
        title: "Enquiry to Consult",
        description:
          "Tracks progression from initial patient enquiry to consultation. It helps hospital teams understand how enquiries move through the early stages of the patient journey.",
      },
      {
        title: "No-show Rate",
        description:
          "Provides visibility into missed or unattended appointments or consultations. It is particularly relevant to appointment coordination and the No-show Reduction Agent. The precise calculation and reporting period depend on workspace configuration.",
      },
      {
        title: "Referral Share",
        description:
          "Tracks referral contribution within the hospital's configured reporting framework. It complements the Referrals object and provides a dashboard-level view of referral activity.",
      },
      {
        title: "Follow-up Compliance",
        description:
          "Measures follow-up activity against the configured process. It complements the Follow-up stage and the Follow-ups object, providing a reporting view of post-discharge coordination.",
      },
    ],
  },
  {
    type: "features",
    id: "hospital-team-workflows",
    eyebrow: "Team Workflows",
    title: "How DigiCRM AI Supports Different Hospital Teams",
    items: [
      {
        title: "Hospital Marketing",
        description:
          "Hospital Marketing is identified as a primary user group. The team can work with enquiry-related records and the broader campaign capabilities inherited from DigiCRM AI. The Leads and Enquiries objects provide dedicated areas for organising prospective patient interactions.",
      },
      {
        title: "Front Desk",
        description:
          "The Front Desk is a primary user group for the Hospitals industry pack. The pipeline provides a structured view of enquiries, triage, consultation booking and consultation progression. The Patients, Doctors, Departments and Appointments objects provide separate areas for organising related records.",
      },
      {
        title: "Department Heads",
        description:
          "Department Heads are also identified as primary users. The department-wise enquiry routing capability and Departments object provide a structure for organising patient enquiries around hospital departments.",
      },
      {
        title: "Multi-Unit Hospital Teams",
        description:
          "Hospital groups can use separate roles and dashboards for each unit. This supports unit-level access and reporting arrangements within the wider hospital workspace.",
      },
    ],
  },
  {
    type: "features",
    id: "hospital-product-suite",
    eyebrow: "DigiCRM AI Platform",
    title: "How the DigiCRM AI Product Suite Supports Hospitals",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. The Hospitals workspace combines the wider product suite with a patient enquiry, consultation, admission and follow-up pipeline.",
    items: [
      {
        title: "DigiCRM",
        description:
          "Core CRM for organising enquiries, patient-related records and operational pipelines.",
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
    id: "hospital-use-cases",
    eyebrow: "Practical Applications",
    title: "Hospital CRM Use Cases",
    items: [
      {
        title: "Patient Enquiry Management",
        description:
          "Hospitals can organise incoming patient enquiries through the Enquiries object and track their progression through the Enquiry and Triage stages.",
      },
      {
        title: "Department-Wise Enquiry Routing",
        description:
          "Patient enquiries can be routed to the appropriate department, with dedicated Departments and Doctors objects available in the workspace.",
      },
      {
        title: "Patient Triage",
        description:
          "The Triage stage and Enquiry Triage Agent support configured triage-related activities.",
      },
      {
        title: "Appointment Coordination",
        description:
          "The Consult Booked and Consulted stages provide separate milestones for consultation progression. The Appointments object organises appointment-related records.",
      },
      {
        title: "Referral Management",
        description:
          "The Referrals object and Referral Share KPI provide dedicated areas for organising and monitoring referral-related activity.",
      },
      {
        title: "Admission Tracking",
        description:
          "The Advised Admission and Admitted stages help distinguish between patients advised admission and those who have reached the admission stage.",
      },
      {
        title: "TPA and Insurance Coordination",
        description:
          "The Insurance/TPA object provides a dedicated workspace area for insurance and third-party administrator-related records.",
      },
      {
        title: "Discharge Management",
        description:
          "The Discharged stage provides a separate milestone within the hospital pipeline.",
      },
      {
        title: "Post-Discharge Follow-Up",
        description:
          "The Follow-up stage, Follow-ups object and Follow-up Compliance KPI support the organisation and monitoring of follow-up activities.",
      },
      {
        title: "Appointment No-show Reduction",
        description:
          "The No-show Reduction Agent supports configured activities associated with reducing missed appointments or consultations.",
      },
      {
        title: "Multi-Unit Hospital Management",
        description:
          "Each hospital unit can have its own roles and dashboards, supporting separated access and reporting arrangements.",
      },
      {
        title: "Patient-Facing Document and Payment Interactions",
        description:
          "The client portal includes documents, approvals, invoices and payments for configured external interactions.",
      },
    ],
  },
  {
    type: "benefits",
    id: "hospital-benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of an Industry-Specific Hospital CRM",
    items: [
      {
        title: "A Patient Journey-Based Pipeline",
        description:
          "The eight-stage pipeline follows the progression from Enquiry to Follow-up, with separate stages for triage, consultation, admission and discharge.",
      },
      {
        title: "Department-Wise Enquiry Management",
        description:
          "Patient enquiries can be routed to the appropriate department, helping hospitals organise incoming requests around their departmental structure.",
      },
      {
        title: "Structured Referral Tracking",
        description:
          "The Referrals object and Referral Share KPI provide dedicated support for organising and monitoring referral-related activity.",
      },
      {
        title: "Better Consultation Visibility",
        description:
          "Separate Consult Booked and Consulted stages help distinguish appointment booking from consultation progression.",
      },
      {
        title: "Admission and Insurance Coordination",
        description:
          "The Advised Admission and Admitted stages, together with the Insurance/TPA object, provide a structured environment for organising admission and insurance-related records.",
      },
      {
        title: "Post-Discharge Follow-Up",
        description:
          "The Follow-up stage, Follow-ups object and Follow-up Compliance KPI support ongoing patient coordination after discharge.",
      },
      {
        title: "AI-Supported Operational Workflows",
        description:
          "The Enquiry Triage Agent and No-show Reduction Agent support configured activities associated with enquiry handling and appointment attendance.",
      },
      {
        title: "Multi-Unit Access and Reporting",
        description:
          "Each hospital unit can have its own roles and dashboards, providing a structure for multi-unit hospital groups.",
      },
      {
        title: "Configurable Hospital Workspace",
        description:
          "The pipeline can be renamed, reordered or expanded through workspace settings. The industry pack also inherits the wider platform's terminology, fields, stages and KPIs.",
      },
    ],
  },
  {
    type: "faq",
    id: "hospital-faqs",
    eyebrow: "FAQs",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What is DigiCRM AI for Hospitals?",
        answer:
          "DigiCRM AI for Hospitals is an industry-configured CRM workspace designed to manage patient enquiries, department-wise routing, referrals, consultations, admissions, TPA and insurance coordination, discharge and post-discharge follow-up.",
      },
      {
        question: "Who can use DigiCRM AI Hospitals CRM?",
        answer:
          "The Hospitals industry pack is designed primarily for hospital marketing teams, front-desk staff and department heads.",
      },
      {
        question: "What are the main features of DigiCRM AI for hospitals?",
        answer:
          "Its main capabilities include patient enquiry management, department-wise routing, triage tracking, consultation coordination, referral management, admission tracking, TPA and insurance coordination, post-discharge follow-up, AI agents, client portals and multi-unit management.",
      },
      {
        question: "Which stages are available in the Hospitals pipeline?",
        answer:
          "The eight configured stages are Enquiry, Triage, Consult Booked, Consulted, Advised Admission, Admitted, Discharged and Follow-up.",
      },
      {
        question: "Can hospitals customise the pipeline?",
        answer:
          "Yes. Hospitals can rename, reorder or add pipeline stages through workspace settings.",
      },
      {
        question:
          "Which workspace objects are available in the Hospitals industry pack?",
        answer:
          "The eleven objects are Patients, Doctors, Departments, Appointments, Admissions, Enquiries, Referrals, Insurance/TPA, Billing, Follow-ups and Feedback.",
      },
      {
        question:
          "Does DigiCRM AI support department-wise patient enquiry routing?",
        answer:
          "Yes. The Hospitals solution is specifically designed to route patient enquiries to the appropriate department.",
      },
      {
        question: "What is the Enquiry Triage Agent?",
        answer:
          "The Enquiry Triage Agent is a specialised AI agent included in the Hospitals industry pack. It supports configured activities associated with patient enquiry triage.",
      },
      {
        question: "Does DigiCRM AI support appointment coordination?",
        answer:
          "The hospital pipeline includes Consult Booked and Consulted stages, and the workspace includes an Appointments object for appointment-related records.",
      },
      {
        question: "What is the No-show Reduction Agent?",
        answer:
          "The No-show Reduction Agent is a specialised AI agent designed to support configured activities associated with reducing missed appointments or consultations.",
      },
      {
        question: "Can DigiCRM AI manage hospital referrals?",
        answer:
          "Yes. The Hospitals industry pack includes a Referrals object for organising referral-related records. Referral Share is also one of its dashboard KPIs.",
      },
      {
        question: "Does DigiCRM AI support hospital admission tracking?",
        answer:
          "Yes. The pipeline includes separate Advised Admission and Admitted stages, while the Admissions object provides a dedicated area for admission-related records.",
      },
      {
        question:
          "Does the Hospitals CRM include TPA and insurance coordination?",
        answer:
          "Yes. TPA and insurance coordination are explicitly included in the Hospitals solution, and the workspace has a dedicated Insurance/TPA object.",
      },
      {
        question: "Can hospitals manage post-discharge follow-ups?",
        answer:
          "Yes. The pipeline includes a Follow-up stage, the workspace includes a Follow-ups object, and Follow-up Compliance is a dashboard KPI.",
      },
      {
        question: "Which dashboard KPIs are available for hospitals?",
        answer:
          "The four listed KPIs are Enquiry to Consult, No-show Rate, Referral Share and Follow-up Compliance.",
      },
      {
        question: "Does DigiCRM AI support multi-unit hospital groups?",
        answer:
          "Yes. Each unit is isolated with its own roles and dashboards.",
      },
      {
        question: "Does DigiCRM AI provide a client portal for hospitals?",
        answer:
          "Yes. The client portal includes Documents, Approvals, Invoices and Payments.",
      },
      {
        question: "Can hospital teams manage billing-related records?",
        answer:
          "Yes. Billing is included as a dedicated workspace object, and the client portal also includes invoices and payments.",
      },
      {
        question: "Can AI agents update hospital records?",
        answer:
          "The wider DigiCRM AI platform supports agents that answer from approved policy and update records within their authorised permissions. The exact record updates and tools available to each agent depend on configuration.",
      },
      {
        question:
          "Does DigiCRM AI replace a hospital information system or clinical software?",
        answer:
          "The Hospitals industry page describes CRM and operational coordination capabilities covering enquiries, referrals, consultations, admissions, insurance/TPA coordination and follow-ups. It does not establish that DigiCRM AI replaces an electronic medical record system, hospital information system, clinical decision-support system or other specialised clinical software.",
      },
    ],
  },
];

export default function HospitalsContent() {
  return <ProductContentRenderer sections={sections} />;
}
