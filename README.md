# 🛡️ CTI Analyst Platform

> 🚀 AI-Powered Cyber Threat Intelligence & Vulnerability Analysis Platform  
> Built for security analysts, cybersecurity researchers, and threat intelligence workflows.

---

## 🌐 Project Links

- 🌍 **Live Demo:** https://cyber-threat-intel-yai0.onrender.com (no AI answers, and accounts are cleared on restart)

- 💻 **GitHub Repository:** https://github.com/karakaladeepakreddy-svg/Cyber-Threat-Intel

---

# 🧠 About The Project

CTI Analyst Platform is an AI-powered Cyber Threat Intelligence system designed to automate threat analysis, vulnerability intelligence, and security investigation workflows using modern AI + RAG architecture.

The platform combines:
- 🧠 Retrieval-Augmented Generation (RAG)
- 🔎 Threat Intelligence Querying
- ⚠️ CVE & Vulnerability Analysis
- 📄 Automated Intelligence Reports
- 📊 Threat Risk Scoring
- 🔐 Secure Analyst Authentication

---

# 🎯 Problem Statement

Security analysts face increasing difficulty processing large volumes of cyber threat intelligence, vulnerability data, and adversary tactics manually.

CTI Analyst Platform automates intelligence querying, threat analysis, CVE investigation, and contextual reporting using Retrieval-Augmented Generation (RAG) and AI-driven workflows.

---

# ✨ Core Features

## 🔐 Security & Authentication
- JWT Authentication
- Secure Analyst Workspaces
- Password Hashing with bcrypt
- Protected API Routes
- Persistent Audit Logging

---

## 🧠 AI & Threat Intelligence
- Hybrid RAG Pipeline (FAISS + BM25)
- AI-Powered Threat Querying
- Threat Actor Intelligence
- TTP Analysis
- Threat Classification
- Risk Scoring Engine

---

## ⚠️ Vulnerability Intelligence
- Live CVE Analysis
- Vulnerability Enrichment
- Threat Correlation
- Security Context Generation

---

## 📄 Reporting & Analytics
- Automated PDF Intelligence Reports
- Analyst Query History
- Threat Investigation Workflow
- Modern Dashboard UI

---

# 🏗️ System Architecture

```text
                 ┌──────────────────────┐
                 │   Next.js Frontend   │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │   FastAPI Backend    │
                 └──────────┬───────────┘
                            │
          ┌─────────────────┼─────────────────┐
          ▼                                   ▼
┌──────────────────┐              ┌────────────────────┐
│ PostgreSQL DB    │              │     RAG Engine     │
└──────────────────┘              └─────────┬──────────┘
                                            │
                          ┌─────────────────┴─────────────────┐
                          ▼                                   ▼
                    ┌──────────────┐                  ┌──────────────┐
                    │    FAISS     │                  │     BM25     │
                    └──────────────┘                  └──────────────┘
```

---

# 🛠️ Tech Stack

## 🎨 Frontend
- ⚡ Next.js 15
- 🟦 TypeScript
- 🎨 Tailwind CSS
- 🧩 shadcn/ui
- 🔗 Axios

---

## ⚙️ Backend
- 🚀 FastAPI
- 🗄️ SQLAlchemy
- 🔄 Alembic
- 🐘 PostgreSQL
- 🔐 JWT Authentication

---

## 🤖 AI / RAG Stack
- 🧠 LangChain
- 📚 FAISS Vector Store
- 🔍 BM25 Retrieval
- 🦙 Ollama
- 🤖 qwen2.5-coder:7b

---

# 📂 Project Structure

```text
Cyber-Threat-Intel/
│
├── assets/
│   ├── logo.png
│   └── screenshots/
│
├── backend/                          # FastAPI Backend
│   ├── alembic/
│   │   ├── versions/
│   │   ├── env.py
│   │   └── script.py.mako
│   │
│   ├── app/
│   │   ├── api/                      # Login and tokens
│   │   ├── core/                     # Database connection
│   │   ├── database/                 # OWASP and threat actor data
│   │   ├── models/
│   │   ├── rag/                      # Document search and AI answers
│   │   ├── services/                 # Classifier, risk score, PDF reports
│   │   ├── utils/
│   │   ├── app.py                    # Older Streamlit interface
│   │   ├── main.py                   # API
│   │   └── web.py                    # API and website together (Render)
│   │
│   ├── tests/
│   ├── .env.example
│   ├── alembic.ini
│   ├── Procfile
│   ├── requirements.txt
│   ├── requirements-render.txt
│   └── runtime.txt
│
├── frontend/                         # Next.js Frontend
│   ├── public/
│   ├── src/
│   │   ├── app/                      # Pages
│   │   ├── components/
│   │   ├── lib/
│   │   └── services/                 # API client
│   ├── components.json
│   ├── Dockerfile
│   ├── eslint.config.mjs
│   ├── next.config.ts
│   ├── nginx.conf
│   ├── package.json
│   ├── package-lock.json
│   ├── postcss.config.mjs
│   └── tsconfig.json
│
├── .dockerignore
├── .gitattributes
├── .gitignore
├── Dockerfile                        # Single image for Render
├── README.md
└── render.yaml
```

