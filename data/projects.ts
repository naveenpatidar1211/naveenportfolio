// All portfolio projects. To add one, copy an entry and change the fields.
// Cover image: put "<slug>.png" (or .jpg/.webp) in public/projects/. If none is found,
// the generated "<slug>.svg" placeholder is used automatically.
// Client and company names are intentionally generic for confidentiality.

export type ProjectGroup = "freelance" | "lab" | "more";

export type ProjectVersion = {
  label: string;
  title: string;
  text: string;
  stack: string[];
};

export type Project = {
  slug: string;
  group: ProjectGroup;
  title: string;
  tagline: string;
  client: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  demo?: string;
  demoLabel?: string;
  code?: string;
  codePrivate?: boolean;
  confidential?: boolean;
  versions?: ProjectVersion[];
  highlight?: string;
};

export const groups: Record<ProjectGroup, { title: string; subtitle: string }> = {
  freelance: {
    title: "Featured Client Work",
    subtitle: "Production systems built as a freelance AI engineer for clients in the US, Europe and India.",
  },
  lab: {
    title: "AI Lab Projects",
    subtitle: "Products built as a Python AI/ML developer at Steves AI Lab (2024–2025).",
  },
  more: {
    title: "More Projects",
    subtitle: "Chat platforms, document assistants, AI review tools and cloud integrations.",
  },
};

