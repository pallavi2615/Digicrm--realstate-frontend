
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "healthtech-overview",
    eyebrow: "Healthcare",
    title:
      "HealthTech CRM Software: Subscriptions, Care Plans and Patient Engagement",
    paragraphs: [
      "HealthTech businesses operate at the intersection of healthcare delivery and digital technology. Their operations may involve acquiring users, onboarding healthcare providers, offering subscription-based plans, coordinating care teams and maintaining engagement with patients.",
      "Managing these activities requires more than a conventional sales pipeline. Digital health businesses need visibility into the customer journey from initial lead capture and trial participation to assessment, plan selection, subscription, engagement and renewal.",
      "DigiCRM AI for HealthTech is an industry-configured CRM workspace designed to organise these business activities. It brings lead management, provider onboarding, plan subscriptions, care-team scheduling and engagement analytics into a structured workspace.",
      "The HealthTech pipeline includes seven stages: Lead, Trial, Assessment, Plan Selected, Subscribed, Engaged and Renewed. This structure represents the journey from initial acquisition to subscription and continued engagement.",
      "The workspace includes eight objects: Leads, Patients, Providers, Plans, Subscriptions, Appointments, Support and Engagement. These provide dedicated areas for organising prospective customers, patients, healthcare providers, subscription plans, appointments, support interactions and engagement-related information.",
      "The HealthTech industry pack also includes two specialised AI agents: an Onboarding Agent and an Adherence Agent. These support configured activities associated with onboarding and adherence-related engagement.",
      "The dashboard tracks four industry-specific KPIs: Trial-to-Paid Conversion, Retention, Engagement Score and Support CSAT. These measures provide visibility into subscription conversion, customer retention, engagement and support satisfaction.",
      "Care-team collaboration is another specific capability. Care teams can share tasks, notes and timelines per patient, creating a common workspace for coordinating patient-related activities.",
      "The platform also includes a client portal for documents, approvals, invoices and payments, alongside reporting capabilities covering stage timing, revenue and team performance.",
      "Every HealthTech industry pack inherits the wider DigiCRM AI platform, including CRM, marketing, sales, service, AI agents, workflow automation, verification and portal capabilities.",
    ],
  },
  {
    type: "features",
    id: "healthtech-at-a-glance",
    eyebrow: "Industry at a Glance",
    title: "HealthTech CRM at a Glance",
    items: [
      {
        title: "Industry",
        description: "Healthcare Technology (HealthTech).",
      },
      {
        title: "Solution",
        description: "DigiCRM AI HealthTech CRM.",
      },
      {
        title: "Primary Focus",
        description:
          "Lead capture, provider onboarding, plan subscriptions, care-team scheduling and engagement analytics.",
      },
      {
        title: "Core Capabilities",
        description:
          "Lead management, trial tracking, patient and provider management, plan selection, subscription tracking, appointment coordination and support.",
      },
      {
        title: "Pipeline Stages",
        description:
          "Lead, Trial, Assessment, Plan Selected, Subscribed, Engaged and Renewed.",
      },
      {
        title: "Workspace Objects",
        description:
          "Leads, Patients, Providers, Plans, Subscriptions, Appointments, Support and Engagement.",
      },
      {
        title: "Dashboard KPIs",
        description:
          "Trial-to-Paid Conversion, Retention, Engagement Score and Support CSAT.",
      },
      {
        title: "AI Agents",
        description: "Onboarding Agent and Adherence Agent.",
      },
      {
        title: "Client Portal",
        description: "Documents, approvals, invoices and payments.",
      },
      {
        title: "Care-Team Collaboration",
        description:
          "Tasks, notes and timelines shared per patient.",
      },
      {
        title: "Reporting",
        description: "Stage timing, revenue and team performance.",
      },
      {
        title: "Primary Users",
        description: "Growth, Care Operations and Support.",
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
    id: "why-healthtech-choose-digicrm",
    eyebrow: "Why DigiCRM AI",
    title: "Why HealthTech Businesses Choose DigiCRM AI",
    items: [
      {
        title: "Lead Capture and Acquisition Management",
        description:
          "Digital health businesses need to organise incoming enquiries and prospective users before they become subscribers. DigiCRM AI provides a dedicated Lead stage and Leads object for managing the beginning of the customer journey. The pipeline separates initial lead acquisition from trial participation, assessment and subscription, allowing growth teams to monitor prospect progression.",
      },
      {
        title: "Trial Management",
        description:
          "Trials are an important part of subscription-based digital health offerings. The HealthTech pipeline includes a dedicated Trial stage, separating trial users from new leads and customers who have selected or subscribed to a plan. Trial-to-Paid Conversion provides visibility into the movement from trial participation to paid subscriptions.",
      },
      {
        title: "Patient and Provider Management",
        description:
          "HealthTech businesses may coordinate multiple relationships, including patients and healthcare providers. DigiCRM AI provides separate Patients and Providers workspace objects. This allows patient-related records to be organised separately from provider-related information, supporting the different operational relationships involved in a digital health business.",
      },
      {
        title: "Assessment and Plan Selection",
        description:
          "The HealthTech pipeline includes separate Assessment and Plan Selected stages. These distinguish prospects who have progressed to assessment from those who have selected a plan. The Plans object provides a dedicated workspace area for organising plan-related records, while the Subscriptions object supports subscription-related information.",
      },
      {
        title: "Subscription Management",
        description:
          "Subscription activity is central to the HealthTech industry pack. The Subscribed stage represents the point at which a prospect has progressed to subscription. The Subscriptions object provides a separate area for organising subscription records, while the Retention KPI provides an additional measure for monitoring customer continuity.",
      },
      {
        title: "Care-Team Scheduling and Coordination",
        description:
          "HealthTech operations may involve coordinating care teams around individual patients. DigiCRM AI includes Appointments as a workspace object and identifies care-team scheduling as a core capability. Care teams can also share tasks, notes and timelines per patient, helping organise patient-related collaboration within the workspace.",
      },
      {
        title: "Patient Engagement",
        description:
          "The Engaged stage provides a dedicated milestone for organising engagement-related activity. The Engagement object provides a separate area for engagement records, while Engagement Score is one of the four dashboard KPIs. This creates a structured way to monitor engagement alongside subscription and retention measures.",
      },
      {
        title: "Renewal Tracking",
        description:
          "The Renewed stage represents the renewal milestone in the customer journey. It helps distinguish active engagement from customers who have progressed to renewal. The Retention KPI complements this stage by providing visibility into customer retention.",
      },
      {
        title: "AI-Supported Onboarding and Adherence",
        description:
          "The HealthTech pack includes two specialised AI agents: the Onboarding Agent and the Adherence Agent. These agents support configured onboarding and adherence-related activities. Their specific instructions, knowledge, available tools and permitted actions depend on workspace configuration.",
      },
      {
        title: "Support and Satisfaction Tracking",
        description:
          "The Support object provides a dedicated workspace area for support-related records. Support CSAT is one of the four dashboard KPIs, providing a measure of customer satisfaction with support. The wider platform also includes DigiService for support operations, including ticketing, SLA policies, escalations, macros and knowledge-base capabilities.",
      },
    ],
  },
  {
    type: "steps",
    id: "healthtech-pipeline",
    eyebrow: "Customer Journey",
    title: "The HealthTech Pipeline",
    description:
      "DigiCRM AI provides a seven-stage pipeline designed around the digital health customer and subscription journey.",
    items: [
      {
        title: "Lead",
        description:
          "Organises prospective customers and incoming leads.",
      },
      {
        title: "Trial",
        description:
          "Represents prospects or users who have progressed to a trial.",
      },
      {
        title: "Assessment",
        description:
          "Identifies the assessment stage in the customer journey.",
      },
      {
        title: "Plan Selected",
        description:
          "Represents customers who have selected a plan.",
      },
      {
        title: "Subscribed",
        description:
          "Tracks progression to subscription.",
      },
      {
        title: "Engaged",
        description:
          "Represents the engagement stage after subscription.",
      },
      {
        title: "Renewed",
        description:
          "Identifies customers who have progressed to renewal.",
      },
    ],
  },
  {
    type: "text",
    id: "healthtech-pipeline-customisation",
    eyebrow: "Workspace Configuration",
    title: "Customising the HealthTech Pipeline",
    paragraphs: [
      "The seven stages are configured for HealthTech businesses. Teams can rename, reorder or add stages through workspace settings.",
      "This allows businesses to adapt the pipeline to their digital health offering, onboarding process, assessment requirements, subscription structure and engagement model.",
      "The configured stages provide a common view of the customer journey from lead acquisition to renewal.",
    ],
  },
  {
    type: "features",
    id: "healthtech-workspace-objects",
    eyebrow: "Workspace Structure",
    title: "HealthTech Workspace Objects",
    description:
      "The HealthTech industry pack includes eight workspace objects for organising acquisition, patient and provider relationships, plans, subscriptions, appointments, support and engagement.",
    items: [
      {
        title: "Leads",
        description:
          "Organises prospective customers and incoming leads.",
      },
      {
        title: "Patients",
        description: "Maintains patient-related records.",
      },
      {
        title: "Providers",
        description:
          "Organises healthcare provider-related records.",
      },
      {
        title: "Plans",
        description:
          "Provides a dedicated area for plan-related information.",
      },
      {
        title: "Subscriptions",
        description:
          "Organises subscription-related records.",
      },
      {
        title: "Appointments",
        description:
          "Provides a dedicated area for appointment-related records.",
      },
      {
        title: "Support",
        description:
          "Organises support-related records and interactions.",
      },
      {
        title: "Engagement",
        description:
          "Maintains engagement-related information.",
      },
    ],
  },
  {
    type: "features",
    id: "healthtech-lead-trial-conversion",
    eyebrow: "Acquisition & Trials",
    title: "Lead Capture and Trial Conversion",
    description:
      "Acquiring users is an important part of the HealthTech business model. Digital health platforms may need to manage prospects before they begin using a service or subscribing to a plan. DigiCRM AI provides a Lead stage followed by a Trial stage, allowing businesses to distinguish new prospects from trial users.",
    items: [
      {
        title: "Lead Management",
        description:
          "The Leads object provides a dedicated workspace area for incoming prospects. The Lead stage represents the beginning of the configured customer journey.",
      },
      {
        title: "Trial Tracking",
        description:
          "The Trial stage identifies users who have progressed beyond initial lead acquisition. It provides a separate pipeline milestone before Assessment and Plan Selected.",
      },
      {
        title: "Trial-to-Paid Conversion",
        description:
          "Trial-to-Paid Conversion is one of the four HealthTech dashboard KPIs. It provides visibility into how trial users progress towards paid subscriptions according to the configured reporting rules.",
      },
      {
        title: "Conversion Performance",
        description:
          "The Trial-to-Paid Conversion measure can help growth teams examine the relationship between trial activity and subscription conversion.",
      },
    ],
  },
  {
    type: "features",
    id: "healthtech-patient-provider-management",
    eyebrow: "Patient & Provider Management",
    title: "Patient and Provider Management",
    description:
      "HealthTech businesses often need to coordinate patient relationships alongside relationships with doctors, clinicians or other healthcare providers. The HealthTech workspace provides separate objects for Patients and Providers.",
    items: [
      {
        title: "Patient Records",
        description:
          "The Patients object provides a dedicated area for organising patient-related records. It also connects with the platform's care-team collaboration capability, where tasks, notes and timelines can be shared per patient.",
      },
      {
        title: "Provider Records",
        description:
          "The Providers object provides a separate area for organising provider-related information. This supports provider onboarding, which is identified as one of the core HealthTech capabilities.",
      },
      {
        title: "Separate Patient and Provider Records",
        description:
          "Keeping Patients and Providers as separate workspace objects helps distinguish the people receiving healthcare-related services from the providers associated with the digital health business.",
      },
      {
        title: "Provider Verification Scope",
        description:
          "The exact provider verification requirements, professional credential checks and clinical record fields depend on the configured implementation.",
      },
    ],
  },
  {
    type: "features",
    id: "healthtech-assessment-plans",
    eyebrow: "Assessment & Plans",
    title: "Assessment and Plan Management",
    description:
      "Assessment and plan selection are separate stages in the HealthTech pipeline. These stages help distinguish prospects who are undergoing an assessment from those who have progressed to selecting a subscription plan.",
    items: [
      {
        title: "Assessment Stage",
        description:
          "The Assessment stage represents a defined milestone between Trial and Plan Selected. It provides visibility into prospects who have moved beyond trial participation but have not yet reached plan selection.",
      },
      {
        title: "Plans Object",
        description:
          "The Plans object provides a dedicated workspace area for organising plan-related information. It can be used to maintain plan records within the configured HealthTech workspace.",
      },
      {
        title: "Plan Selected Stage",
        description:
          "The Plan Selected stage represents the point at which a customer has progressed to selecting a plan. It separates plan selection from the subsequent Subscribed stage.",
      },
      {
        title: "Plan Configuration",
        description:
          "The industry page does not specify particular plan categories, pricing structures, billing frequencies or clinical eligibility rules. These details depend on the digital health business and its workspace configuration.",
      },
    ],
  },
  {
    type: "features",
    id: "healthtech-subscriptions-retention",
    eyebrow: "Subscriptions & Retention",
    title: "Subscription Management and Retention",
    description:
      "Subscriptions are central to the HealthTech industry pack. The platform provides a Subscriptions object, a Subscribed pipeline stage and dashboard KPIs for Trial-to-Paid Conversion and Retention.",
    items: [
      {
        title: "Subscriptions Object",
        description:
          "The Subscriptions object provides a dedicated workspace area for organising subscription-related records. It separates subscription information from general leads, patients, providers and plan records.",
      },
      {
        title: "Subscribed Stage",
        description:
          "The Subscribed stage represents the point at which a customer has progressed to subscription. It follows Plan Selected in the configured pipeline.",
      },
      {
        title: "Retention Tracking",
        description:
          "Retention is one of the four dashboard KPIs. It provides visibility into customer retention according to the configured reporting rules.",
      },
      {
        title: "Renewed Stage",
        description:
          "The Renewed stage represents the renewal milestone in the customer journey. It allows businesses to distinguish customers who have renewed from those who remain at earlier subscription and engagement stages.",
      },
      {
        title: "Subscription Billing Scope",
        description:
          "The industry page does not specify automatic recurring billing, payment gateway integrations, subscription cancellation workflows or automated renewal charging. These capabilities should not be assumed without confirmation of the implementation.",
      },
    ],
  },
  {
    type: "features",
    id: "healthtech-care-team-collaboration",
    eyebrow: "Care Operations",
    title: "Care-Team Scheduling and Collaboration",
    description:
      "Care-team scheduling and collaboration are specifically included in the HealthTech solution. The workspace includes an Appointments object, while care teams can share tasks, notes and timelines per patient.",
    items: [
      {
        title: "Appointment Management",
        description:
          "The Appointments object provides a dedicated area for organising appointment-related records. It supports the appointment-related part of the HealthTech workspace.",
      },
      {
        title: "Shared Patient Tasks",
        description:
          "Care teams can share tasks per patient. This provides a common place to organise patient-related responsibilities within the configured workspace.",
      },
      {
        title: "Shared Notes",
        description:
          "Care teams can share notes per patient. This supports collaboration by making patient-related notes available to the relevant team members within the workspace.",
      },
      {
        title: "Shared Timelines",
        description:
          "Care teams can also share timelines per patient. This provides a shared view of patient-related activity and its progression.",
      },
      {
        title: "Care Operations",
        description:
          "Care Operations is one of the primary user groups identified for the HealthTech pack. The combination of patient records, appointments, shared tasks, notes and timelines provides dedicated workspace elements for this team.",
      },
      {
        title: "Clinical System Scope",
        description:
          "The page does not establish that these features constitute a complete electronic health record system, clinical documentation platform or clinical decision-support system.",
      },
    ],
  },
  {
    type: "features",
    id: "healthtech-engagement-adherence",
    eyebrow: "Patient Engagement",
    title: "Patient Engagement and Adherence",
    description:
      "Engagement is a central part of digital health operations, particularly for subscription-based services and ongoing care programmes. DigiCRM AI includes an Engaged pipeline stage, an Engagement object, an Engagement Score KPI and an Adherence Agent.",
    items: [
      {
        title: "Engagement Object",
        description:
          "The Engagement object provides a dedicated area for organising engagement-related records. It separates engagement information from general patient, subscription and support records.",
      },
      {
        title: "Engaged Stage",
        description:
          "The Engaged stage represents a specific milestone in the HealthTech pipeline. It follows Subscribed and precedes Renewed.",
      },
      {
        title: "Engagement Score",
        description:
          "Engagement Score is one of the four dashboard KPIs. It provides a measure of engagement according to the configured reporting rules.",
      },
      {
        title: "Adherence Agent",
        description:
          "The Adherence Agent is a specialised AI agent included in the HealthTech industry pack. It supports configured adherence-related activities. Its specific instructions, knowledge sources, available tools, communication methods and permitted actions depend on workspace configuration.",
      },
      {
        title: "Adherence Scope",
        description:
          "The Adherence Agent should not be interpreted as a clinical monitoring system or a substitute for professional medical advice.",
      },
    ],
  },
  {
    type: "features",
    id: "healthtech-ai-agents",
    eyebrow: "DigiAI",
    title: "AI Agents for HealthTech",
    description:
      "DigiCRM AI includes two specialised AI agents in its HealthTech industry pack.",
    items: [
      {
        title: "Onboarding Agent",
        description:
          "The Onboarding Agent supports configured activities associated with onboarding. It is relevant to the Lead, Trial, Assessment and subscription-related stages of the HealthTech customer journey. Its exact instructions, available tools, information sources and permitted actions depend on workspace configuration.",
      },
      {
        title: "Adherence Agent",
        description:
          "The Adherence Agent supports configured adherence-related activities. It is relevant to the Engaged stage and the wider engagement journey. Its exact responsibilities and communication workflows depend on the configured implementation.",
      },
      {
        title: "Approved Knowledge and Record Permissions",
        description:
          "The wider DigiCRM AI platform supports agents that answer from approved policy and update records within authorised permissions. Policy-related answers require published, approved knowledge. Record updates must remain within the permissions assigned to each agent. AI agents support configured operational activities and should not be treated as substitutes for healthcare professionals, medical diagnosis or clinical decision-making.",
      },
    ],
  },
  {
    type: "features",
    id: "healthtech-support",
    eyebrow: "Customer Support",
    title: "Support Management and Customer Satisfaction",
    description:
      "Support is one of the eight workspace objects in the HealthTech industry pack. It provides a dedicated area for organising support-related records and interactions.",
    items: [
      {
        title: "Support Object",
        description:
          "The Support object keeps support-related information distinct from patient, provider, subscription and appointment records.",
      },
      {
        title: "Support CSAT",
        description:
          "Support CSAT is one of the four dashboard KPIs. CSAT stands for Customer Satisfaction Score. It provides a measure of customer satisfaction with support according to the configured measurement method.",
      },
      {
        title: "DigiService Integration Within the Platform",
        description:
          "The wider DigiCRM AI suite includes DigiService, a support product with capabilities such as support ticket management, SLA policies and timers, escalations, macros and canned replies, a knowledge base and a customer portal. Their availability and configuration within a specific HealthTech workspace depend on implementation.",
      },
    ],
  },
  {
    type: "features",
    id: "healthtech-dashboard-kpis",
    eyebrow: "Reports & Dashboards",
    title: "Reports and Dashboards for HealthTech",
    description:
      "The HealthTech industry pack includes four dashboard KPIs designed to provide visibility into customer acquisition, retention, engagement and support.",
    items: [
      {
        title: "Trial-to-Paid Conversion",
        description:
          "Measures progression from trial participation to paid subscription. It helps growth teams monitor trial conversion performance.",
      },
      {
        title: "Retention",
        description:
          "Provides visibility into customer retention according to configured reporting rules. It helps businesses monitor customer continuity.",
      },
      {
        title: "Engagement Score",
        description:
          "Measures engagement using configured criteria. It helps monitor engagement across the customer journey.",
      },
      {
        title: "Support CSAT",
        description:
          "Measures customer satisfaction with support. It provides visibility into support satisfaction.",
      },
      {
        title: "Stage Timing, Revenue and Team Performance",
        description:
          "In addition to the four industry-specific KPIs, the HealthTech page identifies stage timing, revenue and team performance as reporting and dashboard capabilities. These provide broader visibility into the operational and commercial performance of the HealthTech workspace.",
      },
    ],
  },
  {
    type: "features",
    id: "healthtech-team-workflows",
    eyebrow: "Team Workflows",
    title: "How DigiCRM AI Supports Different HealthTech Teams",
    items: [
      {
        title: "Growth Teams",
        description:
          "Growth is one of the primary user groups for the HealthTech industry pack. The Leads and Subscriptions objects, together with the Lead, Trial, Plan Selected and Subscribed stages, provide a structured view of customer acquisition and conversion. Trial-to-Paid Conversion and Retention provide relevant dashboard measures for monitoring the customer journey.",
      },
      {
        title: "Care Operations Teams",
        description:
          "Care Operations is a primary user group. The Patients, Providers and Appointments objects support the organisation of patient, provider and appointment-related records. Care teams can also share tasks, notes and timelines per patient, providing a common workspace for patient-related coordination.",
      },
      {
        title: "Support Teams",
        description:
          "Support is another primary user group. The Support object provides a dedicated area for support-related records, while Support CSAT provides visibility into customer satisfaction. The wider platform also includes DigiService for ticketing, SLA policies, escalations and knowledge-base capabilities.",
      },
    ],
  },
  {
    type: "features",
    id: "healthtech-product-suite",
    eyebrow: "DigiCRM AI Platform",
    title: "How the DigiCRM AI Product Suite Supports HealthTech",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. The HealthTech workspace combines its industry-specific customer and subscription pipeline with the wider platform's CRM, marketing, sales, service, AI, workflow, verification and portal capabilities.",
    items: [
      {
        title: "DigiCRM",
        description:
          "Core CRM for organising leads, patients, providers and subscription-related pipelines.",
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
          "Supports customer support, tickets, escalations, macros and SLA management.",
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
        description:
          "Provides portals for customers, partners and dealers.",
      },
    ],
  },
  {
    type: "features",
    id: "healthtech-use-cases",
    eyebrow: "Practical Applications",
    title: "HealthTech CRM Use Cases",
    items: [
      {
        title: "Digital Health Lead Management",
        description:
          "Organise incoming prospects through the Leads object and Lead stage.",
      },
      {
        title: "Trial User Tracking",
        description:
          "Distinguish trial users from new leads through the dedicated Trial stage.",
      },
      {
        title: "Trial Conversion Monitoring",
        description:
          "Use the Trial-to-Paid Conversion KPI to monitor progression from trial participation to paid subscriptions.",
      },
      {
        title: "Healthcare Provider Onboarding",
        description:
          "Organise provider-related records through the Providers object and configured onboarding activities.",
      },
      {
        title: "Patient Record Organisation",
        description:
          "Maintain patient-related records through the Patients object.",
      },
      {
        title: "Assessment Tracking",
        description:
          "Use the Assessment stage to distinguish prospects progressing through assessment from those who have selected a plan.",
      },
      {
        title: "Digital Care Plan Management",
        description:
          "Organise plan-related records through the Plans object and track progression through Plan Selected.",
      },
      {
        title: "Subscription Tracking",
        description:
          "Use the Subscriptions object and Subscribed stage to organise subscription-related activity.",
      },
      {
        title: "Care-Team Scheduling",
        description:
          "Organise appointment-related records through the Appointments object.",
      },
      {
        title: "Patient-Level Team Collaboration",
        description:
          "Share tasks, notes and timelines per patient across care teams.",
      },
      {
        title: "Patient Engagement Monitoring",
        description:
          "Organise engagement-related records and monitor the Engagement Score KPI.",
      },
      {
        title: "Adherence Support",
        description:
          "Use the Adherence Agent for configured adherence-related activities.",
      },
      {
        title: "Support Management",
        description:
          "Organise support-related records through the Support object and monitor Support CSAT.",
      },
      {
        title: "Customer Retention and Renewal",
        description:
          "Use the Retention KPI and Renewed stage to monitor customer continuity and renewal progression.",
      },
    ],
  },
  {
    type: "benefits",
    id: "healthtech-benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of an Industry-Specific HealthTech CRM",
    items: [
      {
        title: "A Pipeline Designed Around Digital Health",
        description:
          "The seven-stage pipeline follows the journey from Lead to Renewed, with dedicated milestones for trials, assessment, plan selection, subscription and engagement.",
      },
      {
        title: "Structured Patient and Provider Records",
        description:
          "Separate Patients and Providers objects help organise two important relationship groups within digital health operations.",
      },
      {
        title: "Better Trial Conversion Visibility",
        description:
          "The Trial stage and Trial-to-Paid Conversion KPI provide dedicated visibility into the trial-to-subscription journey.",
      },
      {
        title: "Subscription and Retention Tracking",
        description:
          "The Subscriptions object, Subscribed stage and Retention KPI provide a structured approach to organising subscription activity and customer continuity.",
      },
      {
        title: "Care-Team Collaboration",
        description:
          "Shared patient-level tasks, notes and timelines support collaboration among care teams.",
      },
      {
        title: "Appointment Organisation",
        description:
          "The Appointments object provides a dedicated area for appointment-related records.",
      },
      {
        title: "Patient Engagement Support",
        description:
          "The Engagement object, Engaged stage and Engagement Score KPI provide dedicated elements for organising and monitoring engagement.",
      },
      {
        title: "AI-Supported Onboarding and Adherence",
        description:
          "The Onboarding Agent and Adherence Agent support configured activities associated with onboarding and adherence.",
      },
      {
        title: "Support Satisfaction Monitoring",
        description:
          "The Support object and Support CSAT KPI provide visibility into support activity and customer satisfaction.",
      },
      {
        title: "Configurable HealthTech Workspace",
        description:
          "The pipeline can be renamed, reordered or expanded through workspace settings, allowing businesses to adapt the stages to their operating model.",
      },
    ],
  },
  {
    type: "faq",
    id: "healthtech-faqs",
    eyebrow: "FAQs",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What is DigiCRM AI for HealthTech?",
        answer:
          "DigiCRM AI for HealthTech is an industry-configured CRM workspace designed for digital health businesses. It supports lead capture, provider onboarding, plan subscriptions, care-team scheduling and engagement analytics.",
      },
      {
        question: "Who can use DigiCRM AI HealthTech CRM?",
        answer:
          "The HealthTech industry pack is designed primarily for Growth, Care Operations and Support teams.",
      },
      {
        question:
          "What are the main features of DigiCRM AI for HealthTech?",
        answer:
          "Its main features include lead management, trial tracking, patient and provider records, plan and subscription management, appointment organisation, care-team collaboration, AI agents, engagement analytics and support tracking.",
      },
      {
        question: "What are the stages in the HealthTech pipeline?",
        answer:
          "The seven configured stages are Lead, Trial, Assessment, Plan Selected, Subscribed, Engaged and Renewed.",
      },
      {
        question: "Can businesses customise the HealthTech pipeline?",
        answer:
          "Yes. Teams can rename, reorder or add pipeline stages through workspace settings.",
      },
      {
        question:
          "Which workspace objects are available in the HealthTech industry pack?",
        answer:
          "The eight workspace objects are Leads, Patients, Providers, Plans, Subscriptions, Appointments, Support and Engagement.",
      },
      {
        question: "Does DigiCRM AI support trial management?",
        answer:
          "Yes. The HealthTech pipeline includes a dedicated Trial stage, allowing businesses to distinguish trial users from new leads and subscribed customers.",
      },
      {
        question: "Can the platform track trial-to-paid conversion?",
        answer:
          "Yes. Trial-to-Paid Conversion is one of the four dashboard KPIs in the HealthTech industry pack.",
      },
      {
        question:
          "Does DigiCRM AI support patient and provider management?",
        answer:
          "Yes. The workspace includes separate Patients and Providers objects for organising patient-related and healthcare provider-related records.",
      },
      {
        question: "Can HealthTech businesses manage plans and subscriptions?",
        answer:
          "Yes. The workspace includes Plans and Subscriptions objects, while the pipeline contains Plan Selected and Subscribed stages.",
      },
      {
        question: "Does DigiCRM AI support care-team collaboration?",
        answer:
          "Yes. Care teams can share tasks, notes and timelines per patient.",
      },
      {
        question: "Can care teams organise appointments?",
        answer:
          "The HealthTech workspace includes an Appointments object for organising appointment-related records.",
      },
      {
        question:
          "Which AI agents are included in the HealthTech industry pack?",
        answer:
          "The two specialised agents are the Onboarding Agent and Adherence Agent.",
      },
      {
        question: "What does the Onboarding Agent do?",
        answer:
          "The Onboarding Agent supports configured activities associated with onboarding. Its exact instructions, tools and permitted actions depend on workspace configuration.",
      },
      {
        question: "What is the Adherence Agent?",
        answer:
          "The Adherence Agent supports configured adherence-related activities within the HealthTech workspace. Its specific responsibilities depend on implementation.",
      },
      {
        question: "Can DigiCRM AI track patient engagement?",
        answer:
          "Yes. The workspace includes an Engagement object and an Engaged pipeline stage. Engagement Score is also one of the four dashboard KPIs.",
      },
      {
        question: "Does DigiCRM AI support customer retention tracking?",
        answer:
          "Yes. Retention is one of the four dashboard KPIs, and the pipeline includes a separate Renewed stage.",
      },
      {
        question:
          "Can HealthTech businesses monitor support satisfaction?",
        answer:
          "Yes. Support CSAT is one of the four dashboard KPIs, and the workspace includes a Support object.",
      },
      {
        question: "What reports and dashboards are available for HealthTech?",
        answer:
          "The four listed KPIs are Trial-to-Paid Conversion, Retention, Engagement Score and Support CSAT. The platform also provides reporting on stage timing, revenue and team performance.",
      },
      {
        question:
          "Does DigiCRM AI replace an electronic health record or hospital management system?",
        answer:
          "The HealthTech industry page describes CRM and operational coordination capabilities covering leads, patients, providers, plans, subscriptions, appointments, support and engagement. It does not establish that DigiCRM AI replaces an electronic health record system, hospital information system, clinical documentation platform or clinical decision-support system.",
      },
    ],
  },
];

export default function HealthTechContent() {
  return <ProductContentRenderer sections={sections} />;
}
