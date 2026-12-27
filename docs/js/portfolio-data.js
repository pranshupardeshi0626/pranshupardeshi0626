/**
 * Portfolio Data — AI / GenAI Engineer & Applied ML Scientist
 * Top 6 Showcase Order:
 * 01. Consumer Voice Control Tower (consumer-voice-agent: LangGraph + MCP + pgvector)
 * 02. Agent Payment Guard (agent-payment-guard: Deterministic Rules + MCP + Date-Aware RBI RAG)
 * 03. Project Altron (Project-Altron: Adaptive RAG + Gemini & Bedrock)
 * 04. CFPB Consumer Complaint Triage Engine (cfpb-triage-engine: Calibrated NLP + HITL)
 * 05. FraudSentinel AI (IEEE-Fraud-Detection: Risk ML + TreeSHAP + Live App)
 * 06. Beverage Demand Forecasting (Beverage-Demand-Forecasting: Polars + MySQL 8.0 + HistGB)
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Pranshu Pardeshi",
    monogram: "PP",
    role: "AI / GenAI Engineer & Data Scientist",
    summary:
      "I engineer guarded multi-agent AI systems, Model Context Protocol (MCP) tool servers, and calibrated machine learning pipelines—spanning LangGraph + pgvector complaint intelligence, deterministic AI payment safety, adaptive RAG platforms, and 12.59M-row forecasting.",
    location: "India · Remote & Relocation Ready",
    availability: "Open to AI / GenAI Engineer & Applied ML Roles",
    email: "pranshuthakur0626@gmail.com",
    githubUsername: "pranshupardeshi0626",
    githubUrl: "https://github.com/pranshupardeshi0626",
    liveFraudDemoUrl: "https://ieee-frauddetection-ppb863jp6bquxhsqkazaoj.streamlit.app/"
  },

  proofStrip: [
    {
      kicker: "01 · AGENTIC AI & MCP",
      metric: "LangGraph + MCP SDK",
      detail: "3-agent Consumer Voice Tower (14.3M reviews) & zero-LLM Payment Guard"
    },
    {
      kicker: "02 · RAG & MULTI-CLOUD",
      metric: "Altron & Date-Aware RAG",
      detail: "PostgreSQL, pgvector & ChromaDB retrieval, RBI circular citations & Gemini/Bedrock"
    },
    {
      kicker: "03 · CALIBRATED ML & NLP",
      metric: "90.33% Auto · 0.894 AUC",
      detail: "CFPB Triage (0.0341 ECE) & FraudSentinel (68.2% P@1%, TreeSHAP)"
    },
    {
      kicker: "04 · SCALE & VERIFICATION",
      metric: "12.59M Rows · -36.2% RMSE",
      detail: "Polars + MySQL 8.0 star schema, Docker Compose & 95+ pytest tests"
    }
  ],

  tracks: [
    { id: "top6", label: "Top 6 AI, Agents & ML" },
    { id: "agents-genai", label: "Agents, MCP & GenAI" },
    { id: "ml-forecast", label: "Risk ML & Forecasting" },
    { id: "all", label: "All Flagship (8)" }
  ],

  projects: [
    {
      id: "consumer-voice-agent",
      order: "01",
      tier: "Multi-Agent AI · LangGraph & MCP",
      tierTone: "cobalt",
      featured: true,
      tracks: ["top6", "agents-genai", "all"],
      title: "Consumer Voice Control Tower",
      impact: "14.3M Amazon reviews · openFDA pgvector RAG · LangGraph + MCP · 3-layer approval gate",
      kpis: [
        { label: "DATA SCALE", value: "14.3M Reviews" },
        { label: "AGENT WORKFLOW", value: "LangGraph + MCP" },
        { label: "TICKET SAFETY", value: "3-Layer HITL Gate" }
      ],
      bullets: [
        {
          label: "Evidence & RAG",
          text: "Streams Amazon Reviews 2023 (14.3M records) into PostgreSQL 16 + pgvector, detects rising product complaints in pure Python, and verifies evidence against openFDA recall records."
        },
        {
          label: "Guarded Agents",
          text: "Runs a 3-agent LangGraph investigation (Investigator / Checker / Writer) over unified Gemini & OpenAI provider protocols alongside a 4-tool official MCP server (mcp 2.x)."
        },
        {
          label: "Enforcement",
          text: "Blocks ticket creation in code, RBAC FastAPI, and PostgreSQL until human approval; verified by AST boundary pytest suites across 3 non-root Docker Compose services."
        }
      ],
      pipelineShort: ["14.3M Reviews", "pgvector + openFDA", "LangGraph + MCP", "3-Layer Approval Gate"],
      stack: ["Python 3.13", "LangGraph", "MCP SDK", "PostgreSQL + pgvector", "Gemini / OpenAI", "FastAPI", "Docker Compose"],
      repoUrl: "https://github.com/pranshupardeshi0626/consumer-voice-agent",
      architecture: [
        { stage: "01 · Stream ETL", detail: "Two-pass streaming ingestion of 14.3M reviews into PostgreSQL 16" },
        { stage: "02 · RAG & Recalls", detail: "pgvector semantic search + strict openFDA Food Enforcement matching" },
        { stage: "03 · LangGraph + MCP", detail: "Investigator/Checker/Writer agents + 4-tool official MCP server" },
        { stage: "04 · 3-Layer Gate", detail: "RBAC FastAPI + DB-level block until human approval; AST pytest suite" }
      ],
      tradeoffs: [
        "Enforced strict AST boundary tests ensuring Streamlit never imports database modules and communicates exclusively via FastAPI HTTP + RBAC.",
        "Blocked automated ticket creation at both application logic and database schema levels so LLM hallucinations cannot mutate external systems unapproved."
      ]
    },
    {
      id: "agent-payment-guard",
      order: "02",
      tier: "Agentic FinTech · Safety & RBI RAG",
      tierTone: "cobalt",
      featured: true,
      tracks: ["top6", "agents-genai", "all"],
      title: "Agent Payment Guard",
      impact: "Zero-LLM deterministic guard · Official MCP Server · Date-aware RBI RAG · 300-txn eval",
      kpis: [
        { label: "POLICY ENGINE", value: "Zero-LLM Guard" },
        { label: "REGULATORY RAG", value: "Date-Aware RBI" },
        { label: "EVAL HARNESS", value: "300 Transactions" }
      ],
      bullets: [
        {
          label: "Deterministic Control",
          text: "Protects AI shopping agents with hard-coded BLOCK/ASK/APPROVE spending rules (category, per-order cap, 7-day rolling limit, unknown urgent payee) that LLMs cannot override."
        },
        {
          label: "Date-Aware RBI RAG",
          text: "Dispute Agent (LangGraph + Gemini + MCP) queries ChromaDB across 3 RBI circulars (2019 TAT, 2025 Conduct Directions, 2026/2027 Amendment) returning exact PDF, page & clause citations."
        },
        {
          label: "Audit & Evaluation",
          text: "Reports honest knowledge gaps when rules don't exist (e.g., NPCI/double-debit), logs every decision to audit_log.jsonl, and benchmarks across a 300-transaction evaluation harness."
        }
      ],
      pipelineShort: ["LangGraph Agents", "Official MCP Server", "Zero-LLM Guard", "Date-Aware RBI RAG"],
      stack: ["Python", "LangGraph", "MCP Server", "Google Gemini", "ChromaDB", "FastAPI", "Streamlit"],
      repoUrl: "https://github.com/pranshupardeshi0626/agent-payment-guard",
      architecture: [
        { stage: "01 · Agents", detail: "LangGraph Shopping & Dispute agents powered by Gemini" },
        { stage: "02 · MCP Bridge", detail: "Official MCP server mediating tool calls & policy checks" },
        { stage: "03 · Payment Guard", detail: "Deterministic BLOCK/ASK/APPROVE engine (zero LLM override)" },
        { stage: "04 · RBI Citations", detail: "Date-aware Chroma RAG over 3 RBI PDFs + 300-txn eval suite" }
      ],
      tradeoffs: [
        "Decoupled LLM reasoning from payment authorization so prompt injection or model drift can never bypass deterministic spending limits.",
        "Scoped RBI retrieval by effective date (pre-2027 vs. 2027 amendment) and enforced explicit 'rule not found' reporting rather than guessing."
      ]
    },
    {
      id: "project-altron",
      order: "03",
      tier: "GenAI · Adaptive RAG & Multi-Cloud",
      tierTone: "cobalt",
      featured: true,
      tracks: ["top6", "agents-genai", "all"],
      title: "Project Altron — Adaptive AI Interview Platform",
      impact: "Per-interview PostgreSQL RAG · Gemini + Amazon Bedrock · Crash-safe PostgreSQL recovery",
      kpis: [
        { label: "LLM BACKENDS", value: "Gemini + Bedrock" },
        { label: "ADAPTIVE RULE", value: "Score ≥80 / <50" },
        { label: "STATE SAFETY", value: "Persist-First DB" }
      ],
      bullets: [
        {
          label: "Isolated RAG",
          text: "Ingests PDF/DOCX/TXT job descriptions and syllabi into per-interview embeddings stored in PostgreSQL, using Sentence Transformers (all-MiniLM-L6-v2) and FastAPI."
        },
        {
          label: "Adaptive Scoring",
          text: "Scores responses (0–100) with missing-concept feedback, raises difficulty on ≥80 or lowers on <50, and prevents repeated questions across turns."
        },
        {
          label: "Multi-Model Failover",
          text: "Saves answers to PostgreSQL before LLM calls (/resume recovery) and routes across Gemini & Amazon Bedrock with AWS ECS deployment support."
        }
      ],
      pipelineShort: ["JD PDF/DOCX", "PostgreSQL RAG", "Gemini / Bedrock", "PostgreSQL State"],
      stack: ["Python 3.11+", "Google Gemini", "Amazon Bedrock", "Sentence Transformers", "FastAPI", "PostgreSQL", "AWS ECS"],
      repoUrl: "https://github.com/pranshupardeshi0626/Project-Altron",
      architecture: [
        { stage: "01 · Ingest", detail: "Parse PDF/DOCX/TXT JD & syllabus into semantic chunks" },
        { stage: "02 · RAG Store", detail: "Embed via all-MiniLM-L6-v2 into per-interview chunks in PostgreSQL" },
        { stage: "03 · Adaptive Loop", detail: "Structured 0–100 evaluation adjusting difficulty & blocking repeats" },
        { stage: "04 · Failover", detail: "PostgreSQL answer-first commits + Gemini/Bedrock cooldown routing" }
      ],
      tradeoffs: [
        "Committed candidate responses to PostgreSQL prior to calling LLMs so mid-interview API outages resume via POST /interviews/{id}/resume without data loss.",
        "Scoped embeddings to each interview in PostgreSQL rather than searching one shared index to prevent cross-role context leakage."
      ]
    },
    {
      id: "cfpb-triage-engine",
      order: "04",
      tier: "NLP · Calibrated Routing & HITL",
      tierTone: "emerald",
      featured: true,
      tracks: ["top6", "agents-genai", "all"],
      title: "CFPB Consumer Complaint Triage Engine",
      impact: "3.81M raw rows → 78.2K narratives · Temp scaling (T=0.7269) · PSI 0.0038",
      kpis: [
        { label: "AUTO-ACCURACY", value: "90.33% @ 73% Vol" },
        { label: "TEST CALIBRATED ECE", value: "0.0341" },
        { label: "DRIFT (PSI)", value: "0.0038 Stable" }
      ],
      bullets: [
        {
          label: "Zero-Leakage Pipeline",
          text: "Cleaned 3,813,148 raw CFPB records to 78,250 unique narratives across 11 financial product lines, stripping redactions and dropping 5 post-intake leakage columns."
        },
        {
          label: "Calibration",
          text: "Trained TF-IDF (1–2g) + Balanced Logistic Regression on chronological splits (Mar–May / Jun / Jul), cutting val ECE from 0.0976 to 0.0320 via temperature scaling (T=0.7269)."
        },
        {
          label: "Human-in-the-Loop",
          text: "Auto-routes 73.02% of test complaints at 90.33% accuracy (≥0.70 confidence) and routes uncertain <0.70 cases to human analysts with top contributing n-grams."
        }
      ],
      pipelineShort: ["3.81M Raw CSVs", "Time-Split TF-IDF", "Temp Scale (T=0.7269)", "≥0.70 Auto / HITL"],
      stack: ["Python", "Scikit-learn", "TF-IDF (1-2g)", "Temperature Scaling", "Calibration ECE", "PSI Drift"],
      repoUrl: "https://github.com/pranshupardeshi0626/cfpb-triage-engine",
      architecture: [
        { stage: "01 · Clean & Dedup", detail: "3.81M raw CFPB rows → 78,250 deduplicated narratives" },
        { stage: "02 · Time Split", detail: "Chronological Mar–May Train (53.9K) / Jun Val (15.1K) / Jul Test (9.2K)" },
        { stage: "03 · Calibrate", detail: "TF-IDF + Balanced LogReg with 5-fold cross-fit Temp Scaling" },
        { stage: "04 · Route", detail: "≥0.70 auto-route (90.33% acc) or human queue + n-gram drivers" }
      ],
      tradeoffs: [
        "Enforced strict chronological splits instead of random K-Fold so repeated campaign phrasing cannot leak across months.",
        "Calibrated output probabilities with temperature scaling on held-out validation folds before setting the 0.70 confidence routing gate."
      ]
    },
    {
      id: "fraud-sentinel",
      order: "05",
      tier: "Applied ML · Payment Fraud & SHAP",
      tierTone: "emerald",
      featured: true,
      tracks: ["top6", "ml-forecast", "all"],
      title: "FraudSentinel AI — Payment Fraud Triage",
      impact: "590,540 txns · Isotonic calibration · Cost-matrix · Live Streamlit App",
      kpis: [
        { label: "ROC-AUC / P@1%", value: "0.894 / 68.2%" },
        { label: "FRAUD $ SAVED @1%", value: "31.4%" },
        { label: "TEST SUITE", value: "59 pytest Pass" }
      ],
      bullets: [
        {
          label: "Risk Modeling",
          text: "Trained LightGBM on 590,540 IEEE-CIS transactions using a strict chronological 70/15/15 TransactionDT split, achieving 0.894 ROC-AUC and 68.2% Precision@1%."
        },
        {
          label: "Decision Science",
          text: "Applied out-of-fold isotonic probability calibration and expected financial cost-matrix routing, capturing 31.4% of fraud dollar volume at a 1% review capacity."
        },
        {
          label: "Explainable & Live",
          text: "Surfaces per-transaction TreeSHAP reason codes in a live Streamlit Cloud triage console, backed by 59 pytest tests, GitHub Actions CI, and Docker/AWS EC2 packaging."
        }
      ],
      pipelineShort: ["590K Transactions", "LightGBM + Isotonic", "Cost-Matrix + TreeSHAP", "Live Cloud App"],
      stack: ["Python", "LightGBM", "Isotonic Calibration", "TreeSHAP", "Cost-Matrix", "Docker", "AWS EC2", "Streamlit"],
      repoUrl: "https://github.com/pranshupardeshi0626/IEEE-Fraud-Detection",
      liveDemoUrl: "https://ieee-frauddetection-ppb863jp6bquxhsqkazaoj.streamlit.app/",
      architecture: [
        { stage: "01 · Time Split", detail: "Strict chronological 70/15/15 split on 590,540 transactions" },
        { stage: "02 · Calibrate", detail: "LightGBM + out-of-fold isotonic probability calibration" },
        { stage: "03 · Govern", detail: "Expected-loss cost-matrix cutoffs + TreeSHAP reason codes" },
        { stage: "04 · Deploy", detail: "59 pytest tests + CI + Docker/AWS EC2 + live Streamlit app" }
      ],
      tradeoffs: [
        "Evaluated Precision@1% and fraud dollar savings under realistic analyst capacity constraints rather than relying on uncalibrated ROC-AUC alone.",
        "Paired every flagged transaction with TreeSHAP feature attributions for immediate analyst and compliance auditability."
      ]
    },
    {
      id: "beverage-demand-forecasting",
      order: "06",
      tier: "Supply Chain ML · Time-Series",
      tierTone: "emerald",
      featured: true,
      tracks: ["top6", "ml-forecast", "all"],
      title: "Beverage Demand Forecasting System",
      impact: "12.59M raw rows → Polars & MySQL 8.0 · Causal HistGB · SHAP + Streamlit",
      kpis: [
        { label: "RMSE VS NAIVE", value: "-36.20% (155.1)" },
        { label: "MAE VS NAIVE", value: "-35.73% (58.1)" },
        { label: "LEAKAGE TESTS", value: "7 pytest Pass" }
      ],
      bullets: [
        {
          label: "Polars & SQL ETL",
          text: "Stream-cleaned 12.59M Iowa liquor rows with Polars into a MySQL 8.0 star schema (811,019 txns → 117,795 weekly panel rows) and isolated an Aug 29, 2016 ERP shift (~4.3x)."
        },
        {
          label: "Causal Forecasting",
          text: "Engineered ≥1-week shifted lags and WeekGroupedTimeSeriesSplit CV; HistGradientBoosting cut hold-out RMSE by 36.20% over Naive (t-1) and beat Seasonal Naive by 30.04% MAE."
        },
        {
          label: "Replenishment UI",
          text: "Verified zero-leakage guarantees with 7 automated pytest tests and shipped a Streamlit planning dashboard with tunable 84%–97.5% safety stock bands and SHAP drivers."
        }
      ],
      pipelineShort: ["12.59M Rows", "Polars + MySQL 8.0", "Causal HistGB + SHAP", "Safety-Stock App"],
      stack: ["Python 3.13", "Polars", "MySQL 8.0", "HistGradientBoosting", "SHAP", "TimeSeriesSplit", "Streamlit"],
      repoUrl: "https://github.com/pranshupardeshi0626/Beverage-Demand-Forecasting",
      architecture: [
        { stage: "01 · Polars & SQL", detail: "12.59M CSV rows → Polars ETL → MySQL 8.0 star schema (117.8K panel)" },
        { stage: "02 · Audit", detail: "Isolated Aug 2016 ERP reporting shift (~9.7 → ~2.2 bottles/line)" },
        { stage: "03 · Forecast", detail: "Causal ≥1w lags + HistGradientBoosting (-36.20% RMSE)" },
        { stage: "04 · Replenish", detail: "7 pytest leakage checks + Streamlit 84%–97.5% safety stock UI" }
      ],
      tradeoffs: [
        "Truncated pre-break distorted rows after uncovering the Aug 29, 2016 reporting shift so historical averages wouldn't corrupt future store forecasts.",
        "Enforced strict ≥1 week feature shifting verified by automated pytest assertions to eliminate subtle same-week price/promo leakage."
      ]
    },
    {
      id: "airline-delay-intelligence",
      order: "07",
      tier: "Large-Scale Data Science",
      tierTone: "amber",
      featured: false,
      tracks: ["all"],
      title: "Airline Delay Intelligence (1M US Flights)",
      impact: "1M flight records · Explicit outlier policy · Parquet · 31 pytest tests",
      kpis: [
        { label: "SCALE", value: "1M Flights / 6.5K Routes" },
        { label: "VISUALIZATION", value: "28 Plotly Charts" },
        { label: "TEST SUITE", value: "31 pytest Pass" }
      ],
      bullets: [
        {
          label: "Pipeline",
          text: "Config-driven analytics over 1 million 2024 US flights (15 carriers, 348 airports, 6,588 routes) backed by Parquet storage and explicit outlier rules."
        },
        {
          label: "Verification",
          text: "Validated statistical metrics and headless dashboard rendering with 31 automated pytest tests plus 95% confidence benchmarking."
        }
      ],
      pipelineShort: ["1M Flight Records", "Parquet + Outlier Rules", "31 pytest Suite", "28-Chart Control Tower"],
      stack: ["Python", "pandas", "Parquet", "Plotly", "Streamlit", "pytest"],
      repoUrl: "https://github.com/pranshupardeshi0626/Airline-Delay-Intelligence-Analytics",
      architecture: [
        { stage: "01 · Ingest", detail: "Config-driven schema & Parquet storage across 1M flight records" },
        { stage: "02 · Policy", detail: "Explicit, documented tail-delay outlier & cancellation rules" },
        { stage: "03 · Verify", detail: "31 automated pytest tests including headless UI verification" },
        { stage: "04 · Control Tower", detail: "28 interactive Plotly charts + auto-generated FINDINGS.md" }
      ],
      tradeoffs: [
        "Codified outlier handling explicitly in configuration rather than silently dropping extreme delays."
      ]
    },
    {
      id: "supply-chain-leakage",
      order: "08",
      tier: "Operations & Decision Science",
      tierTone: "amber",
      featured: false,
      tracks: ["all"],
      title: "Supply Chain Cost Leakage Diagnostics",
      impact: "100K FMCG POs · ₹15,438 Cr spend · ₹105.7 Cr cost-recovery levers isolated",
      kpis: [
        { label: "SPEND AUDITED", value: "₹15,438 Cr / 100K POs" },
        { label: "AIR-FREIGHT WASTE", value: "₹59.8 Cr" },
        { label: "HOLDING WASTE", value: "₹45.9 Cr" }
      ],
      bullets: [
        {
          label: "Diagnostics",
          text: "Built a 7-page Streamlit & Plotly diagnostic suite auditing 100,000 FMCG purchase orders (₹15,438 Cr spend, 77.4% OTIF)."
        },
        {
          label: "Financial Impact",
          text: "Quantified ₹59.8 Cr in avoidable air-freight premiums and isolated ₹45.9 Cr in excess inventory holding costs across suppliers and lanes."
        }
      ],
      pipelineShort: ["100K PO Ledger", "OTIF Decomposition", "Freight & Holding Audit", "7-Page Streamlit App"],
      stack: ["Python", "pandas", "Plotly", "Streamlit", "OTIF Analytics"],
      repoUrl: "https://github.com/pranshupardeshi0626/Supply-Chain-Cost-Leakage-Analysis",
      architecture: [
        { stage: "01 · Audit", detail: "3-year ledger of 100K FMCG POs & ₹15,438 Cr order value" },
        { stage: "02 · Decompose", detail: "OTIF = On-Time (82.8%) x In-Full (93%) bottleneck analysis" },
        { stage: "03 · Size Impact", detail: "Isolated ₹59.8 Cr freight premium + ₹45.9 Cr holding cost" },
        { stage: "04 · Deliver", detail: "7-page interactive Streamlit executive decision console" }
      ],
      tradeoffs: [
        "Ranked supply-chain interventions directly by rupee savings potential rather than aggregate volume."
      ]
    }
  ],

  competencies: [
    {
      title: "01 · Agentic AI, MCP & GenAI",
      items: [
        "Multi-agent orchestration with LangGraph (Investigator/Checker/Writer, Shopping & Dispute)",
        "Official MCP Python SDK (mcp 2.x) servers with human-approval gated tools",
        "RAG over PostgreSQL, pgvector & ChromaDB (date-aware RBI circulars, openFDA & per-role JD isolation)",
        "Unified Gemini, OpenAI & Amazon Bedrock orchestration with failover cooldowns",
        "Crash-safe PostgreSQL persist-first state & 3-layer HITL approval gates"
      ]
    },
    {
      title: "02 · Applied ML, NLP & Forecasting",
      items: [
        "TF-IDF + Temperature Scaling (0.0341 ECE, 90.33% auto-routing) & PSI drift (0.0038)",
        "LightGBM & HistGradientBoosting on imbalanced fraud & demand panels",
        "Chronological splits (TransactionDT, WeekGroupedTimeSeriesSplit, monthly intake)",
        "Isotonic calibration, expected cost-matrix routing & TreeSHAP / SHAP attributions",
        "ERP break isolation (caught ~4.3x Aug 2016 shift in 12.59M Iowa rows)"
      ]
    },
    {
      title: "03 · Systems, SQL & Verification",
      items: [
        "Polars & Python streaming ETL over 14.3M reviews & 12.59M sales rows",
        "PostgreSQL 16 (pgvector, RBAC) & MySQL 8.0 star schemas (CTEs, window functions)",
        "FastAPI + SQLAlchemy HTTP boundaries verified by AST & pytest suites (95+ tests)",
        "Docker Compose (non-root multi-container), AWS ECS / EC2 & GitHub Actions CI",
        "Interactive Streamlit & Plotly control towers + Power BI dashboards"
      ]
    }
  ],

  standards: [
    {
      number: "01",
      title: "Deterministic Guardrails Around LLMs",
      body: "LLMs never override hard payment rules or execute unapproved actions—enforced via zero-LLM guard logic, RBAC FastAPI, and DB-level ticket blocks."
    },
    {
      number: "02",
      title: "Leakage-Free Chronological Validation",
      body: "Random splits inflate offline scores. Every ML and NLP system enforces strict time-ordered splits verified by automated pytest leakage tests."
    },
    {
      number: "03",
      title: "Calibrated, Evidence-Grounded Decisions",
      body: "Whether routing CFPB complaints (0.0341 ECE), sizing fraud losses (TreeSHAP), or citing exact RBI clauses, outputs stay auditable and calibrated."
    },
    {
      number: "04",
      title: "Architectural & Boundary Tests",
      body: "Automated pytest suites (including AST import boundary checks, 59 fraud tests, 31 flight tests, and 300-txn agent evals) guard every release."
    }
  ],

  // Complete 18-repo archive ordered: Agents/GenAI → Risk ML/Forecasting → Large-Scale DS → SQL → BI & Rest
  repoPriority: {
    "consumer-voice-agent": { rank: 1, bucket: "agents-ai", category: "Agents · MCP · pgvector", tone: "cobalt", summary: "14.3M Amazon reviews + openFDA RAG, LangGraph 3-agent loop, MCP server & 3-layer approval gate." },
    "agent-payment-guard": { rank: 2, bucket: "agents-ai", category: "Agents · Guardrails", tone: "cobalt", summary: "Deterministic AI payment control, official MCP server, date-aware RBI RAG & 300-txn eval harness." },
    "Project-Altron": { rank: 3, bucket: "agents-ai", category: "GenAI · RAG", tone: "cobalt", summary: "Adaptive AI Interviewer with per-interview PostgreSQL RAG, Gemini + Amazon Bedrock, FastAPI & PostgreSQL." },
    "cfpb-triage-engine": { rank: 4, bucket: "agents-ai", category: "NLP · Calibration", tone: "emerald", summary: "3.81M-row CFPB complaint router: TF-IDF + temp scaling (ECE 0.0341), 90.33% auto-acc & HITL queue." },
    "IEEE-Fraud-Detection": { rank: 5, bucket: "ml-forecast", category: "Risk ML · Live", tone: "emerald", summary: "LightGBM fraud engine (0.894 AUC, 68.2% P@1%, TreeSHAP, 59 pytest, Docker) + Live Streamlit App." },
    "Beverage-Demand-Forecasting": { rank: 6, bucket: "ml-forecast", category: "Forecasting · Polars", tone: "emerald", summary: "12.59M-row Polars + MySQL 8.0 star schema, causal HistGB (-36.20% RMSE), SHAP & Streamlit app." },
    "Airline-Delay-Intelligence-Analytics": { rank: 7, bucket: "ds-eda", category: "DS · 1M Rows", tone: "amber", summary: "Config-driven pipeline & 28 Plotly charts over 1M US flights with explicit outlier policy & 31 pytest tests." },
    "Supply-Chain-Cost-Leakage-Analysis": { rank: 8, bucket: "ds-eda", category: "Decision BI", tone: "amber", summary: "7-page Streamlit suite over 100K POs (₹15,438 Cr) isolating ₹59.8 Cr air-freight & ₹45.9 Cr holding waste." },
    "Coffee-Sales-Intelligence-Platform": { rank: 9, bucket: "ml-forecast", category: "Predictive ML", tone: "emerald", summary: "Transaction EDA, hourly demand profiling & Scikit-learn regression sales forecasting." },
    "Cyber-Security-Incident-and-Threat-Analysis": { rank: 10, bucket: "sql", category: "SQL · SOC", tone: "violet", summary: "MSSP cybersecurity incident, SLA compliance & financial exposure prioritization in SQL." },
    "Northwind-Sales-Analytics-Reporting---MySQL": { rank: 11, bucket: "sql", category: "SQL · MySQL", tone: "violet", summary: "4-stage MySQL reporting suite with joins, CTEs, window functions, views & stored procedures." },
    "Real-Estate-Price-Analysis": { rank: 12, bucket: "ds-eda", category: "EDA", tone: "amber", summary: "Exploratory analysis & housing price feature modeling on scraped MagicBricks listings." },
    "Customer-Churn-Analysis-Power-BI": { rank: 13, bucket: "rest", category: "Power BI", tone: "neutral", summary: "Subscription churn drivers, tenure risk & revenue loss executive Power BI dashboard." },
    "Machine_Learning_Practice": { rank: 14, bucket: "rest", category: "ML Practice", tone: "neutral", summary: "Core supervised learning notebooks and regression implementations." },
    "Made_With_ML": { rank: 15, bucket: "rest", category: "MLOps Notes", tone: "neutral", summary: "Applied machine learning workflow notes and engineering practice." },
    "Sales-Analytics-Dashboard-Using-Excel": { rank: 16, bucket: "rest", category: "Excel BI", tone: "neutral", summary: "Interactive US regional & category sales performance dashboard (2014–2017)." },
    "Student-Performance-Analysis-Excel-Dashboard": { rank: 17, bucket: "rest", category: "Excel BI", tone: "neutral", summary: "Dynamic academic KPI workbook using Pivot Tables, XLOOKUP & conditional formatting." },
    "car-rental-system": { rank: 18, bucket: "rest", category: "Python OOP", tone: "neutral", summary: "Modular Python OOP + SQLite rental & inventory management application." }
  }
};
