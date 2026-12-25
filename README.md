<div align="center">

<a href="https://github.com/pranshupardeshi0626">
  <img src="assets/executive-banner-v2.svg" alt="Pranshu Pardeshi - AI / GenAI Engineer & Data Scientist" width="100%" />
</a>

<br />

[![Live ML Demo](https://img.shields.io/badge/Live%20Demo-FraudSentinel%20AI-FF4B4B?style=for-the-badge&logo=streamlit&logoColor=white)](https://ieee-frauddetection-ppb863jp6bquxhsqkazaoj.streamlit.app/)
[![Portfolio](https://img.shields.io/badge/Web%20Portfolio-GitHub%20Pages-0F172A?style=for-the-badge&logo=githubpages&logoColor=white)](https://pranshupardeshi0626.github.io/pranshupardeshi0626/)
[![Email](https://img.shields.io/badge/Email-pranshuthakur0626%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:pranshuthakur0626@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-18%20Repositories-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/pranshupardeshi0626?tab=repositories)

</div>

---

### 👋 About Me

I am **Pranshu Pardeshi**, an **AI / GenAI Engineer & Data Scientist** focused on turning raw, messy enterprise data and LLM capabilities into **calibrated, testable, production-ready systems**.

Rather than stopping at static notebooks, my work emphasizes the engineering details that matter in real deployments:
- **GenAI & RAG Reliability:** Role-scoped vector retrieval (`ChromaDB`), structured LLM evaluation, model fallback routing, and crash-safe PostgreSQL state recovery.
- **Zero-Leakage ML & Calibration:** Strict chronological train/val/test splits, isotonic & temperature probability calibration (`ECE < 0.035`), and financial cost-matrix optimization.
- **Scale & Verification:** Streaming ETL over **12.59M+ rows** into normalized SQL star schemas, `TreeSHAP` / n-gram explainability, Dockerized APIs, and **95+ automated `pytest` tests** across projects.

<div align="center">
  <img src="assets/metrics-strip.svg" alt="Verified Project Metrics" width="100%" />
</div>

<br />

<div align="center">
  <img src="assets/pillars.svg" alt="Core Engineering Pillars" width="100%" />
</div>

---

## 🚀 Featured AI, GenAI & Data Science Projects

<table>
  <thead>
    <tr>
      <th width="26%">Project &amp; Domain</th>
      <th width="42%">Architecture &amp; Engineering</th>
      <th width="32%">Verified Impact &amp; Links</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <strong>🕵️ Consumer Voice Control Tower</strong><br />
        <sub><em>Multi-Agent AI · LangGraph &amp; MCP</em></sub>
      </td>
      <td>
        End-to-end complaint intelligence over <strong>14.3M Amazon reviews</strong> &amp; <strong>openFDA</strong> recalls using <strong>PostgreSQL 16 + pgvector</strong>, 3-agent <strong>LangGraph</strong> workflow, official <strong>MCP Server</strong>, FastAPI RBAC &amp; Docker Compose.
      </td>
      <td>
        • 3-layer human-approval ticket gate<br />
        • AST boundary &amp; pytest CI enforcement<br />
        • <a href="https://github.com/pranshupardeshi0626/consumer-voice-agent"><strong>View Repo →</strong></a>
      </td>
    </tr>
    <tr>
      <td>
        <strong>💳 Agent Payment Guard</strong><br />
        <sub><em>Agentic FinTech · RBI RAG &amp; MCP</em></sub>
      </td>
      <td>
        Deterministic zero-LLM <strong>Payment Guard</strong> (<code>BLOCK/ASK/APPROVE</code>), official <strong>MCP Server</strong>, <strong>LangGraph</strong> Shopping &amp; Dispute agents (Gemini), and date-aware <strong>ChromaDB</strong> RAG over RBI circulars.
      </td>
      <td>
        • 300-transaction evaluation harness<br />
        • Exact PDF/page/clause RBI citations<br />
        • <a href="https://github.com/pranshupardeshi0626/agent-payment-guard"><strong>View Repo →</strong></a>
      </td>
    </tr>
    <tr>
      <td>
        <strong>🤖 Project Altron</strong><br />
        <sub><em>GenAI · Adaptive RAG Platform</em></sub>
      </td>
      <td>
        Adaptive AI technical interviewer powered by <strong>Google Gemini &amp; Amazon Bedrock</strong>, per-interview <strong>ChromaDB</strong> vector stores, <strong>Sentence Transformers</strong> (<code>all-MiniLM-L6-v2</code>), <strong>FastAPI</strong>, <strong>PostgreSQL</strong>, <strong>AWS ECS</strong> &amp; Streamlit.
      </td>
      <td>
        • Dynamic difficulty scaling by answer score<br />
        • Persist-first crash-safe session recovery<br />
        • <a href="https://github.com/pranshupardeshi0626/Project-Altron"><strong>View Repo →</strong></a>
      </td>
    </tr>
    <tr>
      <td>
        <strong>🛡️ FraudSentinel AI</strong><br />
        <sub><em>Applied ML · Payment Risk</em></sub>
      </td>
      <td>
        End-to-end CNP fraud engine using <strong>LightGBM</strong>, strict chronological 70/15/15 split on 590,540 txns, <strong>Isotonic Calibration</strong>, financial <strong>Cost-Matrix</strong> routing, <strong>TreeSHAP</strong> reason codes, <strong>Docker</strong> &amp; CI.
      </td>
      <td>
        • <strong>0.894 ROC-AUC</strong> · <strong>68.2% Precision@1%</strong><br />
        • <strong>31.4% Fraud $ Saved @1%</strong> · <strong>59 tests</strong><br />
        • <a href="https://ieee-frauddetection-ppb863jp6bquxhsqkazaoj.streamlit.app/"><strong>Live App</strong></a> · <a href="https://github.com/pranshupardeshi0626/IEEE-Fraud-Detection"><strong>View Repo →</strong></a>
      </td>
    </tr>
    <tr>
      <td>
        <strong>⚖️ CFPB Triage Engine</strong><br />
        <sub><em>NLP · Calibrated Routing</em></sub>
      </td>
      <td>
        Multi-class financial complaint router across 11 product lines using <strong>TF-IDF (1–2g) + Balanced LogReg</strong>, 5-fold cross-fit <strong>Temperature Scaling</strong> (<code>T=0.7269</code>), and confidence-threshold human handoff.
      </td>
      <td>
        • <strong>90.33% auto-accuracy</strong> on <strong>73.02%</strong> volume<br />
        • Test <strong>ECE 0.0341</strong> · PSI drift <strong>0.0038</strong><br />
        • <a href="https://github.com/pranshupardeshi0626/cfpb-triage-engine"><strong>View Repo →</strong></a>
      </td>
    </tr>
    <tr>
      <td>
        <strong>📦 Beverage Demand ML</strong><br />
        <sub><em>Time-Series · SQL ETL</em></sub>
      </td>
      <td>
        Weekly store-category forecasting across top 100 Iowa retailers: <strong>MySQL 8.0 star schema</strong>, causal lags/rolling windows, <code>WeekGroupedTimeSeriesSplit</code>, <strong>HistGradientBoosting</strong>, <strong>SHAP</strong>, &amp; Streamlit.
      </td>
      <td>
        • <strong>12.59M</strong> raw rows → <strong>117,795</strong> panel rows<br />
        • <strong>-36.20% RMSE</strong> &amp; <strong>-35.73% MAE</strong> vs Naive<br />
        • <a href="https://github.com/pranshupardeshi0626/Beverage-Demand-Forecasting"><strong>View Repo →</strong></a>
      </td>
    </tr>
    <tr>
      <td>
        <strong>✈️ Airline Delay Intelligence</strong><br />
        <sub><em>Large-Scale Data Science</em></sub>
      </td>
      <td>
        Config-driven pipeline &amp; control tower dashboard over <strong>1M 2024 US flights</strong> (15 carriers, 348 airports, 6,588 routes) with explicit outlier policy, <strong>Parquet</strong> storage, and 28 interactive <strong>Plotly</strong> charts.
      </td>
      <td>
        • 95% confidence airline benchmarking<br />
        • <strong>31 pytest tests</strong> incl. headless UI<br />
        • <a href="https://github.com/pranshupardeshi0626/Airline-Delay-Intelligence-Analytics"><strong>View Repo →</strong></a>
      </td>
    </tr>
    <tr>
      <td>
        <strong>🏭 Supply Chain Leakage</strong><br />
        <sub><em>Operations Analytics · BI</em></sub>
      </td>
      <td>
        7-page <strong>Streamlit</strong> &amp; <strong>Plotly</strong> diagnostic suite evaluating <strong>100,000 FMCG purchase orders</strong> (₹15,438 Cr order value) across OTIF drivers, freight mode trade-offs, and supplier reliability.
      </td>
      <td>
        • Quantified <strong>₹59.8 Cr</strong> air-freight premium<br />
        • Isolated <strong>₹45.9 Cr</strong> excess holding cost<br />
        • <a href="https://github.com/pranshupardeshi0626/Supply-Chain-Cost-Leakage-Analysis"><strong>View Repo →</strong></a>
      </td>
    </tr>
  </tbody>
</table>

<details>
<summary><strong>🔍 Additional Projects &amp; Analytics Portfolio (Click to expand)</strong></summary>
<br />

| Repository | Focus Area | Highlights |
|---|---|---|
| [**Coffee-Sales-Intelligence-Platform**](https://github.com/pranshupardeshi0626/Coffee-Sales-Intelligence-Platform) | Predictive Analytics | Transaction EDA, hourly demand profiling &amp; regression-based sales estimation |
| [**Customer-Churn-Analysis-Power-BI**](https://github.com/pranshupardeshi0626/Customer-Churn-Analysis-Power-BI) | Business Intelligence | Subscription churn driver analysis &amp; executive retention dashboard |
| [**Northwind-Sales-Analytics-Reporting---MySQL**](https://github.com/pranshupardeshi0626/Northwind-Sales-Analytics-Reporting---MySQL) | SQL Analytics | Relational sales reporting, KPI queries &amp; customer cohort slicing in MySQL |
| [**Cyber-Security-Incident-and-Threat-Analysis**](https://github.com/pranshupardeshi0626/Cyber-Security-Incident-and-Threat-Analysis) | Security Analytics | Threat pattern exploration and incident severity breakdowns |
| [**Real-Estate-Price-Analysis**](https://github.com/pranshupardeshi0626/Real-Estate-Price-Analysis) | Statistical Modeling | Feature exploration &amp; housing price modeling in Jupyter Notebooks |

</details>

---

## 🛠️ Technical Stack

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>🧠 GenAI, Agents &amp; NLP</strong><br /><br />
      <img src="https://img.shields.io/badge/LangGraph-Multi--Agent-1C3C3C?style=flat-square" alt="LangGraph" />
      <img src="https://img.shields.io/badge/MCP%20SDK-Tool%20Servers-0F172A?style=flat-square" alt="MCP SDK" />
      <img src="https://img.shields.io/badge/Google%20Gemini-4285F4?style=flat-square&logo=google&logoColor=white" alt="Gemini" />
      <img src="https://img.shields.io/badge/ChromaDB%20%26%20pgvector-RAG-FF6F00?style=flat-square" alt="ChromaDB and pgvector" />
      <img src="https://img.shields.io/badge/Sentence%20Transformers-Embeddings-6366F1?style=flat-square" alt="Sentence Transformers" />
      <img src="https://img.shields.io/badge/TF--IDF%20%26%20Calibration-NLP-0EA5E9?style=flat-square" alt="NLP" />
    </td>
    <td width="50%" valign="top">
      <strong>📊 Machine Learning &amp; Explainability</strong><br /><br />
      <img src="https://img.shields.io/badge/Python-3.11%2B-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python" />
      <img src="https://img.shields.io/badge/LightGBM-02569B?style=flat-square" alt="LightGBM" />
      <img src="https://img.shields.io/badge/scikit--learn-F7931E?style=flat-square&logo=scikit-learn&logoColor=white" alt="scikit-learn" />
      <img src="https://img.shields.io/badge/SHAP-TreeSHAP-7C3AED?style=flat-square" alt="SHAP" />
      <img src="https://img.shields.io/badge/Pandas%20%26%20NumPy-150458?style=flat-square&logo=pandas&logoColor=white" alt="Pandas" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>⚙️ Backend, Databases &amp; MLOps</strong><br /><br />
      <img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI" />
      <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL" />
      <img src="https://img.shields.io/badge/MySQL%208.0-4479A1?style=flat-square&logo=mysql&logoColor=white" alt="MySQL" />
      <img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker" />
      <img src="https://img.shields.io/badge/GitHub%20Actions-CI-2088FF?style=flat-square&logo=githubactions&logoColor=white" alt="GitHub Actions" />
      <img src="https://img.shields.io/badge/Pytest-0A9EDC?style=flat-square&logo=pytest&logoColor=white" alt="Pytest" />
    </td>
    <td width="50%" valign="top">
      <strong>📈 Apps, Visualization &amp; Cloud</strong><br /><br />
      <img src="https://img.shields.io/badge/Streamlit-FF4B4B?style=flat-square&logo=streamlit&logoColor=white" alt="Streamlit" />
      <img src="https://img.shields.io/badge/Plotly-3F4F75?style=flat-square&logo=plotly&logoColor=white" alt="Plotly" />
      <img src="https://img.shields.io/badge/Power%20BI-F2C811?style=flat-square&logo=powerbi&logoColor=black" alt="Power BI" />
      <img src="https://img.shields.io/badge/AWS%20EC2-FF9900?style=flat-square&logo=amazonaws&logoColor=white" alt="AWS EC2" />
      <img src="https://img.shields.io/badge/Parquet-ETL-10B981?style=flat-square" alt="Parquet" />
    </td>
  </tr>
</table>

---

## 🧭 How I Build AI & ML Systems

1. **Leakage-Free Validation First:** Chronological splits (`TransactionDT`, `WeekGroupedTimeSeriesSplit`, monthly intake windows) instead of random K-Fold splits that inflate offline metrics.
2. **Decision-Aware Modeling:** Optimizing expected business value (cost matrices, confidence-threshold auto-routing, capacity-constrained `Precision@K`) rather than raw accuracy alone.
3. **Explainable & Auditable Outputs:** Surfacing `TreeSHAP` reason codes, top contributing n-grams, PSI drift checks, and explicit data-break audits (`Aug 2016` ERP shift).
4. **Software Engineering Rigor:** Modular `src/` packages, pure metric functions, Dockerized non-root builds, and `pytest` suites covering data contracts, leakage checks, and UI rendering.

---

## 📫 Let's Connect

<div align="center">

Open to **AI / GenAI Engineer**, **Machine Learning Engineer**, and **Data Scientist** opportunities.

[![Email Me](https://img.shields.io/badge/Email-pranshuthakur0626%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:pranshuthakur0626@gmail.com)
[![Try Live FraudSentinel AI](https://img.shields.io/badge/Try%20Live%20App-FraudSentinel%20AI-38BDF8?style=for-the-badge&logo=streamlit&logoColor=white)](https://ieee-frauddetection-ppb863jp6bquxhsqkazaoj.streamlit.app/)

</div>