export const projects: Project[] = [
  // ───────────── Featured client work ─────────────
  {
    slug: "01-rfq",
    group: "freelance",
    title: "Construction Document AI",
    tagline: "AI that reads 100-page tender documents, scores submissions and answers questions in seconds.",
    client: "Construction firm · United States",
    highlight: "RAG · Multi-agent routing",
    problem:
      "Construction firms bidding on public projects receive long RFQs (Requests for Qualifications) and respond with SOQs (Statements of Qualifications) that often exceed 100 pages. Teams were reading every PDF by hand to find scope, deadlines, key personnel and scoring criteria. Comparing documents and scoring submissions was slow and inconsistent between reviewers.",
    solution:
      "A FastAPI backend that ingests RFQ and SOQ PDFs (upload or Google Drive), extracts structured data with LLMs, scores each SOQ against the matching RFQ's rubric, and lets users chat with the whole document set, with answers that cite the section and page they came from.",
    features: [
      "Structured extraction of project overview, key personnel, major participants and evaluation criteria from RFQs (3 parallel Gemini prompts)",
      "Rubric-based SOQ scoring and compliance checks against the matching RFQ",
      "RAG chat over many documents (ChromaDB), using a two-stage agent router (query classifier + master agent) that picks the right documents and sections first",
      "Handles 100+ page PDFs with overlapping page chunks and parallel LLM calls",
      "Bulk processing of Google Drive folders, plus an N×N RFQ similarity matrix exported to Excel",
    ],
    stack: ["Python", "FastAPI", "Google Gemini", "OpenAI", "ChromaDB", "SQLAlchemy", "Alembic", "Google Drive API", "OAuth 2.0", "Docker", "GitHub Actions", "CapRover"],
    demo: "https://www.loom.com/share/f5bacedfd2e94da3a2d97a4a7bca5177",
    demoLabel: "Watch demo",
    code: "https://github.com/naveenpatidar1211/ngo_form_helper_bot",
    codePrivate: true,
  },
  {
    slug: "02-odoo",
    group: "freelance",
    title: "Odoo AI Connector (MCP)",
    tagline: "Run your Odoo recruitment and CRM just by asking ChatGPT or Claude.",
    client: "Recruitment & staffing agency",
    highlight: "MCP · 29 business tools",
    problem:
      "Recruiters were spending hours clicking through Odoo: searching candidates, moving pipeline stages, writing follow-up notes, sending emails and WhatsApp messages one by one, and moving CVs between Odoo, SharePoint and Outlook. Giving an AI access to the system had to be safe, controlled and auditable.",
    solution:
      "A Model Context Protocol (MCP) server that gives ChatGPT and Claude controlled access to Odoo through 29 business tools. Staff type a plain-language request such as “Find available welders in Europe, add a screening note and schedule a call tomorrow”. The AI picks the right tools, and the connector carries out only the permitted actions in Odoo.",
    features: [
      "17 read tools (candidates, workers, jobs, clients, placements, CRM leads, pipeline, CVs) and 12 write tools (candidates, notes, activities, stage moves, documents, leads)",
      "Email and WhatsApp automation with approved templates, bulk sends and real delivery-status checks",
      "AI shortlisting: reads candidate replies from email and WhatsApp and highlights interested candidates for review",
      "Moves documents between Odoo, SharePoint, Outlook and Teams through Microsoft 365 plugins",
      "Safety first: read-only / read-write / blocked modes, a write guard, sensitive-field blocking, a guarded delete and a redacted audit log of every tool call",
      "Docker deployment, health checks, and an OAuth 2.1 / bearer-token option for production",
    ],
    stack: ["Python", "MCP", "Odoo", "Claude", "ChatGPT", "WhatsApp API", "Microsoft 365", "SQLite", "Docker"],
    demo: "https://drive.google.com/file/d/1bH917xP4CfddURje6GTqOfZisczoJv0d/view",
    demoLabel: "Watch demo",
    code: "https://github.com/naveenpatidar1211/odoo-mcp-ai",
    codePrivate: true,
  },
  {
    slug: "03-healthcare",
    group: "freelance",
    title: "Healthcare AI Voice Agents",
    tagline: "From faxed referral to booked appointment, automatically, with AI voice agents calling patients.",
    client: "US specialty clinics · Healthcare",
    highlight: "Voice AI · HIPAA-oriented",
    confidential: true,
    problem:
      "Clinics receive patient referrals as unstructured faxes that staff type into the EHR by hand. Many referred patients never get scheduled, front desks are overloaded with calls, insurance often goes unverified until a claim is denied, and all of it has to stay HIPAA and TCPA compliant.",
    solution:
      "A HIPAA-oriented platform that automates the whole referral-to-appointment journey. AI reads incoming faxes, extracts patient, insurance and diagnosis data, checks insurance eligibility, and then AI voice agents call patients and book the appointment live in the EHR. When a caller needs a person, the call is transferred to staff.",
    features: [
      "AI document pipeline: OCR + LLM extraction with a validation gate and a human review queue for low-confidence results",
      "Automatic insurance eligibility checks, provider credentialing rules and prior-authorisation tracking",
      "Inbound and outbound AI voice agents that find open slots and book appointments during the call, with warm transfer to staff",
      "Multi-channel follow-ups (voice, SMS, email) on a schedule, with TCPA contact limits and consent tracking",
      "Staff dashboard with real-time updates, SLA tracking, analytics, audit logs and Slack alerts",
      "Background pipelines with retries, circuit breakers and distributed locks for reliability",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "Celery", "Gemini", "Claude (AWS Bedrock)", "ElevenLabs", "Twilio", "AWS", "Docker", "Kubernetes", "Next.js"],
  },
  {
    slug: "04-stock-ai",
    group: "freelance",
    title: "AI Investment Analysis Platform",
    tagline: "Turn raw market and trading data into clear charts and AI-driven risk insights.",
    client: "Financial / trading client",
    highlight: "LLM analysis · 2 versions",
    problem:
      "The client's market data, trading activity, account balances and strategy results were spread across APIs, database records and CSV files. Analysing a stock meant manually collecting prices, metrics and trends, and reviewing trading performance meant reading raw records.",
    solution:
      "Delivered in two versions. Version 1 is an LLM-driven analysis tool that studies prices, financial metrics, historical performance and technical indicators to produce investment and risk insights. Version 2 is a multi-page web dashboard that brings accounts, orders, strategies and instruments together with interactive charts.",
    versions: [
      {
        label: "v1",
        title: "AI Investment Analysis",
        text: "LLM-generated investment and risk insights from stock prices, financial metrics, market trends, historical performance and technical indicators, presented in an interactive Streamlit app.",
        stack: ["Python", "Pandas", "NumPy", "LLMs", "Streamlit", "Financial-market APIs"],
      },
      {
        label: "v2",
        title: "Trading Performance Dashboard",
        text: "A multi-page web dashboard: account overview cards, order history with take-profit / stop-loss, strategy activity, instrument allocation, and Plotly charts for trade values, PnL distribution and the equity curve.",
        stack: ["C#", "ASP.NET Core 10 MVC", "Entity Framework Core", "SQL Server", "Razor", "Plotly.js"],
      },
    ],
    features: [
      "AI risk insights from prices, financial metrics, trends and technical indicators",
      "Account overview: balance, order totals, buy/sell counts and instruments",
      "Order history, strategy activity breakdown and instrument allocation pages",
      "Interactive charts for trade values, PnL distribution and the equity curve",
    ],
    stack: ["Python", "Pandas", "LLMs", "Streamlit", "C#", "ASP.NET Core", "SQL Server", "Plotly.js"],
    code: "https://github.com/gentechai/TradingBotDashboard",
    codePrivate: true,
  },

  // ───────────── AI lab projects ─────────────
  {
    slug: "05-seo-mcp",
    group: "lab",
    title: "MCP-Based AI SEO Automation Suite",
    tagline: "Keyword research, clustering and competitor analysis, done by AI inside Claude Desktop.",
    client: "Steves AI Lab",
    highlight: "~70% less manual research",
    problem:
      "SEO teams spent hours on manual keyword research, grouping keywords, analysing domains and checking competitors across different tools, then copying results into reports.",
    solution:
      "An MCP server that turns those SEO processes into AI tools usable directly from Claude Desktop. Claude does the semantic analysis, and Semrush supplies live keyword, domain and competitor data, with real-time progress updates.",
    features: [
      "Keyword generation and semantic clustering",
      "Domain analysis and real-time competitor research (Semrush API)",
      "FastAPI endpoints exposed as reusable MCP tools",
      "Live progress streaming to Claude Desktop with Server-Sent Events",
      "Reports, analytics and logs stored in Amazon S3",
      "Cut manual research effort by about 70%",
    ],
    stack: ["Python", "FastAPI", "MCP", "Claude API", "Semrush API", "SSE", "AWS EC2", "Amazon S3"],
    demo: "https://www.loom.com/share/a85b72b52cc64ddd84762f965a41bfd4",
    demoLabel: "Watch demo",
  },
  {
    slug: "06-medical-research",
    group: "lab",
    title: "Medical Research Paper Retrieval",
    tagline: "Ask a medical question in plain English and get the right papers, summarised.",
    client: "Steves AI Lab · Healthcare research",
    highlight: "60%+ faster research",
    problem:
      "Doctors and researchers spend hours on literature reviews: searching PubMed and Google Scholar, reading abstracts, tracking citations and summarising findings by hand.",
    solution:
      "An AI research platform where users type a natural-language query. It retrieves relevant papers, authors, citations and abstracts, then uses RAG to generate document-grounded summaries and subtopic insights.",
    features: [
      "Search across PubMed and Google Scholar from one query",
      "Semantic search that finds relevant papers beyond keyword matches",
      "AI summaries and topic-wise insights grounded in the papers",
      "Metadata in PostgreSQL and secure document storage on Google Cloud",
      "Improved research efficiency by more than 60%",
    ],
    stack: ["Python", "LangChain", "RAG", "Embeddings", "PubMed API", "PostgreSQL", "Google Cloud"],
    demo: "https://www.loom.com/share/6fa2dada887a4f969c0e7cc6a6dbd249",
    demoLabel: "Watch demo",
  },
  {
    slug: "07-content-agents",
    group: "lab",
    title: "Agentic Content Generation",
    tagline: "Seven AI agents working as a team to write marketing, sales and product content.",
    client: "Steves AI Lab",
    highlight: "7 autonomous agents",
    problem:
      "Producing consistent marketing, sales and product-strategy content was slow and manual, and output quality varied between people and campaigns.",
    solution:
      "A multi-agent platform where seven specialised AI agents each handle one part of the workflow and pass context to the next in a structured sequence, producing domain-specific content quickly and consistently.",
    features: [
      "7 autonomous agents for marketing, sales and product-strategy tasks",
      "Structured multi-agent pipeline with shared context",
      "Claude API with prompt caching for faster, cheaper, consistent output",
      "Async execution and batch processing for many requests at once",
      "Real-time progress tracking (Firebase) and stored content, metadata and logs (Firestore)",
    ],
    stack: ["Python", "FastAPI", "Claude API", "Prompt caching", "Multi-agent", "asyncio", "Firebase", "Firestore"],
  },

  // ───────────── More projects ─────────────
  {
    slug: "08-roleplay",
    group: "more",
    title: "RoleplayWorld",
    tagline: "An AI character chat platform where characters remember you.",
    client: "Product",
    highlight: "Gemini · Long-term memory",
    problem:
      "Generic chatbots don't feel like real characters: they lack consistent personalities, forget earlier conversations, and a real product also needs accounts, usage limits and a way to control AI costs.",
    solution:
      "A full web platform where users browse AI characters and have persistent, character-specific conversations powered by Google Gemini. It includes authentication, token-based plans, admin tools and support tickets.",
    features: [
      "Character-aware chat with persistent history and rolling summaries for long-term memory",
      "Gemini chat and image generation, with retries and fallback models",
      "Google OAuth, email login with verification, and guest chat",
      "Token balances, free-tier limits and purchasable plans, enforced on the server",
      "Admin panel for characters, users, plans and support tickets",
      "18 versioned database migrations, Dockerised",
    ],
    stack: ["Python", "FastAPI", "Google Gemini", "SQLAlchemy", "PostgreSQL", "Alembic", "JWT", "Google OAuth", "Docker"],
    code: "https://github.com/naveenpatidar1211/roleplay_chat",
    codePrivate: true,
  },
  {
    slug: "09-finchat",
    group: "more",
    title: "FinChat",
    tagline: "A multi-agent AI assistant that answers banking and finance questions.",
    client: "Financial services",
    highlight: "Multi-agent chatbot",
    problem:
      "Financial institutions handle a high volume of repetitive customer and staff questions about products, accounts and policies, which slows support teams down.",
    solution:
      "A multi-agent chatbot built on OpenAI, where specialised agents handle different kinds of financial queries and return accurate, natural-language answers.",
    features: [
      "Multi-agent design: each agent focuses on one type of financial query",
      "Natural-language understanding with OpenAI models",
      "Conversational interface built for financial services",
    ],
    stack: ["Python", "OpenAI", "NLP", "Multi-agent"],
    demo: "https://youtu.be/AWGilgp66j0",
    demoLabel: "Watch demo",
    code: "https://github.com/dev-PankajK/Finchat",
  },
  {
    slug: "10-chatpdf-azure",
    group: "more",
    title: "ChatPDF on Azure",
    tagline: "Upload your PDFs and get an AI assistant that answers from them, automatically.",
    client: "Clinical research",
    highlight: "Serverless RAG on Azure",
    problem:
      "Doctors working on clinical trials had to search manually through long reports to find relevant findings, which wasted time and risked missing important details.",
    solution:
      "An automated pipeline on Azure: users upload PDF knowledge bases, and an AI assistant is created automatically to answer questions from those documents. It was designed for clinical-trial research and works for any document-heavy domain.",
    features: [
      "PDF upload to Azure Blob Storage triggers automatic indexing (Azure Functions)",
      "Azure Cognitive Search for fast document retrieval",
      "Azure AI generates answers grounded in the uploaded documents",
      "No manual setup: each knowledge base becomes an assistant automatically",
    ],
    stack: ["Python", "Azure AI", "Cognitive Search", "Blob Storage", "Azure Functions", "Azure CLI"],
    demo: "https://youtu.be/blSaRQ2o3ic",
    demoLabel: "Watch demo",
  },
  {
    slug: "11-srs-agent",
    group: "more",
    title: "SRS Agent",
    tagline: "AI that finds gaps in medical software requirement documents and fixes them.",
    client: "Medical software",
    highlight: "AI document review",
    problem:
      "Software Requirement Specification (SRS) documents for medical software must be complete and precise, but they were reviewed by hand, which is slow, error-prone and easy to miss gaps in.",
    solution:
      "An AI agent that analyses SRS documents, identifies missing or weak requirements, and produces a refined, improved SRS document automatically.",
    features: [
      "Automated gap and deficiency detection in SRS documents",
      "AI-suggested improvements using OpenAI and NLP",
      "Outputs a corrected Word (.docx) document ready to use",
      "Tailored to medical software documentation needs",
    ],
    stack: ["Python", "OpenAI", "NLP", "python-docx"],
    demo: "https://youtu.be/U-jn0PO2mzg",
    demoLabel: "Watch demo",
  },
  {
    slug: "12-pos-automation",
    group: "more",
    title: "POS Automation on AWS",
    tagline: "One unified platform for sales, inventory and customer data across four POS systems.",
    client: "Retail & hospitality",
    highlight: "Serverless · 4 POS systems",
    problem:
      "Businesses running different Point of Sale systems (NCR Aloha, QuBeyond, Clover, Square) had sales, inventory and customer data split across separate platforms, with no single real-time view.",
    solution:
      "A serverless integration layer on AWS that connects all four POS systems to the client's software and syncs sales, inventory and customer data in real time.",
    features: [
      "Integrations with NCR Aloha, QuBeyond, Clover and Square",
      "Event-driven transaction processing with AWS Lambda",
      "Secure communication through API Gateway",
      "Infrastructure as code with AWS SAM and CloudFormation",
      "Unit and integration tests with Pytest",
    ],
    stack: ["Python", "AWS Lambda", "API Gateway", "AWS SAM", "CloudFormation", "Pytest"],
    demo: "https://youtu.be/drI_J-anbps",
    demoLabel: "Watch demo",
  },
];
