
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "diagnostics-overview",
    eyebrow: "Healthcare",
    title:
      "Diagnostics CRM Software: Lab Bookings, Home Collection and Report Delivery",
    paragraphs: [
      "Diagnostic laboratories manage a patient journey that extends beyond test enquiries and booking confirmations. They need to coordinate test selection, appointment scheduling, sample collection, laboratory processing and report delivery. Many diagnostic businesses also manage home-collection services and relationships with referring doctors.",
      "DigiCRM AI for Diagnostics is an industry-configured CRM workspace designed to organise these activities through a structured diagnostic service pipeline. It brings test enquiries, package selection, home-collection scheduling, report delivery and doctor referral tracking into one operational environment.",
      "The diagnostics pipeline contains seven configured stages: Enquiry, Package Selected, Booked, Sample Collected, Processing, Report Ready and Repeat. These stages provide a defined progression from the initial enquiry to test booking, sample collection, processing and report readiness, with a separate stage for repeat business.",
      "The workspace includes eight objects: Leads, Patients, Tests, Packages, Lab Bookings, Home Collection, Reports and Referrals. These provide dedicated areas for organising prospective customers, patient records, diagnostic tests, packages, laboratory bookings, home-collection activities, reports and referral-related information.",
      "DigiCRM AI also includes two specialised AI agents in its Diagnostics industry pack: a Slot Booking Agent and a Report Delivery Agent. The dashboard tracks four industry-specific KPIs: Booking Conversion, Home-Collection SLA, Report TAT and Referral Revenue.",
      "The solution also supports doctor-level referral tracking. Its industry-specific functionality includes tracking referral share and payouts per doctor, providing diagnostic businesses with visibility into referral contribution and associated payout records.",
      "The platform includes a client portal for documents, approvals, invoices and payments. Its reporting and dashboard capabilities cover stage timing, revenue and team performance.",
      "The Diagnostics industry pack inherits the full DigiCRM AI platform, including CRM, marketing, sales, service, AI agents, workflow automation, verification and portal capabilities. Its pipeline stages can be renamed, reordered or expanded through workspace settings.",
    ],
  },
  {
    type: "features",
    id: "diagnostics-at-a-glance",
    eyebrow: "Industry at a Glance",
    title: "Diagnostics CRM at a Glance",
    items: [
      {
        title: "Industry",
        description: "Healthcare, Diagnostics and Pathology Labs.",
      },
      {
        title: "Solution",
        description: "DigiCRM AI Diagnostics CRM.",
      },
      {
        title: "Primary Focus",
        description:
          "Test enquiries, package selection, lab bookings, home collection, report delivery and doctor referral tracking.",
      },
      {
        title: "Core Capabilities",
        description:
          "Enquiry management, diagnostic package selection, booking coordination, sample collection tracking, report delivery and referral management.",
      },
      {
        title: "Pipeline Stages",
        description:
          "Enquiry, Package Selected, Booked, Sample Collected, Processing, Report Ready and Repeat.",
      },
      {
        title: "Workspace Objects",
        description:
          "Leads, Patients, Tests, Packages, Lab Bookings, Home Collection, Reports and Referrals.",
      },
      {
        title: "Dashboard KPIs",
        description:
          "Booking Conversion, Home-Collection SLA, Report TAT and Referral Revenue.",
      },
      {
        title: "AI Agents",
        description: "Slot Booking Agent and Report Delivery Agent.",
      },
      {
        title: "Client Portal",
        description: "Documents, approvals, invoices and payments.",
      },
      {
        title: "Referral Management",
        description: "Referral share and payouts tracked per doctor.",
      },
      {
        title: "Reporting",
        description: "Stage timing, revenue and team performance.",
      },
      {
        title: "Primary Users",
        description: "Lab Managers, Phlebotomy Operations and Referral Desk.",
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
    id: "why-diagnostics-choose-digicrm",
    eyebrow: "Why DigiCRM AI",
    title: "Why Diagnostic Labs Choose DigiCRM AI",
    items: [
      {
        title: "Test Enquiry Management",
        description:
          "Diagnostic service delivery begins when a prospective patient or customer makes an enquiry about a test or package. DigiCRM AI provides a dedicated Enquiry stage and a Leads object for organising incoming prospects. This gives diagnostic businesses a defined starting point for managing enquiries before they progress to package selection and booking.",
      },
      {
        title: "Diagnostic Package Selection",
        description:
          "The Package Selected stage separates test or package selection from the initial enquiry. The Packages object provides a dedicated workspace area for organising diagnostic package-related records. This allows teams to distinguish between customers who have made an enquiry and those who have progressed to selecting a package.",
      },
      {
        title: "Lab Booking Coordination",
        description:
          "The Booked stage represents the booking milestone in the diagnostic service journey. The Lab Bookings object provides a dedicated area for organising laboratory booking records, while the Slot Booking Agent supports configured booking-related activities. This creates a structured approach to managing bookings before sample collection.",
      },
      {
        title: "Home-Collection Scheduling",
        description:
          "Home collection is a central part of the Diagnostics industry pack. DigiCRM AI specifically supports home-collection scheduling, with a dedicated Home Collection object and a Home-Collection SLA dashboard KPI. This gives diagnostic businesses a way to organise home-collection activities and monitor performance against their configured service timelines.",
      },
      {
        title: "Sample Collection Tracking",
        description:
          "The Sample Collected stage provides a separate milestone after booking. It allows teams to distinguish between booked diagnostic services and those where sample collection has taken place. This is particularly relevant to laboratories that coordinate both in-lab bookings and home-collection services.",
      },
      {
        title: "Processing and Report Readiness",
        description:
          "The diagnostics pipeline separates Processing from Report Ready. This provides visibility into the difference between samples undergoing processing and reports that have reached the ready stage. The Reports object provides a dedicated area for organising report-related records, while Report TAT is one of the dashboard KPIs.",
      },
      {
        title: "AI-Supported Slot Booking",
        description:
          "The Diagnostics industry pack includes a Slot Booking Agent. The agent supports configured slot-booking activities within the diagnostic workflow. Its specific instructions, available tools, booking rules and permitted actions depend on workspace configuration.",
      },
      {
        title: "Report Delivery Support",
        description:
          "The Report Delivery Agent supports configured activities associated with report delivery. It works alongside the Reports object and the Report Ready stage, helping organise the report-related part of the diagnostic service journey. The exact delivery channels, recipient verification requirements and communication processes depend on the configured implementation.",
      },
      {
        title: "Doctor Referral Tracking",
        description:
          "Doctor referrals are specifically included in the Diagnostics solution. The Referrals object provides a dedicated workspace area for referral-related records. The industry page also confirms that referral share and payouts are tracked per doctor. Referral Revenue is one of the four dashboard KPIs, providing a reporting measure associated with referral activity.",
      },
      {
        title: "Repeat Business Management",
        description:
          "The Repeat stage represents the final stage in the configured diagnostics pipeline. It provides a dedicated point for organising repeat patient or customer activity, allowing diagnostic businesses to distinguish new enquiries from repeat service interactions.",
      },
    ],
  },
  {
    type: "steps",
    id: "diagnostics-pipeline",
    eyebrow: "Diagnostic Service Journey",
    title: "The Diagnostics Pipeline",
    description:
      "DigiCRM AI provides a seven-stage pipeline designed around the diagnostic service journey.",
    items: [
      {
        title: "Enquiry",
        description:
          "Organises incoming enquiries about diagnostic tests and services.",
      },
      {
        title: "Package Selected",
        description:
          "Identifies customers who have progressed to package selection.",
      },
      {
        title: "Booked",
        description: "Tracks bookings that have been made.",
      },
      {
        title: "Sample Collected",
        description:
          "Represents the milestone after sample collection.",
      },
      {
        title: "Processing",
        description:
          "Tracks samples or diagnostic services that have progressed to processing.",
      },
      {
        title: "Report Ready",
        description:
          "Identifies reports that have reached the ready stage.",
      },
      {
        title: "Repeat",
        description:
          "Organises repeat service or customer activity.",
      },
    ],
  },
  {
    type: "text",
    id: "diagnostics-pipeline-customisation",
    eyebrow: "Workspace Configuration",
    title: "Customising the Diagnostics Pipeline",
    paragraphs: [
      "The seven stages are configured for diagnostic businesses. Teams can rename, reorder or add stages through workspace settings.",
      "This allows laboratories to adapt the pipeline to their test categories, booking arrangements, sample collection processes and reporting workflows.",
      "The configured structure provides a common view of service progression from enquiry to repeat activity.",
    ],
  },
  {
    type: "features",
    id: "diagnostics-workspace-objects",
    eyebrow: "Workspace Structure",
    title: "Diagnostics Workspace Objects",
    description:
      "The Diagnostics industry pack includes eight workspace objects for organising patient, test and operational information.",
    items: [
      {
        title: "Leads",
        description:
          "Organises prospective customers and incoming enquiries.",
      },
      {
        title: "Patients",
        description: "Maintains patient-related records.",
      },
      {
        title: "Tests",
        description:
          "Provides a dedicated area for diagnostic test-related records.",
      },
      {
        title: "Packages",
        description:
          "Organises diagnostic package-related information.",
      },
      {
        title: "Lab Bookings",
        description: "Maintains laboratory booking records.",
      },
      {
        title: "Home Collection",
        description:
          "Organises home-collection-related records and activities.",
      },
      {
        title: "Reports",
        description:
          "Provides a dedicated area for report-related records.",
      },
      {
        title: "Referrals",
        description:
          "Organises doctor referral-related records.",
      },
    ],
  },
  {
    type: "features",
    id: "diagnostics-enquiry-packages",
    eyebrow: "Test Enquiries",
    title: "Test Enquiry and Package Management",
    description:
      "Test enquiries are the starting point of the diagnostic service journey. Patients may enquire about individual tests or diagnostic packages before making a booking. DigiCRM AI provides a dedicated Leads object and a pipeline that separates enquiry from package selection.",
    items: [
      {
        title: "Enquiry Tracking",
        description:
          "The Enquiry stage represents the beginning of the configured diagnostics pipeline. The Leads object provides a workspace area for organising prospective customers and their enquiries.",
      },
      {
        title: "Test Information",
        description:
          "The Tests object provides a dedicated area for diagnostic test-related records. It separates test-related information from patient records, packages and booking records.",
      },
      {
        title: "Package Selection",
        description:
          "The Package Selected stage identifies customers who have progressed beyond the initial enquiry. The Packages object provides a separate area for organising diagnostic package-related records.",
      },
      {
        title: "Moving Towards Booking",
        description:
          "After package selection, the next pipeline stage is Booked. This progression helps teams distinguish between enquiries, selected packages and confirmed booking-stage records. The exact test catalogue structure, package pricing, test combinations and eligibility rules are not specified by the industry page and depend on the configured workspace.",
      },
    ],
  },
  {
    type: "features",
    id: "diagnostics-lab-booking",
    eyebrow: "Booking Coordination",
    title: "Lab Booking and Slot Scheduling",
    description:
      "Booking coordination is an important part of diagnostic operations. Laboratories need to organise appointments and coordinate the transition from booking to sample collection. DigiCRM AI includes a Booked stage, a Lab Bookings object and a specialised Slot Booking Agent.",
    items: [
      {
        title: "Lab Bookings Object",
        description:
          "The Lab Bookings object provides a dedicated workspace area for organising laboratory booking records. It keeps booking-related information distinct from general enquiries, patient records and diagnostic test records.",
      },
      {
        title: "Booked Stage",
        description:
          "The Booked stage represents the point at which a diagnostic service has progressed to booking. It provides a separate milestone before sample collection.",
      },
      {
        title: "Slot Booking Agent",
        description:
          "The Slot Booking Agent supports configured activities associated with booking slots. Its exact availability rules, scheduling logic, booking permissions, calendar connections and communication methods depend on implementation.",
      },
      {
        title: "Booking Conversion",
        description:
          "Booking Conversion is one of the four dashboard KPIs in the Diagnostics industry pack. It provides visibility into how enquiries progress towards bookings according to the configured reporting rules.",
      },
    ],
  },
  {
    type: "features",
    id: "diagnostics-home-collection",
    eyebrow: "Home Collection",
    title: "Home Collection Management",
    description:
      "Home collection is explicitly included in the Diagnostics solution's positioning. The platform supports home-collection scheduling through a dedicated workspace object and a corresponding service-level KPI.",
    items: [
      {
        title: "Home Collection Object",
        description:
          "The Home Collection object provides a dedicated area for organising home-collection-related records and activities. This allows diagnostic businesses to keep home-collection information separate from general laboratory bookings.",
      },
      {
        title: "Home-Collection Scheduling",
        description:
          "The solution specifically identifies home-collection scheduling as a core capability. This supports the organisation of collection-related activities as part of the broader diagnostic service journey.",
      },
      {
        title: "Home-Collection SLA",
        description:
          "Home-Collection SLA is one of the four dashboard KPIs. It provides visibility into home-collection service performance against the configured service timelines.",
      },
      {
        title: "Phlebotomy Operations",
        description:
          "Phlebotomy operations are identified as one of the primary user groups for the Diagnostics industry pack. The Home Collection object and Home-Collection SLA KPI provide dedicated workspace elements relevant to collection coordination. The industry page does not specify GPS tracking, route optimisation, automatic phlebotomist allocation or live location monitoring. These capabilities should not be assumed without confirmation of the configured implementation.",
      },
    ],
  },
  {
    type: "features",
    id: "diagnostics-sample-processing",
    eyebrow: "Sample Processing",
    title: "Sample Collection and Processing",
    description:
      "Sample collection and processing are represented as separate stages in the diagnostic pipeline. This provides a structured way to distinguish between a booked service, a completed collection and a sample that has progressed to processing.",
    items: [
      {
        title: "Sample Collected Stage",
        description:
          "The Sample Collected stage represents the milestone after the sample has been collected. It provides visibility into the transition from booking to collection.",
      },
      {
        title: "Processing Stage",
        description:
          "The Processing stage follows Sample Collected. It represents the next milestone in the diagnostic service journey before a report becomes ready.",
      },
      {
        title: "Tracking Service Progression",
        description:
          "Separating Booked, Sample Collected and Processing allows teams to monitor these stages independently. The specific laboratory instruments, test processing systems, sample accessioning methods and laboratory information system integrations are not detailed by the industry page.",
      },
    ],
  },
  {
    type: "features",
    id: "diagnostics-report-delivery",
    eyebrow: "Report Management",
    title: "Report Management and Delivery",
    description:
      "Report delivery is one of the core capabilities identified for the Diagnostics industry pack. DigiCRM AI includes a Report Ready stage, a Reports object and a specialised Report Delivery Agent.",
    items: [
      {
        title: "Report Ready Stage",
        description:
          "The Report Ready stage identifies diagnostic records that have progressed to report readiness. It separates report-ready records from those that remain in the Processing stage.",
      },
      {
        title: "Reports Object",
        description:
          "The Reports object provides a dedicated workspace area for organising report-related records. This keeps report information distinct from patient, test, booking and referral records.",
      },
      {
        title: "Report Delivery Agent",
        description:
          "The Report Delivery Agent supports configured activities associated with delivering reports. Its exact instructions, available tools, recipient handling, communication channels and permitted actions depend on the configured implementation.",
      },
      {
        title: "Report Turnaround Time",
        description:
          "Report TAT is one of the four dashboard KPIs in the Diagnostics industry pack. TAT stands for turnaround time. This KPI provides visibility into report-related turnaround performance according to the configured measurement rules.",
      },
      {
        title: "Report Delivery Scope",
        description:
          "The industry page confirms report delivery as a core capability, but does not specify particular delivery channels, report formats, patient authentication procedures or integrations with laboratory information systems. These details depend on the configured implementation.",
      },
    ],
  },
  {
    type: "features",
    id: "diagnostics-doctor-referrals",
    eyebrow: "Referral Management",
    title: "Doctor Referral Management",
    description:
      "Doctor referral tracking is a specific part of the Diagnostics industry pack. The solution includes a dedicated Referrals object and confirms that referral share and payouts are tracked per doctor.",
    items: [
      {
        title: "Referrals Object",
        description:
          "The Referrals object provides a workspace area for organising referral-related records. This keeps referral information separate from general leads, patients, tests and bookings.",
      },
      {
        title: "Doctor-Level Referral Tracking",
        description:
          "The Diagnostics page confirms that referral share and payouts are tracked per doctor. This provides a way to associate referral contribution and payout records with individual referring doctors.",
      },
      {
        title: "Referral Share",
        description:
          "Referral share provides visibility into the contribution of referrals within the diagnostic business. It can be considered alongside the Referral Revenue dashboard KPI.",
      },
      {
        title: "Referral Payout Tracking",
        description:
          "The platform supports tracking payouts per doctor. Payout tracking should not be interpreted as automatic bank transfers or automatic bank reconciliation. Payment and payout records may require manual entry with a reference, depending on the configured workflow.",
      },
      {
        title: "Referral Revenue",
        description:
          "Referral Revenue is one of the four dashboard KPIs. It provides a reporting measure associated with revenue from referral activity, based on the configured reporting rules.",
      },
    ],
  },
  {
    type: "features",
    id: "diagnostics-repeat-management",
    eyebrow: "Repeat Services",
    title: "Repeat Patient and Customer Management",
    description:
      "The Repeat stage is the final stage in the configured Diagnostics pipeline. It provides a dedicated point for organising repeat service activity.",
    items: [
      {
        title: "Repeat Stage",
        description:
          "The Repeat stage distinguishes repeat activity from the earlier stages of the diagnostic journey. This gives teams a separate pipeline milestone for customers who return for additional diagnostic services.",
      },
      {
        title: "Patient Records",
        description:
          "The Patients object provides a dedicated area for maintaining patient-related records. This complements the Repeat stage by providing a workspace object for patient information.",
      },
      {
        title: "Repeat Activity",
        description:
          "The pipeline's Repeat stage allows diagnostic businesses to organise repeat activity separately from new enquiries and first-time bookings. The industry page does not specify automatic recurring test schedules, clinical recall recommendations or automated preventive-health reminders.",
      },
    ],
  },
  {
    type: "features",
    id: "diagnostics-ai-agents",
    eyebrow: "DigiAI",
    title: "AI Agents for Diagnostics",
    description:
      "DigiCRM AI includes two specialised AI agents in its Diagnostics industry pack.",
    items: [
      {
        title: "Slot Booking Agent",
        description:
          "The Slot Booking Agent supports configured activities associated with booking slots. It is relevant to the Booked stage and Lab Bookings object. Its specific instructions, scheduling rules, available tools and permitted actions depend on the configured workspace.",
      },
      {
        title: "Report Delivery Agent",
        description:
          "The Report Delivery Agent supports configured activities associated with report delivery. It works alongside the Reports object and Report Ready stage. Its exact delivery channels, recipient verification procedures, communication triggers and permitted actions depend on implementation.",
      },
      {
        title: "Approved Knowledge and Record Permissions",
        description:
          "The wider DigiCRM AI platform supports AI agents that answer from approved policy and update records within authorised permissions. Policy-related answers require published, approved knowledge. Record updates must remain within the permissions assigned to each agent. These agents support configured operational activities. They should not be treated as substitutes for laboratory professionals, diagnostic interpretation or clinical decision-making.",
      },
    ],
  },
  {
    type: "features",
    id: "diagnostics-dashboard-kpis",
    eyebrow: "Reports & Dashboards",
    title: "Reports and Dashboards for Diagnostics",
    description:
      "DigiCRM AI provides four dashboard KPIs designed for the Diagnostics industry pack.",
    items: [
      {
        title: "Booking Conversion",
        description:
          "Booking Conversion provides visibility into the movement from enquiry to booking. It helps diagnostic businesses monitor how effectively incoming enquiries progress towards booked services.",
      },
      {
        title: "Home-Collection SLA",
        description:
          "Home-Collection SLA provides visibility into home-collection performance against configured service timelines. It is relevant to collection coordination and phlebotomy operations.",
      },
      {
        title: "Report TAT",
        description:
          "Report TAT measures report turnaround time according to the configured reporting rules. It provides a dedicated performance indicator for the report-related part of the diagnostic service journey.",
      },
      {
        title: "Referral Revenue",
        description:
          "Referral Revenue tracks the revenue associated with referral activity according to the configured reporting rules. It complements doctor-level referral share and payout tracking.",
      },
      {
        title: "Stage Timing, Revenue and Team Performance",
        description:
          "In addition to the four industry-specific KPIs, the Diagnostics page identifies stage timing, revenue and team performance as reporting and dashboard capabilities. These provide broader operational and business-performance views alongside booking, collection, report and referral measures.",
      },
    ],
  },
  {
    type: "features",
    id: "diagnostics-team-workflows",
    eyebrow: "Team Workflows",
    title: "How DigiCRM AI Supports Different Diagnostics Teams",
    items: [
      {
        title: "Lab Managers",
        description:
          "Lab managers are identified as a primary user group. They can work with the diagnostic pipeline and workspace objects to organise tests, packages, bookings, processing and reports. The dashboard provides visibility into Booking Conversion, Home-Collection SLA, Report TAT and Referral Revenue.",
      },
      {
        title: "Phlebotomy Operations",
        description:
          "Phlebotomy operations are a primary user group for the Diagnostics industry pack. The Home Collection object and Home-Collection SLA KPI provide dedicated areas for organising and monitoring collection-related activities.",
      },
      {
        title: "Referral Desk",
        description:
          "The Referral Desk is identified as a primary user group. The Referrals object supports referral-related record management, while referral share and payouts are tracked per doctor. Referral Revenue provides an additional dashboard measure for monitoring referral contribution.",
      },
    ],
  },
  {
    type: "features",
    id: "diagnostics-product-suite",
    eyebrow: "DigiCRM AI Platform",
    title: "How the DigiCRM AI Product Suite Supports Diagnostics",
    description:
      "Every industry pack inherits the full DigiCRM AI platform. The Diagnostics workspace combines the wider product suite with a test enquiry, booking, sample collection and report delivery pipeline.",
    items: [
      {
        title: "DigiCRM",
        description:
          "Core CRM for organising leads, patients and diagnostic service pipelines.",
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
        description:
          "Provides portals for customers, partners and dealers.",
      },
    ],
  },
  {
    type: "features",
    id: "diagnostics-use-cases",
    eyebrow: "Practical Applications",
    title: "Diagnostics CRM Use Cases",
    items: [
      {
        title: "Diagnostic Test Enquiry Management",
        description:
          "Diagnostic businesses can organise incoming test enquiries through the Leads object and Enquiry stage.",
      },
      {
        title: "Package Selection",
        description:
          "The Package Selected stage and Packages object provide dedicated areas for organising diagnostic package-related activity.",
      },
      {
        title: "Laboratory Booking",
        description:
          "The Booked stage and Lab Bookings object support the organisation of laboratory booking records.",
      },
      {
        title: "Slot Booking Support",
        description:
          "The Slot Booking Agent supports configured activities associated with booking slots.",
      },
      {
        title: "Home-Collection Scheduling",
        description:
          "The Home Collection object and Home-Collection SLA KPI support the organisation and monitoring of home-collection activities.",
      },
      {
        title: "Sample Collection Tracking",
        description:
          "The Sample Collected stage provides a separate milestone after booking.",
      },
      {
        title: "Diagnostic Processing Tracking",
        description:
          "The Processing stage distinguishes samples or diagnostic services undergoing processing from those that have reached report readiness.",
      },
      {
        title: "Report Readiness",
        description:
          "The Report Ready stage and Reports object provide dedicated areas for organising report-related records.",
      },
      {
        title: "Report Delivery",
        description:
          "The Report Delivery Agent supports configured activities associated with report delivery.",
      },
      {
        title: "Doctor Referral Management",
        description:
          "The Referrals object supports referral-related records, with referral share and payouts tracked per doctor.",
      },
      {
        title: "Referral Revenue Monitoring",
        description:
          "The Referral Revenue KPI provides visibility into the revenue contribution associated with referral activity.",
      },
      {
        title: "Repeat Service Management",
        description:
          "The Repeat stage provides a separate milestone for organising repeat patient or customer activity.",
      },
    ],
  },
  {
    type: "benefits",
    id: "diagnostics-benefits",
    eyebrow: "Business Benefits",
    title: "Benefits of an Industry-Specific Diagnostics CRM",
    items: [
      {
        title: "A Pipeline Built Around Diagnostic Services",
        description:
          "The seven-stage pipeline follows the journey from Enquiry to Repeat, with separate milestones for package selection, booking, sample collection, processing and report readiness.",
      },
      {
        title: "Better Booking Visibility",
        description:
          "The Booked stage, Lab Bookings object and Booking Conversion KPI provide dedicated areas for organising and monitoring diagnostic bookings.",
      },
      {
        title: "Home-Collection Coordination",
        description:
          "The Home Collection object and Home-Collection SLA KPI support collection scheduling and service-performance monitoring.",
      },
      {
        title: "Report Delivery Support",
        description:
          "The Reports object, Report Ready stage and Report Delivery Agent support the organisation of report-related activities.",
      },
      {
        title: "Doctor-Level Referral Tracking",
        description:
          "Referral share and payouts are tracked per doctor, providing a structured approach to organising referral-related information.",
      },
      {
        title: "Referral Revenue Monitoring",
        description:
          "The Referral Revenue KPI provides visibility into referral contribution alongside other operational measures.",
      },
      {
        title: "AI-Supported Booking and Reporting",
        description:
          "The Slot Booking Agent and Report Delivery Agent support configured activities associated with booking and report delivery.",
      },
      {
        title: "Operational and Revenue Reporting",
        description:
          "Stage timing, revenue and team performance are included in the reporting capabilities, alongside four diagnostics-specific KPIs.",
      },
      {
        title: "Configurable Diagnostics Workspace",
        description:
          "The pipeline can be renamed, reordered or expanded through workspace settings. The industry pack also inherits the wider platform's terminology, fields, stages and KPIs.",
      },
    ],
  },
  {
    type: "faq",
    id: "diagnostics-faqs",
    eyebrow: "FAQs",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What is DigiCRM AI for Diagnostics?",
        answer:
          "DigiCRM AI for Diagnostics is an industry-configured CRM workspace designed to manage test enquiries, package selection, home-collection scheduling, report delivery and doctor referral tracking.",
      },
      {
        question: "Who can use DigiCRM AI Diagnostics CRM?",
        answer:
          "The Diagnostics industry pack is designed primarily for lab managers, phlebotomy operations teams and referral desks.",
      },
      {
        question:
          "What are the main features of DigiCRM AI for diagnostic laboratories?",
        answer:
          "Its main capabilities include test enquiry management, diagnostic package selection, lab booking coordination, home-collection scheduling, sample collection tracking, processing and report readiness stages, report delivery support and doctor referral tracking.",
      },
      {
        question: "Which stages are available in the Diagnostics pipeline?",
        answer:
          "The seven configured stages are Enquiry, Package Selected, Booked, Sample Collected, Processing, Report Ready and Repeat.",
      },
      {
        question: "Can diagnostic laboratories customise the pipeline?",
        answer:
          "Yes. Teams can rename, reorder or add pipeline stages through workspace settings.",
      },
      {
        question:
          "Which workspace objects are available in the Diagnostics industry pack?",
        answer:
          "The eight objects are Leads, Patients, Tests, Packages, Lab Bookings, Home Collection, Reports and Referrals.",
      },
      {
        question:
          "Does DigiCRM AI support diagnostic package selection?",
        answer:
          "Yes. The pipeline includes a Package Selected stage, and the workspace includes a dedicated Packages object.",
      },
      {
        question: "Can DigiCRM AI manage laboratory bookings?",
        answer:
          "Yes. The Diagnostics workspace includes a Booked stage and a Lab Bookings object for organising booking-related records.",
      },
      {
        question: "What is the Slot Booking Agent?",
        answer:
          "The Slot Booking Agent is a specialised AI agent included in the Diagnostics industry pack. It supports configured activities associated with booking slots.",
      },
      {
        question: "Does DigiCRM AI support home-collection scheduling?",
        answer:
          "Yes. Home-collection scheduling is a core part of the Diagnostics solution. The workspace includes a Home Collection object and a Home-Collection SLA KPI.",
      },
      {
        question:
          "Can diagnostic businesses monitor home-collection performance?",
        answer:
          "Yes. Home-Collection SLA is one of the four dashboard KPIs in the Diagnostics industry pack.",
      },
      {
        question:
          "Can the platform track sample collection and processing?",
        answer:
          "Yes. Sample Collected and Processing are separate stages in the diagnostic pipeline.",
      },
      {
        question: "Does DigiCRM AI support report delivery?",
        answer:
          "Yes. Report delivery is part of the Diagnostics solution. The workspace includes a Reports object, a Report Ready stage and a Report Delivery Agent.",
      },
      {
        question: "What is the Report Delivery Agent?",
        answer:
          "The Report Delivery Agent is a specialised AI agent designed to support configured activities associated with delivering diagnostic reports.",
      },
      {
        question: "What does Report TAT mean?",
        answer:
          "Report TAT means report turnaround time. It is one of the four dashboard KPIs and provides visibility into report-related turnaround performance.",
      },
      {
        question: "Can DigiCRM AI track doctor referrals?",
        answer:
          "Yes. The Diagnostics workspace includes a Referrals object, and referral share is tracked per doctor.",
      },
      {
        question: "Does DigiCRM AI track referral payouts?",
        answer:
          "Yes. The Diagnostics page confirms that referral payouts are tracked per doctor. This refers to payout tracking and should not be interpreted as confirmation of automatic bank transfers.",
      },
      {
        question:
          "Which dashboard KPIs are available for diagnostic businesses?",
        answer:
          "The four listed KPIs are Booking Conversion, Home-Collection SLA, Report TAT and Referral Revenue.",
      },
      {
        question:
          "Can diagnostic businesses manage repeat patients or customers?",
        answer:
          "Yes. Repeat is a dedicated stage in the configured diagnostics pipeline, and the workspace includes a Patients object.",
      },
      {
        question:
          "Does DigiCRM AI replace laboratory information systems or diagnostic software?",
        answer:
          "The Diagnostics industry page describes CRM and operational coordination capabilities covering enquiries, packages, bookings, home collection, reports and referrals. It does not establish that DigiCRM AI replaces a laboratory information management system, laboratory information system, diagnostic equipment software or clinical diagnostic interpretation platform.",
      },
    ],
  },
];

export default function DiagnosticsContent() {
  return <ProductContentRenderer sections={sections} />;
}
