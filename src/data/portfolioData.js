export const profile = {
  name: "Obakeng Shepherd Tsaagane",
  title: "Data Analyst | Research & Insights",
  location: "Pretoria, South Africa (Open to Remote)",
  email: "obaketsaagane@gmail.com",
  phone: "067 630 8354",
  linkedin: "https://www.linkedin.com/in/obakeng-tsaagane-307544244/",
  github: "https://github.com/obakengshepherd",
  role: "Data Analytics Intern (Research & Insight) at FNB",
};

export const heroStats = [
  { label: "Current focus", value: "Research & Insight" },
  { label: "Domain", value: "Fintech / Operations" },
  { label: "Strength", value: "Decision support" },
];

export const skillGroups = [
  {
    title: "Analysis & BI",
    items: [
      "Business analysis",
      "Dashboard design",
      "Performance reporting",
      "Insight generation",
      "Decision support",
    ],
  },
  {
    title: "Data & SQL",
    items: [
      "SQL querying",
      "Data cleaning",
      "Data validation",
      "Data modelling",
      "Trend analysis",
    ],
  },
  {
    title: "Programming & Automation",
    items: [
      "Python",
      "Excel automation",
      "Process improvement",
      "Workflow optimisation",
      "Data pipelines",
    ],
  },
  {
    title: "Tools & Other",
    items: [
      "Power BI",
      "Excel",
      "Tableau",
      "Stakeholder communication",
      "Operational thinking",
    ],
  },
];

