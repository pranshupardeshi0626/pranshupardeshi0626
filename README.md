# Pranshu Pardeshi

**AI Engineer · Generative AI Engineer · Machine Learning Engineer**

I ship LLM and ML systems end to end: APIs, model fallback, evaluation, Docker, CI/CD and AWS deployment.

[![Email](https://img.shields.io/badge/Email-Contact-B91C1C?style=flat-square)](mailto:pranshuthakur0626@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-Repositories-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/pranshupardeshi0626?tab=repositories)

M.Sc. Data Science & AI, BITS Pilani (Online) · B.C.A. · India, open to remote and relocation

---

## Featured Projects

### 1. Project Altron: Adaptive AI Interview Platform

**Problem & outcome:** First-round interviews are slow and inconsistent. Altron asks questions from the job description, scores each answer, adapts the difficulty and writes the HR report. Covered by 72 automated tests.

**Architecture:** `Job description → RAG retrieval → Gemini / Bedrock → FastAPI + PostgreSQL → Docker → GitHub Actions → ECR → ECS Fargate`

- **Key decision:** Answers are saved before any LLM call, and rate-limited or slow models are skipped through an ordered fallback chain. An outage never loses an answer or invents a score.

[GitHub Repo](https://github.com/pranshupardeshi0626/Project-Altron) | [Architecture](https://github.com/pranshupardeshi0626/Project-Altron#-architecture) | [AWS Deployment](https://github.com/pranshupardeshi0626/Project-Altron#-aws-deployment) (ran on Fargate; taken down December 2026 to save cost)

### 2. CFPB Triage Engine: Complaint Classification & Escalation

**Problem & outcome:** Routes consumer financial complaints to the right product team. At a 70% confidence threshold, it covers **73% of test complaints at 90.3% accuracy**, compared with 81.6% if every complaint were automated.

**Architecture:** `3.8M CFPB records → TF-IDF n-grams + calibrated logistic regression → confidence and risk-term escalation → FastAPI → Streamlit`

- **Key decision:** An optional LLM agent answers analytics questions by writing SQL, but a guard inspects each parsed query and its execution plan, and allows only aggregate results. Individual complaint records never reach the model.

[GitHub Repo](https://github.com/pranshupardeshi0626/cfpb-triage-engine) | [Architecture](https://github.com/pranshupardeshi0626/cfpb-triage-engine#how-it-works) | [Results](https://github.com/pranshupardeshi0626/cfpb-triage-engine#results)

### 3. FraudSentinel AI: IEEE Fraud Detection

**Problem & outcome:** Ranks card-not-present transactions for a limited review team. On 590,540 transactions, it reaches **0.894 ROC-AUC and 68.2% precision in the top 1% review queue**, against a 3.5% base fraud rate.

**Architecture:** `Transaction + identity tables → time-based split → LightGBM + isotonic calibration → cost-based routing + SHAP → Streamlit`

- **Key decision:** Evaluated on future transactions at a fixed review capacity instead of a random split and a 0.5 cutoff, so the metrics reflect how a fraud team works.

[Live Demo](https://ieee-frauddetection-ppb863jp6bquxhsqkazaoj.streamlit.app/) | [GitHub Repo](https://github.com/pranshupardeshi0626/IEEE-Fraud-Detection) | [SQL Analytics](https://github.com/pranshupardeshi0626/IEEE-Fraud-Detection/tree/main/sql)

### 4. Beverage Demand Forecasting: Supply Chain ML

**Problem & outcome:** Forecasts weekly bottle demand by store and category for the top 100 Iowa liquor retailers. Cuts **RMSE by 36.2%** against a last-week baseline on a 12-week holdout.

**Architecture:** `12.59M raw rows → Polars cleaning → MySQL star schema → lagged features → HistGradientBoosting + SHAP → Streamlit`

- **Key decision:** Every sales and price feature is shifted by at least one week, and automated tests check that changing future values never alters past features.

[GitHub Repo](https://github.com/pranshupardeshi0626/Beverage-Demand-Forecasting) | [SQL Layer](https://github.com/pranshupardeshi0626/Beverage-Demand-Forecasting/tree/main/sql) | [Metrics](https://github.com/pranshupardeshi0626/Beverage-Demand-Forecasting/blob/main/reports/model_metrics.json)

### More agent work: LangGraph + MCP

| Project | What it shows |
|---|---|
| [Consumer Voice Control Tower](https://github.com/pranshupardeshi0626/consumer-voice-agent) | Three-agent complaint investigation with pgvector retrieval. Tickets are blocked in code and in the database until a human approves. |
| [Agent Payment Guard](https://github.com/pranshupardeshi0626/agent-payment-guard) | Prototype on synthetic data. An AI shopping agent can pay only through an MCP tool backed by deterministic spending rules. |

---

## Core Stack

| Area | Tools |
|---|---|
| **GenAI & Agents** | LangGraph, LangChain, MCP, Amazon Bedrock, Pydantic, multi-model fallback routing |
| **ML & Data** | Python, SQL (PostgreSQL, MySQL), scikit-learn, XGBoost, LightGBM, Optuna, SHAP, MLflow, Ray, Pandas, NumPy |
| **Backend & MLOps** | FastAPI, Streamlit, Docker, GitHub Actions, AWS (ECS Fargate, ECR), Neon PostgreSQL |

---

## Currently Focusing On

- Preparing for the AWS certifications AI Practitioner (AIF-C01) and Machine Learning Engineer – Associate (MLA-C01)
- Contributing to open-source AI tooling
