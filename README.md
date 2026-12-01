<div align="center">

# ◈ AI RESUME ANALYZER
### Intelligent Job Matcher · Career Intelligence Platform

<p>
  <b>Turn your resume into a career strategy.</b><br/>
  Analyze skills, understand job fit, discover gaps, and prepare for your next opportunity.
</p>

<img src="assets/language-architecture-3d.svg" alt="3D isometric technology architecture graph" width="100%"/>

<p>
  <img src="https://img.shields.io/badge/Status-In%20Development-8b5cf6?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Frontend-React%20%2B%20TypeScript-3178C6?style=for-the-badge" />
  <img src="https://img.shields.io/badge/AI-Python%20%2B%20NLP-3776AB?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Database-PostgreSQL-4169E1?style=for-the-badge" />
</p>

**A full-stack AI career platform built as an MCA project with a real-world SaaS architecture.**

</div>

---

## ✦ The idea

AI Resume Analyzer & Intelligent Job Matcher is designed to help students, freshers, and professionals understand how their experience aligns with real job opportunities.

Instead of returning only a resume score, the platform aims to connect resume analysis, skill-gap discovery, job matching, career recommendations, and application tracking in one workflow.

## ◈ Explore the platform

| Module | What it does |
|---|---|
| Resume Intelligence | Upload PDF/DOCX, parse content, identify skills and analyze resume quality |
| Job Matching | Compare resume and job descriptions using TF-IDF, cosine similarity and semantic embeddings |
| Skill Gap Analysis | Highlight matching, missing and partially matching skills |
| Resume Improvement | Suggest clearer summaries, project bullets and role-relevant keywords |
| Mock Interviews | Generate role- and resume-aware practice questions with feedback |
| Career Guidance | Recommend career directions and learning roadmaps |
| Application Tracker | Organize saved, applied, interview, rejected and selected applications |

> **Transparency:** Match scores are relevance estimates, not probabilities of getting hired. Resume feedback is advisory and should not invent qualifications or achievements.

## ⬡ 3D language & technology graph

The isometric graph above maps how the languages and configuration technologies participate in the system. It is an architecture map—not a claim about the percentage of code written in each language.

| Language / format | Responsibility |
|---|---|
| **TypeScript** | React frontend and Node.js/NestJS backend |
| **Python** | FastAPI AI service, NLP, parsing and machine learning |
| **SQL** | PostgreSQL data model and queries |
| **JavaScript** | Browser and Node.js runtime ecosystem |
| **HTML** | Web document structure |
| **CSS** | Liquid Glass interface, layout and responsive styling |
| **YAML** | Docker Compose and configuration |
| **Shell** | Local development and automation scripts |

## ⌘ System architecture

```mermaid
flowchart TB
    U[User / Browser] --> FE[React + TypeScript + Vite]
    FE -->|HTTPS REST API| BE[NestJS + Node.js + TypeScript]
    BE --> DB[(PostgreSQL)]
    BE --> R[(Redis)]
    BE --> Q[BullMQ background jobs]
    Q --> MAIL[Email provider]
    BE --> AI[Python + FastAPI AI service]
    AI --> NLP[Resume parsing + NLP]
    AI --> ML[TF-IDF + cosine similarity]
    AI --> EMB[Sentence Transformer embeddings]
    BE --> JOBS[Authorized job APIs / feeds]
    FE --> CF[Cloudflare Turnstile]
    BE --> CF
    BE --> STORE[Private object storage]
```

## 🧠 AI & matching pipeline

```mermaid
flowchart LR
    A[Resume PDF / DOCX] --> B[Text extraction]
    B --> C[Skill & section extraction]
    C --> D[Resume feature profile]
    D --> E[Job description comparison]
    E --> F[TF-IDF baseline]
    E --> G[Semantic embeddings]
    F --> H[Weighted relevance ranking]
    G --> H
    H --> I[Match explanation + skill gaps]
```

The planned matching approach combines lexical similarity and semantic similarity, then considers factors such as skills, education, experience, role relevance, and location preference. The final scoring model will be documented and evaluated.

## 🛡️ Authentication & security

Planned authentication capabilities:

- Email and password registration/login.
- Google OAuth 2.0 / OpenID Connect.
- Email OTP verification and passwordless OTP login.
- Short-lived access tokens and rotating refresh-token sessions.
- Cloudflare Turnstile bot verification.
- Session revocation and logout from all devices.
- Argon2id or securely configured bcrypt password hashing.
- Rate limiting, input validation, secure cookies and audit events.

**Security principles:** never store raw passwords or OTPs; never expose provider secrets in frontend code; keep resumes private; validate file type and ownership on the server; and do not log credentials or complete resume contents.

## 🎨 Experience & interface

The product uses a premium, layered Liquid Glass visual direction:

- Independent abstract 3D liquid background.
- Translucent navigation and floating glass panels.
- Soft reflections, controlled blur and depth.
- Responsive dashboard cards and analytics.
- Reduced-motion support and accessible contrast.

## 🧰 Technology stack

| Layer | Planned technologies |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS, React Router |
| UI & data | Framer Motion, Recharts, Lucide React, React Hook Form, Zod |
| Backend | Node.js, NestJS, TypeScript, REST API |
| Data access | Prisma ORM, PostgreSQL |
| Cache & jobs | Redis, BullMQ |
| AI service | Python, FastAPI, scikit-learn, spaCy, NLTK, Sentence Transformers |
| Resume parsing | PyMuPDF, python-docx |
| Security | Passport.js, JWT, Google OAuth/OIDC, Cloudflare Turnstile |
| Infrastructure | Docker, Docker Compose, Cloudflare, private object storage |

## 🚀 Development roadmap

- [ ] Phase 1 — Repository inspection and architecture approval
- [ ] Phase 2 — Liquid Glass design system and frontend
- [ ] Phase 3 — NestJS backend, PostgreSQL and authentication
- [ ] Phase 4 — Python AI service and resume intelligence
- [ ] Phase 5 — Job matching, skill gaps and application tracking
- [ ] Phase 6 — Mock interviews and career recommendations
- [ ] Phase 7 — End-to-end integration
- [ ] Phase 8 — Testing, security review and deployment

## 🗂️ Repository structure

```text
project/
├── frontend/       # React + TypeScript + Vite
├── backend/        # NestJS + TypeScript
├── ai-service/     # Python + FastAPI + ML/NLP
├── docs/           # Architecture, ERD, API and security docs
├── assets/         # README diagrams and visual assets
├── docker-compose.yml
└── README.md
```

## ⚙️ Local setup

The exact commands will be added after the repository structure and package configuration are finalized.

1. Install the required Node.js, Python and Docker versions.
2. Configure local PostgreSQL and Redis.
3. Copy `.env.example` to `.env` and fill in local credentials.
4. Configure Google OAuth, Cloudflare Turnstile and an email provider when those integrations are implemented.
5. Start the services using the documented development scripts or Docker Compose.

Never commit `.env` files, OAuth secrets, JWT signing keys, email credentials, or Cloudflare secret keys.

## 📌 Project status

This README describes the **planned architecture and feature scope**. Features, integrations, tests, and deployment should be marked complete only after they have been implemented and verified in the repository.

---

<div align="center">

**Built with curiosity. Designed for real career decisions.**

<sub>AI Resume Analyzer & Intelligent Job Matcher · MCA Project</sub>

</div>