export const projects = [
  {
    number: "01",
    slug: "atlasbank-distributed-data-platform",
    title: "AtlasBank Distributed Data Platform",
    category: "Financial Data Engineering",
    cardLabel: "Nexus 01 / Distributed data platform",
    description:
      "A completed synthetic financial data engineering platform for transaction ingestion, validation, reconciliation and traceable reporting.",
    accent: "blue",
    status: {
      label: "Completed",
      state: "completed",
      detail:
        "The four-phase implementation is complete. AtlasBank uses synthetic data and is not a production banking or payment-processing system.",
    },
    stage: "Four-phase implementation complete",
    nextMilestone: "Implementation complete",
    caseStudy: {
      context:
        "AtlasBank is Nexus 01 of the Financial Intelligence Ecosystem: an independently developed synthetic financial data platform that demonstrates how transaction batches can move reliably from receipt to reporting.",
      challenge:
        "Financial transaction information must be received, validated, stored and reconciled reliably. Duplicate records, conflicting attributes and inconsistent data can undermine reporting accuracy and data integrity.",
      approach:
        "AtlasBank implements the workflow Receive -> Validate -> Store -> Reconcile -> Report with C#, ASP.NET Core and PostgreSQL. HTTP transaction batches are validated and stored atomically, source-scoped identities prevent duplicate records, and independent reference transactions support discrepancy classification and traceable reporting.",
      targetEndState:
        "The completed platform demonstrates dependable transaction data engineering, database integrity, reconciliation and currency-aware reporting. Reconciliation identifies matched, discrepant and unmatched records; it does not execute settlement or payment activity.",
      technicalDirection:
        "The implementation uses C# on .NET 10 with ASP.NET Core, PostgreSQL, Npgsql, Dapper and DbUp. xUnit provides automated verification, and Docker Compose provides a reproducible local PostgreSQL environment.",
      tools: [
        { name: "C# / .NET 10", state: "Implemented" },
        { name: "ASP.NET Core", state: "Implemented" },
        { name: "PostgreSQL / Npgsql", state: "Implemented" },
        { name: "Dapper / DbUp", state: "Implemented" },
        { name: "xUnit automated verification", state: "Implemented" },
        { name: "Docker Compose", state: "Implemented" },
        { name: "Source-scoped persistence", state: "Implemented" },
        { name: "Reconciliation & reporting", state: "Implemented" },
      ],
      deliverables: [
        "HTTP transaction batch ingestion and input validation",
        "Atomic persistence with source-scoped identity and database integrity",
        "Independent reference transaction management",
        "Matched, discrepant and unmatched reconciliation outcomes",
        "Traceable reconciliation results and discrepancy attributes",
        "Currency-aware financial reporting and automated verification",
      ],
      trajectory: [
        {
          title: "Foundation architecture and documentation",
          detail:
            "Established the ASP.NET Core structure, PostgreSQL integration and transaction-ingestion foundation.",
          state: "Completed",
        },
        {
          title: "Validation and database integrity",
          detail: "Implemented validation, atomic persistence, source-scoped identity and database constraints.",
          state: "Completed",
        },
        {
          title: "Reconciliation and reporting",
          detail: "Connected independent reference data to discrepancy classification and currency-aware reports.",
          state: "Completed",
        },
        {
          title: "Test coverage and delivery readiness",
          detail: "Completed automated verification, health and readiness checks, and delivery documentation.",
          state: "Completed",
        },
      ],
      scopeNote:
        "Uses synthetic financial data. AtlasBank is an engineering demonstrator, not a production banking or payment-processing system. Reconciliation is separate from payment settlement.",
    },
  },
  {
    number: "02",
    slug: "sentinel-trusted-risk-compliance-data-platform",
    title: "Sentinel Trusted Risk & Compliance Data Platform",
    category: "Trusted Risk & Compliance",
    cardLabel: "Nexus 02 / Trusted risk & compliance",
    description:
      "A completed synthetic platform for source systems, risk indicators, alerts, investigations, evidence and human-led review.",
    accent: "teal",
    status: {
      label: "Completed",
      state: "completed",
      detail:
        "Core database-backed workflows and the investigation review interface are complete. Sentinel supports human review and does not make automated consequential decisions.",
    },
    stage: "Implementation complete",
    nextMilestone: "Implementation complete",
    caseStudy: {
      context:
        "Sentinel is Nexus 02 of the Financial Intelligence Ecosystem: an independently developed platform for bringing source information, risk indicators and compliance context together for traceable human review.",
      challenge:
        "Risk and compliance information needs more than storage. Its source, associated indicators, alerts, investigation history, supporting evidence and review outcomes must remain understandable and traceable.",
      approach:
        "Sentinel separates Source Systems, Risk Indicators, Alerts, Investigations, Evidence and Review Outcomes within a PostgreSQL-backed C# application. ASP.NET Core Razor Pages provide database-backed retrieval and review workflows, while FluentMigrator manages the schema and the interface keeps investigation, evidence and outcome activities visible to human reviewers.",
      targetEndState:
        "The completed platform demonstrates governed risk information management and structured human-led review. It supports investigation and evidence workflows but does not autonomously make consequential risk or compliance decisions.",
      technicalDirection:
        "The implementation uses C# on .NET 10 with ASP.NET Core Razor Pages, PostgreSQL, Npgsql and FluentMigrator. Database-backed tests verify application behaviour and persisted data workflows.",
      tools: [
        { name: "C# / .NET 10", state: "Implemented" },
        { name: "ASP.NET Core Razor Pages", state: "Implemented" },
        { name: "PostgreSQL / Npgsql", state: "Implemented" },
        { name: "FluentMigrator", state: "Implemented" },
        { name: "Source & risk indicator management", state: "Implemented" },
        { name: "Alert review", state: "Implemented" },
        { name: "Investigations & evidence", state: "Implemented" },
        { name: "Review outcomes", state: "Implemented" },
      ],
      deliverables: [
        "Source-system management and retrieval",
        "Risk-indicator management and retrieval",
        "Alert retrieval and human review",
        "Investigation creation and retrieval",
        "Evidence recording and retrieval",
        "Review outcome recording and retrieval",
        "Investigation list/detail and review forms",
      ],
      trajectory: [
        {
          title: "Database and domain foundation",
          detail: "Established Source Systems, Risk Indicators, Alerts, Investigations, Evidence and Review Outcomes.",
          state: "Completed",
        },
        {
          title: "Source, indicator and alert workflows",
          detail: "Implemented database-backed management and retrieval for source systems, indicators and alerts.",
          state: "Completed",
        },
        {
          title: "Investigation and evidence handling",
          detail: "Implemented investigation creation and retrieval with evidence recording and retrieval.",
          state: "Completed",
        },
        {
          title: "Review interface and verification",
          detail: "Delivered investigation list/detail pages, review forms and database-backed verification.",
          state: "Completed",
        },
      ],
      scopeNote:
        "Uses synthetic data and create-and-view workflows. Editing and deletion are not included. Sentinel supports human decision-making and does not make autonomous consequential risk or compliance decisions.",
    },
  },
  {
    number: "03",
    slug: "fintech-executive-analytics-studio",
    title: "FinTech Executive Analytics Studio",
    category: "Payments analytics & decision support",
    cardLabel: "Executive payment analytics",
    description:
      "A payment-focused analytics workflow moving from business questions and KPI definitions to validated data, SQL analysis and executive recommendations.",
    accent: "navy",
    status: {
      label: "Accepted",
      state: "accepted",
      detail:
        "Business rules, KPI baseline and synthetic dataset specification are accepted; generator implementation has not started.",
    },
    stage: "Business rules & dataset specification accepted",
    nextMilestone: "Synthetic payment dataset generator",
    caseStudy: {
      context:
        "This project demonstrates an evidence-led path from payment business questions to reliable measurements, findings and management recommendations, using synthetic payment data.",
      challenge:
        "Executive analysis is only useful when business rules and KPI definitions are clear, generated data is validated, and findings can be traced back to the underlying measures. Synthetic results must also be kept distinct from real company performance.",
      approach:
        "The accepted starting point is a business-rules and KPI baseline plus a synthetic dataset specification. The next milestone is a configurable Python standard-library generator with a default target of 20,000 payment attempts and automated validation tests. SQL analysis and Power BI visualisation follow in later stages.",
      targetEndState:
        "An evidence-led workflow that transforms synthetic payment data into validated business measurements, interpreted findings and practical management recommendations.",
      technicalDirection:
        "The initial generator is planned in Python using the standard library, with configurable seed, attempts, retries, statuses and timestamps plus automated validation tests. SQL Server, SQL analysis and Power BI are later-stage plans, not part of the initial generator.",
      tools: [
        { name: "Python standard library (generator)", state: "Next" },
        {
          name: "Configurable seed, attempts, retries, statuses & timestamps",
          state: "Next",
        },
        { name: "Automated validation tests", state: "Next" },
        { name: "Data validation & reconciliation", state: "Planned" },
        { name: "SQL Server & SQL analysis", state: "Planned" },
        { name: "Power BI visualisation", state: "Planned" },
      ],
      deliverables: [
        "Configurable synthetic payment-attempt dataset generator",
        "Automated data validation and reconciliation",
        "SQL-based analysis and KPI computation",
        "Executive visualisation, interpretation and recommendations",
      ],
      trajectory: [
        {
          title: "Business rules and KPI baseline",
          detail: "The initial business rules and KPI baseline are accepted.",
          state: "Accepted",
        },
        {
          title: "Synthetic payment dataset specification",
          detail: "The dataset specification is accepted.",
          state: "Accepted",
        },
        {
          title: "Synthetic payment dataset generator",
          detail:
            "Build the configurable standard-library generator; the default target is 20,000 synthetic payment attempts.",
          state: "Next",
        },
        {
          title: "Data validation and reconciliation",
          detail: "Validate generated records and reconcile payment outcomes.",
          state: "Planned",
        },
        {
          title: "SQL analysis and KPI computation",
          detail: "Load and analyze the data to compute the defined KPIs.",
          state: "Planned",
        },
        {
          title: "Executive visualisation and recommendations",
          detail:
            "Present findings with context and management recommendations.",
          state: "Planned",
        },
      ],
      scopeNote:
        "All payment records and findings are synthetic. Results do not represent actual FNB or FirstRand business performance.",
    },
  },
  {
    number: "04",
    slug: "reporting-automation-insight-service-kit",
    title: "Reporting Automation & Insight Service Kit",
    category: "Reporting automation & analytics",
    cardLabel: "Local-first reporting toolkit",
    description:
      "A local-first toolkit concept for turning supplied datasets into cleaned outputs, documented exceptions, reconciled summaries and useful reporting.",
    accent: "slate",
    status: {
      label: "Accepted",
      state: "accepted",
      detail:
        "Architecture and service scope are accepted; the initial cleaning demonstrator has not started.",
    },
    stage: "Architecture & service scope accepted",
    nextMilestone: "Initial spreadsheet-cleaning demonstrator",
    caseStudy: {
      context:
        "The Reporting Automation & Insight Service Kit is a reusable, local-first analytics toolkit concept. Its long-term service scope covers Spreadsheet Cleaning & Restructuring, Data Quality Assessment, SQL Reporting & Data Extraction, Recurring Reporting Automation, Dashboard Development and Small-scale Business Analytics.",
      challenge:
        "Routine reporting work can be difficult to repeat consistently when input checks, transformations, exceptions and reconciliations are implicit. A useful delivery should make both the cleaned result and the handling of data issues understandable.",
      approach:
        "Begin with a deliberately narrow synthetic CSV demonstrator: validate inputs and schema, apply explicit cleaning and transformation rules, report quality issues and exceptions, reconcile a summary, and produce a client delivery note. The broader toolkit remains a later expansion.",
      targetEndState:
        "A repeatable service-delivery workflow that transforms supplied datasets into cleaned outputs, documented exceptions, reconciled summaries and clear reporting deliverables.",
      technicalDirection:
        "The initial demonstrator is planned with Python, pandas, the standard library, pytest and CSV/Excel inspection. These are intended tools; the demonstrator is not yet implemented.",
      tools: [
        { name: "Python", state: "Next" },
        { name: "pandas", state: "Next" },
        { name: "Python standard library", state: "Next" },
        { name: "pytest", state: "Next" },
        { name: "CSV / Excel inspection", state: "Next" },
        { name: "Input and schema checks", state: "Next" },
        { name: "Explicit cleaning & transformation", state: "Next" },
        { name: "Quality, exceptions & reconciliation reporting", state: "Next" },
      ],
      deliverables: [
        "Cleaned CSV",
        "Exceptions CSV",
        "run_summary.json",
        "client_report.md",
      ],
      trajectory: [
        {
          title: "Architecture and service scope",
          detail: "The toolkit architecture and service scope are accepted.",
          state: "Accepted",
        },
        {
          title: "Initial spreadsheet-cleaning demonstrator",
          detail:
            "Implement the scoped synthetic CSV workflow and its initial delivery outputs.",
          state: "Next",
        },
        {
          title: "Data quality assessment and exception handling",
          detail: "Make data-quality checks and exception handling explicit.",
          state: "Planned",
        },
        {
          title: "Reconciliation and reporting outputs",
          detail: "Produce reconciled summaries and understandable reports.",
          state: "Planned",
        },
        {
          title: "Reusable reporting templates and automation",
          detail:
            "Develop repeatable templates and recurring reporting workflows.",
          state: "Planned",
        },
        {
          title: "Expansion into the broader service toolkit",
          detail: "Expand into the wider service categories as later work.",
          state: "Planned",
        },
      ],
      scopeNote:
        "This is a service-toolkit demonstrator. No actual clients, revenue or completed commercial engagements are claimed.",
    },
  },
];

