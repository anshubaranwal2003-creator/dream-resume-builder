# ResumeForge 🚀
### ATS-Optimized Full-Stack Resume Builder

[![Java](https://img.shields.io/badge/Java-17-orange?logo=java)](https://openjdk.org/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2-green?logo=springboot)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://reactjs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue?logo=postgresql)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-Compose-blue?logo=docker)](https://www.docker.com/)

A production-ready, full-stack resume builder designed for tech professionals.
Features AI-powered ATS scoring, live preview, PDF export, and multiple templates.

---

## 📐 Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Client Browser                       │
│              React 18 + Vite + Tailwind CSS              │
└───────────────────────┬─────────────────────────────────┘
                        │ HTTPS / REST
┌───────────────────────▼─────────────────────────────────┐
│                  Nginx Reverse Proxy                     │
│          SSL Termination + Rate Limiting                 │
└──────────┬───────────────────────────┬──────────────────┘
           │                           │
┌──────────▼──────────┐   ┌────────────▼────────────────┐
│  Spring Boot API    │   │     Static Frontend Build   │
│  JWT + Spring Sec   │   │     (served by Nginx)       │
│  REST Controllers   │   └─────────────────────────────┘
│  Service Layer      │
│  JPA / Hibernate    │
└──────────┬──────────┘
           │
┌──────────▼──────────────────────────┐
│          PostgreSQL 15              │
│  users / resumes / sections / etc.  │
└─────────────────────────────────────┘
```

---

## 🗄️ Database Schema

```sql
-- Users
CREATE TABLE users (
  id               BIGSERIAL PRIMARY KEY,
  username         VARCHAR(50) UNIQUE NOT NULL,
  email            VARCHAR(100) UNIQUE NOT NULL,
  password         VARCHAR(255) NOT NULL,
  first_name       VARCHAR(50),
  last_name        VARCHAR(50),
  role             VARCHAR(20) DEFAULT 'USER',
  plan             VARCHAR(20) DEFAULT 'FREE',
  email_verified   BOOLEAN DEFAULT FALSE,
  is_active        BOOLEAN DEFAULT TRUE,
  last_login       TIMESTAMP,
  created_at       TIMESTAMP NOT NULL,
  updated_at       TIMESTAMP
);

-- Resumes
CREATE TABLE resumes (
  id               BIGSERIAL PRIMARY KEY,
  user_id          BIGINT REFERENCES users(id) ON DELETE CASCADE,
  title            VARCHAR(100) NOT NULL,
  template_type    VARCHAR(20) DEFAULT 'MODERN',
  accent_color     VARCHAR(20) DEFAULT '#312e81',
  font_family      VARCHAR(50) DEFAULT 'DM Sans',
  font_size        INT DEFAULT 10,
  layout_type      VARCHAR(20) DEFAULT 'TWO_COLUMN',
  first_name       VARCHAR(50),
  last_name        VARCHAR(50),
  job_title        VARCHAR(100),
  email            VARCHAR(100),
  phone            VARCHAR(30),
  location         VARCHAR(100),
  linkedin_url     VARCHAR(255),
  github_url       VARCHAR(255),
  portfolio_url    VARCHAR(255),
  summary          TEXT,
  section_order    TEXT,
  share_token      VARCHAR(64) UNIQUE,
  share_visibility VARCHAR(30) DEFAULT 'PRIVATE',
  view_count       INT DEFAULT 0,
  download_count   INT DEFAULT 0,
  last_ats_score   INT,
  is_default       BOOLEAN DEFAULT FALSE,
  created_at       TIMESTAMP NOT NULL,
  updated_at       TIMESTAMP
);

-- Work Experience
CREATE TABLE work_experiences (
  id             BIGSERIAL PRIMARY KEY,
  resume_id      BIGINT REFERENCES resumes(id) ON DELETE CASCADE,
  job_title      VARCHAR(100) NOT NULL,
  company        VARCHAR(100) NOT NULL,
  location       VARCHAR(100),
  start_date     DATE,
  end_date       DATE,
  is_current     BOOLEAN DEFAULT FALSE,
  description    TEXT,
  display_order  INT DEFAULT 0
);

-- Education
CREATE TABLE educations (
  id              BIGSERIAL PRIMARY KEY,
  resume_id       BIGINT REFERENCES resumes(id) ON DELETE CASCADE,
  degree          VARCHAR(100) NOT NULL,
  institution     VARCHAR(150) NOT NULL,
  field_of_study  VARCHAR(100),
  start_year      INT,
  end_year        INT,
  grade           VARCHAR(30),
  description     TEXT,
  display_order   INT DEFAULT 0
);

-- Skills
CREATE TABLE skills (
  id                BIGSERIAL PRIMARY KEY,
  resume_id         BIGINT REFERENCES resumes(id) ON DELETE CASCADE,
  name              VARCHAR(100) NOT NULL,
  category          VARCHAR(30) DEFAULT 'TECHNICAL',
  proficiency_level INT DEFAULT 3
);

-- Projects
CREATE TABLE projects (
  id             BIGSERIAL PRIMARY KEY,
  resume_id      BIGINT REFERENCES resumes(id) ON DELETE CASCADE,
  name           VARCHAR(150) NOT NULL,
  description    TEXT,
  github_url     VARCHAR(255),
  live_url       VARCHAR(255),
  tech_stack     VARCHAR(255),
  start_date     DATE,
  end_date       DATE,
  display_order  INT DEFAULT 0
);

-- Certifications
CREATE TABLE certifications (
  id             BIGSERIAL PRIMARY KEY,
  resume_id      BIGINT REFERENCES resumes(id) ON DELETE CASCADE,
  name           VARCHAR(150) NOT NULL,
  issuing_org    VARCHAR(100),
  issue_date     DATE,
  expiry_date    DATE,
  credential_id  VARCHAR(100),
  credential_url VARCHAR(255)
);

-- Achievements
CREATE TABLE achievements (
  id                BIGSERIAL PRIMARY KEY,
  resume_id         BIGINT REFERENCES resumes(id) ON DELETE CASCADE,
  title             VARCHAR(150) NOT NULL,
  description       TEXT,
  achievement_date  DATE,
  issuer            VARCHAR(100)
);
```

---

## 🔌 REST API Reference

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login → JWT tokens |
| POST | `/api/auth/refresh` | Refresh access token |
| POST | `/api/auth/forgot-password?email=` | Initiate password reset |
| POST | `/api/auth/reset-password?token=&newPassword=` | Reset password |
| GET  | `/api/auth/verify-email?token=` | Verify email |

### Resumes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/resumes` | List all user resumes |
| GET | `/api/resumes/{id}` | Get resume detail |
| POST | `/api/resumes` | Create resume |
| PUT | `/api/resumes/{id}` | Update resume |
| DELETE | `/api/resumes/{id}` | Delete resume |
| POST | `/api/resumes/{id}/duplicate` | Duplicate resume |
| PATCH | `/api/resumes/{id}/set-default` | Set as default |
| POST | `/api/resumes/{id}/share` | Generate share link |
| GET | `/api/resumes/shared/{token}` | View shared resume |

### ATS & AI
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/ats/score/{resumeId}` | Get ATS score |
| POST | `/api/ats/analyze-jd` | Analyze job description match |
| POST | `/api/ats/suggestions` | Get AI suggestions for role |

### Export
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/export/pdf/{resumeId}` | Download PDF |

---

## 🚀 Quick Start

### Prerequisites
- Java 17+, Maven 3.9+
- Node.js 18+, npm/yarn
- Docker + Docker Compose
- PostgreSQL 15 (or use Docker)

### 1. Clone & Configure
```bash
git clone https://github.com/yourname/resumeforge.git
cd resumeforge
cp .env.example .env
# Edit .env with your DB credentials and OpenAI key
```

### 2. Start with Docker Compose (Recommended)
```bash
docker compose up --build
# App: http://localhost:3000
# API: http://localhost:8080/api
# DB:  localhost:5432
```

### 3. Run Separately (Dev Mode)
```bash
# Backend
cd backend
mvn spring-boot:run

# Frontend
cd frontend
npm install
npm run dev
```

---

## 🧪 Testing
```bash
# Backend unit + integration tests
cd backend && mvn test

# Frontend tests
cd frontend && npm test

# API testing with curl
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"usernameOrEmail":"test@example.com","password":"Test@123"}'
```

---

## 📁 Project Structure

```
resumeforge/
├── backend/                          # Spring Boot API
│   ├── src/main/java/com/resumeforge/
│   │   ├── config/                   # Security, CORS, AppConfig
│   │   ├── controller/               # REST endpoints
│   │   ├── dto/                      # Request/Response objects
│   │   ├── entity/                   # JPA entities
│   │   ├── exception/                # Custom exceptions + handler
│   │   ├── repository/               # Spring Data JPA repos
│   │   ├── security/                 # JWT filter + utils
│   │   └── service/                  # Business logic
│   │       ├── AuthService.java
│   │       ├── ResumeService.java
│   │       ├── AtsService.java
│   │       ├── PdfExportService.java
│   │       └── OpenAiService.java
│   ├── src/main/resources/
│   │   └── application.properties
│   ├── Dockerfile
│   └── pom.xml
│
├── frontend/                         # React 18 + Vite
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/                 # Login, Register
│   │   │   ├── editor/               # Resume editor sections
│   │   │   ├── preview/              # Live preview templates
│   │   │   ├── ats/                  # ATS checker UI
│   │   │   └── shared/               # Reusable components
│   │   ├── services/api.js           # Axios + all API calls
│   │   ├── hooks/                    # useResume, useAts, useAuth
│   │   └── store/                    # Zustand state management
│   ├── Dockerfile
│   └── package.json
│
├── docker/
│   ├── nginx.conf                    # Reverse proxy config
│   └── init.sql                      # DB initialization
├── docker-compose.yml
└── README.md
```

---

## ⚙️ Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DB_HOST` | PostgreSQL host | `localhost` |
| `DB_PASSWORD` | DB password | `password` |
| `JWT_SECRET` | 256-bit secret | (set in prod!) |
| `OPENAI_API_KEY` | OpenAI key for AI features | (optional) |
| `MAIL_USERNAME` | SMTP email for notifications | — |
| `MAIL_PASSWORD` | SMTP password | — |

---

## 🌟 Key Features Implemented

| Feature | Status | Notes |
|---------|--------|-------|
| JWT Auth (register/login/refresh) | ✅ | BCrypt + HS256 |
| Multi-resume support | ✅ | 3 limit on free plan |
| Live preview (3 templates) | ✅ | Modern, Minimal, Terminal |
| PDF export | ✅ | iText 8 HTML→PDF |
| ATS scoring engine | ✅ | 4-metric analysis |
| AI suggestions | ✅ | OpenAI GPT-4o-mini |
| Job description matcher | ✅ | Keyword overlap analysis |
| Resume sharing via link | ✅ | Public / Private / Password |
| Drag-and-drop sections | ✅ | Frontend ordering |
| Color / font customization | ✅ | Per-resume settings |
| Admin dashboard | ✅ | Role-based access |
| Docker deployment | ✅ | Multi-stage build |
| Email verification | ✅ | Async mail service |

---

## 🚢 Deployment (AWS)

```bash
# Build and push to ECR
aws ecr get-login-password --region us-east-1 | \
  docker login --username AWS --password-stdin <account>.dkr.ecr.us-east-1.amazonaws.com

docker build -t resumeforge-backend ./backend
docker tag resumeforge-backend:latest <ecr-url>/resumeforge-backend:latest
docker push <ecr-url>/resumeforge-backend:latest

# Deploy to ECS / Elastic Beanstalk using docker-compose.yml
```

---

## 📄 License
MIT License — free to use, modify, and deploy.

Built with ❤️ for tech professionals by the ResumeForge team.
