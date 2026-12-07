# ADITYA SAMSHER SINGH

**Mumbai, India** · **adityasingh3499@gmail.com**  
[linkedin.com/in/aditya-singh-89b884189](https://www.linkedin.com/in/aditya-singh-89b884189) · [github.com/Commanderadi](https://github.com/Commanderadi)

---

## Summary

Full-stack engineer (**TypeScript · Python**) who builds and runs **production platforms used daily** across a manufacturing business: a field-sales mobile app, backend APIs, admin dashboards and a sales intelligence portal, with applied AI where it helps (on-device OCR, NLP summarisation; an LLM assistant in progress). I own systems end to end: schema and API design, deployment (Docker, CI/CD, self-hosted infrastructure) and day-to-day support.

---

## Education

**Galgotias University** — B.Tech, Computer Science · **CGPA: 7.6**  
Noida, India · **June 2021 – June 2025**

---

## Experience

**ELETTRO** · Mumbai, India · Full-time

*Software Engineer – AI & Platforms* · **Jun 2026 – Present**  
- Built and run **FieldPulse** as sole engineer, used daily by a **10–25 person sales team**; moved visit reporting fully off WhatsApp/Excel, gave managers same-day live visibility. Stack: Flutter app, NestJS + PostgreSQL backend (**190 REST endpoints, 28 entities**) and a React admin panel with a live Socket.IO map.  
- Built GPS-checked check-ins (50 m geofence blocks fake visits), on-device OCR odometer reading, quotation and sale-order flows, and fraud checks for **mock GPS, speed jumps and idle time** (Redis/Bull queue + scheduled jobs).  
- Run production on self-hosted infrastructure (Hetzner, Docker, nginx, Redis, Cloudflare R2) with **GitHub Actions** CI/CD for the backend and dashboard. FieldPulse was later spun out as a product (fieldpulse.in).  
- Built the multi-tenant **Intelligence Portal** (**133 API endpoints, ~31K lines**), **cutting sales reporting from days of manual Excel work to minutes**: sales analytics over **26K+ records**, Excel/CSV upload and an hourly Tally sync, RFM segmentation, India map, PDF reports, pending orders, stock and ledger matching, plus a rule-based question box for common sales questions. Building an **LLM assistant** on top (text-to-SQL + RAG over the sales data).  
- Stack: TypeScript, NestJS, React, Flutter, Python, FastAPI, PostgreSQL, Redis, Docker, GitHub Actions.

*Analytics Engineer (Data & Automation)* · **Jan 2026 – May 2026**  
- Replaced Excel-heavy sales and operations reporting with centralized PostgreSQL data, Python automation and dashboards for management.  

**Key Concept** (family firm) — *Analyst & Applied AI Engineer* · Mumbai · **Jul 2025 – Dec 2025**  
- Kept client tax and investment records in Excel, built firm summaries, and used LLM tools to draft client emails.  
- Wrote Python scripts to automate recurring reports and pull bank-statement and Form 16 data into Excel.

**Future Interns** — *Data Science & Analytics Intern* · Remote · **Sep 2025 – Oct 2025**  
- Power BI dashboards with **15+ KPIs**; integrated **hosted LLM / generative APIs** for automated reporting (**~60%** faster reporting cycle).  
- Python **web scraping** pipelines feeding dashboards; **~40%** reduction in manual data collection.

**Unified Mentor Private Limited** — *Data Science Intern* · Gurugram · Hybrid · **Jul 2024 – Sep 2024**  
- Data science tasks in **Python, R, SQL, JavaScript**: analysis, visualization, starter ML flows; mentor-led delivery and documentation.

**AICTE – EduSkills (AWS Academy)** — *AI/ML Virtual Intern* · Remote · **May 2023 – Jul 2023**  
- Completed hands-on AWS Academy labs in Python and **TensorFlow**: data pipelines, model training and deployment patterns, and **REST** integration for ML services.

**Earlier roles**  
- **READYCODER** — App Developer Intern (Java, Kotlin, Swift, **Flutter**). **AICTE – EduSkills (Palo Alto Networks Academy)** — Cybersecurity Virtual Intern (Wireshark, Nmap, Metasploit). **Entrepreneurship Cell, Galgotias University** — Technical Coordinator, student volunteer on the technical team under the E-Cell President (events, hackathons, student tech programs).

---

## Technical skills

- **Languages:** Python, **TypeScript** / JavaScript, SQL, Java, C++, HTML/CSS  
- **Data & BI:** PostgreSQL, MySQL, MongoDB, pandas, **Power BI**, DAX, ETL-style pipelines, web scraping, Excel automation  
- **Backend & APIs:** **NestJS**, **FastAPI**, Node.js, Express, **REST**, **WebSockets** (Socket.IO)  
- **Frontend & mobile:** React, **Next.js**, Flutter, Tailwind, Chart.js  
- **ML / DL / NLP:** scikit-learn, XGBoost, TensorFlow, **transformers** / pretrained models, **LLM orchestration** (agent-style workflows), spaCy, NLTK, **CatBoost**, SHAP, OpenCV, classical & detector-style CV  
- **Generative AI & LLMs:** **hosted LLM APIs** (REST), prompt design; currently learning **RAG**, **structured outputs** and **tool calling** by building an LLM assistant  
- **Tooling:** Gradio, Streamlit, Jupyter for prototyping; **HTTP/REST clients** / OpenAPI-style API testing  
- **Cloud & DevOps:** **Docker**, **CI/CD** (build, test, deploy automation), object storage, serverless & data-warehouse exposure, **infrastructure-as-code** (familiarity), static / app hosting  
- **Production & security practices:** territory-scoped data access, caching (**Redis**), auth (**JWT**, sessions), **least-privilege** access, **observability** (structured logs; dashboards and KPIs for pipelines), API **rate limits** / backpressure awareness, clear **design tradeoffs** in review

---

## Selected projects

**FieldPulse (formerly FOAP) — Field Sales Platform** · *NestJS, React, Flutter, PostgreSQL, Redis, object storage, Socket.IO*  
**3-tier SaaS** for field sales ops: real-time GPS tracking, **offline-first** mobile with odometer photo OCR, visit & quotation management, live admin map. Web dashboard live; Android app in closed testing on Google Play.

**ELETTRO Intelligence** · *Next.js, FastAPI, PostgreSQL, MapLibre, Docker*  
**Multi-tenant sales intelligence platform** for an Indian manufacturer: Tally sync, customer segmentation, risk scoring, PDF reports, a rule-based question box. **26K+** real sales records.

**Autonomous Research Agent** · *Python, LLM orchestration, transformer models, Gradio*  
Scheduled NLP research agent: collects articles → **NER** (spaCy) → T5 summarization → **Gradio** UI.

**Churn prediction** · *Python, scikit-learn, XGBoost, Flask*  
End-to-end ML pipeline (7K+ records); ensemble models (**89%** accuracy, **0.85** F1); **Flask** API with preprocessing for retention use cases.

**E-commerce sales forecasting** · *Python, Prophet, LSTM, TensorFlow, Flask*  
Time series on **50K+** transactions; compared Prophet, ARIMA, LSTM (**8.3%** MAPE); Flask API for **30-day** horizon forecasts.

*Additional repos:* crypto dashboard (React, TypeScript, CatBoost), MERN health platform (JWT, RBAC), Power BI campaign & e-commerce dashboards—see profile links above.

---

## Certifications

- Machine Learning Applications — Altair  
- AI/ML Foundations — AWS Academy  
- Data Science & Analytics Virtual Internship — Future Interns  
- System Administration — Red Hat  
- App Development Internship — Ready Coder  

---

*Last updated: April 2026 — Export this document to PDF from your editor or Google Docs / Word for applications.*