export const experience = [
  {
    period: "Current role",
    role: "Data Analytics Intern – Research & Insight",
    company: "FNB",
    summary:
      "Supporting the research and insight function with data exploration, trend analysis, reporting, and decision-support work for operational and customer-facing questions.",
    achievements: [
      "Built and refined analytical views that helped convert raw operational and customer data into clear business-ready insights.",
      "Worked across reporting and analysis tasks to identify patterns, measure performance, and support stakeholder decision-making.",
      "Strengthened data quality checks and interpretation routines to improve accuracy and confidence in reporting outputs.",
    ],
  },
  {
    period: "Core focus",
    role: "Decision support and insight generation",
    company: "Research & Insight",
    summary:
      "Turning fragmented business signals into practical recommendations through structured investigation, stakeholder communication, and repeatable analytics practice.",
    achievements: [
      "Translated complex datasets into concise narratives that made operational issues easier to understand and prioritize.",
      "Combined business context with analytical thinking to uncover root causes and highlight opportunities for improvement.",
      "Supported performance discussions with evidence-based commentary that helped teams focus on observable trends and drivers.",
    ],
  },
];

export const pricingPlans = [
  {
    tier: "Starter insight sprint",
    label: "Small business / founder",
    price: /*"From R2,500"*/ "Coming soon",
    description:
      "A focused analytics sprint for founders, solo operators, and small teams who need a quick, high-signal answer to a business question.",
    features: [
      "One-issue deep dive",
      "Data cleaning and validation",
      "Dashboard or report summary",
      "Actionable recommendation memo",
    ],
    accent: "gold",
  },
  {
    tier: "Growth analytics retainer",
    label: "Serious business support",
    price: /*"From R6,500 / month"*/ "Coming soon",
    description:
      "Ongoing insight support for teams that need consistent reporting, performance monitoring, and commercial decision support.",
    features: [
      "Monthly dashboard review",
      "Operational tracking and KPI summaries",
      "Stakeholder-ready reporting",
      "Priority request handling",
    ],
    accent: "blue",
  },
  {
    tier: "Commercial decision project",
    label: "Strategy & transformation",
    price: /*"From R12,000"*/ "Coming soon",
    description:
      "A structured analysis engagement for businesses dealing with customer signals, operational complexity, or strategy-level decision pressure.",
    features: [
      "Problem framing and scope design",
      "Research-led analysis",
      "Executive-ready insight pack",
      "Implementation recommendations",
    ],
    accent: "teal",
  },
];
