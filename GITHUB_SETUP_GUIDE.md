# GitHub Profile Portfolio Setup Guide

Follow these quick steps to publish your new GitHub Profile first-page UI and polish the pinned repositories underneath it.

---

## 1. Create & Push the Special Profile Repository

GitHub automatically displays the `README.md` of a public repository whose name matches your username (`pranshupardeshi0626/pranshupardeshi0626`) at the top of your profile page.

### Option A: Using GitHub CLI (`gh`)
```powershell
gh auth login
gh repo create pranshupardeshi0626/pranshupardeshi0626 --public --source=. --remote=origin --push
```

### Option B: Create on GitHub Web & Push
1. Go to [github.com/new](https://github.com/new).
2. Set **Repository name** to `pranshupardeshi0626` (make sure it is **Public** and do **not** initialize with a README).
3. Run from this folder:
```powershell
git branch -M main
git remote add origin https://github.com/pranshupardeshi0626/pranshupardeshi0626.git
git push -u origin main
```

---

## 2. Update Your GitHub Profile Sidebar (Currently Blank)

Go to [github.com/settings/profile](https://github.com/settings/profile) and fill in:

- **Name:** `Pranshu Pardeshi`
- **Bio:**
  ```text
  AI / GenAI Engineer & Data Scientist · Building production RAG apps, calibrated ML & NLP triage engines, and leak-free forecasting systems
  ```
- **URL / Website:** `https://pranshupardeshi0626.github.io/pranshupardeshi0626/` *(after enabling GitHub Pages in Step 4)*
- **Social accounts:** Add your LinkedIn profile URL (also update the LinkedIn badge in `README.md` and `docs/index.html` if desired).

---

## 3. Pin Your Top 6 Repositories & Fill Missing Descriptions

On `https://github.com/pranshupardeshi0626`, click **Customize your pins** and select these **6 repositories** in order:

1. `Project-Altron` — GenAI / RAG showcase
2. `IEEE-Fraud-Detection` — Production ML, Cost-Matrix & TreeSHAP showcase
3. `cfpb-triage-engine` — NLP & Calibrated Confidence Routing showcase
4. `Beverage-Demand-Forecasting` — Time-Series ML & MySQL Star Schema ETL showcase
5. `Airline-Delay-Intelligence-Analytics` — Large-Scale (1M rows) Analytics & Testing showcase
6. `Supply-Chain-Cost-Leakage-Analysis` — Operations & Financial Decision Science showcase

Several of these currently have blank descriptions/topics on GitHub. Copy-paste these or run the `gh` commands below after `gh auth login`:

```powershell
gh repo edit pranshupardeshi0626/Project-Altron --description "Adaptive AI interview intelligence platform using Gemini API, per-role ChromaDB RAG, FastAPI, PostgreSQL & crash-safe recovery." --add-topic "genai,rag,llm,gemini,chromadb,fastapi,postgresql,streamlit"

gh repo edit pranshupardeshi0626/cfpb-triage-engine --description "Calibrated NLP complaint router (TF-IDF + LogReg + temperature scaling) achieving 90.3% auto-routing accuracy across 11 financial products." --add-topic "nlp,machine-learning,probability-calibration,scikit-learn,text-classification"

gh repo edit pranshupardeshi0626/Beverage-Demand-Forecasting --description "End-to-end weekly demand forecasting over 12.59M Iowa liquor rows: MySQL 8.0 star schema, leak-free lags, HistGB, SHAP & Streamlit." --add-topic "time-series,demand-forecasting,mysql,shap,machine-learning,streamlit"

gh repo edit pranshupardeshi0626/Supply-Chain-Cost-Leakage-Analysis --description "Interactive 7-page Streamlit diagnostic analyzing 100K FMCG purchase orders to isolate Rs 59.8 Cr air-freight premium & Rs 45.9 Cr excess holding cost." --add-topic "supply-chain,data-science,streamlit,plotly,analytics"

gh repo edit pranshupardeshi0626/IEEE-Fraud-Detection --add-topic "fraud-detection,lightgbm,shap,calibration,mlops,docker,streamlit"

gh repo edit pranshupardeshi0626/Airline-Delay-Intelligence-Analytics --add-topic "data-science,analytics,pandas,plotly,streamlit,pytest"
```

---

## 4. Enable Your Live Web Portfolio (Optional, 1 Click)

This repository includes a responsive portfolio page at `docs/index.html`.
1. Open your repo on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Select branch **`main`** and folder **`/docs`**, then click **Save**.
4. Your portfolio will go live at `https://pranshupardeshi0626.github.io/pranshupardeshi0626/`.
