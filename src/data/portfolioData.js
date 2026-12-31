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
    category: "Financial data engineering",
    cardLabel: "Distributed data platform",
    description:
      "A synthetic transaction-processing platform designed to demonstrate reliable ingestion, validation, idempotent persistence and multi-currency reconciliation.",
    accent: "blue",
    status: {
      label: "Accepted",
      state: "accepted",
      detail:
        "Foundation architecture and documentation are accepted; application implementation has not started.",
    },
    stage: "Foundation architecture & documentation",
    nextMilestone:
      "Application structure, configuration & database connectivity",
    caseStudy: {
      context:
        "AtlasBank is a synthetic financial transaction-processing demonstrator. It is intended to show how records move through ingestion, validation, persistence and reconciliation while preserving traceable processing outcomes.",
      challenge:
        "Transaction pipelines must handle repeat submissions and invalid or conflicting data without losing the ability to explain what happened. Reconciliation also needs to account for multiple currencies and produce outcomes that can be audited.",
      approach:
        "The intended design is a layered monolith with an ASP.NET Core service and PostgreSQL persistence. Processing will make validation explicit, use idempotent writes, distinguish duplicates, conflicts and rejections, and retain outcomes for reconciliation and audit review.",
      targetEndState:
        "A reproducible transaction-processing platform that demonstrates how synthetic financial records move through the complete processing lifecycle, with explainable and traceable outcomes.",
      technicalDirection:
        "The proposed implementation uses a layered C# / .NET 10 LTS application. The technologies below describe the intended direction, not completed implementation.",
      tools: [
        { name: "Layered monolith architecture", state: "Planned" },
        { name: "C# / .NET 10 LTS", state: "Planned" },
        { name: "ASP.NET Core", state: "Planned" },
        { name: "PostgreSQL", state: "Planned" },
        { name: "Npgsql", state: "Planned" },
        { name: "Dapper", state: "Planned" },
        { name: "xUnit", state: "Planned" },
        { name: "Docker Compose", state: "Planned" },
        { name: "Idempotent persistence & exception handling", state: "Planned" },
        { name: "Multi-currency reconciliation", state: "Planned" },
      ],
      deliverables: [
        "Transaction ingestion and validation workflow",
        "Idempotent persistence with duplicate, conflict and rejection outcomes",
        "Multi-currency reconciliation and reporting",
        "Automated tests, audit evidence and implementation documentation",
      ],
      trajectory: [
        {
          title: "Foundation architecture and documentation",
          detail:
            "The initial architecture and project documentation are accepted.",
          state: "Accepted",
        },
        {
          title:
            "Application structure, configuration and database connectivity",
          detail:
            "Set up the application foundation and verify database connectivity.",
          state: "Next",
        },
        {
          title: "Transaction ingestion and validation",
          detail: "Implement the transaction intake and validation flow.",
          state: "Planned",
        },
        {
          title: "Idempotent persistence and exception handling",
          detail:
            "Handle duplicate, conflicting and rejected transactions explicitly.",
          state: "Planned",
        },
        {
          title: "Multi-currency reconciliation and reporting",
          detail:
            "Reconcile supported currencies and present processing outcomes.",
          state: "Planned",
        },
        {
          title: "Automated testing and audit evidence",
          detail:
            "Verify behavior and document the demonstrator's evidence and limits.",
          state: "Planned",
        },
      ],
      scopeNote:
        "Uses synthetic financial data. This is an engineering demonstrator, not a production banking platform.",
    },
  },
  {
    number: "02",
    slug: "sentinel-trusted-risk-compliance-data-platform",
    title: "Sentinel Trusted Risk & Compliance Data Platform",
    category: "Data governance & risk",
    cardLabel: "Trusted risk & compliance data",
    description:
      "A synthetic, traceable workflow for data provenance, quality, governance, risk indicators, alerts, investigations and outcomes.",
    accent: "teal",
    status: {
      label: "Accepted",
      state: "accepted",
      detail:
        "Foundation architecture and documentation are accepted; database and domain implementation has not started.",
    },
    stage: "Foundation architecture & documentation",
    nextMilestone: "Database and domain implementation",
    caseStudy: {
      context:
        "Sentinel is a synthetic risk and compliance data platform intended to make the history of a record reconstructable, from its origin and validation through risk identification, investigation and outcome.",
      challenge:
        "Trustworthy risk workflows need evidence of where data came from, how it was checked, and how a concern was handled. Risk indicators, alerts, investigations and outcomes are distinct concepts and should not be collapsed into one status.",
      approach:
        "The intended modular architecture uses SQL Server 2022 and separates provenance, lineage, quality and governance controls from risk indicators, alerts, investigations and their outcomes. Audit history will support reconstruction of the workflow.",
      targetEndState:
        "A demonstrator in which the origin, validation, risk identification, investigation and final outcome for a synthetic record can be traced and reviewed.",
      technicalDirection:
        "The proposed direction is a modular application backed by SQL Server 2022. These technologies and modules are planned; no implementation is claimed.",
      tools: [
        { name: "Modular architecture", state: "Planned" },
        { name: "SQL Server 2022", state: "Planned" },
        { name: "Data provenance & lineage", state: "Planned" },
        { name: "Quality & governance controls", state: "Planned" },
        { name: "Risk indicators", state: "Planned" },
        { name: "Alerts & investigations", state: "Planned" },
        { name: "Outcomes & audit history", state: "Planned" },
      ],
      deliverables: [
        "Data ingestion, validation and provenance records",
        "Lineage, quality and governance controls",
        "Distinct risk indicators, alerts and investigations",
        "Recorded outcomes, audit history and verification",
      ],
      trajectory: [
        {
          title: "Foundation architecture and documentation",
          detail:
            "The initial architecture and project documentation are accepted.",
          state: "Accepted",
        },
        {
          title: "Database and domain implementation",
          detail: "Establish the data model and core domain concepts.",
          state: "Next",
        },
        {
          title: "Data ingestion, validation and provenance",
          detail:
            "Capture synthetic data with its source and validation history.",
          state: "Planned",
        },
        {
          title: "Lineage, quality and governance controls",
          detail:
            "Make record movement, quality checks and governance visible.",
          state: "Planned",
        },
        {
          title: "Risk indicators, alerts and investigations",
          detail:
            "Represent indicators, alerts and investigations as separate stages.",
          state: "Planned",
        },
        {
          title: "Outcomes, audit history and verification",
          detail:
            "Record final outcomes and verify that the history is reconstructable.",
          state: "Planned",
        },
      ],
      scopeNote:
        "Uses synthetic data and demonstrative workflows. It does not claim regulatory certification, production fraud-detection accuracy or production deployment.",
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
