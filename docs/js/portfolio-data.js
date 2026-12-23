/**
 * Portfolio Data — AI / GenAI Engineer & Applied ML Scientist
 * Top 4 Showcase Order:
 * 01. Project Altron (GenAI / Adaptive RAG)
 * 02. CFPB Consumer Complaint Triage Engine (NLP / Calibrated Routing)
 * 03. FraudSentinel AI — IEEE Fraud Detection (Applied Risk ML)
 * 04. Beverage Demand Forecasting (Supply Chain ML / Time-Series)
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Pranshu Pardeshi",
    monogram: "PP",
    role: "AI / GenAI Engineer & Data Scientist",
    summary:
      "I engineer fault-tolerant GenAI applications and calibrated machine learning systems—from isolated ChromaDB RAG with multi-model Gemini failover and confidence-routed NLP triage to TreeSHAP fraud engines and 12.59M-row demand forecasting backed by 95+ automated pytest tests.",
    location: "India · Remote & Relocation Ready",
    availability: "Open to AI / GenAI Engineer & Applied ML Roles",
    email: "pranshuthakur0626@gmail.com",
    githubUsername: "pranshupardeshi0626",
    githubUrl: "https://github.com/pranshupardeshi0626",
    liveFraudDemoUrl: "https://ieee-frauddetection-ppb863jp6bquxhsqkazaoj.streamlit.app/"
  },

  proofStrip: [
    {
      kicker: "01 · GENAI & RAG",
      metric: "Project Altron",
      detail: "Per-role ChromaDB RAG, 3-model Gemini failover & crash-safe PostgreSQL"
    },
    {
      kicker: "02 · CALIBRATED NLP & RISK",
      metric: "90.33% Auto · 0.894 AUC",
      detail: "CFPB Triage (0.0341 ECE) & FraudSentinel (68.2% P@1%, TreeSHAP)"
    },
    {
      kicker: "03 · TIME-SERIES & SCALE",
      metric: "12.59M Rows · -36.2% RMSE",
      detail: "MySQL 8.0 star schema, causal HistGB & Aug 2016 break isolation"
    },
    {
      kicker: "04 · TESTED & DEPLOYED",
      metric: "95+ pytest · Live App",
      detail: "Chronological splits, Docker/AWS EC2 & Streamlit Cloud demo"
    }
  ],

  tracks: [
    { id: "top4", label: "Top 4 AI & GenAI" },
    { id: "genai-nlp", label: "GenAI & NLP" },
    { id: "ml-forecast", label: "Risk ML & Forecasting" },
    { id: "all", label: "All Flagship (6)" }
  ],

  projects: [
    {
      id: "project-altron",
      order: "01",
      tier: "GenAI · Adaptive RAG & Failover",
      tierTone: "cobalt",
      featured: true,
      isTop4: true,
      tracks: ["top4", "genai-nlp", "all"],
      title: "Project Altron — Adaptive AI Interview Platform",
      impact: "Isolated ChromaDB RAG · 3-model Gemini failover · Zero-loss PostgreSQL recovery",
      kpis: [
        { label: "FAILOVER CHAIN", value: "3 Gemini Models" },
        { label: "ADAPTIVE RULE", value: "Score >=80 / <50" },
        { label: "STATE SAFETY", value: "Persist-First DB" }
      ],
      bullets: [
        {
          label: "Architecture",
          text: "Ingests PDF/DOCX/TXT job descriptions and syllabi into isolated per-interview ChromaDB vector stores using Sentence Transformers (all-MiniLM-L6-v2) and FastAPI."
        },
        {
          label: "Adaptive LLM",
          text: "Scores responses (0–100) with missing-concept feedback, raises difficulty on >=80 or lowers on <50, and blocks repeated questions across turns."
        },
        {
          label: "Failover & Recovery",
          text: "Saves answers to PostgreSQL before LLM calls (/resume endpoint) and routes across Gemini 2.5 Flash -> 2.5 Flash-Lite -> 2.0 Flash with 429 cooldowns."
        }
      ],
      pipelineShort: ["JD PDF/DOCX", "ChromaDB RAG", "Gemini Failover Loop", "PostgreSQL State"],
      stack: ["Python 3.11+", "Google Gemini API", "ChromaDB", "Sentence Transformers", "FastAPI", "PostgreSQL", "Streamlit"],
      repoUrl: "https://github.com/pranshupardeshi0626/Project-Altron",
      architecture: [
        { stage: "01 · Ingest", detail: "Parse PDF/DOCX/TXT JD & syllabus into semantic chunks" },
        { stage: "02 · RAG Store", detail: "Embed via all-MiniLM-L6-v2 into isolated per-interview ChromaDB" },
        { stage: "03 · Adaptive Loop", detail: "Structured 0–100 evaluation adjusting difficulty & blocking repeats" },
        { stage: "04 · Failover", detail: "PostgreSQL answer-first commits + 3-model Gemini cooldown chain" }
      ],
      tradeoffs: [
        "Committed candidate responses to PostgreSQL prior to calling Gemini so mid-interview API outages resume via POST /interviews/{id}/resume without data loss.",
        "Isolated ChromaDB collections per interview session rather than sharing one index to prevent cross-role context leakage."
      ]
    },
    {
      id: "cfpb-triage-engine",
      order: "02",
      tier: "NLP · Calibrated Routing & HITL",
      tierTone: "cobalt",
      featured: true,
      isTop4: true,
      tracks: ["top4", "genai-nlp", "all"],
      title: "CFPB Consumer Complaint Triage Engine",
      impact: "3.81M raw rows -> 78.2K narratives · Temp scaling (T=0.7269) · PSI 0.0038",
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
          text: "Trained TF-IDF (1–2g) + Balanced Logistic Regression on strict chronological splits (Mar–May / Jun / Jul), cutting validation ECE from 0.0976 to 0.0320 via temperature scaling (T=0.7269)."
        },
        {
          label: "Human-in-the-Loop",
          text: "Auto-routes 73.02% of test complaints at 90.33% accuracy (>=0.70 confidence) and routes uncertain <0.70 cases to human analysts with top contributing n-grams."
        }
      ],
      pipelineShort: ["3.81M Raw CSVs", "Time-Split TF-IDF", "Temp Scale (T=0.7269)", ">=0.70 Auto / HITL"],
      stack: ["Python", "Scikit-learn", "TF-IDF (1-2g)", "Temperature Scaling", "Calibration ECE", "PSI Drift"],
      repoUrl: "https://github.com/pranshupardeshi0626/cfpb-triage-engine",
      architecture: [
        { stage: "01 · Clean & Dedup", detail: "3.81M raw CFPB rows -> 78,250 deduplicated narratives" },
        { stage: "02 · Time Split", detail: "Chronological Mar–May Train (53.9K) / Jun Val (15.1K) / Jul Test (9.2K)" },
        { stage: "03 · Calibrate", detail: "TF-IDF + Balanced LogReg with 5-fold cross-fit Temp Scaling" },
        { stage: "04 · Route", detail: ">=0.70 auto-route (90.33% acc) or human queue + n-gram drivers" }
      ],
      tradeoffs: [
        "Enforced strict chronological splits instead of random K-Fold so repeated campaign phrasing cannot leak across months.",
        "Calibrated output probabilities with temperature scaling on held-out validation folds before setting the 0.70 confidence routing gate."
      ]
    },
    {
      id: "fraud-sentinel",
      order: "03",
      tier: "Applied ML · Payment Fraud & SHAP",
      tierTone: "emerald",
      featured: true,
      isTop4: true,
      tracks: ["top4", "ml-forecast", "all"],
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
      order: "04",
      tier: "Supply Chain ML · Time-Series",
      tierTone: "emerald",
      featured: true,
      isTop4: true,
      tracks: ["top4", "ml-forecast", "all"],
      title: "Beverage Demand Forecasting System",
      impact: "12.59M raw rows -> MySQL 8.0 star schema · Causal HistGB · SHAP + Streamlit",
      kpis: [
        { label: "RMSE VS NAIVE", value: "-36.20% (155.1)" },
        { label: "MAE VS NAIVE", value: "-35.73% (58.1)" },
        { label: "LEAKAGE TESTS", value: "7 pytest Pass" }
      ],
      bullets: [
        {
          label: "SQL ETL & Data Catch",
          text: "Stream-cleaned 12.59M Iowa liquor rows into a MySQL 8.0 star schema (811,019 txns -> 117,795 weekly panel rows) and isolated an undocumented Aug 29, 2016 ERP unit shift (~4.3x)."
        },
        {
          label: "Causal Forecasting",
          text: "Engineered >=1-week shifted lags, rolling stats, and WeekGroupedTimeSeriesSplit CV; HistGradientBoosting cut hold-out RMSE by 36.20% over Naive (t-1) and beat Seasonal Naive by 30.04% MAE."
        },
        {
          label: "Replenishment UI",
          text: "Verified zero-leakage guarantees with 7 automated pytest tests and shipped a Streamlit planning dashboard with tunable 84%–97.5% safety stock bands and SHAP drivers."
        }
      ],
      pipelineShort: ["12.59M Rows", "MySQL 8.0 Star Schema", "Causal HistGB + SHAP", "Safety-Stock App"],
      stack: ["Python 3.13", "MySQL 8.0", "HistGradientBoosting", "SHAP", "TimeSeriesSplit", "pytest", "Streamlit"],
      repoUrl: "https://github.com/pranshupardeshi0626/Beverage-Demand-Forecasting",
      architecture: [
        { stage: "01 · SQL Star ETL", detail: "12.59M CSV rows -> MySQL 8.0 star schema -> 117.8K weekly panel" },
        { stage: "02 · Audit", detail: "Isolated Aug 2016 ERP reporting shift (~9.7 -> ~2.2 bottles/line)" },
        { stage: "03 · Forecast", detail: "Causal >=1w lags + HistGradientBoosting (-36.20% RMSE)" },
        { stage: "04 · Replenish", detail: "7 pytest leakage checks + Streamlit 84%–97.5% safety stock UI" }
      ],
      tradeoffs: [
        "Truncated pre-break distorted rows after uncovering the Aug 29, 2016 reporting shift so historical averages wouldn't corrupt future store forecasts.",
        "Enforced strict >=1 week feature shifting verified by automated pytest assertions to eliminate subtle same-week price/promo leakage."
      ]
    },
    {
      id: "airline-delay-intelligence",
      order: "05",
      tier: "Large-Scale Data Science",
      tierTone: "amber",
      featured: false,
      isTop4: false,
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
      order: "06",
      tier: "Operations & Decision Science",
      tierTone: "amber",
      featured: false,
      isTop4: false,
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
      title: "01 · GenAI, LLMs & NLP Routing",
      items: [
        "Isolated RAG architectures with ChromaDB & Sentence Transformers (all-MiniLM-L6-v2)",
        "Google Gemini multi-model failover routing, cooldowns & exponential backoff",
        "Crash-safe FastAPI + PostgreSQL answer-first persistence (/resume recovery)",
        "TF-IDF (1–2g), temperature scaling (ECE 0.0341) & confidence-gated HITL routing",
        "PSI input drift monitoring (0.0038) & top n-gram explainability"
      ]
    },
    {
      title: "02 · Applied ML, Forecasting & Risk",
      items: [
        "LightGBM & HistGradientBoosting on imbalanced fraud & demand panels",
        "Chronological validation (TransactionDT, WeekGroupedTimeSeriesSplit)",
        "Isotonic probability calibration & expected financial cost-matrix cutoffs",
        "TreeSHAP & SHAP feature attributions for compliance & planner trust",
        "ERP / data-break auditing (caught ~4.3x Iowa Aug 2016 shift)"
      ]
    },
    {
      title: "03 · SQL Scale, Testing & Delivery",
      items: [
        "Streaming ETL over 12.59M+ rows into MySQL 8.0 star schemas & Parquet",
        "95+ automated pytest tests covering leakage, data contracts & UI rendering",
        "Interactive ML decision apps in Streamlit, Plotly & Power BI",
        "Docker non-root containers, GitHub Actions CI & AWS EC2 readiness",
        "MySQL CTEs, causal window functions, views & stored procedures"
      ]
    }
  ],

  standards: [
    {
      number: "01",
      title: "Leakage-Free Chronological Validation",
      body: "Random splits inflate offline scores. Every system uses strict time-ordered splits (TransactionDT, monthly CFPB intake, WeekGroupedTimeSeriesSplit) enforced by pytest."
    },
    {
      number: "02",
      title: "Calibrated, Decision-Aware Modeling",
      body: "Raw scores don't map to dollars or routing thresholds. I pair isotonic & temperature calibration (ECE < 0.035) with expected cost matrices and human-in-the-loop cutoffs."
    },
    {
      number: "03",
      title: "Explainable & Crash-Safe Production",
      body: "Risk and GenAI systems must survive audits and outages—surfacing TreeSHAP / n-gram drivers alongside PostgreSQL persist-first state and multi-model LLM failover."
    },
    {
      number: "04",
      title: "95+ Automated Tests Across Projects",
      body: "59 tests in FraudSentinel, 31 in Airline Intelligence, and 7 leakage tests in Demand Forecasting verify schema contracts, causal lags, and live UI integrity."
    }
  ],

  // Repository index ordered: Top 4 AI/GenAI/ML -> Large-Scale DS -> SQL -> BI & Rest
  repoPriority: {
    "Project-Altron": { rank: 1, category: "GenAI · RAG", tone: "cobalt", summary: "Adaptive AI Interviewer with isolated ChromaDB RAG, 3-model Gemini failover, FastAPI & PostgreSQL." },
    "cfpb-triage-engine": { rank: 2, category: "NLP · Calibration", tone: "cobalt", summary: "3.81M-row CFPB complaint router: TF-IDF + temp scaling (ECE 0.0341), 90.33% auto-acc & HITL queue." },
    "IEEE-Fraud-Detection": { rank: 3, category: "Risk ML · Live", tone: "emerald", summary: "LightGBM fraud engine (0.894 AUC, 68.2% P@1%, TreeSHAP, 59 pytest, Docker) + Live Streamlit App." },
    "Beverage-Demand-Forecasting": { rank: 4, category: "Forecasting · SQL", tone: "emerald", summary: "12.59M-row MySQL 8.0 star schema + causal HistGB (-36.20% RMSE), SHAP & Streamlit safety-stock UI." },
    "Airline-Delay-Intelligence-Analytics": { rank: 5, category: "DS · 1M Rows", tone: "amber", summary: "Config-driven pipeline & 28 Plotly charts over 1M US flights with explicit outlier policy & 31 pytest tests." },
    "Supply-Chain-Cost-Leakage-Analysis": { rank: 6, category: "Decision BI", tone: "amber", summary: "7-page Streamlit suite over 100K POs (₹15,438 Cr) isolating ₹59.8 Cr air-freight & ₹45.9 Cr holding waste." },
    "Coffee-Sales-Intelligence-Platform": { rank: 7, category: "Predictive ML", tone: "emerald", summary: "Transaction EDA, hourly demand profiling & Scikit-learn regression sales forecasting." },
    "Cyber-Security-Incident-and-Threat-Analysis": { rank: 8, category: "SQL · SOC", tone: "violet", summary: "MSSP cybersecurity incident, SLA performance & financial exposure prioritization in SQL." },
    "Northwind-Sales-Analytics-Reporting---MySQL": { rank: 9, category: "SQL · MySQL", tone: "violet", summary: "4-stage MySQL reporting suite with joins, CTEs, window functions, views & stored procedures." },
    "Real-Estate-Price-Analysis": { rank: 10, category: "EDA", tone: "amber", summary: "Exploratory analysis & housing price feature modeling on scraped MagicBricks listings." },
    "Customer-Churn-Analysis-Power-BI": { rank: 11, category: "Power BI", tone: "neutral", summary: "Subscription churn drivers, tenure risk & revenue loss executive Power BI dashboard." },
    "Machine_Learning_Practice": { rank: 12, category: "ML Practice", tone: "neutral", summary: "Core supervised learning notebooks and regression implementations." },
    "Made_With_ML": { rank: 13, category: "MLOps Notes", tone: "neutral", summary: "Applied machine learning workflow notes and engineering practice." },
    "Sales-Analytics-Dashboard-Using-Excel": { rank: 14, category: "Excel BI", tone: "neutral", summary: "Interactive US regional & category sales performance dashboard (2014–2017)." },
    "Student-Performance-Analysis-Excel-Dashboard": { rank: 15, category: "Excel BI", tone: "neutral", summary: "Dynamic academic KPI workbook using Pivot Tables, XLOOKUP & conditional formatting." },
    "car-rental-system": { rank: 16, category: "Python OOP", tone: "neutral", summary: "Modular Python OOP + SQLite rental & inventory management application." }
  }
};
