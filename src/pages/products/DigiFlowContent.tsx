
import ProductContentRenderer, {
  type ProductContentSection,
} from "../../components/products/ProductContentRenderer";

const sections: ProductContentSection[] = [
  {
    type: "text",
    id: "what-is-digiflow",
    eyebrow: "No-Code AI Workflow Automation Builder",
    title: "DigiFlow: Build Business Workflows with Triggers, AI Decisions and Human Approvals",
    description:
      "DigiFlow is a no-code AI workflow builder within the DigiCRM-AI ecosystem. It allows businesses to compose triggers, conditions, AI decisions, actions and human approvals into workflows that reflect their operating processes.",
    paragraphs: [
      "Businesses rely on multiple processes to manage sales, customer service, internal operations and other day-to-day activities. As these processes grow, coordinating individual tasks and ensuring that each step happens at the right time can become increasingly complex.",
      "Instead of limiting automation to simple reminders, DigiFlow is designed around workflows that can include decision-making, branching and human intervention. Its capabilities bring together the different stages of a business process in a configurable workflow environment.",
      "The platform includes seven core components: Triggers, Conditions, AI Decisions, Actions, Human Approval, Branching and Run History.",
      "These components can be combined to represent business processes that involve more than one task or decision.",
      "DigiFlow is currently listed as a beta product. It inherits the terminology, fields, stages and KPIs of the selected industry pack, helping businesses align workflow configuration with their operational context.",
    ],
  },

  {
    type: "features",
    id: "digiflow-core-components",
    eyebrow: "Explore the Core Features",
    title: "Seven Core Workflow Components",
    description:
      "Each component has a distinct role within a configured workflow. Together, they provide a framework for representing business processes.",
    items: [
      {
        title: "Triggers — Define When a Workflow Starts",
        description:
          "Every automated workflow needs a starting point. A trigger determines the event or condition that initiates a workflow. Business activities often depend on something happening first. A customer enquiry, a change in a record or another configured event may represent the beginning of a process. Triggers establish this starting point and provide the foundation for workflow automation.",
      },
      {
        title: "Conditions — Define the Rules Within a Workflow",
        description:
          "Not every business process should follow the same path. Different situations may require different actions depending on the information available or the criteria specified by the business. Conditions allow workflow logic to account for defined criteria before proceeding to subsequent steps. They help distinguish between different situations and work alongside branching to define how a workflow proceeds.",
      },
      {
        title: "AI Decisions — Introduce AI-Based Decision Points",
        description:
          "Traditional workflow automation generally follows predefined rules and actions. Some business processes may also require an AI-based decision point. AI Decisions allow AI-based decision-making to form part of the workflow structure rather than existing separately from the business process. The exact behaviour of an AI decision depends on its configuration and the capabilities available within the product.",
      },
      {
        title: "Actions — Define What Happens During a Workflow",
        description:
          "A workflow needs to do more than identify an event or evaluate a condition. It must also include actions that move the process forward. Actions represent the operational steps within a configured workflow and connect workflow logic with execution.",
      },
      {
        title: "Human Approval — Keep People Involved in Important Decisions",
        description:
          "Not every business decision should proceed without human review. Certain processes require a person to verify information, approve a request or authorise the next step. Human Approval provides a way to include designated approval steps within a workflow, combining automation and AI decisions with human oversight.",
      },
      {
        title: "Branching — Create Different Workflow Paths",
        description:
          "Business processes do not always follow a single linear sequence. Different conditions or decisions may require different next steps. Branching allows workflows to follow different configured paths instead of requiring every case to move through an identical sequence. It works alongside conditions and AI decisions to represent alternative paths.",
      },
      {
        title: "Run History — Review Workflow Execution Records",
        description:
          "Workflow automation needs visibility into what happens when a workflow runs. Run History provides a record of workflow executions, giving businesses a way to review the history of their workflows and examine how configured processes have been executed.",
      },
    ],
  },

  {
    type: "steps",
    id: "how-digiflow-works",
    eyebrow: "Understand the Workflow Structure",
    title: "How DigiFlow Works: A Configurable Workflow Example",
    description:
      "Consider a business process that requires a review before a particular action is completed. The seven components can be arranged conceptually as follows. Actual workflow behaviour depends on configuration and available product functionality.",
    items: [
      {
        title: "Trigger",
        description:
          "A configured event starts the workflow. This establishes the starting point for the business process.",
      },
      {
        title: "Condition",
        description:
          "The workflow evaluates a defined requirement to determine how the process should proceed.",
      },
      {
        title: "AI Decision",
        description:
          "An AI-based decision point is included where configured, introducing AI decision-making into the workflow structure.",
      },
      {
        title: "Branching",
        description:
          "The process follows the relevant configured path according to the workflow logic.",
      },
      {
        title: "Human Approval",
        description:
          "A designated person reviews and approves the relevant step when human authorisation is required.",
      },
      {
        title: "Action",
        description:
          "The workflow proceeds with its configured operational action.",
      },
      {
        title: "Run History",
        description:
          "The execution is represented in the workflow's run history, providing an execution record.",
      },
    ],
  },

  {
    type: "text",
    id: "digiflow-vs-traditional-automation",
    eyebrow: "Workflow Automation Approach",
    title: "DigiFlow vs Traditional Workflow Automation",
    description:
      "Traditional workflow automation is commonly associated with predefined triggers, conditions and actions. DigiFlow's product positioning extends this structure by bringing AI decisions and human approvals into the workflow design.",
    paragraphs: [
      "Workflow starting points: Traditional workflow structures use triggers. DigiFlow also uses triggers to define when a workflow begins.",
      "Process rules: Conditions define criteria within a workflow and help determine how a process should proceed.",
      "AI-based decision points: DigiFlow includes AI Decisions as a dedicated component for introducing AI-based decision points into workflow design.",
      "Process execution: Actions represent the operational steps carried out within a configured workflow.",
      "Human intervention: DigiFlow includes Human Approval as a dedicated component for designated review and approval steps.",
      "Alternative paths: Branching allows workflows to follow different configured paths.",
      "Execution records: Run History provides a record of workflow executions.",
      "Workflow configuration: DigiFlow is positioned as a no-code AI workflow builder for composing these components into business processes.",
      "DigiFlow is designed for businesses that want to represent operational processes through a combination of workflow logic, AI decision points and human oversight.",
    ],
  },

  {
    type: "features",
    id: "business-functions",
    eyebrow: "DigiFlow Across Business Functions",
    title: "Build Workflows Around Different Business Functions",
    description:
      "Workflow requirements vary depending on the business function. DigiFlow's configurable workflow components provide a framework for representing different types of business processes.",
    items: [
      {
        title: "Sales Operations",
        description:
          "Sales operations involve multiple connected activities, including lead handling, sales progression, proposals and follow-ups. DigiFlow's triggers, conditions, actions, branching and human approvals can be used to structure workflows around configured sales processes. DigiCRM provides the wider sales CRM environment for leads, contacts, companies, deals, pipelines, tasks, meetings and proposals.",
      },
      {
        title: "Marketing Operations",
        description:
          "Marketing teams work with campaigns, audiences, customer journeys and attribution. DigiMarketing provides the wider marketing product environment. DigiFlow can serve as the workflow-building component within the broader platform, subject to the available configuration.",
      },
      {
        title: "Customer Support",
        description:
          "Customer service processes may involve incoming requests, ticket handling, escalation requirements and approval steps. DigiService provides tickets, SLA policies, escalations, macros, a knowledge base and a customer portal. DigiFlow's workflow components provide a way to structure configured processes involving conditions, actions and human approvals.",
      },
      {
        title: "Finance Operations",
        description:
          "Finance-related processes can involve invoices, payment records, overdue follow-ups and partner payout requests. DigiCRM-AI Finance Cloud provides the wider finance management environment. DigiFlow's workflow structure can represent configured finance-related processes, including those that require approval steps. This should not be interpreted as automatic payment processing or bank reconciliation.",
      },
      {
        title: "Verification and KYC Processes",
        description:
          "Verification may form part of a larger business process, particularly where customer or partner information needs to be checked. DigiVerify provides verification and KYC as a workflow step within the DigiCRM-AI ecosystem. DigiFlow provides the wider workflow-building capability, while the specific verification process depends on the configured DigiVerify functionality.",
      },
    ],
  },

  {
    type: "features",
    id: "industry-coverage",
    eyebrow: "Industry-Aligned Workflows",
    title: "DigiFlow Across Different Industries",
    description:
      "DigiFlow inherits the terminology, fields, stages and KPIs of the selected industry pack. This means the workflow environment is intended to reflect the operational language and structure of the selected business sector.",
    items: [
      {
        title: "Financial Services",
        description:
          "Includes fintech, lending and NBFCs, banking, insurance, wealth and investment, broking and payments. Financial services businesses manage processes that may involve customer onboarding, sales activities, internal reviews and approvals. DigiFlow's workflow components provide a structure for configuring processes around defined conditions, actions and human approvals.",
      },
      {
        title: "Property",
        description:
          "Includes real estate, construction and property management. Property businesses manage enquiries, customer interactions, project-related activities and other operational processes. DigiFlow can be configured around relevant workflows using the selected industry's terminology, fields, stages and KPIs.",
      },
      {
        title: "Commerce",
        description:
          "Includes retail, e-commerce, consumer goods and distribution. Commerce businesses handle customer and operational processes across different stages. DigiFlow's triggers, conditions and branching provide a workflow structure for processes that require different paths based on configured criteria.",
      },
      {
        title: "Mobility and Supply Chain",
        description:
          "Includes logistics, transportation, automotive and travel and hospitality. These businesses operate across multiple processes and teams. DigiFlow provides configurable workflow components for representing processes involving triggers, decisions, actions and approvals.",
      },
      {
        title: "Healthcare",
        description:
          "Includes hospitals, clinics, diagnostics and HealthTech. Healthcare organisations manage different administrative and operational processes. DigiFlow can be aligned with the selected healthcare industry pack, including its terminology, fields, stages and KPIs.",
      },
      {
        title: "Education",
        description:
          "Includes higher education, EdTech, coaching, career and training. Education businesses handle enquiries, admissions-related activities, student communication and internal processes. DigiFlow's workflow structure can be configured to reflect relevant business processes.",
      },
      {
        title: "Industrial",
        description:
          "Includes manufacturing, energy, engineering and B2B services. Industrial businesses often manage processes involving multiple stages and internal responsibilities. DigiFlow provides a way to structure these processes using conditions, branching, actions and approval steps.",
      },
      {
        title: "Professional Services",
        description:
          "Includes consulting, agencies, legal services, IT services and staffing. Professional service businesses manage client-related processes, internal reviews and project coordination. DigiFlow's configurable workflow components can represent these activities according to the selected industry configuration.",
      },
      {
        title: "Creators and Influencers",
        description:
          "Includes creator brand deals and influencer agencies. Businesses in these categories manage commercial enquiries, collaborations and related activities. DigiFlow provides a workflow-building environment for structuring configured processes around these operations.",
      },
      {
        title: "Distribution and Channel Sales",
        description:
          "Includes FMCG Distribution OS, Pharma Distribution OS and Building Materials OS. Distribution businesses manage processes involving partners, dealers and channel-related activities. DigiFlow's industry-specific configuration helps align workflows with the selected distribution context.",
      },
    ],
  },

  {
    type: "text",
    id: "product-ecosystem",
    eyebrow: "The Wider Product Suite",
    title: "How DigiFlow Fits into the DigiCRM-AI Ecosystem",
    description:
      "DigiFlow is the workflow automation product within the wider DigiCRM-AI platform. It complements other products that manage different business functions.",
    paragraphs: [
      "DigiCRM — Core Sales CRM: Manages core sales information and activities, including leads, contacts, companies, deals and pipelines. DigiFlow focuses on building workflows that structure business processes around triggers, conditions, decisions, actions and approvals.",
      "DigiMarketing — Campaigns, Journeys and Attribution: Provides the wider marketing product environment. DigiFlow can serve as a workflow-building component within the broader platform, subject to available configuration.",
      "DigiSales — Field and Inside-Sales Execution: Focuses on field and inside-sales execution within the wider product suite.",
      "DigiService — Customer Support and SLA Management: Manages customer support through tickets, SLA policies, escalations, macros, a knowledge base and a customer portal. DigiFlow provides the workflow-building environment for configured processes that may involve service-related conditions and approvals.",
      "DigiAI — AI Assistant and Specialised AI Agents: Provides an AI Assistant grounded in business data and specialised agents for sales, voice, WhatsApp, lead qualification, proposals, follow-ups and support. DigiFlow focuses on incorporating AI decisions into structured workflows.",
      "DigiVerify — Verification and KYC: Provides verification and KYC as a workflow step. DigiFlow is the broader no-code workflow builder within the product ecosystem.",
      "DigiPortal — Customer, Partner and Dealer Portals: Provides portals for customers, partners and dealers.",
      "Together, these products address different business functions, with DigiFlow providing the workflow-building environment across configured business processes.",
    ],
  },

  {
    type: "benefits",
    id: "why-choose-digiflow",
    eyebrow: "Why Choose DigiFlow",
    title: "A No-Code Environment for Structured AI Workflow Automation",
    description:
      "Businesses evaluating workflow automation platforms need to consider how well a system can represent their actual operating processes. DigiFlow brings together several important workflow components within one no-code AI workflow builder.",
    items: [
      {
        title: "No-Code Workflow Building",
        description:
          "DigiFlow is positioned as a no-code environment for composing business workflows.",
      },
      {
        title: "Trigger-Based Processes",
        description:
          "Triggers provide defined starting points for workflows.",
      },
      {
        title: "Configurable Conditions",
        description:
          "Conditions allow workflows to account for specified criteria.",
      },
      {
        title: "AI-Based Decisions",
        description:
          "AI Decisions introduce AI-based decision points into workflow design.",
      },
      {
        title: "Operational Actions",
        description:
          "Actions represent the steps carried out within a workflow.",
      },
      {
        title: "Human Oversight",
        description:
          "Human Approval allows designated review and approval steps to be included.",
      },
      {
        title: "Flexible Process Paths",
        description:
          "Branching supports workflows with different configured paths.",
      },
      {
        title: "Execution Visibility",
        description:
          "Run History provides a record of workflow executions.",
      },
      {
        title: "Industry-Specific Configuration",
        description:
          "DigiFlow inherits terminology, fields, stages and KPIs from the selected industry pack.",
      },
      {
        title: "Connected Business Environment",
        description:
          "DigiFlow is part of an ecosystem that includes CRM, AI agents, marketing, sales execution, service management, verification and portals.",
      },
    ],
  },

  {
    type: "faq",
    id: "digiflow-faq",
    eyebrow: "Frequently Asked Questions",
    title: "Frequently Asked Questions About DigiFlow",
    items: [
      {
        question: "What is DigiFlow?",
        answer:
          "DigiFlow is a no-code AI workflow builder within the DigiCRM-AI ecosystem. It allows businesses to compose triggers, conditions, AI decisions, actions, human approvals and branching into structured workflows.",
      },
      {
        question: "Is DigiFlow a no-code workflow automation platform?",
        answer:
          "Yes. DigiFlow is positioned as a no-code AI workflow builder for composing different workflow components into business processes.",
      },
      {
        question: "What are the main features of DigiFlow?",
        answer:
          "DigiFlow includes seven listed components: Triggers, Conditions, AI Decisions, Actions, Human Approval, Branching and Run History.",
      },
      {
        question: "What are triggers in DigiFlow?",
        answer:
          "Triggers define when a workflow starts. They provide the starting point for a process that can continue through conditions, AI decisions, actions and approval steps.",
      },
      {
        question: "What are conditions in DigiFlow?",
        answer:
          "Conditions define criteria within a workflow. They help determine how a process should proceed based on configured requirements.",
      },
      {
        question: "What are AI Decisions in DigiFlow?",
        answer:
          "AI Decisions introduce AI-based decision points into a workflow. They allow AI decision-making to form part of a structured business process.",
      },
      {
        question: "What are actions in DigiFlow?",
        answer:
          "Actions represent the operational steps carried out within a configured workflow. They connect workflow logic with the steps that move a process forward.",
      },
      {
        question: "Does DigiFlow support human approvals?",
        answer:
          "Yes. Human Approval is one of DigiFlow's core components. It allows businesses to include designated human review and approval steps in workflows.",
      },
      {
        question: "What is branching in DigiFlow?",
        answer:
          "Branching allows a workflow to follow different configured paths. It is useful when business processes need to respond differently depending on conditions or decisions.",
      },
      {
        question: "What is Run History in DigiFlow?",
        answer:
          "Run History provides a record of workflow executions. It gives businesses a way to review the history of their configured workflows.",
      },
      {
        question: "Can DigiFlow combine AI decisions with human approvals?",
        answer:
          "Yes. AI Decisions and Human Approval are both listed as core workflow components. This allows workflow designs to include AI-based decision points as well as human review.",
      },
      {
        question: "How is DigiFlow different from DigiAI?",
        answer:
          "DigiAI focuses on an AI Assistant grounded in business data and specialised agents for sales, voice, WhatsApp, lead qualification, proposals, follow-ups and support. DigiFlow focuses on building structured workflows using triggers, conditions, AI decisions, actions and approvals.",
      },
      {
        question: "How is DigiFlow different from DigiCRM?",
        answer:
          "DigiCRM is the core sales CRM for managing leads, contacts, companies, deals, pipelines and sales activities. DigiFlow is the no-code workflow builder for structuring and automating business processes.",
      },
      {
        question: "Can DigiFlow support different business departments?",
        answer:
          "DigiFlow is designed to support configurable workflows, and its components can represent processes across different business functions. The exact workflows depend on the selected configuration and available product functionality.",
      },
      {
        question: "Can DigiFlow be used across different industries?",
        answer:
          "DigiFlow inherits terminology, fields, stages and KPIs from the selected industry pack. The wider platform covers financial services, property, commerce, mobility and supply chain, healthcare, education, industrial businesses, professional services, creators and influencers, and distribution and channel sales.",
      },
      {
        question: "Does DigiFlow support approval-based workflows?",
        answer:
          "Yes. Human Approval is a dedicated component, allowing approval steps to be included within configured workflows.",
      },
      {
        question: "Can DigiFlow create workflows with multiple paths?",
        answer:
          "Yes. Branching is one of the listed features and supports different configured workflow paths.",
      },
      {
        question: "Is DigiFlow available or in beta?",
        answer:
          "DigiFlow is currently listed as a beta product. Its available functionality and workflow capabilities should be evaluated according to the current product configuration.",
      },
      {
        question: "Does DigiFlow provide workflow execution records?",
        answer:
          "Yes. Run History is included among its core features and provides records of workflow executions.",
      },
      {
        question: "Who should use DigiFlow?",
        answer:
          "DigiFlow is relevant to businesses looking for a no-code way to structure processes involving triggers, conditions, AI decisions, actions, human approvals and different workflow paths.",
      },
    ],
  },

  {
    type: "cta",
    id: "digiflow-final-cta",
    eyebrow: "DigiFlow",
    title: "Build Structured Business Workflows with DigiFlow",
    description:
      "Business automation needs to account for more than repetitive tasks. Processes may involve defined starting events, business rules, AI-based decisions, operational actions and human approvals. DigiFlow brings these elements together in a no-code AI workflow builder. Its seven core components provide a framework for creating workflows that reflect different operating requirements. With industry-specific terminology, fields, stages and KPIs, DigiFlow is designed to align workflow configuration with the selected business context. As part of the DigiCRM-AI ecosystem, it complements CRM, AI agents, marketing, sales execution, service management, verification and portal capabilities.",
  },
];

export default function DigiFlowContent() {
  return <ProductContentRenderer sections={sections} />;
}