---

# ⚡ Local Installation

## 1️⃣ Clone Repository

```bash
git clone https://github.com/karakaladeepakreddy-svg/Cyber-Threat-Intel
cd Cyber-Threat-Intel
```

---

## 2️⃣ Backend Setup

Use Python 3.11. Some pinned packages have no builds for newer versions.

```bash
# Windows
py -3.11 -m venv venv
.\venv\Scripts\activate

# Linux / Mac
python3.11 -m venv venv
source venv/bin/activate

cd backend

pip install -r requirements.txt
```

---

## 3️⃣ Configure Environment Variables

Create a `.env` file inside `backend/`

```env
JWT_SECRET_KEY=your_secret_key
ACCESS_TOKEN_EXPIRE_MINUTES=60

# Leave empty to use a local SQLite file
DATABASE_URL=

OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=qwen2.5-coder:7b
```

Create a `.env.local` file inside `frontend/`

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## 4️⃣ Run Database Migrations

```bash
alembic upgrade head
```

---

## 5️⃣ Start Ollama

```bash
ollama run qwen2.5-coder:7b
```

---

## 6️⃣ Start Backend

```bash
uvicorn app.main:app --reload
```

### Backend URL

```text
http://127.0.0.1:8000
```

### Swagger Documentation

```text
http://127.0.0.1:8000/docs
```

---

## 7️⃣ Start Frontend

```bash
cd frontend

npm install

npm run dev
```

### Frontend URL

```text
http://localhost:3000
```

---

# 🧪 Run Tests

```bash
cd backend
pip install pytest "httpx<0.28"
python -m pytest tests
```

---

# 🌍 Deploy on Render

`render.yaml` and the root `Dockerfile` run the website and the API as one free web service. In Render, choose **New > Blueprint** and pick this repository.

The free plan has 512 MB of memory, so the hosted version differs from a local one:

- There is no Ollama, so RAG queries return the matching document passages instead of an AI answer, unless `OLLAMA_BASE_URL` points to a reachable server.
- Document search uses BM25 keywords only, without FAISS embeddings.
- Accounts and history are stored in SQLite and are cleared whenever the service restarts or sleeps, unless `DATABASE_URL` is set to a PostgreSQL database.

---

# 🔍 Example Threat Queries

## 🎯 Threat Classification

```text
Suspicious PowerShell execution with outbound connections to a known malicious IP was detected on an employee workstation.
```

---

## ⚠️ CVE Investigation

```text
CVE-2021-44228
```

---

## 🧠 RAG Threat Intelligence Query

```text
What initial access and persistence techniques are associated with APT29 according to the MITRE ATT&CK framework?
```

---

## 🎯 Generated Intelligence Outputs

- Threat Actor Identification
- Attack Technique Analysis
- Risk Scoring
- Vulnerability Intelligence
- Security Recommendations
- PDF Intelligence Reports

---

# 📸 Platform Screenshots

Real-time platform modules showcasing threat analysis, classification, vulnerability intelligence, and AI-powered RAG workflows.

---

## 🏠 Dashboard

![Dashboard](assets/screenshots/dashboard.png)

---

## 🎯 Threat Classification

![Threat Classifier](assets/screenshots/threat-classifier.png)

---

## ⚠️ Vulnerability Intelligence

![Vulnerability Intelligence](assets/screenshots/vulnerability-intelligence.png)

---

## 🧠 RAG Threat Intelligence Query

![RAG Query](assets/screenshots/rag-query.png)

---

# 🚀 Future Improvements

- ⚡ Redis Caching
- 📡 SIEM Integration
- 🔎 Elasticsearch Support
- ☸️ Kubernetes Deployment
- 🤖 Multi-Agent AI Workflows
- 🌊 Streaming AI Responses
- ☁️ Hosted LLM APIs

---

# 📜 License

This project is developed for:
- 🎓 Educational Purposes
- 🔬 Cybersecurity Research
- 🛡️ Threat Intelligence Demonstrations

---

# ⭐ Support The Project

If you found this project useful:

🌟 Star the repository  
🍴 Fork the project  
🛠️ Contribute improvements  

---

# 🙏 Acknowledgements

Based on [Cyber-Threat-Intel](https://github.com/sayeedur007-design/Cyber-Threat-Intel) by sayeedur007-design, whose original project is linked to [this IEEE Xplore paper](https://ieeexplore.ieee.org/document/11604913).
